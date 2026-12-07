import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthRequired } from "@/components/auth-required";
import { MatterStatusBadge } from "@/components/matter-status";
import { Button } from "@/components/ui/button";
import { UserButton } from "@/lib/auth/gates";
import { getDashboard } from "@/lib/matters.functions";
import { formatMoney } from "@/lib/products";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Intercity Law" }] }),
  component: () => (
    <AuthRequired>
      <Dashboard />
    </AuthRequired>
  ),
});

type DashboardData = Awaited<ReturnType<typeof getDashboard>>;

function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(() => setError("The dashboard could not be loaded."));
  }, []);

  if (error) return <p className="text-sm text-open">{error}</p>;
  if (!data) return <p className="text-sm text-muted">Loading the dashboard.</p>;

  const active = data.matters.filter((matter) => matter.status === "active");
  const waiting = data.matters.filter((matter) => matter.status === "pending_payment");
  const activity = [
    ...data.matters.map((matter) => ({
      key: `m-${matter.id}`,
      at: matter.createdAt,
      text: `Matter ${matter.reference} opened for ${matter.businessName}`,
    })),
    ...data.payments.map((payment) => ({
      key: `p-${payment.id}`,
      at: payment.createdAt,
      text: `Payment of ${formatMoney(payment.amount, payment.currency)} · ${payment.status}`,
    })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 8);

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest text-accent">DASHBOARD</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Your matters</h1>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <UserButton />
          <Button asChild>
            <Link to="/matters/new">Open a matter</Link>
          </Button>
        </div>
      </header>

      <dl className="grid gap-px border border-line bg-line sm:grid-cols-3">
        <Stat label="Active" value={String(active.length)} />
        <Stat label="Awaiting payment" value={String(waiting.length)} />
        <Stat label="Payments" value={String(data.payments.filter((p) => p.status === "paid").length)} />
      </dl>

      <section>
        <h2 className="font-display text-2xl">Matters</h2>
        {data.matters.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No matters yet. Open one to unlock the private desk.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line border border-line">
            {data.matters.map((matter) => (
              <li key={matter.id}>
                <Link
                  to="/matters/$id"
                  params={{ id: matter.id }}
                  className="flex min-h-11 flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-elevated"
                >
                  <span className="text-sm text-ink">
                    {matter.businessName} <span className="text-muted">· {matter.reference}</span>
                  </span>
                  <MatterStatusBadge status={matter.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl">Payments</h2>
          {data.payments.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No payments yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line border border-line text-sm">
              {data.payments.map((payment) => (
                <li key={payment.id} className="flex justify-between gap-3 px-4 py-3">
                  <span className="text-ink">{formatMoney(payment.amount, payment.currency)}</span>
                  <span className="text-muted">{payment.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="font-display text-2xl">Recent activity</h2>
          {activity.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Nothing yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line border border-line text-sm">
              {activity.map((item) => (
                <li key={item.key} className="px-4 py-3">
                  <p className="text-ink">{item.text}</p>
                  <p className="text-xs text-muted">{new Date(item.at).toLocaleString("en-GB")}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Link to="/newsfeed" className="text-sm text-accent">
        Open the newsfeed
      </Link>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-elevated px-4 py-4">
      <dt className="text-xs font-medium tracking-widest text-muted">{label}</dt>
      <dd className="mt-1 font-display text-3xl tabular-nums text-ink">{value}</dd>
    </div>
  );
}
