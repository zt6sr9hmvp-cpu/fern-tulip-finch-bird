import { normalizeIntel, type VisitIntel } from "./visit-intel.ts";

export async function lookupIp(
  ip: string,
  enabled = false,
  fetcher: typeof fetch = fetch,
): Promise<VisitIntel | null> {
  if (!enabled) return null;
  const response = await fetcher(`https://ipwho.is/${encodeURIComponent(ip)}`, {
    signal: AbortSignal.timeout(6000),
    headers: { accept: "application/json" },
  });
  if (!response.ok) return null;
  const data = (await response.json()) as Record<string, unknown>;
  if (data.success === false) return null;
  return normalizeIntel(data, ip);
}
