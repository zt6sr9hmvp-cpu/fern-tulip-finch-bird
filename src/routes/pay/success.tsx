import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { AuthRequired } from "@/components/auth-required";
import { Button } from "@/components/ui/button";
import { getCheckoutStatus } from "@/lib/payments.functions";

export const Route = createFileRoute("/pay/success")({
  validateSearch: (search) => z.object({ session_id: z.string().optional() }).parse(search),
  head: () => ({ meta: [{ title: "Payment received — Intercity Law" }] }),
  component: () => (
    <AuthRequired>
      <Success />
    </AuthRequired>
  ),
});

type Status = Awaited<ReturnType<typeof getCheckoutStatus>>;

function Success() {
  const { session_id: sessionId } = Route.useSearch();
  const [status, setStatus] = useState<Status | null>(null);

  // Stripe confirms by webhook, which can land a moment after the redirect.
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    let tries = 0;
    async function poll() {
      const result = await getCheckoutStatus({ data: { sessionId: sessionId! } }).catch(() => null);
      if (cancelled) return;
      if (result) setStatus(result);
      tries += 1;
      if ((!result || !result.found || result.status !== "paid") && tries < 10) setTimeout(poll, 2000);
    }
    void poll();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const paid = status?.found && status.status === "paid";
  return (
    <section className="max-w-xl">
      <p className="text-xs font-medium tracking-widest text-accent">PAYMENT</p>
      <h1 className="mt-3 font-display text-4xl">{paid ? "Payment confirmed." : "Confirming your payment."}</h1>
      <p className="mt-4 text-base text-muted">
        {paid
          ? "Your matter is open and the private desk is unlocked."
          : "Stripe is confirming the payment. This page updates on its own; you can also check the dashboard."}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to="/dashboard">Go to the dashboard</Link>
        </Button>
        {paid && status?.found && status.matterId ? (
          <Button asChild size="lg" variant="secondary">
            <Link to="/matters/$id" params={{ id: status.matterId }}>
              View the matter
            </Link>
          </Button>
        ) : null}
      </div>
    </section>
  );
}
