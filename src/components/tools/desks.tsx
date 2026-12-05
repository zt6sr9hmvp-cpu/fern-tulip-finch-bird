import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { downloadText } from "@/lib/utils";

function money(value: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }
  return { copied, copy };
}

function DocActions({ filename, text }: { filename: string; text: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <div className="flex flex-wrap gap-3">
      <Button type="button" variant="secondary" onClick={() => void copy()}>
        {copied ? "Copied" : "Copy"}
      </Button>
      <Button type="button" variant="secondary" onClick={() => downloadText(filename, text)}>
        Download
      </Button>
    </div>
  );
}

function Paper({ text }: { text: string }) {
  return (
    <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap border border-line bg-paper p-4 font-sans text-sm text-ink">
      {text}
    </pre>
  );
}

export function LatePaymentDesk() {
  const [amount, setAmount] = useState("12500");
  const [due, setDue] = useState("2026-10-01");
  const [paid, setPaid] = useState("2026-12-04");
  const [bank, setBank] = useState("4");

  const result = useMemo(() => {
    const principal = Number(amount);
    const rate = Number(bank);
    const start = new Date(due);
    const end = new Date(paid);
    const days = Math.round((end.getTime() - start.getTime()) / 86_400_000);
    if (!Number.isFinite(principal) || principal <= 0 || !Number.isFinite(rate) || Number.isNaN(days)) {
      return null;
    }
    const compensation = principal < 1000 ? 40 : principal < 10000 ? 70 : 100;
    const statutory = rate + 8;
    const interest = days > 0 ? principal * (statutory / 100) * (days / 365) : 0;
    return { days: Math.max(days, 0), compensation, statutory, interest, total: principal + interest + (days > 0 ? compensation : 0) };
  }, [amount, bank, due, paid]);

  return (
    <Tool
      kicker="03 · FINANCE"
      title="Late Payment Desk"
      lede="Statutory interest on a business-to-business debt, plus the fixed compensation in section 5A. Simple interest, actual days over 365. Confirm the Bank Rate. This is not a claim form."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Debt" hint="Pounds, the unpaid principal.">
          <Input inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </Field>
        <Field label="Bank Rate %" hint="The official dealing rate. The Act adds 8 points.">
          <Input inputMode="decimal" value={bank} onChange={(event) => setBank(event.target.value)} />
        </Field>
        <Field label="Due date">
          <Input type="date" value={due} onChange={(event) => setDue(event.target.value)} />
        </Field>
        <Field label="Paid or today">
          <Input type="date" value={paid} onChange={(event) => setPaid(event.target.value)} />
        </Field>
      </div>
      {result ? (
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          <Stat label="Days late" value={String(result.days)} />
          <Stat label="Rate applied" value={`${result.statutory.toFixed(2)}%`} />
          <Stat label="Interest" value={money(result.interest)} />
          <Stat label="Fixed compensation" value={result.days > 0 ? money(result.compensation) : money(0)} />
          <Stat label="Principal plus both" value={money(result.total)} />
          <Stat label="Compensation band" value={result.compensation === 40 ? "Under £1,000" : result.compensation === 70 ? "£1,000 to £9,999.99" : "£10,000 or more"} />
        </dl>
      ) : (
        <p className="text-sm text-muted">Enter a debt and two real dates.</p>
      )}
    </Tool>
  );
}

