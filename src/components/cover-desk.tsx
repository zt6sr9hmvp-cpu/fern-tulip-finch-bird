import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DIRECTIONS,
  SIZES,
  closeCover,
  directionLabel,
  sizeLabel,
  takeCover,
  useCover,
  type DirectionId,
  type SizeId,
} from "@/lib/cover";

export function CoverDesk() {
  const cover = useCover();
  const [business, setBusiness] = useState("");
  const [size, setSize] = useState<SizeId>("small");
  const [direction, setDirection] = useState<DirectionId>("we-approach");
  const [issue, setIssue] = useState("");
  const [error, setError] = useState("");

  if (cover) {
    return (
      <article className="flex flex-col gap-8">
        <header className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-accent">OPENING · £0</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">The issue is held.</h1>
          <p className="mt-4 text-base text-muted">
            {cover.business} is covered on this desk while the work is proved. Continuing cover is
            priced to the size of the business only after this issue is held.
          </p>
        </header>
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          <Fact label="Business" value={cover.business} />
          <Fact label="Size" value={sizeLabel(cover.size)} />
          <Fact label="Direction" value={directionLabel(cover.direction)} />
          <Fact label="Reference" value={cover.reference} />
        </dl>
        <div className="border border-line bg-elevated p-5">
          <p className="text-xs font-medium tracking-widest text-muted">THE ISSUE</p>
          <p className="mt-3 whitespace-pre-wrap text-sm text-ink">{cover.issue}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/formulaw">Open FormuLaw</Link>
          </Button>
          <Button type="button" variant="secondary" onClick={() => closeCover()}>
            Close this opening
          </Button>
        </div>
      </article>
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!business.trim() || !issue.trim()) {
      setError("Name the business and the issue.");
      return;
    }
    takeCover({
      business: business.trim(),
      size,
      direction,
      issue: issue.trim(),
    });
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-accent">OPENING</p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Start at nothing.</h1>
          <p className="mt-4 text-base text-muted">
            The first matter is £0. One current legal issue. We approach the business, or the
            business approaches us. The private desk is covered while that issue proves the work.
          </p>
        </div>
        <p className="font-display text-6xl tabular-nums text-ink">£0</p>
      </header>

      <form onSubmit={submit} className="flex max-w-2xl flex-col gap-5">
        <Field label="Business">
          <Input value={business} onChange={(event) => setBusiness(event.target.value)} />
        </Field>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium text-ink">Size</legend>
          <p className="text-xs text-muted">The later fee follows this. The opening does not.</p>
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
          <Textarea value={issue} onChange={(event) => setIssue(event.target.value)} />
        </Field>
        {error ? <p className="text-sm text-open">{error}</p> : null}
        <Button type="submit" size="lg">
          Take the issue · £0
        </Button>
      </form>
      <p className="max-w-2xl text-xs text-muted">
        Continuing cover is priced to the size of the business after the issue is held, not before.
        This opening is not a solicitor’s retainer.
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

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-elevated px-4 py-3">
      <dt className="text-xs font-medium tracking-widest text-muted">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{value}</dd>
    </div>
  );
}
