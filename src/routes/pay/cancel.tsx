import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pay/cancel")({
  validateSearch: (search) => z.object({ matter: z.string().uuid().optional().catch(undefined) }).parse(search),
  head: () => ({ meta: [{ title: "Payment cancelled — Intercity Law" }] }),
  component: Cancel,
});

function Cancel() {
  const { matter } = Route.useSearch();
  return (
    <section className="max-w-xl">
      <p className="text-xs font-medium tracking-widest text-accent">PAYMENT</p>
      <h1 className="mt-3 font-display text-4xl">Payment cancelled.</h1>
      <p className="mt-4 text-base text-muted">Nothing was charged. The matter is saved and you can pay when ready.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {matter ? (
          <Button asChild size="lg">
            <Link to="/matters/$id" params={{ id: matter }}>
              Back to the matter
            </Link>
          </Button>
        ) : null}
        <Button asChild size="lg" variant="secondary">
          <Link to="/dashboard">Dashboard</Link>
        </Button>
      </div>
    </section>
  );
}
