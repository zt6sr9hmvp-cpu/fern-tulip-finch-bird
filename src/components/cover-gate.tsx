import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getAccess } from "@/lib/matters.functions";
import { formatMoney, openingTier } from "@/lib/products";

type Access = "checking" | "yes" | "no";

/** Gate for the private desk. Access is decided server-side: a signed-in user with a paid, active matter. */
export function CoverGate({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const [access, setAccess] = useState<Access>("checking");
  const userId = user?.id ?? null;

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setAccess("checking");
    getAccess()
      .then((result) => !cancelled && setAccess(result.hasActiveMatter ? "yes" : "no"))
      .catch(() => !cancelled && setAccess("no"));
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (isPending || (user && access === "checking")) {
    return <p className="text-sm text-muted">Checking your cover.</p>;
  }

  if (!user) {
    return (
      <section className="max-w-xl">
        <p className="text-xs font-medium tracking-widest text-accent">PRIVATE DESK</p>
        <h1 className="mt-3 font-display text-4xl">Sign in to use the desk.</h1>
        <p className="mt-4 text-base text-muted">
          The private desk is for registered clients with an open matter. Sign in or create an account to continue.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/register">Create an account</Link>
          </Button>
        </div>
      </section>
    );
  }

  if (access === "no") {
    const from = openingTier("sole", "GB");
    return (
      <section className="max-w-xl">
        <p className="text-xs font-medium tracking-widest text-accent">PRIVATE DESK</p>
        <h1 className="mt-3 font-display text-4xl">Covered once a matter is open.</h1>
        <p className="mt-4 text-base text-muted">
          Name the business, its size and the current legal issue, then pay the opening fee
          {from ? ` (from ${formatMoney(from.amount, from.currency)})` : ""}. The desk unlocks as soon as payment is confirmed.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/matters/new">Open a matter</Link>
        </Button>
      </section>
    );
  }

  return children;
}
