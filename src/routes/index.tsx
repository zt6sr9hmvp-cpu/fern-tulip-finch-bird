import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ProductIndex } from "@/components/product-index";
import { Button } from "@/components/ui/button";
import { formatMoney, openingTier } from "@/lib/products";

export const Route = createFileRoute("/")({
  component: Home,
});

const LAW = ["formulaw", "grove", "lawyer-in-pocket", "mutual-nda", "letter-before-action", "witness-note", "director-duties"];
const sole = openingTier("sole", "GB");
const FINANCE = ["late-payment", "term-sheet", "share-options", "settlement-range"];

function Home() {
  const [note, setNote] = useState("");
  useEffect(() => {
    setNote(sessionStorage.getItem("intercity-entry-note") ?? "");
  }, []);

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <section className="grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="blue-print">Part of Gerber Enterprises</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-ink sm:text-6xl">
            Law and finance, drawn before the dispute.
          </h1>
        </div>
        <div className="max-w-md">
          <p className="text-base text-muted">
            Open a matter on one current legal issue. We approach the business, or the business
            approaches us. The opening fee is set by the size of the business and paid by card. An
            account is needed to open a matter.
          </p>
          {note ? <p className="mt-4 text-sm text-accent">{note}</p> : null}
        </div>
      </section>

      <section className="flex flex-col gap-6 border border-line bg-elevated p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-medium tracking-widest text-accent">THE OPENING</p>
          <h2 className="mt-3 font-display text-4xl">
            From {sole ? formatMoney(sole.amount, sole.currency) : ""}
          </h2>
          <p className="mt-3 max-w-lg text-sm text-muted">
            Sole, small, mid, or large. The fee follows the size and the country, UK or US, and is shown
            before you pay. Continuing cover is optional and monthly.
          </p>
        </div>
        <Button asChild size="lg">
          <Link to="/matters/new">Open a matter</Link>
        </Button>
      </section>

      <section className="grid border border-line lg:grid-cols-3">
        <Bay
          number="FL"
          kicker="Coverage"
          title="FormuLaw"
          body="Inner threats and outer market threats, held as a case while the facts are still only facts."
          to="/formulaw"
          label="Open FormuLaw"
        />
        <Bay
          number="01"
          kicker="Chambers"
          title="The Grove"
          body="A locked room for chat, voice, or video. The key stays in the link. The desk stores ciphertext only."
          to="/grove"
          label="Open a chamber"
        />
        <Bay
          number="02"
          kicker="Rights"
          title="Lawyer in Pocket"
          body="One press when a client is stopped. It asks for the collar number and states that the law will be followed."
          to="/pocket"
          label="Open the pocket"
        />
      </section>

      <section className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-medium tracking-widest text-muted">LAW</p>
          <h2 className="mt-2 font-display text-3xl">The practice</h2>
          <div className="mt-6">
            <ProductIndex slugs={LAW} />
          </div>
        </div>
        <div>
          <p className="text-xs font-medium tracking-widest text-muted">FINANCE</p>
          <h2 className="mt-2 font-display text-3xl">The money</h2>
          <div className="mt-6">
            <ProductIndex slugs={FINANCE} />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted">REGISTER</p>
            <h2 className="mt-2 font-display text-3xl">Every instrument</h2>
          </div>
          <Link to="/products" className="text-sm text-accent">
            Read the set
          </Link>
        </div>
        <ProductIndex />
      </section>
    </div>
  );
}

function Bay({
  number,
  kicker,
  title,
  body,
  to,
  label,
}: {
  number: string;
  kicker: string;
  title: string;
  body: string;
  to: "/formulaw" | "/grove" | "/pocket";
  label: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-line p-6 first:border-t-0 sm:p-8 lg:border-t-0 lg:border-l lg:first:border-l-0">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs font-medium tracking-widest text-accent">{kicker}</p>
        <span className="font-display text-sm tabular-nums text-muted">{number}</span>
      </div>
      <h2 className="font-display text-3xl">{title}</h2>
      <p className="flex-1 text-sm text-muted">{body}</p>
      <Button asChild variant="secondary">
        <Link to={to}>{label}</Link>
      </Button>
    </div>
  );
}