export function MutualNda() {
  const [a, setA] = useState("North Line Ltd");
  const [b, setB] = useState("Harbour & Co Ltd");
  const [purpose, setPurpose] = useState("Discussing a possible supply contract");
  const [years, setYears] = useState("2");
  const [date, setDate] = useState("2026-12-04");
  const text = useMemo(() => {
    const term = Number(years) || 2;
    return [
      "MUTUAL CONFIDENTIALITY AGREEMENT",
      "",
      `Date: ${date || "[date]"}`,
      `Party A: ${a || "[Party A]"}`,
      `Party B: ${b || "[Party B]"}`,
      "",
      "1. Purpose",
      `The parties wish to share information for this purpose only: ${purpose || "[purpose]"}.`,
      "",
      "2. Confidential information",
      "Confidential information means information in any form that one party discloses to the other in connection with the purpose, and that is marked confidential or that a reasonable person would treat as confidential. It does not include information that the receiving party can show is public through no fault of theirs, already lawfully known to them, independently developed without use of the information, or required to be disclosed by law or a court. Where disclosure is required, they give notice first if the law allows it.",
      "",
      "3. Use and care",
      "Each party will use the other's confidential information only for the purpose, keep it with at least reasonable care, and disclose it only to people who need it for the purpose and are bound by duties no weaker than these.",
      "",
      "4. Term",
      `These duties last for ${term} year${term === 1 ? "" : "s"} from the date above, and survive in respect of information that remains confidential at the end of that period for a further year. On written request, each party returns or deletes the other's confidential information, except for one copy a professional adviser must keep.`,
      "",
      "5. No licence",
      "No intellectual property is assigned or licensed by this agreement. Neither party is obliged to proceed with any transaction.",
      "",
      "6. Law",
      "This agreement is governed by the law of England and Wales. The courts of England and Wales have exclusive jurisdiction.",
      "",
      "Signed for Party A",
      "Name:",
      "Signature:",
      "Date:",
      "",
      "Signed for Party B",
      "Name:",
      "Signature:",
      "Date:",
      "",
      "Template only. Not advice. Have it read before anyone signs.",
    ].join("\n");
  }, [a, b, purpose, years, date]);

  return (
    <Tool
      kicker="04 · CONTRACTS"
      title="Mutual NDA"
      lede="A short mutual form. It is a starting draft for England and Wales, not a document that has been settled for these two parties."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Party A">
          <Input value={a} onChange={(event) => setA(event.target.value)} />
        </Field>
        <Field label="Party B">
          <Input value={b} onChange={(event) => setB(event.target.value)} />
        </Field>
        <Field label="Date">
          <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <Field label="Term in years">
          <Input inputMode="numeric" value={years} onChange={(event) => setYears(event.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Purpose">
            <Input value={purpose} onChange={(event) => setPurpose(event.target.value)} />
          </Field>
        </div>
      </div>
      <DocActions filename="mutual-nda.txt" text={text} />
      <Paper text={text} />
    </Tool>
  );
}

export function TermSheetDesk() {
  const [company, setCompany] = useState("Intercity Example Ltd");
  const [investor, setInvestor] = useState("Example Capital LLP");
  const [round, setRound] = useState("Seed");
  const [premoney, setPremoney] = useState("4000000");
  const [investment, setInvestment] = useState("1000000");
  const [pool, setPool] = useState("10");
  const numbers = useMemo(() => {
    const pre = Number(premoney);
    const moneyIn = Number(investment);
    const poolPct = Number(pool);
    if (pre <= 0 || moneyIn <= 0 || poolPct < 0 || poolPct >= 100) return null;
    const post = pre + moneyIn;
    const investorPct = (moneyIn / post) * 100;
    const founderPct = 100 - investorPct - poolPct;
    return { post, investorPct, founderPct, poolPct };
  }, [premoney, investment, pool]);

  const text = numbers
    ? [
        "EQUITY TERM SHEET — NON-BINDING OUTLINE EXCEPT FOR ANY EXCLUSIVITY YOU LATER ADD",
        "",
        `Company: ${company}`,
        `Investor: ${investor}`,
        `Round: ${round}`,
        `Pre-money valuation (assumed fully diluted before this money): ${money(Number(premoney))}`,
        `New money: ${money(Number(investment))}`,
        `Post-money: ${money(numbers.post)}`,
        `Investor ownership after the round: ${numbers.investorPct.toFixed(2)}%`,
        `Option pool (taken from the founder side, not from the investor): ${numbers.poolPct.toFixed(2)}%`,
        `Founders and existing holders, illustratively: ${numbers.founderPct.toFixed(2)}%`,
        "Liquidation preference: 1x non-participating, unless the long-form documents say otherwise.",
        "This page does not create an obligation to invest.",
        "",
        numbers.founderPct < 0
          ? "The pool is larger than the founder remainder. Reduce the pool or the picture is impossible."
          : "Figures assume the pool comes out of the pre-money holders.",
      ].join("\n")
    : "Enter a pre-money, an investment, and a pool under 100.";

  return (
    <Tool
      kicker="05 · FINANCE"
      title="Term Sheet Desk"
      lede="Price, pool, and the three percentages after a simple priced round. No option shuffle beyond the assumption written under the figures."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company">
          <Input value={company} onChange={(event) => setCompany(event.target.value)} />
        </Field>
        <Field label="Investor">
          <Input value={investor} onChange={(event) => setInvestor(event.target.value)} />
        </Field>
        <Field label="Round">
          <Input value={round} onChange={(event) => setRound(event.target.value)} />
        </Field>
        <Field label="Pre-money £">
          <Input inputMode="decimal" value={premoney} onChange={(event) => setPremoney(event.target.value)} />
        </Field>
        <Field label="New money £">
          <Input inputMode="decimal" value={investment} onChange={(event) => setInvestment(event.target.value)} />
        </Field>
        <Field label="Option pool % of post-money">
          <Input inputMode="decimal" value={pool} onChange={(event) => setPool(event.target.value)} />
        </Field>
      </div>
      <DocActions filename="term-sheet.txt" text={text} />
      <Paper text={text} />
    </Tool>
  );
}

export function LetterBeforeAction() {
  const [creditor, setCreditor] = useState("");
  const [debtor, setDebtor] = useState("");
  const [sum, setSum] = useState("");
  const [invoices, setInvoices] = useState("");
  const [days, setDays] = useState("14");
  const [today, setToday] = useState("—");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-GB"));
  }, []);
  const text = useMemo(() => {
    return [
      "LETTER BEFORE ACTION",
      "",
      `From: ${creditor || "[creditor]"}`,
      `To: ${debtor || "[debtor]"}`,
      `Date: ${today}`,
      "",
      "We act in this letter for ourselves.",
      "",
      `The sum due is £${sum || "[sum]"}.`,
      `It arises from these invoices or agreements: ${invoices || "[references]"}.`,
      "",
      `Please pay that sum within ${Number(days) || 14} days of this letter. If you dispute any part of it, say so in writing in the same time, with the documents you rely on.`,
      "",
      "If this is a qualifying commercial debt, we also reserve statutory interest under the Late Payment of Commercial Debts (Interest) Act 1998 and the fixed compensation that goes with it.",
      "",
      "If you do not pay or explain, we will consider issuing proceedings in the courts of England and Wales without further notice. That can add court fees and costs. This letter is not those proceedings.",
      "",
      creditor || "[creditor]",
    ].join("\n");
  }, [creditor, debtor, sum, invoices, days, today]);

  return (
    <Tool
      kicker="06 · DISPUTES"
      title="Letter Before Action"
      lede="A plain commercial debt letter. It is not a court form, and it is not the pre-action protocol for debt claims against an individual."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Creditor">
          <Input value={creditor} onChange={(event) => setCreditor(event.target.value)} />
        </Field>
        <Field label="Debtor">
          <Input value={debtor} onChange={(event) => setDebtor(event.target.value)} />
        </Field>
        <Field label="Sum due £">
          <Input inputMode="decimal" value={sum} onChange={(event) => setSum(event.target.value)} />
        </Field>
        <Field label="Days to pay">
          <Input inputMode="numeric" value={days} onChange={(event) => setDays(event.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Invoices or contract">
            <Textarea value={invoices} onChange={(event) => setInvoices(event.target.value)} />
          </Field>
        </div>
      </div>
      <DocActions filename="letter-before-action.txt" text={text} />
      <Paper text={text} />
    </Tool>
  );
}

export function ShareOptionSketch() {
  const [outstanding, setOutstanding] = useState("1000000");
  const [options, setOptions] = useState("50000");
  const [strike, setStrike] = useState("1");
  const [exitValue, setExitValue] = useState("20000000");
  const result = useMemo(() => {
    const shares = Number(outstanding);
    const grant = Number(options);
    const price = Number(strike);
    const exit = Number(exitValue);
    if (shares <= 0 || grant < 0 || price < 0 || exit < 0) return null;
    const diluted = shares + grant;
    const percent = grant / diluted;
    const gross = exit * percent;
    const cost = price * grant;
    return { diluted, percent, gross, cost, net: Math.max(0, gross - cost) };
  }, [outstanding, options, strike, exitValue]);

  return (
    <Tool
      kicker="07 · FINANCE"
      title="Share Option Sketch"
      lede="One class of ordinary equity, no preference stack, no tax. EMI and unapproved options are taxed differently. This does not tell you which you have."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Shares already out" hint="Before this grant.">
          <Input inputMode="decimal" value={outstanding} onChange={(event) => setOutstanding(event.target.value)} />
        </Field>
        <Field label="New options">
          <Input inputMode="decimal" value={options} onChange={(event) => setOptions(event.target.value)} />
        </Field>
        <Field label="Strike £ per share">
          <Input inputMode="decimal" value={strike} onChange={(event) => setStrike(event.target.value)} />
        </Field>
        <Field label="Exit equity value £">
          <Input inputMode="decimal" value={exitValue} onChange={(event) => setExitValue(event.target.value)} />
        </Field>
      </div>
      {result ? (
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          <Stat label="Fully diluted shares" value={result.diluted.toLocaleString("en-GB")} />
          <Stat label="Grant as a percent" value={`${(result.percent * 100).toFixed(2)}%`} />
          <Stat label="Gross at exit" value={money(result.gross)} />
          <Stat label="Cost to exercise" value={money(result.cost)} />
          <Stat label="Illustrative proceeds" value={money(result.net)} />
          <Stat label="Tax" value="Not calculated" />
        </dl>
      ) : (
        <p className="text-sm text-muted">The share count has to be above zero.</p>
      )}
    </Tool>
  );
}

type Note = { id: string; at: string; place: string; text: string };
const NOTES_KEY = "intercity-witness-notes";

export function WitnessNote() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [place, setPlace] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      const parsed = raw ? (JSON.parse(raw) as Note[]) : [];
      if (Array.isArray(parsed)) setNotes(parsed);
    } catch {
      setNotes([]);
    }
  }, []);

  function add() {
    if (!text.trim()) return;
    const next = [
      { id: crypto.randomUUID(), at: new Date().toISOString(), place: place.trim(), text: text.trim() },
      ...notes,
    ];
    localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    setNotes(next);
    setText("");
  }

  const exportText = notes
    .map(
      (note) =>
        `${new Date(note.at).toLocaleString("en-GB")}\nPlace: ${note.place || "—"}\n${note.text}`,
    )
    .join("\n\n---\n\n");

  return (
    <Tool
      kicker="08 · RIGHTS"
      title="Witness Note"
      lede="Write it while you remember it. The time is taken from this device. The notes stay in this browser. They are not a witness statement under the Civil Procedure Rules until a lawyer makes them one."
    >
      <Field label="Place">
        <Input value={place} onChange={(event) => setPlace(event.target.value)} placeholder="Street, station, room" />
      </Field>
      <Field label="What happened">
        <Textarea value={text} onChange={(event) => setText(event.target.value)} />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={add} disabled={!text.trim()}>
          Add the note
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={!notes.length}
          onClick={() => downloadText("witness-notes.txt", exportText)}
        >
          Download all
        </Button>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {notes.length === 0 ? (
          <li className="py-4 text-sm text-muted">No notes on this device yet.</li>
        ) : (
          notes.map((note) => (
            <li key={note.id} className="py-4">
              <p className="text-xs tabular-nums text-muted">{new Date(note.at).toLocaleString("en-GB")}</p>
              <p className="text-sm text-ink">{note.place || "Place not written"}</p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-ink">{note.text}</p>
            </li>
          ))
        )}
      </ul>
    </Tool>
  );
}

