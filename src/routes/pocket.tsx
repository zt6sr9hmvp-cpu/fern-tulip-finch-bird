import { createFileRoute } from "@tanstack/react-router";
import { PocketDesk } from "@/components/pocket-desk";

export const Route = createFileRoute("/pocket")({
  head: () => ({ meta: [{ title: "Lawyer in Pocket — Intercity Law" }] }),
  component: PocketPage,
});

function PocketPage() {
  return <PocketDesk />;
}
