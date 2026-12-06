import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AuthRequired } from "@/components/auth-required";
import { MatterStatusBadge } from "@/components/matter-status";
import { Button } from "@/components/ui/button";
import { directionLabel, sizeLabel } from "@/lib/matters";
import { closeMatter, getMatter } from "@/lib/matters.functions";
import { createCheckoutSession } from "@/lib/payments.functions";
import { coverTier, formatMoney, openingTier } from "@/lib/products";

export const Route = createFileRoute("/matters/$id")({
  head: () => ({ meta: [{ title: "Matter — Intercity Law" }] }),
  component: () => (
    <AuthRequired>
      <MatterPage />
    </AuthRequired>
  ),
});

type Loaded = Awaited<ReturnType<typeof getMatter>>;

function MatterPage() {
  const { id } = Route.useParams();
  const [data, setData] = useState<Loaded | undefined>(undefined);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    getMatter({ data: { id } })
      .then(setData)
      .catch(() => setData(null));
  }, [id]);

  useEffect(load, [load]);

  if (data === undefined) return <p className="text-sm text-muted">Loading the matter.</p>;
  if (data === null) {
    return (
      <div className="max-w-xl">
        <h1 className="font-display text-4xl">That matter is not here</h1>
        <Link to="/dashboard" className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
          Back to the dashboard
        </Link>
      </div>
    );
  }

  const { matter, payments } = data;
  const opening = openingTier(matter.size, matter.country);
  const cover = coverTier(matter.size, matter.country);

  async function pay(tierId: string) {
    setBusy(true);
    setError("");
    try {
      const { url } = await createCheckoutSession({ data: { matterId: matter.id, tierId } });
      window.location.assign(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout could not be started.");
      setBusy(false);
    }
  }

  async function close() {
    setBusy(true);
    setError("");
    try {
      await closeMatter({ data: { id: matter.id } });
      load();
    } catch {
      setError("The matter could not be closed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-accent">MATTER · {matter.reference}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{matter.businessName}</h1>
        <div className="mt-4">
          <MatterStatusBadge status={matter.status} />
        </div>
      </header>
      <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
        <Fact label="Size" value={sizeLabel(matter.size)} />
        <Fact label="Direction" value={directionLabel(matter.direction)} />
        <Fact label="Country" value={matter.country === "GB" ? "United Kingdom" : "United States"} />
        <Fact label="Opened" value={new Date(matter.createdAt).toLocaleDateString("en-GB")} />
      </dl>
      <div className="border border-line bg-elevated p-5">
        <p className="text-xs font-medium tracking-widest text-muted">THE ISSUE</p>
        <p className="mt-3 whitespace-pre-wrap text-sm text-ink">{matter.issue}</p>
      </div>
      {error ? <p className="text-sm text-open">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        {matter.status === "pending_payment" && opening ? (
          <Button type="button" disabled={busy} onClick={() => void pay(opening.id)}>
            Pay the opening fee · {formatMoney(opening.amount, opening.currency)}
          </Button>
        ) : null}
        {matter.status === "active" ? (
          <>
            <Button asChild>
              <Link to="/formulaw">Open FormuLaw</Link>
            </Button>
            {cover ? (
              <Button type="button" variant="secondary" disabled={busy} onClick={() => void pay(cover.id)}>
                Continuing cover · {formatMoney(cover.amount, cover.currency)} a month
              </Button>
            ) : null}
          </>
        ) : null}
        {matter.status !== "closed" ? (
          <Button type="button" variant="secondary" disabled={busy} onClick={() => void close()}>
            Close this matter
          </Button>
        ) : null}
      </div>
      <section>
        <h2 className="font-display text-2xl">Payments</h2>
        {payments.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No payments yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line border border-line text-sm">
            {payments.map((payment) => (
              <li key={payment.id} className="flex justify-between gap-3 px-4 py-3">
                <span className="text-ink">{formatMoney(payment.amount, payment.currency)}</span>
                <span className="text-muted">{payment.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-elevated px-4 py-3">
      <dt className="text-xs font-medium tracking-widest text-muted">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{value}</dd>
    </div>
  );
}
