import { createFileRoute } from "@tanstack/react-router";
import { AuthRequired } from "@/components/auth-required";
import { CoverDesk } from "@/components/cover-desk";

export const Route = createFileRoute("/matters/new")({
  head: () => ({ meta: [{ title: "Open a matter — Intercity Law" }] }),
  component: NewMatter,
});

function NewMatter() {
  return (
    <AuthRequired>
      <CoverDesk />
    </AuthRequired>
  );
}
