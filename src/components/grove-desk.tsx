import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createGroveRoom } from "@/lib/grove.functions";
import { createRoomKey, randomId } from "@/lib/grove-crypto";

const MODES = [
  {
    id: "chat" as const,
    title: "Chat",
    copy: "Text only. Encrypted before it reaches the desk. No direct connection, so it does not hand over your network address.",
  },
  {
    id: "voice" as const,
    title: "Voice",
    copy: "Spoken, peer to peer, plus the encrypted text thread. A call can reveal your network address to the other person.",
  },
  {
    id: "video" as const,
    title: "Video",
    copy: "Picture and voice, peer to peer, plus the encrypted text thread. Same address warning as voice.",
  },
];

export function GroveDesk() {
  const router = useRouter();
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("chat");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function openChamber() {
    setPending(true);
    setError(null);
    try {
      const room = await createGroveRoom({ data: { mode } });
      const { token } = await createRoomKey();
      const sender = randomId(10);
      sessionStorage.setItem(`grove-sender:${room.id}`, sender);
      sessionStorage.setItem(`grove-host:${room.id}`, "1");
      const href = router.buildLocation({
        to: "/grove/$roomId",
        params: { roomId: room.id },
        hash: `k=${token}`,
      }).href;
      window.location.assign(href);
    } catch (cause) {
      setPending(false);
      setError(cause instanceof Error ? cause.message : "The chamber did not open.");
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-accent">CHAMBERS · 01</p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">The Grove</h1>
        <p className="mt-4 text-base text-muted">
          A chamber for two desks. You get a link. The key sits after the # and is never sent to
          the server. Send the whole link, or the other person can enter and still not read a word.
        </p>
      </header>
      <div className="grid gap-px border border-line bg-line sm:grid-cols-3" role="radiogroup" aria-label="Chamber type">
        {MODES.map((item) => {
          const selected = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setMode(item.id)}
              className={
                selected
                  ? "border border-accent bg-paper px-4 py-5 text-left text-ink"
                  : "bg-elevated px-4 py-5 text-left text-ink"
              }
            >
              <span className="block font-display text-2xl">{item.title}</span>
              <span className={selected ? "mt-2 block text-sm text-accent" : "mt-2 block text-sm text-muted"}>
                {item.copy}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-col items-start gap-3">
        <Button type="button" size="lg" onClick={() => void openChamber()} disabled={pending}>
          {pending ? "Opening the chamber" : "Generate the link"}
        </Button>
        {error ? <p className="text-sm text-open">{error}</p> : null}
        <p className="max-w-xl text-xs text-muted">
          Chambers close after 24 hours. The desk stores ciphertext only. Voice and video are a
          direct connection between the two browsers: useful, and not private from the other person
          at the network layer.
        </p>
      </div>
    </div>
  );
}
