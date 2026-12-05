import { i as isPublicIp } from "./utils-CRHLxaA5.mjs";
import { o as object, r as array, s as string } from "../_libs/zod.mjs";
import { i as getRequest, t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
import { t as normalizeIntel } from "./visit-intel-B7AruvWa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visit.functions-Bw6prH1-.js
var inputSchema = object({ hintedIps: array(string().max(80)).max(8) });
function headerIps(request) {
	const forwarded = request.headers.get("x-forwarded-for") ?? "";
	return [
		request.headers.get("cf-connecting-ip"),
		request.headers.get("x-real-ip"),
		...forwarded.split(",")
	].map((value) => value?.trim() ?? "").filter(Boolean);
}
async function lookupIp(ip) {
	const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
		signal: AbortSignal.timeout(6e3),
		headers: { accept: "application/json" }
	});
	if (!response.ok) return null;
	const data = await response.json();
	if (data.success === false) return null;
	return normalizeIntel(data, ip);
}
var inspectVisit_createServerFn_handler = createServerRpc({
	id: "5d45b164a7cafa675acf5b2926e54bf04cd3e4f6ea7e8b20fd4a783871eed44b",
	name: "inspectVisit",
	filename: "src/lib/visit.functions.ts"
}, (opts) => inspectVisit.__executeServer(opts));
var inspectVisit = createServerFn({ method: "POST" }).validator((input) => inputSchema.parse(input)).handler(inspectVisit_createServerFn_handler, async ({ data }) => {
	let observedIp = null;
	let privateSeen = false;
	try {
		const ips = headerIps(getRequest());
		privateSeen = ips.length > 0;
		observedIp = ips.find((ip) => isPublicIp(ip)) ?? null;
	} catch {
		observedIp = null;
	}
	const hinted = data.hintedIps.filter((ip) => isPublicIp(ip));
	const primary = observedIp ?? hinted[0] ?? null;
	if (!primary) return {
		observedIp: null,
		intel: null,
		note: privateSeen ? "The address this site was given is private, and no public address appeared." : "No public address was attached to this visit."
	};
	try {
		const intel = await lookupIp(primary);
		return {
			observedIp,
			intel,
			note: intel ? observedIp ? null : "This site was not given a public address. The position is from an address your browser revealed." : "The position lookup did not answer."
		};
	} catch {
		return {
			observedIp,
			intel: null,
			note: "The position lookup did not answer in time."
		};
	}
});
//#endregion
export { inspectVisit_createServerFn_handler };
