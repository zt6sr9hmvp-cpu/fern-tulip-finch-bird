import { createFileRoute, Link } from "@tanstack/react-router";
import { CoverGate } from "@/components/cover-gate";
import {
  DirectorDuties,
  LatePaymentDesk,
  LetterBeforeAction,
  MutualNda,
  SettlementRange,
  ShareOptionSketch,
  TermSheetDesk,
  WitnessNote,
} from "@/components/tools/desks";
import { findProduct } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${findProduct(params.slug)?.name ?? "Instrument"} — Intercity Law` }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const desk = deskFor(slug);
  if (!desk) {
    return (
      <div className="max-w-xl">
        <h1 className="font-display text-4xl">That instrument is not here</h1>
        <p className="mt-3 text-sm text-muted">The Grove and Lawyer in Pocket have their own doors.</p>
        <Link to="/products" className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
          All instruments
        </Link>
      </div>
    );
  }
  return <CoverGate>{desk}</CoverGate>;
}

function deskFor(slug: string) {
  switch (slug) {
    case "late-payment":
      return <LatePaymentDesk />;
    case "mutual-nda":
      return <MutualNda />;
    case "term-sheet":
      return <TermSheetDesk />;
    case "letter-before-action":
      return <LetterBeforeAction />;
    case "share-options":
      return <ShareOptionSketch />;
    case "witness-note":
      return <WitnessNote />;
    case "settlement-range":
      return <SettlementRange />;
    case "director-duties":
      return <DirectorDuties />;
    default:
      return null;
  }
}