export function SettlementRange() {
  const [claim, setClaim] = useState("80000");
  const [probability, setProbability] = useState("60");
  const [ownCosts, setOwnCosts] = useState("25000");
  const [adverse, setAdverse] = useState("30000");
  const [offer, setOffer] = useState("40000");
  const result = useMemo(() => {
    const c = Number(claim);
    const p = Number(probability) / 100;
    const own = Number(ownCosts);
    const bad = Number(adverse);
    const table = Number(offer);
    if (![c, p, own, bad, table].every(Number.isFinite) || p < 0 || p > 1) return null;
    const expected = p * c - own - (1 - p) * bad;
    return { expected, gap: table - expected };
  }, [claim, probability, ownCosts, adverse, offer]);

  return (
    <Tool
      kicker="09 · DISPUTES"
      title="Settlement Range"
      lede="Expected value of going on, against the offer. Your costs are treated as spent either way. Adverse costs land only if you lose. No interest, no Part 36 uplift, no emotion."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Claim value if you win £">
          <Input inputMode="decimal" value={claim} onChange={(event) => setClaim(event.target.value)} />
        </Field>
        <Field label="Chance of winning %">
          <Input inputMode="decimal" value={probability} onChange={(event) => setProbability(event.target.value)} />
        </Field>
        <Field label="Your costs to the end £">
          <Input inputMode="decimal" value={ownCosts} onChange={(event) => setOwnCosts(event.target.value)} />
        </Field>
        <Field label="Adverse costs if you lose £">
          <Input inputMode="decimal" value={adverse} onChange={(event) => setAdverse(event.target.value)} />
        </Field>
        <Field label="Offer on the table £">
          <Input inputMode="decimal" value={offer} onChange={(event) => setOffer(event.target.value)} />
        </Field>
      </div>
      {result ? (
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          <Stat label="Expected if you fight" value={money(result.expected)} />
          <Stat label="Offer" value={money(Number(offer))} />
          <Stat
            label="Offer versus fight"
            value={
              result.gap >= 0
                ? `${money(result.gap)} better to take, on these numbers`
                : `${money(Math.abs(result.gap))} better to fight, on these numbers`
            }
          />
        </dl>
      ) : (
        <p className="text-sm text-muted">Chance of winning has to sit between 0 and 100.</p>
      )}
    </Tool>
  );
}

