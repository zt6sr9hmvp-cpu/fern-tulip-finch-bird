import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  COUNTRIES,
  DIRECTIONS,
  SIZES,
  type CountryId,
  type DirectionId,
  type SizeId,
} from "@/lib/matters";
import { createMatter } from "@/lib/matters.functions";
import { createCheckoutSession } from "@/lib/payments.functions";
import { formatMoney, openingTier } from "@/lib/products";

/** Matter intake. Persists to the database through server functions, then hands off to Stripe Checkout. */
export function CoverDesk() {
  const navigate = useNavigate();
  const [business, setBusiness] = useState("");
  const [size, setSize] = useState<SizeId>("small");
  const [direction, setDirection] = useState<DirectionId>("we-approach");
  const [country, setCountry] = useState<CountryId>("GB");
  const [issue, setIssue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const tier = openingTier(size, country);
  const fee = tier ? formatMoney(tier.amount, tier.currency) : "";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!business.trim() || !issue.trim()) {
      setError("Name the business and the issue.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const matter = await createMatter({
        data: { businessName: business.trim(), size, direction, issue: issue.trim(), country },
      });
      try {
        const { url } = await createCheckoutSession({ data: { matterId: matter.id } });
        window.location.assign(url);
      } catch {
        await navigate({ to: "/matters/$id", params: { id: matter.id } });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "The matter could not be saved.");
      setBusy(false);
    }
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-accent">OPEN A MATTER</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Start with one issue.</h1>
          <p className="mt-4 text-base text-muted">
            One current legal issue. We approach the business, or the business approaches us. The opening
            fee is set by the size of the business and is paid by card through Stripe. The matter is saved
            to your account and the private desk unlocks once payment is confirmed.
          </p>
        </div>
        <p className="font-display text-6xl tabular-nums text-ink">{fee}</p>
      </header>

      <form onSubmit={submit} className="flex max-w-2xl flex-col gap-5">
        <Field label="Business">
          <Input value={business} maxLength={200} onChange={(event) => setBusiness(event.target.value)} />
        </Field>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-ink">Country</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {COUNTRIES.map((item) => (
              <Choice
                key={item.id}
                pressed={country === item.id}
                onClick={() => setCountry(item.id)}
                label={item.label}
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-ink">Size</legend>
          <p className="text-xs text-muted">The opening fee follows this.</p>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {SIZES.map((item) => (
              <Choice
                key={item.id}
                pressed={size === item.id}
                onClick={() => setSize(item.id)}
                label={item.label}
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-ink">Who approaches</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {DIRECTIONS.map((item) => (
              <Choice
                key={item.id}
                pressed={direction === item.id}
                onClick={() => setDirection(item.id)}
                label={item.label}
              />
            ))}
          </div>
        </fieldset>
        <Field label="The current issue" hint="The one matter this opening will be judged on.">
          <Textarea value={issue} maxLength={5000} onChange={(event) => setIssue(event.target.value)} />
        </Field>
        {error ? <p className="text-sm text-open">{error}</p> : null}
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? "Saving" : `Open the matter and pay ${fee}`}
        </Button>
      </form>
      <p className="max-w-2xl text-xs text-muted">
        Payment is for the firm’s opening fee only. Do not send money held for a client through this page.
        Paying the fee does not by itself create a solicitor-client relationship; see the terms.
      </p>
    </article>
  );
}

function Choice({
  pressed,
  onClick,
  label,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={
        pressed
          ? "min-h-11 border border-accent bg-paper px-3 py-3 text-left text-sm text-accent"
          : "min-h-11 border border-line bg-elevated px-3 py-3 text-left text-sm text-ink"
      }
    >
      {label}
    </button>
  );
}
