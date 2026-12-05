import { defaultIceServers } from "@/lib/multiplayer";

export type CallPhase = "requesting" | "waiting" | "connecting" | "live" | "failed";

type Signal = { id: number; from: string; kind: string; payload: string };

type PollResult =
  | { ok: false; error: string }
  | { ok: true; peers: string[]; signals: Signal[]; messages: unknown[] };

export class ChamberCall {
  phase: CallPhase = "requesting";
  reason = "";
  muted = false;
  localStream: MediaStream | null = null;
  remoteStream = new MediaStream();
  private pc: RTCPeerConnection | null = null;
  private pendingIce: RTCIceCandidateInit[] = [];
  private offered = false;
  private afterSignal = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private closed = false;
  private otherId: string | null = null;

  constructor(
    private readonly opts: {
      roomId: string;
      selfId: string;
      video: boolean;
      poll: (afterSignal: number) => Promise<PollResult>;
      signal: (to: string, kind: "offer" | "answer" | "ice", payload: string) => Promise<void>;
      onChange: () => void;
    },
  ) {}

  async start() {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: this.opts.video,
      });
    } catch {
      this.phase = "failed";
      this.reason = "The browser did not share the microphone. Chat in this chamber still works.";
      this.opts.onChange();
      return;
    }
    this.phase = "waiting";
    this.opts.onChange();
    void this.tick();
  }

  stop() {
    this.closed = true;
    if (this.timer) clearTimeout(this.timer);
    this.pc?.close();
    this.localStream?.getTracks().forEach((track) => track.stop());
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    this.localStream?.getAudioTracks().forEach((track) => {
      track.enabled = !muted;
    });
    this.opts.onChange();
  }

  private async tick() {
    if (this.closed) return;
    try {
      const result = await this.opts.poll(this.afterSignal);
      if (result.ok) {
        const others = result.peers.filter((id) => id !== this.opts.selfId);
        if (!this.otherId && others[0]) {
          this.otherId = others[0];
          if (this.opts.selfId > this.otherId) void this.offerTo(this.otherId);
        }
        for (const signal of result.signals) {
          this.afterSignal = Math.max(this.afterSignal, signal.id);
          await this.takeSignal(signal);
        }
      }
    } catch {
      // The next tick retries. A single missed poll is not a failed call.
    }
    if (this.closed) return;
    const wait = this.phase === "live" ? 2000 : 900;
    this.timer = setTimeout(() => void this.tick(), wait);
  }

  private async offerTo(otherId: string) {
    if (this.offered || this.closed) return;
    this.offered = true;
    this.phase = "connecting";
    this.opts.onChange();
    const pc = this.ensurePc();
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    if (pc.localDescription) {
      await this.opts.signal(otherId, "offer", JSON.stringify(pc.localDescription));
    }
  }

  private ensurePc() {
    if (this.pc) return this.pc;
    const pc = new RTCPeerConnection({ iceServers: defaultIceServers() });
    this.pc = pc;
    this.localStream?.getTracks().forEach((track) => pc.addTrack(track, this.localStream as MediaStream));
    pc.ontrack = (event) => {
      const incoming = event.streams[0]?.getTracks() ?? [event.track];
      for (const track of incoming) {
        if (!this.remoteStream.getTracks().some((have) => have.id === track.id)) {
          this.remoteStream.addTrack(track);
        }
      }
      this.phase = "live";
      this.opts.onChange();
    };
    pc.onicecandidate = (event) => {
      if (!event.candidate || !this.otherId) return;
      void this.opts.signal(this.otherId, "ice", JSON.stringify(event.candidate.toJSON()));
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "connected") this.phase = "live";
      if (pc.connectionState === "failed") {
        this.phase = "failed";
        this.reason = "The direct connection did not open. Text in this chamber still works.";
      }
      this.opts.onChange();
    };
    return pc;
  }

  private async takeSignal(signal: Signal) {
    if (!this.otherId) this.otherId = signal.from;
    let payload: RTCSessionDescriptionInit | RTCIceCandidateInit;
    try {
      payload = JSON.parse(signal.payload) as RTCSessionDescriptionInit;
    } catch {
      return;
    }
    if (signal.kind === "offer") {
      const pc = this.ensurePc();
      this.phase = "connecting";
      this.opts.onChange();
      await pc.setRemoteDescription(payload as RTCSessionDescriptionInit);
      await this.flushIce();
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      if (pc.localDescription) {
        await this.opts.signal(signal.from, "answer", JSON.stringify(pc.localDescription));
      }
      return;
    }
    if (signal.kind === "answer" && this.pc) {
      await this.pc.setRemoteDescription(payload as RTCSessionDescriptionInit);
      await this.flushIce();
      return;
    }
    if (signal.kind === "ice") {
      const candidate = payload as RTCIceCandidateInit;
      if (this.pc?.remoteDescription) await this.pc.addIceCandidate(candidate);
      else this.pendingIce.push(candidate);
    }
  }

  private async flushIce() {
    if (!this.pc) return;
    const queued = this.pendingIce;
    this.pendingIce = [];
    for (const candidate of queued) {
      await this.pc.addIceCandidate(candidate);
    }
  }
}
