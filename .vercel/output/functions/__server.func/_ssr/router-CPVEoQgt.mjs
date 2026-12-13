import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as require_jsx_runtime, S as useRouter, X as notFound, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useNavigate, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as isPublicIp, o as privacyOn, r as haversineKm, t as cn } from "./visit-intel-D9iOZLYU.mjs";
import { a as number, c as union, i as literal, o as object, r as array, s as string } from "../_libs/zod.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/createSsrRpc-C1p7zOu_.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/news.functions-BcZlzMT-.js
var listNews = createServerFn({ method: "GET" }).handler(createSsrRpc("44d880232a871616b36fad6ca0bbea7332a21320a6e09f57c552f0b06699ff94"));
var slugSchema = object({ slug: string().regex(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/) });
var getNews = createServerFn({ method: "GET" }).validator((input) => slugSchema.parse(input)).handler(createSsrRpc("bfbec92a60869ea1e09c7f95f0839b6952da957ddfb9e9d7e780b3072625bd4f"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/products-DunIxNIE.js
var PRODUCTS = [
	{
		slug: "formulaw",
		number: "FL",
		name: "FormuLaw",
		group: "Coverage",
		summary: "Inner and outer threats, and a case built before any report is written.",
		detail: "Name the business. Mark what is happening inside it and what is coming from the market. FormuLaw drafts the case to hold now, not the report.",
		href: "/formulaw"
	},
	{
		slug: "grove",
		number: "01",
		name: "The Grove",
		group: "Chambers",
		summary: "A locked room for chat, voice, or video. The key never leaves the link.",
		detail: "Open a chamber and send the full link. Text is encrypted in the browser before it is stored. Voice and video connect the two people directly.",
		href: "/grove"
	},
	{
		slug: "lawyer-in-pocket",
		number: "02",
		name: "Lawyer in Pocket",
		group: "Rights",
		summary: "One press when a client is stopped. It asks for the collar number and states why you are there.",
		detail: "Speaks a calm script the officer can also read. You write the collar number down while the stop is happening.",
		href: "/pocket"
	},
	{
		slug: "late-payment",
		number: "03",
		name: "Late Payment Desk",
		group: "Finance",
		summary: "Statutory interest and fixed compensation on an overdue commercial debt.",
		detail: "Works the Late Payment of Commercial Debts (Interest) Act 1998: 8 percentage points over Bank Rate, plus the fixed sum.",
		href: "/products/late-payment"
	},
	{
		slug: "mutual-nda",
		number: "04",
		name: "Mutual NDA",
		group: "Contracts",
		summary: "A short mutual confidentiality agreement for England and Wales.",
		detail: "Two parties, a purpose, a term. Copy it or download it. Have a lawyer read it before anyone signs.",
		href: "/products/mutual-nda"
	},
	{
		slug: "term-sheet",
		number: "05",
		name: "Term Sheet Desk",
		group: "Finance",
		summary: "A one-page equity round outline: price, pool, and who owns what after the money.",
		detail: "Illustrative arithmetic for a priced round. It is a sketch, not a subscription agreement.",
		href: "/products/term-sheet"
	},
	{
		slug: "letter-before-action",
		number: "06",
		name: "Letter Before Action",
		group: "Disputes",
		summary: "A commercial debt letter that states the sum, the invoices, and a date to pay.",
		detail: "Sets out the claim in plain sentences before anyone issues proceedings.",
		href: "/products/letter-before-action"
	},
	{
		slug: "share-options",
		number: "07",
		name: "Share Option Sketch",
		group: "Finance",
		summary: "What a grant is worth at an exit, before tax and before the lawyers argue the waterfall.",
		detail: "Outstanding shares, new options, a strike, an equity value. The result is illustrative.",
		href: "/products/share-options"
	},
	{
		slug: "witness-note",
		number: "08",
		name: "Witness Note",
		group: "Rights",
		summary: "A contemporaneous note with the time on it. Stays on this device.",
		detail: "Write what you saw, where, and when. Export a plain text file. Nothing is sent to the desk.",
		href: "/products/witness-note"
	},
	{
		slug: "settlement-range",
		number: "09",
		name: "Settlement Range",
		group: "Disputes",
		summary: "Expected value of fighting a claim against the offer already on the table.",
		detail: "Probability, your costs, adverse costs, and the offer. Arithmetic only — not a valuation.",
		href: "/products/settlement-range"
	},
	{
		slug: "director-duties",
		number: "10",
		name: "Director Duties",
		group: "Companies",
		summary: "The seven statutory duties, and a board note you can tick before a decision.",
		detail: "Companies Act 2006, sections 171 to 177, in short form. Export the note you actually ticked.",
		href: "/products/director-duties"
	}
];
function findProduct(slug) {
	return PRODUCTS.find((product) => product.slug === slug);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CPVEoQgt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl",
			children: "Something went wrong"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-md text-sm break-words text-muted",
			children: errorMessage(error)
		})]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-[transform,background-color,color,opacity] duration-150 ease-out disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none active:scale-[0.98] min-h-11 px-4", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-fg hover:bg-ink",
			secondary: "border border-line bg-paper text-ink hover:border-accent",
			ghost: "bg-transparent text-ink hover:text-accent"
		},
		size: {
			md: "text-sm",
			lg: "px-5 text-base min-h-12"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
var inputSchema = object({ hintedIps: array(string().max(80)).max(8) });
var inspectVisit = createServerFn({ method: "POST" }).validator((input) => inputSchema.parse(input)).handler(createSsrRpc("5d45b164a7cafa675acf5b2926e54bf04cd3e4f6ea7e8b20fd4a783871eed44b"));
function defaultIceServers() {
	return [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
}
var INITIAL = {
	status: "checking",
	intel: null,
	serverIp: null,
	serverNote: null,
	browserNote: null,
	webrtcPublic: [],
	webrtcPrivate: [],
	gps: null,
	gpsError: null,
	comparing: false
};
function candidateIps(timeoutMs) {
	return new Promise((resolve) => {
		let pc;
		try {
			pc = new RTCPeerConnection({ iceServers: defaultIceServers() });
		} catch {
			resolve([]);
			return;
		}
		const found = /* @__PURE__ */ new Set();
		let settled = false;
		const finish = () => {
			if (settled) return;
			settled = true;
			try {
				pc.close();
			} catch {}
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
			pc.createOffer().then((offer) => pc.setLocalDescription(offer)).catch(() => finish());
		} catch {
			finish();
		}
	});
}
function verdictOf(state) {
	const intel = state.intel;
	if (!intel) return {
		kind: "unknown",
		status: "Unreadable",
		title: "No public position came back",
		body: state.serverNote ?? "The lookup did not return a city. Nothing was stored."
	};
	const privacy = privacyOn(intel);
	const leakIps = state.webrtcPublic.filter((ip) => ip !== intel.ip);
	const gpsFar = state.gps == null ? null : haversineKm(state.gps, intel) > 80;
	const place = [
		intel.city,
		intel.region,
		intel.country
	].filter(Boolean).join(", ");
	if (leakIps.length > 0) return {
		kind: "leaking",
		status: "Leak — a real position is showing",
		title: "A second public address is visible",
		body: privacy ? `A privacy network is flagged, but another public address is also visible (${leakIps[0]}). That is a leak. The exit on record is ${place || "unspecified"}.` : `Another public address is visible (${leakIps[0]}), besides ${intel.ip}. Treat both as revealed.`
	};
	if (privacy && gpsFar === false) return {
		kind: "leaking",
		status: "The device matches the network — position revealed",
		title: "The device sits on the network position",
		body: `A privacy flag is on, but the device position matches ${place || "the exit"}. The tunnel is not hiding a different place.`
	};
	if (privacy) return {
		kind: "masked",
		status: "VPN holding — real position is not this address",
		title: "The privacy network is holding",
		body: gpsFar ? `The network position is ${place}. The device is elsewhere, and no second public address leaked. The exit is not your real position.` : `The network position is ${place}. That is the exit, not a confirmed real position. No second public address leaked. Compare the device if you want to be sure.`
	};
	if (intel.hosting && gpsFar) return {
		kind: "masked",
		status: "Datacenter address — device is somewhere else",
		title: "A datacenter address is in front",
		body: `The lookup did not name a VPN, but the address is a hosting network and the device is far from ${place}. Treat the network position as an exit.`
	};
	if (intel.hosting) return {
		kind: "exposed",
		status: "Hosting network — position not confirmed as home",
		title: "A datacenter is presenting this visit",
		body: `${place || "This address"} belongs to a hosting network${intel.isp ? ` (${intel.isp})` : ""}. No household privacy flag, and no second public address. If you are not in that building, something in front of you is showing this place.`
	};
	return {
		kind: "exposed",
		status: "Open — real network position revealed",
		title: "Real network position is visible",
		body: `No privacy network was flagged. ${place || "This address"} is what this visit is presenting. Treat it as revealed.`
	};
}
function LocationCheck({ onContinue, continueLabel = "Continue to the homepage" }) {
	const [state, setState] = (0, import_react.useState)(INITIAL);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		async function run() {
			const addresses = await candidateIps(3500);
			const webrtcPublic = addresses.filter((ip) => isPublicIp(ip));
			const webrtcPrivate = addresses.filter((ip) => !isPublicIp(ip) && !ip.endsWith(".local"));
			const server = await inspectVisit({ data: { hintedIps: webrtcPublic.slice(0, 4) } }).catch(() => null);
			if (cancelled) return;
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
				comparing: false
			});
		}
		run();
		return () => {
			cancelled = true;
		};
	}, []);
	function compareDevice() {
		if (!navigator.geolocation) {
			setState((current) => ({
				...current,
				gpsError: "This browser has no device position."
			}));
			return;
		}
		setState((current) => ({
			...current,
			comparing: true,
			gpsError: null
		}));
		navigator.geolocation.getCurrentPosition((position) => {
			setState((current) => ({
				...current,
				comparing: false,
				gps: {
					latitude: position.coords.latitude,
					longitude: position.coords.longitude
				}
			}));
		}, () => {
			setState((current) => ({
				...current,
				comparing: false,
				gpsError: "Device position was refused. The network check still stands."
			}));
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 0
		});
	}
	const verdict = verdictOf(state);
	const intel = state.intel;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise border border-line bg-elevated p-5 sm:p-8",
		"aria-labelledby": "visit-check",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-muted",
				children: "VISITOR CHECK"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				id: "visit-check",
				className: "mt-3 max-w-xl font-display text-4xl text-ink sm:text-5xl",
				children: state.status === "checking" ? "Reading the network in front of this visit" : verdict.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-base text-muted",
				children: state.status === "checking" ? "Looking up the address your browser presents, the address this site was given, and whether WebRTC is showing a second one." : verdict.body
			}),
			state.status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-sm font-medium text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: verdict.kind === "masked" ? "size-2 rounded-full bg-hold" : verdict.kind === "unknown" ? "size-2 rounded-full bg-muted" : "size-2 rounded-full bg-open",
					"aria-hidden": "true"
				}), verdict.status]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-8 grid gap-px border border-line bg-line sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "City",
						value: intel?.city || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Region",
						value: intel?.region || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Country",
						value: intel?.country || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Coordinates",
						value: intel ? `${intel.latitude.toFixed(2)}, ${intel.longitude.toFixed(2)}` : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Network",
						value: intel?.isp || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Presented address",
						value: intel?.ip || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Address this site was given",
						value: state.serverIp || "None public"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "Privacy flags",
						value: intel ? [
							intel.vpn ? "VPN" : null,
							intel.proxy ? "Proxy" : null,
							intel.tor ? "Tor" : null,
							intel.hosting ? "Hosting" : null,
							!privacyOn(intel) && !intel.hosting ? "None" : null
						].filter(Boolean).join(" · ") : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "WebRTC public",
						value: state.status === "checking" ? "Checking" : state.webrtcPublic.join(", ") || "No second public address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						label: "WebRTC local",
						value: state.status === "checking" ? "Checking" : state.webrtcPrivate.length ? state.webrtcPrivate.join(", ") : "No private address exposed"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: compareDevice,
						disabled: state.comparing || state.status === "checking",
						variant: "secondary",
						children: state.comparing ? "Asking the device" : "Compare device position"
					}), onContinue ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "lg",
						onClick: () => onContinue(verdict.status),
						disabled: state.status !== "ready",
						children: continueLabel
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: state.gps ? `Device ${state.gps.latitude.toFixed(2)}, ${state.gps.longitude.toFixed(2)}${intel ? ` · ${Math.round(haversineKm(state.gps, intel))} km from the network position` : ""}. Not stored.` : state.gpsError ?? "Optional. Used once, on this page, then dropped."
				})]
			}),
			state.serverNote && state.status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-muted",
				children: state.serverNote
			}) : null
		]
	});
}
function Fact({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-elevated px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs tracking-wide text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 break-all font-medium tabular-nums text-ink",
			children: value
		})]
	});
}
var SIZES = [
	{
		id: "sole",
		label: "Sole"
	},
	{
		id: "small",
		label: "Small · under 50 people"
	},
	{
		id: "mid",
		label: "Mid · 50 to 249"
	},
	{
		id: "large",
		label: "Large · 250 and over"
	}
];
var DIRECTIONS = [{
	id: "we-approach",
	label: "We approach the business"
}, {
	id: "they-approach",
	label: "The business approaches us"
}];
var KEY = "intercity-cover";
var cacheRaw = null;
var cacheValue = null;
var listeners = /* @__PURE__ */ new Set();
function parse(raw) {
	if (!raw) return null;
	try {
		const value = JSON.parse(raw);
		if (!value.business || !value.reference) return null;
		return value;
	} catch {
		return null;
	}
}
function readCover() {
	if (typeof window === "undefined") return null;
	const raw = localStorage.getItem(KEY);
	if (raw === cacheRaw) return cacheValue;
	cacheRaw = raw;
	cacheValue = parse(raw);
	return cacheValue;
}
function write(next) {
	if (next) localStorage.setItem(KEY, JSON.stringify(next));
	else localStorage.removeItem(KEY);
	cacheRaw = localStorage.getItem(KEY);
	cacheValue = next;
	listeners.forEach((listener) => listener());
}
function takeCover(input) {
	const reference = `IL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
	const next = {
		...input,
		fee: 0,
		takenAt: (/* @__PURE__ */ new Date()).toISOString(),
		reference
	};
	write(next);
	return next;
}
function closeCover() {
	write(null);
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
function useCover() {
	return (0, import_react.useSyncExternalStore)(subscribe, readCover, () => null);
}
function sizeLabel(id) {
	return SIZES.find((size) => size.id === id)?.label ?? id;
}
function directionLabel(id) {
	return DIRECTIONS.find((direction) => direction.id === id)?.label ?? id;
}
var ENTRY_KEY = "intercity-entry";
var NOTE_KEY = "intercity-entry-note";
var NAV = [
	{
		href: "/cover",
		label: "Opening",
		match: (path) => path.startsWith("/cover")
	},
	{
		href: "/formulaw",
		label: "FormuLaw",
		match: (path) => path.startsWith("/formulaw")
	},
	{
		href: "/",
		label: "Home",
		match: (path) => path === "/"
	},
	{
		href: "/news",
		label: "News",
		match: (path) => path.startsWith("/news")
	},
	{
		href: "/products",
		label: "Register",
		match: (path) => path.startsWith("/products")
	},
	{
		href: "/grove",
		label: "The Grove",
		match: (path) => path.startsWith("/grove")
	},
	{
		href: "/pocket",
		label: "Pocket",
		match: (path) => path.startsWith("/pocket")
	}
];
function isChamber(pathname) {
	return /^\/grove\/[^/]+/.test(pathname);
}
function SiteShell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const navigate = useNavigate();
	const cover = useCover();
	const [entered, setEntered] = (0, import_react.useState)(false);
	const publicPage = pathname === "/news" || pathname.startsWith("/news/");
	if (!entered && !publicPage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/intercity-mark.jpg",
				alt: "Intercity Law",
				className: "h-12 w-auto"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCheck, {
				continueLabel: isChamber(pathname) ? "Continue into the chamber" : "Continue to the homepage",
				onContinue: (note) => {
					sessionStorage.setItem(ENTRY_KEY, "1");
					sessionStorage.setItem(NOTE_KEY, note);
					setEntered(true);
					if (!isChamber(pathname)) navigate({ to: "/" });
				}
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "LAW AND FINANCE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: cover ? `${cover.business} · £0` : "OPENING £0"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/intercity-mark.jpg",
							alt: "Intercity Law",
							className: "h-10 w-auto sm:h-12"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "blue-print",
							children: "Part of Gerber Enterprises"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex flex-wrap items-center gap-x-1",
						children: NAV.map((item) => {
							const active = item.match(pathname);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.href,
								className: cn("min-h-11 border-b-2 px-3 py-2 text-sm", active ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"),
								children: item.label
							}, item.href);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "content",
				className: "mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-[1.2fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg",
						children: "Intercity Law"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "blue-print mt-2",
						children: "Part of Gerber Enterprises"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted sm:text-right",
						children: "A working desk. The opening is £0 on one current issue. Continuing cover is priced to the size of the business after that issue is held. It does not create a solicitor-client relationship. Nothing typed into the visitor check or a witness note is stored on the desk."
					})]
				})
			})
		]
	});
}
var styles_default = "/assets/styles-B_ZEdqCx.css";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Intercity Law" },
			{
				name: "description",
				content: "Intercity Law, part of Gerber Enterprises. The opening is £0 on one current legal issue. Size sets the fee after the work is proved."
			},
			{
				name: "theme-color",
				content: "#000000"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-HOg8J2UJ.mjs");
var Route$9 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./cover-J0NuI9zJ.mjs");
var Route$8 = createFileRoute("/cover")({
	head: () => ({ meta: [{ title: "Opening — Intercity Law" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./formulaw-PPrlm0t2.mjs");
var Route$7 = createFileRoute("/formulaw")({
	head: () => ({ meta: [{ title: "FormuLaw — Intercity Law" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./pocket-DpzCcJlQ.mjs");
var Route$6 = createFileRoute("/pocket")({
	head: () => ({ meta: [{ title: "Lawyer in Pocket — Intercity Law" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./grove-BMWSNUUq.mjs");
var Route$5 = createFileRoute("/grove/")({
	head: () => ({ meta: [{ title: "The Grove — Intercity Law" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_roomId-fBIlojHM.mjs");
var Route$4 = createFileRoute("/grove/$roomId")({
	head: () => ({ meta: [{ title: "Chamber — The Grove" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./news-DjZksHpm.mjs");
var Route$3 = createFileRoute("/news/")({
	loader: () => listNews(),
	head: () => ({ meta: [{ title: "News — Intercity Law" }, {
		name: "description",
		content: "2026 UK legal precedents and the performance of leading solicitors and law firms, profiled by exact niche as public market information by Intercity Law, an unregulated platform of business tools. Not legal advice."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_slug-BFmJiJUR.mjs");
var $$splitNotFoundComponentImporter = () => import("../_slug-8g5EHFoN.mjs");
var Route$2 = createFileRoute("/news/$slug")({
	loader: async ({ params }) => {
		const post = await getNews({ data: { slug: params.slug } });
		if (!post) throw notFound();
		return post;
	},
	head: ({ loaderData }) => ({ meta: [
		{ title: loaderData ? `${loaderData.title} — Intercity Law` : "News — Intercity Law" },
		...loaderData ? [{
			name: "description",
			content: loaderData.summary
		}] : [],
		...loaderData?.status === "draft" ? [{
			name: "robots",
			content: "noindex"
		}] : []
	] }),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./products-CkRKGjwy.mjs");
var Route$1 = createFileRoute("/products/")({
	head: () => ({ meta: [{ title: "Instruments — Intercity Law" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_slug-DAROrlkR.mjs");
var Route = createFileRoute("/products/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${findProduct(params.slug)?.name ?? "Instrument"} — Intercity Law` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var CoverRoute = Route$8.update({
	id: "/cover",
	path: "/cover",
	getParentRoute: () => Route$10
});
var FormulawRoute = Route$7.update({
	id: "/formulaw",
	path: "/formulaw",
	getParentRoute: () => Route$10
});
var PocketRoute = Route$6.update({
	id: "/pocket",
	path: "/pocket",
	getParentRoute: () => Route$10
});
var GroveIndexRoute = Route$5.update({
	id: "/grove/",
	path: "/grove/",
	getParentRoute: () => Route$10
});
var GroveRoomIdRoute = Route$4.update({
	id: "/grove/$roomId",
	path: "/grove/$roomId",
	getParentRoute: () => Route$10
});
var NewsIndexRoute = Route$3.update({
	id: "/news/",
	path: "/news/",
	getParentRoute: () => Route$10
});
var NewsSlugRoute = Route$2.update({
	id: "/news/$slug",
	path: "/news/$slug",
	getParentRoute: () => Route$10
});
var ProductsIndexRoute = Route$1.update({
	id: "/products/",
	path: "/products/",
	getParentRoute: () => Route$10
});
var rootRouteChildren = {
	IndexRoute,
	CoverRoute,
	FormulawRoute,
	PocketRoute,
	GroveRoomIdRoute,
	NewsSlugRoute,
	ProductsSlugRoute: Route.update({
		id: "/products/$slug",
		path: "/products/$slug",
		getParentRoute: () => Route$10
	}),
	GroveIndexRoute,
	NewsIndexRoute,
	ProductsIndexRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { Route$4 as a, closeCover as c, takeCover as d, useCover as f, createSsrRpc as g, PRODUCTS as h, Route$3 as i, directionLabel as l, Button as m, Route as n, DIRECTIONS as o, defaultIceServers as p, Route$2 as r, SIZES as s, router_exports as t, sizeLabel as u };
