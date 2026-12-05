import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BQpfsbyI.mjs";
import { l as randomId, n as createRoomKey, t as createGroveRoom } from "./grove.functions-B4tP5xug.mjs";
import { t as CoverGate } from "./cover-gate-xasDkD_X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/grove-DmUB0und.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODES = [
	{
		id: "chat",
		title: "Chat",
		copy: "Text only. Encrypted before it reaches the desk. No direct connection, so it does not hand over your network address."
	},
	{
		id: "voice",
		title: "Voice",
		copy: "Spoken, peer to peer, plus the encrypted text thread. A call can reveal your network address to the other person."
	},
	{
		id: "video",
		title: "Video",
		copy: "Picture and voice, peer to peer, plus the encrypted text thread. Same address warning as voice."
	}
];
function GroveDesk() {
	const router = useRouter();
	const [mode, setMode] = (0, import_react.useState)("chat");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	async function openChamber() {
		setPending(true);
		setError(null);
		try {
			const room = await createGroveRoom({ data: { mode } });
			const { token } = await createRoomKey();
			const sender = randomId(10);
			sessionStorage.setItem(`grove-sender:${room.id}`, sender);
			sessionStorage.setItem(`grove-host:${room.id}`, "1");
			const href = router.buildLocation({
				to: "/grove/$roomId",
				params: { roomId: room.id },
				hash: `k=${token}`
			}).href;
			window.location.assign(href);
		} catch (cause) {
			setPending(false);
			setError(cause instanceof Error ? cause.message : "The chamber did not open.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "FREE · 01"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl text-ink sm:text-5xl",
						children: "The Grove"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "A chamber for two desks. You get a link. The key sits after the # and is never sent to the server. Send the whole link, or the other person can enter and still not read a word."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-px border border-line bg-line sm:grid-cols-3",
				role: "radiogroup",
				"aria-label": "Chamber type",
				children: MODES.map((item) => {
					const selected = mode === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "radio",
						"aria-checked": selected,
						onClick: () => setMode(item.id),
						className: selected ? "bg-ink px-4 py-5 text-left text-paper" : "bg-elevated px-4 py-5 text-left text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-2xl",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: selected ? "mt-2 block text-sm text-paper/80" : "mt-2 block text-sm text-muted",
							children: item.copy
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "lg",
						onClick: () => void openChamber(),
						disabled: pending,
						children: pending ? "Opening the chamber" : "Generate the link"
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-open",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl text-xs text-muted",
						children: "Chambers close after 24 hours. The desk stores ciphertext only. Voice and video are a direct connection between the two browsers: useful, and not private from the other person at the network layer."
					})
				]
			})
		]
	});
}
function GrovePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroveDesk, {}) });
}
//#endregion
export { GrovePage as component };
