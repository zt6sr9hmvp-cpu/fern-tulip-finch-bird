import type Stripe from "stripe";
import type { Sql } from "./db.ts";

type Meta = Record<string, string> | null | undefined;

const PAID_STATES = new Set(["paid", "no_payment_required"]);

function isoFromUnix(seconds: number | null | undefined) {
  return typeof seconds === "number" ? new Date(seconds * 1000).toISOString() : null;
}

function idOf(value: string | { id: string } | null | undefined) {
  return typeof value === "string" ? value : (value?.id ?? null);
}

async function onCheckoutPaid(sql: Sql, session: Stripe.Checkout.Session) {
  const meta: Meta = session.metadata;
  const userId = meta?.user_id;
  const tierId = meta?.tier_id;
  if (!userId || !tierId) return;
  const matterId = meta?.matter_id || null;
  const paid = PAID_STATES.has(session.payment_status);
  await sql`
    insert into payments (id, user_id, matter_id, stripe_session_id, stripe_payment_intent_id,
                          amount, currency, status, product_slug)
    values (${crypto.randomUUID()}, ${userId}, ${matterId}, ${session.id},
            ${idOf(session.payment_intent)}, ${session.amount_total ?? 0},
            ${session.currency ?? "gbp"}, ${paid ? "paid" : "pending"}, ${tierId})
    on conflict (stripe_session_id) do update
      set status = excluded.status,
          stripe_payment_intent_id = coalesce(excluded.stripe_payment_intent_id, payments.stripe_payment_intent_id),
          amount = excluded.amount
      where payments.status <> 'refunded'`;
  if (!paid) return;
  if (session.mode === "payment" && matterId) {
    await sql`
      update matters set status = 'active', updated_at = now()
      where id = ${matterId} and user_id = ${userId} and status = 'pending_payment'`;
  }
  const subscriptionId = idOf(session.subscription);
  if (subscriptionId) {
    await sql`
      insert into subscriptions (stripe_subscription_id, stripe_customer_id, user_id, matter_id, status, product_slug)
      values (${subscriptionId}, ${idOf(session.customer)}, ${userId}, ${matterId}, 'active', ${tierId})
      on conflict (stripe_subscription_id) do update
        set user_id = excluded.user_id, matter_id = excluded.matter_id,
            product_slug = excluded.product_slug, updated_at = now()`;
  }
}

async function onCheckoutExpired(sql: Sql, session: Stripe.Checkout.Session) {
  await sql`
    update payments set status = 'expired'
    where stripe_session_id = ${session.id} and status = 'pending'`;
}

async function onCheckoutFailed(sql: Sql, session: Stripe.Checkout.Session) {
  await sql`
    update payments set status = 'failed'
    where stripe_session_id = ${session.id} and status = 'pending'`;
}

async function onChargeRefunded(sql: Sql, charge: Stripe.Charge) {
  const paymentIntentId = idOf(charge.payment_intent);
  if (!paymentIntentId || !charge.refunded) return;
  await sql`
    update payments set status = 'refunded'
    where stripe_payment_intent_id = ${paymentIntentId}`;
}

async function onInvoicePaid(sql: Sql, invoice: Stripe.Invoice) {
  // The first invoice of a subscription is already recorded from its checkout session.
  if (invoice.billing_reason === "subscription_create") return;
  const details = invoice.parent?.subscription_details;
  const subscriptionId = idOf(details?.subscription);
  const meta: Meta = details?.metadata;
  let userId = meta?.user_id ?? null;
  let matterId = meta?.matter_id ?? null;
  let tierId = meta?.tier_id ?? null;
  if (!userId && subscriptionId) {
    const rows = await sql<{ user_id: string | null; matter_id: string | null; product_slug: string | null }>`
      select user_id, matter_id, product_slug from subscriptions
      where stripe_subscription_id = ${subscriptionId}`;
    userId = rows[0]?.user_id ?? null;
    matterId ??= rows[0]?.matter_id ?? null;
    tierId ??= rows[0]?.product_slug ?? null;
  }
  if (!userId || !invoice.id) return;
  await sql`
    insert into payments (id, user_id, matter_id, stripe_invoice_id, amount, currency, status, product_slug)
    values (${crypto.randomUUID()}, ${userId}, ${matterId}, ${invoice.id}, ${invoice.amount_paid},
            ${invoice.currency}, 'paid', ${tierId ?? "cover"})
    on conflict (stripe_invoice_id) do nothing`;
}

async function onSubscription(sql: Sql, subscription: Stripe.Subscription) {
  const meta: Meta = subscription.metadata;
  const periodEnd = isoFromUnix(subscription.items.data[0]?.current_period_end);
  await sql`
    insert into subscriptions (stripe_subscription_id, stripe_customer_id, user_id, matter_id, status,
                               product_slug, current_period_end)
    values (${subscription.id}, ${idOf(subscription.customer)}, ${meta?.user_id ?? null},
            ${meta?.matter_id || null}, ${subscription.status}, ${meta?.tier_id ?? null}, ${periodEnd})
    on conflict (stripe_subscription_id) do update
      set status = excluded.status,
          stripe_customer_id = coalesce(excluded.stripe_customer_id, subscriptions.stripe_customer_id),
          user_id = coalesce(subscriptions.user_id, excluded.user_id),
          matter_id = coalesce(subscriptions.matter_id, excluded.matter_id),
          product_slug = coalesce(subscriptions.product_slug, excluded.product_slug),
          current_period_end = coalesce(excluded.current_period_end, subscriptions.current_period_end),
          updated_at = now()`;
}

async function dispatch(sql: Sql, event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      return onCheckoutPaid(sql, event.data.object);
    case "checkout.session.expired":
      return onCheckoutExpired(sql, event.data.object);
    case "checkout.session.async_payment_failed":
      return onCheckoutFailed(sql, event.data.object);
    case "charge.refunded":
      return onChargeRefunded(sql, event.data.object);
    case "invoice.paid":
      return onInvoicePaid(sql, event.data.object);
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      return onSubscription(sql, event.data.object);
    default:
      return;
  }
}

/**
 * Idempotent Stripe event handler. The event id is claimed in `stripe_events`
 * first; a replay of the same id is a no-op. If processing throws, the claim is
 * released so Stripe's retry can run it again (every handler is itself an upsert).
 */
export async function handleStripeEvent(
  sql: Sql,
  event: Stripe.Event,
): Promise<"processed" | "duplicate"> {
  const claimed = await sql<{ event_id: string }>`
    insert into stripe_events (event_id, type) values (${event.id}, ${event.type})
    on conflict (event_id) do nothing
    returning event_id`;
  if (claimed.length === 0) return "duplicate";
  try {
    await dispatch(sql, event);
  } catch (error) {
    await sql`delete from stripe_events where event_id = ${event.id}`;
    throw error;
  }
  return "processed";
}
