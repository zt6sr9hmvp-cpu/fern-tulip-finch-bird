import { createFileRoute } from "@tanstack/react-router";
import { GroveDesk } from "@/components/grove-desk";

export const Route = createFileRoute("/grove/")({
  head: () => ({ meta: [{ title: "The Grove — Intercity Law" }] }),
  component: GrovePage,
});

function GrovePage() {
  return <GroveDesk />;
}
