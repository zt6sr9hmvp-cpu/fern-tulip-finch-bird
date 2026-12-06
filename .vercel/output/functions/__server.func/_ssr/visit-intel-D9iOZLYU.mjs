import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visit-intel-D9iOZLYU.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function downloadText(filename, text) {
	const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	a.click();
	URL.revokeObjectURL(url);
}
function haversineKm(a, b) {
	const rad = (n) => n * Math.PI / 180;
	const dLat = rad(b.latitude - a.latitude);
	const dLon = rad(b.longitude - a.longitude);
	const lat1 = rad(a.latitude);
	const lat2 = rad(b.latitude);
	const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
	return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function isPublicIp(ip) {
	const v4 = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (v4) {
		const n = v4.slice(1).map((p) => Number(p));
		if (n.some((p) => p > 255)) return false;
		const [a, b] = n;
		if (a === 10 || a === 0 || a === 127) return false;
		if (a === 169 && b === 254) return false;
		if (a === 172 && b >= 16 && b <= 31) return false;
		if (a === 192 && b === 168) return false;
		if (a === 100 && b >= 64 && b <= 127) return false;
		return true;
	}
	const lower = ip.toLowerCase();
	if (!lower.includes(":")) return false;
	if (lower === "::1" || lower.startsWith("fe80:") || lower.startsWith("fc") || lower.startsWith("fd")) return false;
	return /^[0-9a-f:]+$/.test(lower);
}
function normalizeIntel(data, fallbackIp) {
	const security = data.security ?? {};
	const connection = data.connection ?? {};
	const timezone = data.timezone;
	const latitude = Number(data.latitude);
	const longitude = Number(data.longitude);
	if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
	const tz = typeof timezone === "string" ? timezone : timezone?.id ?? "";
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
		hosting: Boolean(security.hosting)
	};
}
function privacyOn(intel) {
	return intel.vpn || intel.proxy || intel.tor;
}
//#endregion
export { normalizeIntel as a, isPublicIp as i, downloadText as n, privacyOn as o, haversineKm as r, cn as t };
