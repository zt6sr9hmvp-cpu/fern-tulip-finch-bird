import { n as _enum, o as object, s as string, t as number } from "../_libs/zod.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/grove.functions-C1NTG9j7.js
var _0002_grove_default = "-- Encrypted chambers. Rows are unowned. Message bodies are ciphertext only.\n-- No names, no addresses, no plaintext.\n\ncreate table if not exists grove_rooms (\n  id text primary key,\n  mode text not null check (mode in ('chat', 'voice', 'video')),\n  created_at timestamptz not null default now(),\n  expires_at timestamptz not null\n);\n\ncreate table if not exists grove_messages (\n  id bigserial primary key,\n  room_id text not null references grove_rooms (id) on delete cascade,\n  iv text not null,\n  body text not null,\n  created_at timestamptz not null default now()\n);\n\ncreate index if not exists grove_messages_room_idx on grove_messages (room_id, id);\n\ncreate table if not exists grove_peers (\n  room_id text not null references grove_rooms (id) on delete cascade,\n  peer_id text not null,\n  last_seen timestamptz not null default now(),\n  primary key (room_id, peer_id)\n);\n\ncreate table if not exists grove_signals (\n  id bigserial primary key,\n  room_id text not null references grove_rooms (id) on delete cascade,\n  to_peer text not null,\n  from_peer text not null,\n  kind text not null,\n  payload text not null,\n  created_at timestamptz not null default now()\n);\n\ncreate index if not exists grove_signals_inbox_idx on grove_signals (room_id, to_peer, id);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
var rawDatabaseUrl = typeof process !== "undefined" ? process.env.DATABASE_URL : void 0;
var databaseUrl = rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : void 0;
/**
* Active backend: real **Neon** when `DATABASE_URL` is set (deployed / configured
* sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
* the app has a working database even with nothing configured — the live preview
* included. Swap in Neon later by just setting `DATABASE_URL`; no code changes.
*/
var dbSource = databaseUrl ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const { Pool, types } = await import("../_libs/pg.mjs").then((n) => n.t);
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({ "/migrations/0002_grove.sql": _0002_grove_default });
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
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
function newRoomId() {
	const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
	const bytes = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
	let id = "";
	for (const byte of bytes) id += alphabet[byte % 36];
	return id;
}
async function expireOld() {
	const sql = await getSql();
	const stale = await sql`
    select id from grove_rooms where expires_at < now() limit 40
  `;
	for (const row of stale) {
		await sql`delete from grove_signals where room_id = ${row.id}`;
		await sql`delete from grove_peers where room_id = ${row.id}`;
		await sql`delete from grove_messages where room_id = ${row.id}`;
		await sql`delete from grove_rooms where id = ${row.id}`;
	}
}
async function liveRoom(id) {
	return (await (await getSql())`
    select id, mode from grove_rooms where id = ${id} and expires_at > now()
  `)[0] ?? null;
}
var createGroveRoom_createServerFn_handler = createServerRpc({
	id: "3905c7d83d6c5b6b2231bc8f365f40e8dc64ee431a19c37cfa8cd412d868acc5",
	name: "createGroveRoom",
	filename: "src/lib/grove.functions.ts"
}, (opts) => createGroveRoom.__executeServer(opts));
var createGroveRoom = createServerFn({ method: "POST" }).validator((input) => createSchema.parse(input)).handler(createGroveRoom_createServerFn_handler, async ({ data }) => {
	await expireOld();
	const sql = await getSql();
	const id = newRoomId();
	await sql`
      insert into grove_rooms (id, mode, expires_at)
      values (${id}, ${data.mode}, now() + interval '24 hours')
    `;
	return {
		id,
		mode: data.mode
	};
});
var pollGrove_createServerFn_handler = createServerRpc({
	id: "57497808816a9d27d86a09b6819d3fd6b1a82e4475434279e3e42429a9723180",
	name: "pollGrove",
	filename: "src/lib/grove.functions.ts"
}, (opts) => pollGrove.__executeServer(opts));
var pollGrove = createServerFn({ method: "GET" }).validator((input) => pollSchema.parse(input)).handler(pollGrove_createServerFn_handler, async ({ data }) => {
	const room = await liveRoom(data.roomId);
	if (!room) return {
		ok: false,
		error: "This chamber has closed."
	};
	const sql = await getSql();
	await sql`
      insert into grove_peers (room_id, peer_id, last_seen)
      values (${data.roomId}, ${data.peerId}, now())
      on conflict (room_id, peer_id)
      do update set last_seen = now()
    `;
	const peers = await sql`
      select peer_id from grove_peers
      where room_id = ${data.roomId}
        and last_seen > now() - interval '45 seconds'
      order by peer_id
      limit 8
    `;
	const messages = await sql`
      select id, iv, body from (
        select id, iv, body from grove_messages
        where room_id = ${data.roomId} and id > ${data.afterMessage}
        order by id desc
        limit 200
      ) recent
      order by id asc
    `;
	const signals = await sql`
      select id, from_peer, kind, payload from grove_signals
      where room_id = ${data.roomId}
        and to_peer = ${data.peerId}
        and id > ${data.afterSignal}
      order by id asc
      limit 100
    `;
	if (Math.random() < .05) {
		await sql`delete from grove_signals where created_at < now() - interval '3 minutes'`;
		await sql`delete from grove_peers where last_seen < now() - interval '2 minutes'`;
	}
	return {
		ok: true,
		mode: room.mode,
		peers: peers.map((row) => row.peer_id),
		messages,
		signals: signals.map((row) => ({
			id: row.id,
			from: row.from_peer,
			kind: row.kind,
			payload: row.payload
		}))
	};
});
var postGroveMessage_createServerFn_handler = createServerRpc({
	id: "14e67992e73953e1789de12794c57db28a8b61635c8deec4d217eccdbd53eb31",
	name: "postGroveMessage",
	filename: "src/lib/grove.functions.ts"
}, (opts) => postGroveMessage.__executeServer(opts));
var postGroveMessage = createServerFn({ method: "POST" }).validator((input) => postMessageSchema.parse(input)).handler(postGroveMessage_createServerFn_handler, async ({ data }) => {
	if (!await liveRoom(data.roomId)) return {
		ok: false,
		error: "This chamber has closed."
	};
	return {
		ok: true,
		id: (await (await getSql())`
      insert into grove_messages (room_id, iv, body)
      values (${data.roomId}, ${data.iv}, ${data.body})
      returning id
    `)[0]?.id ?? 0
	};
});
var postGroveSignal_createServerFn_handler = createServerRpc({
	id: "1e40e5c2b9999326ea3562357e92bb0babfe8855dcb3f6c8ea91ffbd90ccba06",
	name: "postGroveSignal",
	filename: "src/lib/grove.functions.ts"
}, (opts) => postGroveSignal.__executeServer(opts));
var postGroveSignal = createServerFn({ method: "POST" }).validator((input) => signalSchema.parse(input)).handler(postGroveSignal_createServerFn_handler, async ({ data }) => {
	if (!await liveRoom(data.roomId)) return {
		ok: false,
		error: "This chamber has closed."
	};
	await (await getSql())`
      insert into grove_signals (room_id, to_peer, from_peer, kind, payload)
      values (${data.roomId}, ${data.to}, ${data.from}, ${data.kind}, ${data.payload})
    `;
	return { ok: true };
});
//#endregion
export { createGroveRoom_createServerFn_handler, pollGrove_createServerFn_handler, postGroveMessage_createServerFn_handler, postGroveSignal_createServerFn_handler };
