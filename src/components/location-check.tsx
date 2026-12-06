import { useState } from "react";
import { Button } from "@/components/ui/button";
import { inspectVisit } from "@/lib/visit.functions";
import { privacyOn, type VisitIntel } from "@/lib/visit-intel";
import { haversineKm, isPublicIp } from "@/lib/utils";
import { defaultIceServers } from "@/lib/multiplayer";

type Gps = { latitude: number; longitude: number } | null;

type Verdict = "masked" | "leaking" | "exposed" | "unknown";

type CheckState = {
  status: "idle" | "checking" | "ready";
  intel: VisitIntel | null;
  serverIp: string | null;
  serverNote: string | null;
  browserNote: string | null;
  webrtcPublic: string[];
  webrtcPrivate: string[];
  gps: Gps;
  gpsError: string | null;
  comparing: boolean;
};

const INITIAL: CheckState = {
  status: "idle",
  intel: null,
  serverIp: null,
  serverNote: null,
  browserNote: null,
  webrtcPublic: [],
  webrtcPrivate: [],
  gps: null,
  gpsError: null,
  comparing: false,
};

function candidateIps(timeoutMs: number) {
  return new Promise<string[]>((resolve) => {
    let pc: RTCPeerConnection;
    try {
      pc = new RTCPeerConnection({ iceServers: defaultIceServers() });
    } catch {
      resolve([]);
      return;
    }
    const found = new Set<string>();
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        pc.close();
      } catch {
        // already closed
      }
      resolve([...found]);
    };
    const timer = window.setTimeout(finish, timeoutMs);
    pc.onicecandidate = (event) => {
      if (!event.candidate) {
        window.clearTimeout(timer);
        finish();
        return;
      }
      const ip = event.candidate.candidate.split(" ")[4];
      if (ip && ip !== "0.0.0.0") found.add(ip.replace(/^\[|\]$/g, ""));
    };
    try {
      pc.createDataChannel("check");
      void pc
        .createOffer()
        .then((offer) => pc.setLocalDescription(offer))
        .catch(() => finish());
    } catch {
      finish();
    }
  });
}

function verdictOf(state: CheckState): {
  kind: Verdict;
  status: string;
  title: string;
  body: string;
} {
  const intel = state.intel;
  if (!intel) {
    return {
      kind: "unknown",
      status: "Unreadable",
      title: "No public position came back",
      body: state.serverNote ?? "The lookup did not return a city. Nothing was stored.",
    };
  }
  const privacy = privacyOn(intel);
  const leakIps = state.webrtcPublic.filter((ip) => ip !== intel.ip);
  const gpsFar = state.gps == null ? null : haversineKm(state.gps, intel) > 80;
  const place = [intel.city, intel.region, intel.country].filter(Boolean).join(", ");

  if (leakIps.length > 0) {
    return {
      kind: "leaking",
      status: "Leak — a real position is showing",
      title: "A second public address is visible",
      body: privacy
        ? `A privacy network is flagged, but another public address is also visible (${leakIps[0]}). That is a leak. The exit on record is ${place || "unspecified"}.`
        : `Another public address is visible (${leakIps[0]}), besides ${intel.ip}. Treat both as revealed.`,
    };
  }
  if (privacy && gpsFar === false) {
    return {
      kind: "leaking",
      status: "The device matches the network — position revealed",
      title: "The device sits on the network position",
      body: `A privacy flag is on, but the device position matches ${place || "the exit"}. The tunnel is not hiding a different place.`,
    };
  }
  if (privacy) {
    return {
      kind: "masked",
      status: "VPN holding — real position is not this address",
      title: "The privacy network is holding",
      body: gpsFar
        ? `The network position is ${place}. The device is elsewhere, and no second public address leaked. The exit is not your real position.`
        : `The network position is ${place}. That is the exit, not a confirmed real position. No second public address leaked. Compare the device if you want to be sure.`,
    };
  }
  if (intel.hosting && gpsFar) {
    return {
      kind: "masked",
      status: "Datacenter address — device is somewhere else",
      title: "A datacenter address is in front",
      body: `The lookup did not name a VPN, but the address is a hosting network and the device is far from ${place}. Treat the network position as an exit.`,
    };
  }
  if (intel.hosting) {
    return {
      kind: "exposed",
      status: "Hosting network — position not confirmed as home",
      title: "A datacenter is presenting this visit",
      body: `${place || "This address"} belongs to a hosting network${intel.isp ? ` (${intel.isp})` : ""}. No household privacy flag, and no second public address. If you are not in that building, something in front of you is showing this place.`,
    };
  }
  return {
    kind: "exposed",
    status: "Open — real network position revealed",
    title: "Real network position is visible",
    body: `No privacy network was flagged. ${place || "This address"} is what this visit is presenting. Treat it as revealed.`,
  };
}

