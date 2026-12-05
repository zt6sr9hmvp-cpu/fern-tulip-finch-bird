import { n as _enum, o as object, s as string, t as number } from "../_libs/zod.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-C1p7zOu_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/grove.functions-B4tP5xug.js
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder();
function bytesToB64(bytes) {
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
function b64ToBytes(value) {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
function toBase64Url(bytes) {
	return bytesToB64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromBase64Url(value) {
	const padded = value.replace(/-/g, "+").replace(/_/g, "/");
	return b64ToBytes(padded + (padded.length % 4 === 0 ? "" : "=".repeat(4 - padded.length % 4)));
}
async function createRoomKey() {
	const key = await crypto.subtle.generateKey({
		name: "AES-GCM",
		length: 256
	}, true, ["encrypt", "decrypt"]);
	return {
		key,
		token: toBase64Url(new Uint8Array(await crypto.subtle.exportKey("raw", key)))
	};
}
async function importRoomKey(token) {
	const raw = fromBase64Url(token);
	if (raw.byteLength !== 32) throw new Error("This key is not a chamber key.");
	return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function encryptText(key, plaintext) {
	const iv = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
	const cipher = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv
	}, key, textEncoder.encode(plaintext));
	return {
		iv: bytesToB64(iv),
		body: bytesToB64(new Uint8Array(cipher))
	};
}
async function decryptText(key, iv, body) {
	const plain = await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: b64ToBytes(iv)
	}, key, b64ToBytes(body));
	return textDecoder.decode(plain);
}
function randomId(length = 12) {
	const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
	const bytes = crypto.getRandomValues(new Uint8Array(length));
	let id = "";
	for (const byte of bytes) id += alphabet[byte % 36];
	return id;
}
function readKeyToken() {
	if (typeof window === "undefined") return "";
	const hash = window.location.hash.replace(/^#/, "");
	return new URLSearchParams(hash).get("k") ?? "";
}
var roomId = string().regex(/^[a-z0-9]{10,16}$/);
var peerId = string().regex(/^[a-z0-9]{8,24}$/);
var modeSchema = _enum([
	"chat",
	"voice",
	"video"
]);
var createSchema = object({ mode: modeSchema });
var postMessageSchema = object({
	roomId,
	iv: string().regex(/^[A-Za-z0-9+/=]{8,64}$/),
	body: string().regex(/^[A-Za-z0-9+/=]{16,20000}$/)
});
var pollSchema = object({
	roomId,
	peerId,
	afterMessage: number().int().min(0),
	afterSignal: number().int().min(0)
});
var signalSchema = object({
	roomId,
	from: peerId,
	to: peerId,
	kind: _enum([
		"offer",
		"answer",
		"ice"
	]),
	payload: string().min(2).max(32e3)
});
var createGroveRoom = createServerFn({ method: "POST" }).validator((input) => createSchema.parse(input)).handler(createSsrRpc("3905c7d83d6c5b6b2231bc8f365f40e8dc64ee431a19c37cfa8cd412d868acc5"));
var pollGrove = createServerFn({ method: "GET" }).validator((input) => pollSchema.parse(input)).handler(createSsrRpc("57497808816a9d27d86a09b6819d3fd6b1a82e4475434279e3e42429a9723180"));
var postGroveMessage = createServerFn({ method: "POST" }).validator((input) => postMessageSchema.parse(input)).handler(createSsrRpc("14e67992e73953e1789de12794c57db28a8b61635c8deec4d217eccdbd53eb31"));
var postGroveSignal = createServerFn({ method: "POST" }).validator((input) => signalSchema.parse(input)).handler(createSsrRpc("1e40e5c2b9999326ea3562357e92bb0babfe8855dcb3f6c8ea91ffbd90ccba06"));
//#endregion
export { importRoomKey as a, postGroveSignal as c, encryptText as i, randomId as l, createRoomKey as n, pollGrove as o, decryptText as r, postGroveMessage as s, createGroveRoom as t, readKeyToken as u };
