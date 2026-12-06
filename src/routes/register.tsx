import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register — Intercity Law" }] }),
  component: Register,
});

function Register() {
  return <AuthForm mode="register" />;
}
