import { o as __toESM } from "../_runtime.mjs";
import { i as isPublicIp, r as haversineKm } from "./utils-CRHLxaA5.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as object, r as array, s as string } from "../_libs/zod.mjs";
import { t as Button } from "./button-BQpfsbyI.mjs";
import { t as defaultIceServers } from "./p2p-BdrFgV10.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-C1p7zOu_.mjs";
import { t as ProductIndex } from "./product-index-Bg103so4.mjs";
import { n as privacyOn } from "./visit-intel-B7AruvWa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Mg9Rs7Bo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var inputSchema = object({ hintedIps: array(string().max(80)).max(8) });
var inspectVisit = createServerFn({ method: "POST" }).validator((input) => inputSchema.parse(input)).handler(createSsrRpc("5d45b164a7cafa675acf5b2926e54bf04cd3e4f6ea7e8b20fd4a783871eed44b"));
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
function LocationCheck() {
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
				className: "mt-6 flex flex-col gap-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: compareDevice,
					disabled: state.comparing || state.status === "checking",
					children: state.comparing ? "Asking the device" : "Compare device position"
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
var LAW = [
	"formulaw",
	"grove",
	"lawyer-in-pocket",
	"mutual-nda",
	"letter-before-action",
	"witness-note",
	"director-duties"
];
var FINANCE = [
	"late-payment",
	"term-sheet",
	"share-options",
	"settlement-range"
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-16 sm:gap-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-[1.4fr_0.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "blue-print",
					children: "Part of Gerber Enterprises"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-display text-4xl text-ink sm:text-6xl",
					children: "Law and finance, drawn before the dispute."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-base text-muted",
					children: "The opening is £0, on one current legal issue. We approach the business, or the business approaches us. Size sets the fee only after the work is proved. Until then the private desk is covered."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-6 border border-line bg-elevated p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "THE OPENING"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl",
						children: "£0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-lg text-sm text-muted",
						children: "Sole, small, mid, or large. The band is recorded now. The price of continuing cover waits until this issue has been held."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cover",
						children: "Take the issue"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid border border-line lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "FL",
						kicker: "Coverage",
						title: "FormuLaw",
						body: "Inner threats and outer market threats, held as a case while the facts are still only facts.",
						to: "/formulaw",
						label: "Open FormuLaw"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "01",
						kicker: "Chambers",
						title: "The Grove",
						body: "A locked room for chat, voice, or video. The key stays in the link. The desk stores ciphertext only.",
						to: "/grove",
						label: "Open a chamber"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bay, {
						number: "02",
						kicker: "Rights",
						title: "Lawyer in Pocket",
						body: "One press when a client is stopped. It asks for the collar number and states that the law will be followed.",
						to: "/pocket",
						label: "Open the pocket"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "LAW"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl",
						children: "The practice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, { slugs: LAW })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "FINANCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl",
						children: "The money"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, { slugs: FINANCE })
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCheck, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted",
					children: "REGISTER"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-3xl",
					children: "Every instrument"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/products",
					className: "text-sm text-accent",
					children: "Read the set"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductIndex, {})] })
		]
	});
}
function Bay({ number, kicker, title, body, to, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 border-t border-line p-6 first:border-t-0 sm:p-8 lg:border-t-0 lg:border-l lg:first:border-l-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-accent",
					children: kicker
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-sm tabular-nums text-muted",
					children: number
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "flex-1 text-sm text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to,
					children: label
				})
			})
		]
	});
}
//#endregion
export { Home as component };
