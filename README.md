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

## Deployment

Deploy to Vercel with the variables above, add `intercitylaw.com` as a Vercel
domain, and point the GoDaddy DNS records at the values Vercel shows.
Register the production webhook endpoint `https://intercitylaw.com/api/stripe/webhook` in Stripe.

## Compliance

Client money must be handled per SRA rules; Stripe receives payment for the
firm's own fees only. See `/terms`, `/privacy` and `/refunds`.
