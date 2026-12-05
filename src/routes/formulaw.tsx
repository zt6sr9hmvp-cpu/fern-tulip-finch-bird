import { createFileRoute } from "@tanstack/react-router";
import { FormuLawDesk } from "@/components/formulaw-desk";

export const Route = createFileRoute("/formulaw")({
  head: () => ({ meta: [{ title: "FormuLaw — Intercity Law" }] }),
  component: FormuLawPage,
});

function FormuLawPage() {
  return <FormuLawDesk />;
}
