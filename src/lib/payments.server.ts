import Stripe from "stripe";
import { env, stripeSecretKey } from "./env.server.ts";

let client: Stripe | null = null;

/** Lazily-created Stripe client. Throws a clear error when the secret key is not configured. */
export function getStripe(): Stripe {
  if (client) return client;
  const key = stripeSecretKey();
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set — payments are not configured.");
  client = new Stripe(key);
  return client;
}

export function paymentsConfigured() {
  return Boolean(stripeSecretKey());
}

/** The Stripe Price ID configured for a tier (env var named by the tier), if any. */
export function priceIdFor(priceIdEnv: string) {
  return env(priceIdEnv);
}
