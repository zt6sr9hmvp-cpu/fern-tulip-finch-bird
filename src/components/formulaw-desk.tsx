import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { downloadText } from "@/lib/utils";

const INNER = [
  {
    id: "board",
    label: "Board split or an undisclosed interest",
    hold: "Record the interest before any minute is settled. Do not let the conflicted director write the story.",
  },
  {
    id: "person",
    label: "A key person is leaving, or already gone",
    hold: "Secure the devices and the access they still have. The case is what they can still reach, not the farewell note.",
  },
  {
    id: "cash",
    label: "Cash, covenant, or a number that will not hold",
    hold: "Identify the figure that would be relied on, and who signed it. That is the document to freeze.",
  },
  {
    id: "ip",
    label: "Data or IP is walking out",
    hold: "Name what left, when, and the contract that says it stayed. Preserve the logs before anyone tidies them.",
  },
  {
    id: "related",
    label: "A related-party dealing",
    hold: "The dealing, the disclosure, and the price. If the price was never tested, that is the gap.",
  },
  {
    id: "people",
    label: "Employment trouble or a whistleblowing",
    hold: "If it is a protected disclosure, the case includes the duty not to retaliate. Write the dates, not the gossip.",
  },
] as const;

const OUTER = [
  {
    id: "competitor",
    label: "A competitor move",
    hold: "The move, the right it may touch, and the evidence to hold before they announce it.",
  },
  {
    id: "regulator",
    label: "A regulator, a licence, or a duty to notify",
    hold: "The duty that may be engaged. Do not volunteer a theory in a draft report before the facts are fixed.",
  },
  {
    id: "counterparty",
    label: "A counterparty notice or a hostile letter",
    hold: "The clause, the clock, and the notice. The case starts from the contract, not from the tone of the letter.",
  },
  {
    id: "market",
    label: "A market or price shock",
    hold: "The assumption in the last board paper that no longer holds. Mark it before the next paper repeats it.",
  },
  {
    id: "claim",
    label: "A claim that has not been pleaded yet",
    hold: "The facts that would become the claim, and the defence that has to exist before a letter arrives.",
  },
] as const;

export function FormuLawDesk() {
  const [business, setBusiness] = useState("");
  const [sector, setSector] = useState("");
  const [activity, setActivity] = useState("");
  const [facts, setFacts] = useState("");
  const [inner, setInner] = useState<string[]>([]);
  const [outer, setOuter] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  function toggle(list: string[], id: string, set: (next: string[]) => void) {
    set(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  }

  const note = useMemo(() => {
    const innerHits = INNER.filter((item) => inner.includes(item.id));
    const outerHits = OUTER.filter((item) => outer.includes(item.id));
    const lines = [
      "FORMULAW",
      "PRE-REPORT CASE NOTE",
      "Built before a report exists. This is not that report, and it is not advice.",
      "",
      `Business: ${business || "[business]"}`,
      `Sector: ${sector || "[sector]"}`,
      `What it does: ${activity || "[activity]"}`,
      "",
      "INNER — INSIDE THE BUSINESS",
      ...(innerHits.length
        ? innerHits.flatMap((item) => [`- ${item.label}`, `  Hold: ${item.hold}`])
        : ["- None marked."]),
      "",
      "OUTER — THE MARKET AND THE OTHER SIDE",
      ...(outerHits.length
        ? outerHits.flatMap((item) => [`- ${item.label}`, `  Hold: ${item.hold}`])
        : ["- None marked."]),
      "",
      "THE CASE TO BUILD NOW",
      "1. Keep the facts in this note. Do not smooth them into a report.",
      "2. Preserve the documents named above before anyone edits the file.",
      "3. The position, if asked today: the matter is being held, not concluded.",
      "4. What stays out of any report until the facts are fixed: theories, blame, and numbers that have not been retied.",
      "5. Next step: a lawyer admitted in the right jurisdiction reads this before it becomes a letter.",
      "",
      "WHAT IS ALREADY KNOWN",
      facts.trim() || "[Nothing written yet.]",
      "",
      "Part of Gerber Enterprises · Intercity Law",
    ];
    return lines.join("\n");
  }, [activity, business, facts, inner, outer, sector]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-accent">FORMULAW · COVERAGE</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Before it is a report.</h1>
        <p className="mt-4 text-base text-muted">
          FormuLaw covers the business and warns of threats inside it and threats in the market.
          The note is the winning case, written before the matter reaches a report.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Business">
          <Input value={business} onChange={(event) => setBusiness(event.target.value)} />
        </Field>
        <Field label="Sector">
          <Input value={sector} onChange={(event) => setSector(event.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="What the business does">
            <Input value={activity} onChange={(event) => setActivity(event.target.value)} />
          </Field>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Threats
          kicker="INNER"
          title="Inside the business"
          items={INNER}
          selected={inner}
          onToggle={(id) => toggle(inner, id, setInner)}
        />
        <Threats
          kicker="OUTER"
          title="Market and the other side"
          items={OUTER}
          selected={outer}
          onToggle={(id) => toggle(outer, id, setOuter)}
        />
      </div>

      <Field label="What is already known" hint="Dates, names of documents, what has not been said in writing.">
        <Textarea value={facts} onChange={(event) => setFacts(event.target.value)} />
      </Field>

      <div className="flex flex-wrap gap-3">
        <Button type="button" variant="secondary" onClick={() => void copy()}>
          {copied ? "Copied" : "Copy the case"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => downloadText("formulaw-case.txt", note)}>
          Download
        </Button>
      </div>

      <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap border border-line bg-elevated p-4 font-sans text-sm text-ink">
        {note}
      </pre>
    </article>
  );
}

function Threats({
  kicker,
  title,
  items,
  selected,
  onToggle,
}: {
  kicker: string;
  title: string;
  items: readonly { id: string; label: string }[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <section>
      <p className="text-xs font-medium tracking-widest text-accent">{kicker}</p>
      <h2 className="mt-2 font-display text-2xl">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((item) => {
          const on = selected.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(item.id)}
                className={
                  on
                    ? "min-h-11 w-full border border-accent bg-paper px-3 py-3 text-left text-sm text-accent"
                    : "min-h-11 w-full border border-line bg-elevated px-3 py-3 text-left text-sm text-ink"
                }
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
