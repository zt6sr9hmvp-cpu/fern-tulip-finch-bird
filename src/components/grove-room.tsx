import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChamberCall, type CallPhase } from "@/lib/chamber-call";
import { decryptText, encryptText, importRoomKey, randomId, readKeyToken } from "@/lib/grove-crypto";
import { pollGrove, postGroveMessage, postGroveSignal } from "@/lib/grove.functions";

type Line = { id: number; mine: boolean; text: string; broken?: boolean };

const PHASE_LABEL: Record<CallPhase, string> = {
  requesting: "Asking for the microphone",
  waiting: "Waiting for the other desk",
  connecting: "Opening the direct connection",
  live: "Live",
  failed: "The call did not open",
};

export function GroveRoom({ roomId }: { roomId: string }) {
  const [keyState, setKeyState] = useState<"checking" | "ready" | "missing" | "bad">("checking");
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [others, setOthers] = useState(0);
  const [mode, setMode] = useState<"chat" | "voice" | "video" | null>(null);
  const [closed, setClosed] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [call, setCall] = useState<ChamberCall | null>(null);
  const [callTick, setCallTick] = useState(0);
  const afterMessage = useRef(0);
  const keyRef = useRef<CryptoKey | null>(null);
  const senderRef = useRef("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sender = sessionStorage.getItem(`grove-sender:${roomId}`);
    if (!sender) {
      sender = randomId(10);
      sessionStorage.setItem(`grove-sender:${roomId}`, sender);
    }
    senderRef.current = sender;
    const token = readKeyToken();
    if (!token) {
      setKeyState("missing");
      return;
    }
    let cancelled = false;
    void importRoomKey(token)
      .then((key) => {
        if (cancelled) return;
        keyRef.current = key;
        setKeyState("ready");
      })
      .catch(() => {
        if (!cancelled) setKeyState("bad");
      });
    return () => {
      cancelled = true;
    };
  }, [roomId]);

  useEffect(() => {
    if (keyState !== "ready") return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    async function pull() {
      const key = keyRef.current;
      if (!key || cancelled) return;
      try {
        const result = await pollGrove({
          data: {
            roomId,
            peerId: senderRef.current,
            afterMessage: afterMessage.current,
            afterSignal: 9_000_000_000,
          },
        });
        if (cancelled) return;
        if (!result.ok) {
          setClosed(result.error);
          return;
        }
        setMode(result.mode);
        setOthers(result.peers.filter((id) => id !== senderRef.current).length);
        if (result.messages.length) {
          const opened: Line[] = [];
          for (const message of result.messages) {
            afterMessage.current = Math.max(afterMessage.current, message.id);
            try {
              const raw = await decryptText(key, message.iv, message.body);
              const parsed = JSON.parse(raw) as { sender?: string; text?: string };
              opened.push({
                id: message.id,
                mine: parsed.sender === senderRef.current,
                text: String(parsed.text ?? ""),
              });
            } catch {
              opened.push({
                id: message.id,
                mine: false,
                text: "This message did not open with the key in the link.",
                broken: true,
              });
            }
          }
          setLines((current) => [...current, ...opened]);
        }
      } catch {
        if (!cancelled) setClosed("The chamber desk is not answering.");
      }
      if (!cancelled) timer = setTimeout(() => void pull(), 1500);
    }

    void pull();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [keyState, roomId]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [lines]);

  useEffect(() => {
    if (keyState !== "ready" || (mode !== "voice" && mode !== "video")) return;
    const instance = new ChamberCall({
      roomId,
      selfId: senderRef.current,
      video: mode === "video",
      onChange: () => setCallTick((tick) => tick + 1),
      poll: async (afterSignal) => {
        const result = await pollGrove({
          data: {
            roomId,
            peerId: senderRef.current,
            afterMessage: 9_000_000_000,
            afterSignal,
          },
        });
        if (!result.ok) return result;
        return { ok: true, peers: result.peers, signals: result.signals, messages: [] };
      },
      signal: async (to, kind, payload) => {
        await postGroveSignal({
          data: { roomId, from: senderRef.current, to, kind, payload },
        });
      },
    });
    setCall(instance);
    void instance.start();
    return () => instance.stop();
  }, [keyState, mode, roomId]);

  async function send() {
    const key = keyRef.current;
    const text = draft.trim();
    if (!key || !text || sending) return;
    setSending(true);
    try {
      const packed = JSON.stringify({ sender: senderRef.current, text });
      const sealed = await encryptText(key, packed);
      const posted = await postGroveMessage({ data: { roomId, ...sealed } });
      if (!posted.ok) {
        setClosed(posted.error);
        return;
      }
      setDraft("");
    } catch (cause) {
      setClosed(cause instanceof Error ? cause.message : "The message did not send.");
    } finally {
      setSending(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const phase = call?.phase;
  void callTick;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-accent">THE GROVE</p>
          <h1 className="mt-2 font-display text-4xl text-ink">Chamber</h1>
          <p className="mt-2 text-sm text-muted">
            {mode ? `${mode[0]?.toUpperCase()}${mode.slice(1)}` : "Locked"} ·{" "}
            {others === 0 ? "You are alone in here" : others === 1 ? "One other desk is here" : `${others} other desks are here`}
          </p>
        </div>
        <Button type="button" variant="secondary" onClick={() => void copyLink()} disabled={keyState !== "ready"}>
          {copied ? "Link copied" : "Copy full link"}
        </Button>
      </header>

      {keyState === "checking" ? <p className="text-sm text-muted">Opening the chamber.</p> : null}

      {keyState === "missing" || keyState === "bad" ? (
        <div className="border border-line bg-elevated p-5">
          <h2 className="font-display text-2xl">The key is not on this link</h2>
          <p className="mt-3 max-w-xl text-sm text-muted">
            {keyState === "bad"
              ? "The characters after # are not a chamber key."
              : "Open the full link, including everything after the #. That part is the key. It is not stored here, and a shortened link cannot be repaired."}
          </p>
          <Link to="/grove" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent">
            Open a new chamber
          </Link>
        </div>
      ) : null}

      {call && mode !== "chat" ? (
        <section className="border border-accent bg-paper p-4 text-ink">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs tracking-widest text-accent">{mode === "video" ? "VIDEO" : "VOICE"}</p>
              <p className="mt-1 font-display text-2xl">{phase ? PHASE_LABEL[phase] : "Starting"}</p>
              {call.reason ? <p className="mt-1 text-sm text-muted">{call.reason}</p> : null}
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => call.setMuted(!call.muted)}
              disabled={phase === "failed" || phase === "requesting"}
            >
              {call.muted ? "Unmute" : "Mute"}
            </Button>
          </div>
          <div className={mode === "video" ? "mt-4 grid gap-3 sm:grid-cols-2" : "mt-4"}>
            {mode === "video" ? (
              <video
                className="aspect-video w-full bg-black object-cover"
                autoPlay
                muted
                playsInline
                ref={(node) => {
                  if (node && call.localStream && node.srcObject !== call.localStream) {
                    node.srcObject = call.localStream;
                  }
                }}
              />
            ) : null}
            <video
              className={mode === "video" ? "aspect-video w-full bg-black object-cover" : "sr-only"}
              autoPlay
              playsInline
              ref={(node) => {
                if (node && node.srcObject !== call.remoteStream) node.srcObject = call.remoteStream;
              }}
            />
          </div>
          <p className="mt-3 text-xs text-muted">
            This call connects the two browsers directly. The other person can learn your network
            address from it. The text below does not travel that way.
          </p>
        </section>
      ) : null}

      {keyState === "ready" ? (
        <section className="flex min-h-80 flex-col border border-line bg-elevated">
          <div ref={scroller} className="flex max-h-[28rem] flex-1 flex-col gap-3 overflow-y-auto p-4">
            {lines.length === 0 ? (
              <p className="text-sm text-muted">
                Nothing readable yet. When you send, only ciphertext is kept. The other desk needs
                the full link.
              </p>
            ) : (
              lines.map((line) => (
                <p
                  key={line.id}
                  className={
                    line.mine
                      ? "max-w-[85%] self-end border border-accent bg-paper px-3 py-2 text-sm text-ink"
                      : "max-w-[85%] self-start border border-line bg-paper px-3 py-2 text-sm text-ink"
                  }
                >
                  <span className="mb-1 block text-xs tracking-wide opacity-70">
                    {line.mine ? "You" : "Other desk"}
                  </span>
                  {line.text}
                </p>
              ))
            )}
          </div>
          <form
            className="flex flex-col gap-3 border-t border-line p-4"
            onSubmit={(event) => {
              event.preventDefault();
              void send();
            }}
          >
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write to the other desk"
              maxLength={4000}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send();
                }
              }}
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted">{closed ?? "Enter sends. Shift Enter breaks a line."}</p>
              <Button type="submit" disabled={sending || !draft.trim()}>
                {sending ? "Sealing" : "Send"}
              </Button>
            </div>
          </form>
        </section>
      ) : null}
    </div>
  );
}
