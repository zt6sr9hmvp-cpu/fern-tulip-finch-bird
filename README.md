# Intercity Law

Payment-ready MVP: Stripe Checkout, database-backed matters, Better Auth sign-in,
a solicitor dashboard and a newsfeed foundation. Built on TanStack Start.

## Develop

```sh
npm install
npm run dev        # http://localhost:8080 (PGlite database when DATABASE_URL is unset)
npm run typecheck && npm test
```

## Environment variables

Never commit secrets; set them in the platform / Vercel project settings.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres (Neon) connection string; migrations in `migrations/` apply on boot |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_…` in test mode) |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret (`whsec_…`) |
| `GROK_FEED_SECRET` | Optional. Shared secret for the Grok bot feed endpoint; unset means the endpoint answers 503 |
| `APP_ORIGIN` | Public origin, e.g. `https://intercitylaw.com`, used for Checkout return URLs |
| `STRIPE_PRICE_<TIER>` | Optional Stripe Price ID per tier (e.g. `STRIPE_PRICE_OPENING_SOLE_GB`); without it checkout uses inline price data from `src/lib/products.ts` |

Prices in `src/lib/products.ts` are placeholders — confirm them before going live.

## Stripe test mode and webhooks

1. Use test-mode keys (`sk_test_…`).
2. Forward events locally with the Stripe CLI:

   ```sh
   stripe listen --forward-to localhost:8080/api/stripe/webhook
   ```

   Copy the printed `whsec_…` into `STRIPE_WEBHOOK_SECRET`.
3. Trigger events: `stripe trigger checkout.session.completed`, `stripe trigger invoice.paid`.
4. Use card `4242 4242 4242 4242` in Checkout.

The webhook verifies the signature and records each event id in `stripe_events`,
so replays are ignored. Handled: `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `checkout.session.expired`,
`invoice.paid`, `customer.subscription.*`.

## Grok bot feed

A Grok bot can add items to `/newsfeed` with a signed `POST /api/newsfeed/ingest`. Set `GROK_FEED_SECRET` (same value in the bot); without it the endpoint is off.

Sign `"<unix-seconds>.<raw body>"` with HMAC-SHA256 and send it as headers:

```sh
BODY='{"title":"Example update","body":"Short summary","country":"GB","kind":"legal_update","source":"grok-bot-1","externalId":"2026-01-01-a"}'
TS=$(date +%s)
SIG=$(printf '%s.%s' "$TS" "$BODY" | openssl dgst -sha256 -hmac "$GROK_FEED_SECRET" -hex | sed 's/^.* //')
curl -X POST https://intercitylaw.com/api/newsfeed/ingest \
  -H "content-type: application/json" -H "x-grok-timestamp: $TS" -H "x-grok-signature: sha256=$SIG" -d "$BODY"
```

- Fields: `title` (required), `body`, `country` (`GB`/`US`; required for `solicitor_joined`), `kind` (`precedent`, `legal_update`, `repository_update`, `service_integrated`, `solicitor_joined`), `source` (the bot's name), optional `url` (http/https) and `externalId` (re-sending the same `source` + `externalId` is ignored).
- Timestamps more than 5 minutes off are rejected (replay protection). Bodies over 16 KB get 413. At most 30 items per minute are accepted in total (429 after that).
- Items are shown with "via <source>". Bot content is unverified: never post client or matter data, and check any solicitor ranking or case citation before relying on it.
- The UK/US top-100 and precedents feeds show clearly labelled **sample** entries until real items arrive; they contain no real solicitor names or case law.

## End-to-end tests

`CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` drives a real browser against the dev server on port 8080 (started if not already running; Better Auth only trusts that port locally). Stripe hosts are blocked, and any console error or unexpected third-party request fails the test.

## Deployment

Deploy to Vercel with the variables above, add `intercitylaw.com` as a Vercel
domain, and point the GoDaddy DNS records at the values Vercel shows.
Register the production webhook endpoint `https://intercitylaw.com/api/stripe/webhook` in Stripe.

## Compliance

Client money must be handled per SRA rules; Stripe receives payment for the
firm's own fees only. See `/terms`, `/privacy` and `/refunds`.
