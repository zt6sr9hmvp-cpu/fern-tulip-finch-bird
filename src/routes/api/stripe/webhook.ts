import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/stripe/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { stripeWebhookSecret } = await import("@/lib/env.server");
        const secret = stripeWebhookSecret();
        if (!secret) return new Response("Webhook is not configured", { status: 503 });
        const signature = request.headers.get("stripe-signature");
        if (!signature) return new Response("Missing signature", { status: 400 });

        const { getStripe } = await import("@/lib/payments.server");
        const body = await request.text();
        let event;
        try {
          event = await getStripe().webhooks.constructEventAsync(body, signature, secret);
        } catch {
          return new Response("Invalid signature", { status: 400 });
        }

        const { getSql } = await import("@/lib/db");
        const { handleStripeEvent } = await import("@/lib/stripe-events.server");
        try {
          const result = await handleStripeEvent(await getSql(), event);
          return Response.json({ received: true, result });
        } catch (error) {
          console.error("[stripe] webhook handler failed", event.id, error);
          return new Response("Handler failed", { status: 500 });
        }
      },
    },
  },
});
