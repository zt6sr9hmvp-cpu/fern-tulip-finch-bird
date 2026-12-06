import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { isPublicIp } from "@/lib/utils";
import { normalizeIntel, type VisitIntel } from "@/lib/visit-intel";

export type VisitReport = {
  observedIp: string | null;
  intel: VisitIntel | null;
  note: string | null;
};

const inputSchema = z.object({
  hintedIps: z.array(z.string().max(80)).max(8),
  // The third-party position lookup (ipwho.is) only runs when the visitor opts in.
  lookup: z.boolean().default(false),
});

function headerIps(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return [
    request.headers.get("cf-connecting-ip"),
    request.headers.get("x-real-ip"),
    ...forwarded.split(","),
  ]
    .map((value) => value?.trim() ?? "")
    .filter(Boolean);
}

async function lookupIp(ip: string): Promise<VisitIntel | null> {
  const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
    signal: AbortSignal.timeout(6000),
    headers: { accept: "application/json" },
  });
  if (!response.ok) return null;
  const data = (await response.json()) as Record<string, unknown>;
  if (data.success === false) return null;
  return normalizeIntel(data, ip);
}

export const inspectVisit = createServerFn({ method: "POST" })
  .validator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }): Promise<VisitReport> => {
    let observedIp: string | null = null;
    let privateSeen = false;
    try {
      const request = getRequest();
      const ips = headerIps(request);
      privateSeen = ips.length > 0;
      observedIp = ips.find((ip) => isPublicIp(ip)) ?? null;
    } catch {
      observedIp = null;
    }
    const hinted = data.hintedIps.filter((ip) => isPublicIp(ip));
    const primary = observedIp ?? hinted[0] ?? null;
    if (!data.lookup) {
      return {
        observedIp,
        intel: null,
        note: "Position lookup is off. No address was sent to a third party.",
      };
    }
    if (!primary) {
      return {
        observedIp: null,
        intel: null,
        note: privateSeen
          ? "The address this site was given is private, and no public address appeared."
          : "No public address was attached to this visit.",
      };
    }
    try {
      const intel = await lookupIp(primary);
      return {
        observedIp,
        intel,
        note: intel
          ? observedIp
            ? null
            : "This site was not given a public address. The position is from an address your browser revealed."
          : "The position lookup did not answer.",
      };
    } catch {
      return { observedIp, intel: null, note: "The position lookup did not answer in time." };
    }
  });