export function LocationCheck({
  onContinue,
  continueLabel = "Continue to the homepage",
}: {
  onContinue?: (note: string) => void;
  continueLabel?: string;
}) {
  const [state, setState] = useState<CheckState>(INITIAL);

  async function runCheck() {
    setState((current) => ({ ...current, status: "checking" }));
    const addresses = await candidateIps(3500);
    const webrtcPublic = addresses.filter((ip) => isPublicIp(ip));
    const webrtcPrivate = addresses.filter((ip) => !isPublicIp(ip) && !ip.endsWith(".local"));
    const server = await inspectVisit({
      data: { hintedIps: webrtcPublic.slice(0, 4), lookup: true },
    }).catch(() => null);
    setState({
      status: "ready",
      intel: server?.intel ?? null,
      serverIp: server?.observedIp ?? null,
      serverNote: server?.note ?? null,
      browserNote: null,
      webrtcPublic,
      webrtcPrivate,
      gps: null,
      gpsError: null,
      comparing: false,
    });
  }

  function compareDevice() {
    if (!navigator.geolocation) {
      setState((current) => ({ ...current, gpsError: "This browser has no device position." }));
      return;
    }
    setState((current) => ({ ...current, comparing: true, gpsError: null }));
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState((current) => ({
          ...current,
          comparing: false,
          gps: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        }));
      },
      () => {
        setState((current) => ({
          ...current,
          comparing: false,
          gpsError: "Device position was refused. The network check still stands.",
        }));
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
    );
  }

  const verdict = verdictOf(state);
  const intel = state.intel;

  return (
    <section
      className="rise border border-line bg-elevated p-5 sm:p-8"
      aria-labelledby="visit-check"
    >
      <p className="text-xs font-medium tracking-widest text-muted">VISITOR CHECK</p>
      <h1 id="visit-check" className="mt-3 max-w-xl font-display text-4xl text-ink sm:text-5xl">
        {state.status === "idle"
          ? "Your privacy, your choice"
          : state.status === "checking"
            ? "Reading the network in front of this visit"
            : verdict.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base text-muted">
        {state.status === "idle"
          ? "You can continue without a network check. If you choose to run it, your IP address is sent to ipwho.is and third-party STUN servers to estimate your network position and check WebRTC exposure."
          : state.status === "checking"
            ? "Looking up the address your browser presents, the address this site was given, and whether WebRTC is showing a second one."
            : verdict.body}
      </p>
      {state.status === "ready" ? (
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-ink">
          <span
            className={
              verdict.kind === "masked"
                ? "size-2 rounded-full bg-hold"
                : verdict.kind === "unknown"
                  ? "size-2 rounded-full bg-muted"
                  : "size-2 rounded-full bg-open"
            }
            aria-hidden="true"
          />
          {verdict.status}
        </p>
      ) : null}

      {state.status !== "idle" ? (
        <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
          <Fact label="City" value={intel?.city || "—"} />
          <Fact label="Region" value={intel?.region || "—"} />
          <Fact label="Country" value={intel?.country || "—"} />
          <Fact
            label="Coordinates"
            value={intel ? `${intel.latitude.toFixed(2)}, ${intel.longitude.toFixed(2)}` : "—"}
          />
          <Fact label="Network" value={intel?.isp || "—"} />
          <Fact label="Presented address" value={intel?.ip || "—"} />
          <Fact label="Address this site was given" value={state.serverIp || "None public"} />
          <Fact
            label="Privacy flags"
            value={
              intel
                ? [
                    intel.vpn ? "VPN" : null,
                    intel.proxy ? "Proxy" : null,
                    intel.tor ? "Tor" : null,
                    intel.hosting ? "Hosting" : null,
                    !privacyOn(intel) && !intel.hosting ? "None" : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")
                : "—"
            }
          />
          <Fact
            label="WebRTC public"
            value={
              state.status === "checking"
                ? "Checking"
                : state.webrtcPublic.join(", ") || "No second public address"
            }
          />
          <Fact
            label="WebRTC local"
            value={
              state.status === "checking"
                ? "Checking"
                : state.webrtcPrivate.length
                  ? state.webrtcPrivate.join(", ")
                  : "No private address exposed"
            }
          />
        </dl>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {state.status === "idle" ? (
            <Button type="button" onClick={() => void runCheck()} variant="secondary">
              Run optional network check
            </Button>
          ) : state.status === "ready" ? (
            <Button
              type="button"
              onClick={compareDevice}
              disabled={state.comparing}
              variant="secondary"
            >
              {state.comparing ? "Asking the device" : "Compare device position"}
            </Button>
          ) : null}
          {onContinue ? (
            <Button
              type="button"
              size="lg"
              onClick={() =>
                onContinue(state.status === "idle" ? "Network check skipped" : verdict.status)
              }
              disabled={state.status === "checking"}
            >
              {continueLabel}
            </Button>
          ) : null}
        </div>
        {state.status === "ready" ? (
          <p className="text-sm text-muted">
            {state.gps
              ? `Device ${state.gps.latitude.toFixed(2)}, ${state.gps.longitude.toFixed(2)}${
                  intel
                    ? ` · ${Math.round(haversineKm(state.gps, intel))} km from the network position`
                    : ""
                }. Not stored.`
              : (state.gpsError ?? "Optional. Used once, on this page, then dropped.")}
          </p>
        ) : null}
      </div>
      {state.serverNote && state.status === "ready" ? (
        <p className="mt-4 text-xs text-muted">{state.serverNote}</p>
      ) : null}
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-elevated px-4 py-3">
      <dt className="text-xs tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 break-all font-medium tabular-nums text-ink">{value}</dd>
    </div>
  );
}
