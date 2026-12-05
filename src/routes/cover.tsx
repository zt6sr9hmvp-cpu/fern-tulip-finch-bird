import { createFileRoute } from "@tanstack/react-router";
import { CoverDesk } from "@/components/cover-desk";

export const Route = createFileRoute("/cover")({
  head: () => ({ meta: [{ title: "Opening — Intercity Law" }] }),
  component: CoverPage,
});

function CoverPage() {
  return <CoverDesk />;
}
