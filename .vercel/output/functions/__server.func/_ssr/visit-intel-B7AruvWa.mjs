//#region node_modules/.nitro/vite/services/ssr/assets/visit-intel-B7AruvWa.js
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
export { privacyOn as n, normalizeIntel as t };
