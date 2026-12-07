import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Intercity Law" }] }),
  component: Login,
});

function Login() {
  return <AuthForm mode="login" />;
}
