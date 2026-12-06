import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { emailSignIn, emailSignUp } from "@/lib/email-auth";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const register = mode === "register";

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (register) await emailSignUp(name.trim() || email, email.trim(), password);
      else await emailSignIn(email.trim(), password);
      await navigate({ to: "/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (!authEnabled) return <p className="text-sm text-muted">Sign-in is disabled.</p>;

  return (
    <section className="flex max-w-sm flex-col gap-5">
      <header>
        <p className="text-xs font-medium tracking-widest text-accent">SOLICITOR DESK</p>
        <h1 className="mt-3 font-display text-4xl text-ink">{register ? "Create an account" : "Sign in"}</h1>
        <p className="mt-3 text-sm text-muted">
          An account is needed to open a matter, pay, and see your dashboard.
        </p>
      </header>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {register ? (
          <Field label="Name">
            <Input value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
          </Field>
        ) : null}
        <Field label="Email">
          <Input
            type="email"
            required
            value={email}
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="Password" hint={register ? "At least 8 characters." : undefined}>
          <Input
            type="password"
            required
            minLength={8}
            value={password}
            autoComplete={register ? "new-password" : "current-password"}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        {error ? <p className="text-sm text-open">{error}</p> : null}
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? "Working" : register ? "Create account" : "Sign in"}
        </Button>
      </form>
      <div className="flex flex-col gap-2 border-t border-line pt-5">
        {GROK_PROVIDERS.map((provider) => (
          <Button
            key={provider.providerId}
            type="button"
            variant="secondary"
            onClick={() => void signIn(provider.providerId, { callbackURL: "/dashboard" }).catch((err) =>
              setError(err instanceof Error ? err.message : "Sign in failed."),
            )}
          >
            Continue with {provider.label}
          </Button>
        ))}
      </div>
      <p className="text-sm text-muted">
        {register ? "Already registered? " : "New here? "}
        <Link to={register ? "/login" : "/register"} className="text-accent">
          {register ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </section>
  );
}