const DUTIES = [
  {
    id: "171",
    title: "Section 171 — act within powers",
    body: "Follow the constitution, and use powers for the purpose they were given. A proper motive does not repair an act the articles do not allow.",
  },
  {
    id: "172",
    title: "Section 172 — promote the success of the company",
    body: "Act in good faith in the way you consider most likely to promote the success of the company for the benefit of the members as a whole. Have regard to the long-term consequences, employees, relationships, the community and environment, reputation, and fairness between members. Where creditors' interests are paramount, the duty shifts toward them.",
  },
  {
    id: "173",
    title: "Section 173 — independent judgment",
    body: "Exercise your own judgment. You may rely on advice. You may not hand the decision to someone else unless the constitution or a proper agreement allows it.",
  },
  {
    id: "174",
    title: "Section 174 — care, skill and diligence",
    body: "The care a reasonably diligent person would take, with both the knowledge reasonably expected of a director in your role and the knowledge you actually have.",
  },
  {
    id: "175",
    title: "Section 175 — conflicts of interest",
    body: "Avoid a situation in which you have, or can have, a direct or indirect interest that conflicts, or possibly may conflict, with the interests of the company. Situational conflicts. Authorisation has its own rules. A conflict of a transaction or arrangement is dealt with under 177, not this section.",
  },
  {
    id: "176",
    title: "Section 176 — third party benefits",
    body: "Do not accept a benefit from a third party given because you are a director or because you do (or do not do) something as a director. The section itself sets out when this does not apply.",
  },
  {
    id: "177",
    title: "Section 177 — declare an interest in a proposed transaction",
    body: "If you are in any way, directly or indirectly, interested in a proposed transaction or arrangement with the company, you must declare the nature and extent of that interest to the other directors before the company enters into it.",
  },
];

