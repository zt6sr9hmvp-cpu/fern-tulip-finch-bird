import { createFileRoute } from "@tanstack/react-router";
import { CoverGate } from "@/components/cover-gate";
import { FormuLawDesk } from "@/components/formulaw-desk";

export const Route = createFileRoute("/formulaw")({
  head: () => ({ meta: [{ title: "FormuLaw — Intercity Law" }] }),
  component: FormuLawPage,
});

function FormuLawPage() {
  return (
    <CoverGate>
      <FormuLawDesk />
    </CoverGate>
  );
}