import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const POCKET_SCRIPT =
  "Hi officer. Why have you stopped my client? Can I start by taking your collar number before you continue? I am here to make sure the law is being followed, and that my client's rights are lived up to.";

const LOG_KEY = "intercity-pocket-log";

type StopLog = {
  at: string;
  collar: string;
  station: string;
  reason: string;
};

function loadLog(): StopLog[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    const parsed = raw ? (JSON.parse(raw) as StopLog[]) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
  } catch {
    return [];
  }
}

export function PocketDesk() {
  const [live, setLive] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [collar, setCollar] = useState("");
  const [station, setStation] = useState("");
  const [reason, setReason] = useState("");
  const [log, setLog] = useState<StopLog[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLog(loadLog());
  }, []);

  function speak() {
    setLive(true);
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(POCKET_SCRIPT);
    const voice =
      window.speechSynthesis.getVoices().find((item) => item.lang === "en-GB") ??
      window.speechSynthesis.getVoices().find((item) => item.lang.startsWith("en"));
    if (voice) utter.voice = voice;
    utter.lang = "en-GB";
    utter.rate = 0.92;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function saveStop() {
    const entry: StopLog = {
      at: new Date().toISOString(),
      collar: collar.trim(),
      station: station.trim(),
      reason: reason.trim(),
    };
    const next = [entry, ...loadLog()].slice(0, 20);
    localStorage.setItem(LOG_KEY, JSON.stringify(next));
    setLog(next);
    setSaved(true);
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-muted">02 · RIGHTS</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Lawyer in Pocket</h1>
        <p className="mt-4 text-base text-muted">
          If a client is stopped, press once. The line is spoken, and it stays on the screen so the
          officer can read it. Then take the collar number before the conversation goes any further.
        </p>
      </header>

      <Button type="button" size="lg" className="min-h-16 w-full text-lg sm:w-auto" onClick={speak}>
        {speaking ? "Speaking to the officer" : "Press — officer, why have you stopped my client"}
      </Button>

      <div className="grid gap-6 border border-line bg-elevated p-5 sm:grid-cols-2">
        <Field label="Collar number">
          <Input value={collar} onChange={(event) => setCollar(event.target.value)} autoComplete="off" />
        </Field>
        <Field label="Station">
          <Input value={station} onChange={(event) => setStation(event.target.value)} autoComplete="off" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Reason they gave">
            <Input value={reason} onChange={(event) => setReason(event.target.value)} autoComplete="off" />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="button" variant="secondary" onClick={saveStop}>
            {saved ? "Written on this device" : "Write this stop down"}
          </Button>
          <Link to="/products/$slug" params={{ slug: "witness-note" }} className="min-h-11 py-2 text-sm text-accent">
            Open a fuller witness note
          </Link>
        </div>
      </div>

      <section className="max-w-2xl text-sm text-muted">
        <h2 className="font-display text-2xl text-ink">What this does not decide</h2>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
          <li>It asks why the stop happened, and for the collar number. It does not tell anyone to struggle or to refuse a detail a statute actually requires.</li>
          <li>
            On a stop and search, PACE Code A expects the officer to give GOWISELY: grounds, object,
            warrant card if they are not in uniform, identity, station, entitlement to a record,
            the legal power, and that you are detained for the search.
          </li>
          <li>If the client is arrested, the right to free and private legal advice is in PACE section 58. Ask for it. Do not treat this page as that advice.</li>
        </ul>
      </section>

      {log.length ? (
        <section>
          <h2 className="font-display text-2xl">Stops on this device</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {log.map((entry) => (
              <li key={entry.at} className="py-3 text-sm">
                <p className="tabular-nums text-muted">{new Date(entry.at).toLocaleString("en-GB")}</p>
                <p className="text-ink">
                  Collar {entry.collar || "—"} · {entry.station || "Station not written"} ·{" "}
                  {entry.reason || "No reason written"}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {live ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper text-ink" role="dialog" aria-modal="true" aria-labelledby="officer-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-xs tracking-widest text-accent">INTERCITY LAW · FOR THE OFFICER</p>
            <button
              type="button"
              className="min-h-11 px-3 text-sm"
              onClick={() => {
                stopSpeaking();
                setLive(false);
              }}
            >
              Close
            </button>
          </div>
          <div className="flex flex-1 flex-col justify-center px-5 pb-8 sm:px-12">
            <p id="officer-line" className="max-w-3xl font-display text-3xl leading-tight sm:text-5xl">
              {POCKET_SCRIPT}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button type="button" variant="secondary" onClick={speak}>
                {speaking ? "Speaking" : "Speak it again"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="text-ink"
                onClick={stopSpeaking}
              >
                Stop the voice
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
