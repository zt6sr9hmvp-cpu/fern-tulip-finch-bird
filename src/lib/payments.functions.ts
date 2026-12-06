import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { appOrigin } from "@/lib/env.server";
import { buildCheckoutParams } from "@/lib/checkout-params.server";
import { getStripe, paymentsConfigured, priceIdFor } from "@/lib/payments.server";
import { findTier, openingTier } from "@/lib/products";
import type { Matter } from "@/lib/matters";

const checkoutSchema = z.object({
  matterId: z.string().uuid(),
  tierId: z.string().max(64).optional(),
});

export const createCheckoutSession = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => checkoutSchema.parse(input))
  .handler(async ({ data, context }) => {
    if (!paymentsConfigured()) throw new Error("Payments are not configured yet.");
    const sql = await getSql();
    const rows = await sql<{ id: string; size: Matter["size"]; country: Matter["country"]; status: Matter["status"] }>`
      select id, size, country, status from matters
      where id = ${data.matterId} and user_id = ${context.userId}`;
    const matter = rows[0];
    if (!matter) throw new Error("Matter not found.");
    if (matter.status === "closed") throw new Error("This matter is closed.");

    const tier = data.tierId ? findTier(data.tierId) : openingTier(matter.size, matter.country);
    if (!tier || tier.size !== matter.size || tier.country !== matter.country) {
      throw new Error("That service does not apply to this matter.");
    }
    if (tier.kind === "opening" && matter.status !== "pending_payment") {
      throw new Error("The opening fee has already been paid.");
    }
    if (tier.kind === "cover" && matter.status !== "active") {
      throw new Error("Continuing cover starts once the matter is open.");
    }

    const origin = appOrigin() ?? new URL(getRequest().url).origin;
    const session = await getStripe().checkout.sessions.create(
      buildCheckoutParams({
        tier,
        priceId: priceIdFor(tier.priceIdEnv),
        userId: context.userId,
        matterId: matter.id,
        origin,
      }),
    );
    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    await sql`
      insert into payments (id, user_id, matter_id, stripe_session_id, amount, currency, status, product_slug)
      values (${crypto.randomUUID()}, ${context.userId}, ${matter.id}, ${session.id},
              ${tier.amount}, ${tier.currency}, 'pending', ${tier.id})
      on conflict (stripe_session_id) do nothing`;
    return { url: session.url };
  });

/** Payment state for the success page. Stripe's webhook is the only thing that marks it paid. */
export const getCheckoutStatus = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: unknown) => z.object({ sessionId: z.string().min(1).max(255) }).parse(input))
  .handler(async ({ data, context }) => {
    const sql = await getSql();
    const rows = await sql<{ status: string; matter_id: string | null; amount: number; currency: string }>`
      select status, matter_id, amount, currency from payments
      where stripe_session_id = ${data.sessionId} and user_id = ${context.userId}`;
    const row = rows[0];
    return row
      ? { found: true as const, status: row.status, matterId: row.matter_id, amount: row.amount, currency: row.currency }
      : { found: false as const };
  });
