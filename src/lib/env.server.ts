export function env(key: string): string | undefined {
  const v = process.env[key]?.trim();
  return v || undefined;
}

/**
 * Workspace preview vs deployed app. The deployer writes GROK_PROJECT_ID on
 * every publish; the sandbox preview never has it. Single source of truth for
 * the split — gate audience, gate endpoints and connector-token semantics all
 * key off this predicate.
 */
export function isWorkspacePreview(): boolean {
  return !env("GROK_PROJECT_ID");
}

/** Stripe secret API key (`sk_test_…` / `sk_live_…`). Server-only; never `VITE_`-prefixed. */
export function stripeSecretKey(): string | undefined {
  return env("STRIPE_SECRET_KEY");
}

/** Stripe webhook signing secret (`whsec_…`) for `/api/stripe/webhook`. */
export function stripeWebhookSecret(): string | undefined {
  return env("STRIPE_WEBHOOK_SECRET");
}

/**
 * Public origin used for Stripe return URLs, e.g. `https://intercitylaw.com`.
 * Falls back to the request origin when unset (preview / local).
 */
export function appOrigin(): string | undefined {
  return env("APP_ORIGIN")?.replace(/\/+$/, "");
}

/** Shared secret a Grok bot signs feed items with (HMAC-SHA256). Unset disables `/api/newsfeed/ingest`. */
export function grokFeedSecret(): string | undefined {
  return env("GROK_FEED_SECRET");
}
