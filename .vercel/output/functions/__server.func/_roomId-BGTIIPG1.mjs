import { o as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as Route$2 } from "./_ssr/router-DeY5hhYX.mjs";
import { t as Button } from "./_ssr/button-BQpfsbyI.mjs";
import { t as Textarea } from "./_ssr/textarea-BhkMC0BI.mjs";
import { t as defaultIceServers } from "./_ssr/p2p-BdrFgV10.mjs";
import { a as importRoomKey, c as postGroveSignal, i as encryptText, l as randomId, o as pollGrove, r as decryptText, s as postGroveMessage, u as readKeyToken } from "./_ssr/grove.functions-B4tP5xug.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_roomId-BGTIIPG1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ChamberCall = class {
	opts;
	phase = "requesting";
	reason = "";
	muted = false;
	localStream = null;
	remoteStream = new MediaStream();
	pc = null;
	pendingIce = [];
	offered = false;
	afterSignal = 0;
	timer = null;
	closed = false;
	otherId = null;
	constructor(opts) {
		this.opts = opts;
	}
	async start() {
		try {
			this.localStream = await navigator.mediaDevices.getUserMedia({
				audio: true,
				video: this.opts.video
			});
		} catch {
			this.phase = "failed";
			this.reason = "The browser did not share the microphone. Chat in this chamber still works.";
			this.opts.onChange();
			return;
		}
		this.phase = "waiting";
		this.opts.onChange();
		this.tick();
	}
	stop() {
		this.closed = true;
		if (this.timer) clearTimeout(this.timer);
		this.pc?.close();
		this.localStream?.getTracks().forEach((track) => track.stop());
	}
	setMuted(muted) {
		this.muted = muted;
		this.localStream?.getAudioTracks().forEach((track) => {
			track.enabled = !muted;
		});
		this.opts.onChange();
	}
	async tick() {
		if (this.closed) return;
		try {
			const result = await this.opts.poll(this.afterSignal);
			if (result.ok) {
				const others = result.peers.filter((id) => id !== this.opts.selfId);
				if (!this.otherId && others[0]) {
					this.otherId = others[0];
					if (this.opts.selfId > this.otherId) this.offerTo(this.otherId);
				}
				for (const signal of result.signals) {
					this.afterSignal = Math.max(this.afterSignal, signal.id);
					await this.takeSignal(signal);
				}
			}
		} catch {}
		if (this.closed) return;
		const wait = this.phase === "live" ? 2e3 : 900;
		this.timer = setTimeout(() => void this.tick(), wait);
	}
	async offerTo(otherId) {
		if (this.offered || this.closed) return;
		this.offered = true;
		this.phase = "connecting";
		this.opts.onChange();
		const pc = this.ensurePc();
		const offer = await pc.createOffer();
		await pc.setLocalDescription(offer);
		if (pc.localDescription) await this.opts.signal(otherId, "offer", JSON.stringify(pc.localDescription));
	}
	ensurePc() {
		if (this.pc) return this.pc;
		const pc = new RTCPeerConnection({ iceServers: defaultIceServers() });
		this.pc = pc;
		this.localStream?.getTracks().forEach((track) => pc.addTrack(track, this.localStream));
		pc.ontrack = (event) => {
			const incoming = event.streams[0]?.getTracks() ?? [event.track];
			for (const track of incoming) if (!this.remoteStream.getTracks().some((have) => have.id === track.id)) this.remoteStream.addTrack(track);
			this.phase = "live";
			this.opts.onChange();
		};
		pc.onicecandidate = (event) => {
			if (!event.candidate || !this.otherId) return;
			this.opts.signal(this.otherId, "ice", JSON.stringify(event.candidate.toJSON()));
		};
		pc.onconnectionstatechange = () => {
			if (pc.connectionState === "connected") this.phase = "live";
			if (pc.connectionState === "failed") {
				this.phase = "failed";
				this.reason = "The direct connection did not open. Text in this chamber still works.";
			}
			this.opts.onChange();
		};
		return pc;
	}
	async takeSignal(signal) {
		if (!this.otherId) this.otherId = signal.from;
		let payload;
		try {
			payload = JSON.parse(signal.payload);
		} catch {
			return;
		}
		if (signal.kind === "offer") {
			const pc = this.ensurePc();
			this.phase = "connecting";
			this.opts.onChange();
			await pc.setRemoteDescription(payload);
			await this.flushIce();
			const answer = await pc.createAnswer();
			await pc.setLocalDescription(answer);
			if (pc.localDescription) await this.opts.signal(signal.from, "answer", JSON.stringify(pc.localDescription));
			return;
		}
		if (signal.kind === "answer" && this.pc) {
			await this.pc.setRemoteDescription(payload);
			await this.flushIce();
			return;
		}
		if (signal.kind === "ice") {
			const candidate = payload;
			if (this.pc?.remoteDescription) await this.pc.addIceCandidate(candidate);
			else this.pendingIce.push(candidate);
		}
	}
	async flushIce() {
		if (!this.pc) return;
		const queued = this.pendingIce;
		this.pendingIce = [];
		for (const candidate of queued) await this.pc.addIceCandidate(candidate);
	}
};
var PHASE_LABEL = {
	requesting: "Asking for the microphone",
	waiting: "Waiting for the other desk",
	connecting: "Opening the direct connection",
	live: "Live",
	failed: "The call did not open"
};
function GroveRoom({ roomId }) {
	const [keyState, setKeyState] = (0, import_react.useState)("checking");
	const [lines, setLines] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [others, setOthers] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)(null);
	const [closed, setClosed] = (0, import_react.useState)(null);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [call, setCall] = (0, import_react.useState)(null);
	const [callTick, setCallTick] = (0, import_react.useState)(0);
	const afterMessage = (0, import_react.useRef)(0);
	const keyRef = (0, import_react.useRef)(null);
	const senderRef = (0, import_react.useRef)("");
	const scroller = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let sender = sessionStorage.getItem(`grove-sender:${roomId}`);
		if (!sender) {
			sender = randomId(10);
			sessionStorage.setItem(`grove-sender:${roomId}`, sender);
		}
		senderRef.current = sender;
		const token = readKeyToken();
		if (!token) {
			setKeyState("missing");
			return;
		}
		let cancelled = false;
		importRoomKey(token).then((key) => {
			if (cancelled) return;
			keyRef.current = key;
			setKeyState("ready");
		}).catch(() => {
			if (!cancelled) setKeyState("bad");
		});
		return () => {
			cancelled = true;
		};
	}, [roomId]);
	(0, import_react.useEffect)(() => {
		if (keyState !== "ready") return;
		let cancelled = false;
		let timer = null;
		async function pull() {
			const key = keyRef.current;
			if (!key || cancelled) return;
			try {
				const result = await pollGrove({ data: {
					roomId,
					peerId: senderRef.current,
					afterMessage: afterMessage.current,
					afterSignal: 9e9
				} });
				if (cancelled) return;
				if (!result.ok) {
					setClosed(result.error);
					return;
				}
				setMode(result.mode);
				setOthers(result.peers.filter((id) => id !== senderRef.current).length);
				if (result.messages.length) {
					const opened = [];
					for (const message of result.messages) {
						afterMessage.current = Math.max(afterMessage.current, message.id);
						try {
							const raw = await decryptText(key, message.iv, message.body);
							const parsed = JSON.parse(raw);
							opened.push({
								id: message.id,
								mine: parsed.sender === senderRef.current,
								text: String(parsed.text ?? "")
							});
						} catch {
							opened.push({
								id: message.id,
								mine: false,
								text: "This message did not open with the key in the link.",
								broken: true
							});
						}
					}
					setLines((current) => [...current, ...opened]);
				}
			} catch {
				if (!cancelled) setClosed("The chamber desk is not answering.");
			}
			if (!cancelled) timer = setTimeout(() => void pull(), 1500);
		}
		pull();
		return () => {
			cancelled = true;
			if (timer) clearTimeout(timer);
		};
	}, [keyState, roomId]);
	(0, import_react.useEffect)(() => {
		scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
	}, [lines]);
	(0, import_react.useEffect)(() => {
		if (keyState !== "ready" || mode !== "voice" && mode !== "video") return;
		const instance = new ChamberCall({
			roomId,
			selfId: senderRef.current,
			video: mode === "video",
			onChange: () => setCallTick((tick) => tick + 1),
			poll: async (afterSignal) => {
				const result = await pollGrove({ data: {
					roomId,
					peerId: senderRef.current,
					afterMessage: 9e9,
					afterSignal
				} });
				if (!result.ok) return result;
				return {
					ok: true,
					peers: result.peers,
					signals: result.signals,
					messages: []
				};
			},
			signal: async (to, kind, payload) => {
				await postGroveSignal({ data: {
					roomId,
					from: senderRef.current,
					to,
					kind,
					payload
				} });
			}
		});
		setCall(instance);
		instance.start();
		return () => instance.stop();
	}, [
		keyState,
		mode,
		roomId
	]);
	async function send() {
		const key = keyRef.current;
		const text = draft.trim();
		if (!key || !text || sending) return;
		setSending(true);
		try {
			const packed = JSON.stringify({
				sender: senderRef.current,
				text
			});
			const sealed = await encryptText(key, packed);
			const posted = await postGroveMessage({ data: {
				roomId,
				...sealed
			} });
			if (!posted.ok) {
				setClosed(posted.error);
				return;
			}
			setDraft("");
		} catch (cause) {
			setClosed(cause instanceof Error ? cause.message : "The message did not send.");
		} finally {
			setSending(false);
		}
	}
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	}
	const phase = call?.phase;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-accent",
						children: "THE GROVE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-4xl text-ink",
						children: "Chamber"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							mode ? `${mode[0]?.toUpperCase()}${mode.slice(1)}` : "Locked",
							" ·",
							" ",
							others === 0 ? "You are alone in here" : others === 1 ? "One other desk is here" : `${others} other desks are here`
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => void copyLink(),
					disabled: keyState !== "ready",
					children: copied ? "Link copied" : "Copy full link"
				})]
			}),
			keyState === "checking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Opening the chamber."
			}) : null,
			keyState === "missing" || keyState === "bad" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border border-line bg-elevated p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "The key is not on this link"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-sm text-muted",
						children: keyState === "bad" ? "The characters after # are not a chamber key." : "Open the full link, including everything after the #. That part is the key. It is not stored here, and a shortened link cannot be repaired."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/grove",
						className: "mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent",
						children: "Open a new chamber"
					})
				]
			}) : null,
			call && mode !== "chat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "border border-line bg-ink p-4 text-paper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-paper/70",
								children: mode === "video" ? "VIDEO" : "VOICE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-2xl",
								children: phase ? PHASE_LABEL[phase] : "Starting"
							}),
							call.reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-paper/75",
								children: call.reason
							}) : null
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => call.setMuted(!call.muted),
							disabled: phase === "failed" || phase === "requesting",
							children: call.muted ? "Unmute" : "Mute"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: mode === "video" ? "mt-4 grid gap-3 sm:grid-cols-2" : "mt-4",
						children: [mode === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							className: "aspect-video w-full bg-black object-cover",
							autoPlay: true,
							muted: true,
							playsInline: true,
							ref: (node) => {
								if (node && call.localStream && node.srcObject !== call.localStream) node.srcObject = call.localStream;
							}
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							className: mode === "video" ? "aspect-video w-full bg-black object-cover" : "sr-only",
							autoPlay: true,
							playsInline: true,
							ref: (node) => {
								if (node && node.srcObject !== call.remoteStream) node.srcObject = call.remoteStream;
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-paper/70",
						children: "This call connects the two browsers directly. The other person can learn your network address from it. The text below does not travel that way."
					})
				]
			}) : null,
			keyState === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex min-h-80 flex-col border border-line bg-elevated",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: scroller,
					className: "flex max-h-[28rem] flex-1 flex-col gap-3 overflow-y-auto p-4",
					children: lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Nothing readable yet. When you send, only ciphertext is kept. The other desk needs the full link."
					}) : lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: line.mine ? "max-w-[85%] self-end bg-ink px-3 py-2 text-sm text-paper" : "max-w-[85%] self-start border border-line bg-paper px-3 py-2 text-sm text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1 block text-xs tracking-wide opacity-70",
							children: line.mine ? "You" : "Other desk"
						}), line.text]
					}, line.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-3 border-t border-line p-4",
					onSubmit: (event) => {
						event.preventDefault();
						send();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						placeholder: "Write to the other desk",
						maxLength: 4e3,
						onKeyDown: (event) => {
							if (event.key === "Enter" && !event.shiftKey) {
								event.preventDefault();
								send();
							}
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: closed ?? "Enter sends. Shift Enter breaks a line."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: sending || !draft.trim(),
							children: sending ? "Sealing" : "Send"
						})]
					})]
				})]
			}) : null
		]
	});
}
function RoomPage() {
	const { roomId } = Route$2.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroveRoom, { roomId });
}
//#endregion
export { RoomPage as component };
