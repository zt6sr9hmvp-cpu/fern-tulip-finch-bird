import type Stripe from "stripe";
import type { ServiceTier } from "./products.ts";

export type CheckoutInput = {
  tier: ServiceTier;
  /** Stripe Price ID resolved from the tier's env var, if configured. */
  priceId?: string;
  userId: string;
  matterId: string;
  origin: string;
  email?: string | null;
};

/** Pure builder for the Checkout Session; the price always comes from the server-side tier. */
export function buildCheckoutParams(input: CheckoutInput): Stripe.Checkout.SessionCreateParams {
  const { tier, priceId, userId, matterId, origin, email } = input;
  const metadata = { user_id: userId, matter_id: matterId, tier_id: tier.id };
  const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = priceId
    ? { price: priceId, quantity: 1 }
    : {
        quantity: 1,
        price_data: {
          currency: tier.currency,
          unit_amount: tier.amount,
          product_data: { name: tier.name },
          ...(tier.mode === "subscription" ? { recurring: { interval: tier.interval ?? "month" } } : {}),
        },
      };
  return {
    mode: tier.mode,
    line_items: [lineItem],
    client_reference_id: userId,
    ...(email ? { customer_email: email } : {}),
    metadata,
    ...(tier.mode === "subscription"
      ? { subscription_data: { metadata } }
      : { payment_intent_data: { metadata } }),
    success_url: `${origin}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pay/cancel?matter=${encodeURIComponent(matterId)}`,
  };
}