export function DirectorDuties() {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const [decision, setDecision] = useState("");

  function toggle(id: string) {
    setTicked((current) => ({ ...current, [id]: !current[id] }));
  }

  const text = [
    "BOARD NOTE — DIRECTOR DUTIES CHECK",
    `Decision: ${decision || "[not described]"}`,
    `Time: ${new Date().toLocaleString("en-GB")}`,
    "",
    ...DUTIES.map((duty) => `${ticked[duty.id] ? "[x]" : "[ ]"} ${duty.title}`),
    "",
    "A tick is a reminder that the point was considered. It is not evidence that the duty was met.",
  ].join("\n");

  return (
    <Tool
      kicker="10 · COMPANIES"
      title="Director Duties"
      lede="Companies Act 2006, sections 171 to 177, short enough to read before a decision. The note you export records what was ticked, not that the duty was discharged."
    >
      <Field label="Decision in front of the board">
        <Input value={decision} onChange={(event) => setDecision(event.target.value)} />
      </Field>
      <ul className="flex flex-col gap-3">
        {DUTIES.map((duty) => (
          <li key={duty.id} className="border border-line bg-elevated p-4">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 size-5 accent-accent"
                checked={Boolean(ticked[duty.id])}
                onChange={() => toggle(duty.id)}
              />
              <span>
                <span className="block font-medium text-ink">{duty.title}</span>
                <span className="mt-1 block text-sm text-muted">{duty.body}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <DocActions filename="director-duties-note.txt" text={text} />
    </Tool>
  );
}

function Tool({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-6">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-muted">{kicker}</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{title}</h1>
        <p className="mt-4 text-base text-muted">{lede}</p>
      </header>
      {children}
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-elevated px-4 py-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-medium tabular-nums text-ink">{value}</dd>
    </div>
  );
}
