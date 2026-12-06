import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as Button } from "./router-BBKfvzgm.mjs";
import { n as Input, t as Field } from "./input-Dei3nyBG.mjs";
import { t as CoverGate } from "./cover-gate-Dr3iL4zw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pocket-CYdLfd8D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var POCKET_SCRIPT = "Hi officer. Why have you stopped my client? Can I start by taking your collar number before you continue? I am here to make sure the law is being followed, and that my client's rights are lived up to.";
var LOG_KEY = "intercity-pocket-log";
function loadLog() {
	try {
		const raw = localStorage.getItem(LOG_KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
	} catch {
		return [];
	}
}
function PocketDesk() {
	const [live, setLive] = (0, import_react.useState)(false);
	const [speaking, setSpeaking] = (0, import_react.useState)(false);
	const [collar, setCollar] = (0, import_react.useState)("");
	const [station, setStation] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [log, setLog] = (0, import_react.useState)([]);
	const [saved, setSaved] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLog(loadLog());
	}, []);
	function speak() {
		setLive(true);
		window.speechSynthesis.cancel();
		const utter = new SpeechSynthesisUtterance(POCKET_SCRIPT);
		const voice = window.speechSynthesis.getVoices().find((item) => item.lang === "en-GB") ?? window.speechSynthesis.getVoices().find((item) => item.lang.startsWith("en"));
		if (voice) utter.voice = voice;
		utter.lang = "en-GB";
		utter.rate = .92;
		utter.onstart = () => setSpeaking(true);
		utter.onend = () => setSpeaking(false);
		utter.onerror = () => setSpeaking(false);
		window.speechSynthesis.speak(utter);
	}
	function stopSpeaking() {
		window.speechSynthesis.cancel();
		setSpeaking(false);
	}
	function saveStop() {
		const next = [{
			at: (/* @__PURE__ */ new Date()).toISOString(),
			collar: collar.trim(),
			station: station.trim(),
			reason: reason.trim()
		}, ...loadLog()].slice(0, 20);
		localStorage.setItem(LOG_KEY, JSON.stringify(next));
		setLog(next);
		setSaved(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-muted",
						children: "02 · RIGHTS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
						children: "Lawyer in Pocket"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "If a client is stopped, press once. The line is spoken, and it stays on the screen so the officer can read it. Then take the collar number before the conversation goes any further."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				size: "lg",
				className: "min-h-16 w-full text-lg sm:w-auto",
				onClick: speak,
				children: speaking ? "Speaking to the officer" : "Press — officer, why have you stopped my client"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 border border-line bg-elevated p-5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Collar number",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: collar,
							onChange: (event) => setCollar(event.target.value),
							autoComplete: "off"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Station",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: station,
							onChange: (event) => setStation(event.target.value),
							autoComplete: "off"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Reason they gave",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: reason,
								onChange: (event) => setReason(event.target.value),
								autoComplete: "off"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: saveStop,
							children: saved ? "Written on this device" : "Write this stop down"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug: "witness-note" },
							className: "min-h-11 py-2 text-sm text-accent",
							children: "Open a fuller witness note"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "max-w-2xl text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-ink",
					children: "What this does not decide"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 flex list-disc flex-col gap-2 pl-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It asks why the stop happened, and for the collar number. It does not tell anyone to struggle or to refuse a detail a statute actually requires." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "On a stop and search, PACE Code A expects the officer to give GOWISELY: grounds, object, warrant card if they are not in uniform, identity, station, entitlement to a record, the legal power, and that you are detained for the search." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "If the client is arrested, the right to free and private legal advice is in PACE section 58. Ask for it. Do not treat this page as that advice." })
					]
				})]
			}),
			log.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Stops on this device"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line border-y border-line",
				children: log.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular-nums text-muted",
						children: new Date(entry.at).toLocaleString("en-GB")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-ink",
						children: [
							"Collar ",
							entry.collar || "—",
							" · ",
							entry.station || "Station not written",
							" ·",
							" ",
							entry.reason || "No reason written"
						]
					})]
				}, entry.at))
			})] }) : null,
			live ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 flex flex-col bg-paper text-ink",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "officer-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-line px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-accent",
						children: "INTERCITY LAW · FOR THE OFFICER"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-3 text-sm",
						onClick: () => {
							stopSpeaking();
							setLive(false);
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col justify-center px-5 pb-8 sm:px-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "officer-line",
						className: "max-w-3xl font-display text-3xl leading-tight sm:text-5xl",
						children: POCKET_SCRIPT
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: speak,
							children: speaking ? "Speaking" : "Speak it again"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							className: "text-ink",
							onClick: stopSpeaking,
							children: "Stop the voice"
						})]
					})]
				})]
			}) : null
		]
	});
}
function PocketPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PocketDesk, {}) });
}
//#endregion
export { PocketPage as component };
