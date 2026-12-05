export type VisitIntel = {
  ip: string;
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  isp: string;
  timezone: string;
  vpn: boolean;
  proxy: boolean;
  tor: boolean;
  hosting: boolean;
};

export function normalizeIntel(data: Record<string, unknown>, fallbackIp: string): VisitIntel | null {
  const security = (data.security ?? {}) as Record<string, unknown>;
  const connection = (data.connection ?? {}) as Record<string, unknown>;
  const timezone = data.timezone as { id?: string } | string | undefined;
  const latitude = Number(data.latitude);
  const longitude = Number(data.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  const tz = typeof timezone === "string" ? timezone : (timezone?.id ?? "");
  return {
    ip: String(data.ip ?? fallbackIp),
    city: String(data.city ?? ""),
    region: String(data.region ?? ""),
    country: String(data.country ?? data.country_name ?? ""),
    latitude,
    longitude,
    isp: String(connection.isp ?? connection.org ?? data.org ?? ""),
    timezone: tz,
    vpn: Boolean(security.vpn),
    proxy: Boolean(security.proxy),
    tor: Boolean(security.tor),
    hosting: Boolean(security.hosting),
  };
}

export function privacyOn(intel: VisitIntel) {
  return intel.vpn || intel.proxy || intel.tor;
}
