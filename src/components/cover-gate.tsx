import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useCover } from "@/lib/cover";

export function CoverGate({ children }: { children: ReactNode }) {
  const cover = useCover();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return <p className="text-sm text-muted">Reading the opening.</p>;
  }

  if (!cover) {
    return (
      <section className="max-w-xl">
        <p className="text-xs font-medium tracking-widest text-accent">PRIVATE DESK</p>
        <h1 className="mt-3 font-display text-4xl">Covered once the issue is taken.</h1>
        <p className="mt-4 text-base text-muted">
          The opening is £0. Name the business, the size, and the current legal issue. We approach
          them, or they approach us. The private desk stays covered while that work is proved.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/cover">Take the issue · £0</Link>
        </Button>
      </section>
    );
  }

  return children;
}
