import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cover")({
  beforeLoad: () => {
    throw redirect({ to: "/matters/new" });
  },
});
