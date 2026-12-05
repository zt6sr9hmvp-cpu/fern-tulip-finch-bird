import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";

const roomId = z.string().regex(/^[a-z0-9]{10,16}$/);
const peerId = z.string().regex(/^[a-z0-9]{8,24}$/);
const modeSchema = z.enum(["chat", "voice", "video"]);

const createSchema = z.object({ mode: modeSchema });
const postMessageSchema = z.object({
  roomId,
  iv: z.string().regex(/^[A-Za-z0-9+/=]{8,64}$/),
  body: z.string().regex(/^[A-Za-z0-9+/=]{16,20000}$/),
});
const pollSchema = z.object({
  roomId,
  peerId,
  afterMessage: z.coerce.number().int().min(0),
  afterSignal: z.coerce.number().int().min(0),
});
const signalSchema = z.object({
  roomId,
  from: peerId,
  to: peerId,
  kind: z.enum(["offer", "answer", "ice"]),
  payload: z.string().min(2).max(32000),
});

function newRoomId() {
  const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  let id = "";
  for (const byte of bytes) id += alphabet[byte % alphabet.length];
  return id;
}

async function expireOld() {
  const sql = await getSql();
  const stale = await sql<{ id: string }>`
    select id from grove_rooms where expires_at < now() limit 40
  `;
  for (const row of stale) {
    await sql`delete from grove_signals where room_id = ${row.id}`;
    await sql`delete from grove_peers where room_id = ${row.id}`;
    await sql`delete from grove_messages where room_id = ${row.id}`;
    await sql`delete from grove_rooms where id = ${row.id}`;
  }
}

async function liveRoom(id: string) {
  const sql = await getSql();
  const rows = await sql<{ id: string; mode: "chat" | "voice" | "video" }>`
    select id, mode from grove_rooms where id = ${id} and expires_at > now()
  `;
  return rows[0] ?? null;
}

export const createGroveRoom = createServerFn({ method: "POST" })
  .validator((input: unknown) => createSchema.parse(input))
  .handler(async ({ data }) => {
    await expireOld();
    const sql = await getSql();
    const id = newRoomId();
    await sql`
      insert into grove_rooms (id, mode, expires_at)
      values (${id}, ${data.mode}, now() + interval '24 hours')
    `;
    return { id, mode: data.mode };
  });

export const pollGrove = createServerFn({ method: "GET" })
  .validator((input: unknown) => pollSchema.parse(input))
  .handler(async ({ data }) => {
    const room = await liveRoom(data.roomId);
    if (!room) return { ok: false as const, error: "This chamber has closed." };
    const sql = await getSql();
    await sql`
      insert into grove_peers (room_id, peer_id, last_seen)
      values (${data.roomId}, ${data.peerId}, now())
      on conflict (room_id, peer_id)
      do update set last_seen = now()
    `;
    const peers = await sql<{ peer_id: string }>`
      select peer_id from grove_peers
      where room_id = ${data.roomId}
        and last_seen > now() - interval '45 seconds'
      order by peer_id
      limit 8
    `;
    const messages = await sql<{ id: number; iv: string; body: string }>`
      select id, iv, body from (
        select id, iv, body from grove_messages
        where room_id = ${data.roomId} and id > ${data.afterMessage}
        order by id desc
        limit 200
      ) recent
      order by id asc
    `;
    const signals = await sql<{ id: number; from_peer: string; kind: string; payload: string }>`
      select id, from_peer, kind, payload from grove_signals
      where room_id = ${data.roomId}
        and to_peer = ${data.peerId}
        and id > ${data.afterSignal}
      order by id asc
      limit 100
    `;
    if (Math.random() < 0.05) {
      await sql`delete from grove_signals where created_at < now() - interval '3 minutes'`;
      await sql`delete from grove_peers where last_seen < now() - interval '2 minutes'`;
    }
    return {
      ok: true as const,
      mode: room.mode,
      peers: peers.map((row) => row.peer_id),
      messages,
      signals: signals.map((row) => ({
        id: row.id,
        from: row.from_peer,
        kind: row.kind,
        payload: row.payload,
      })),
    };
  });

export const postGroveMessage = createServerFn({ method: "POST" })
  .validator((input: unknown) => postMessageSchema.parse(input))
  .handler(async ({ data }) => {
    const room = await liveRoom(data.roomId);
    if (!room) return { ok: false as const, error: "This chamber has closed." };
    const sql = await getSql();
    const rows = await sql<{ id: number }>`
      insert into grove_messages (room_id, iv, body)
      values (${data.roomId}, ${data.iv}, ${data.body})
      returning id
    `;
    return { ok: true as const, id: rows[0]?.id ?? 0 };
  });

export const postGroveSignal = createServerFn({ method: "POST" })
  .validator((input: unknown) => signalSchema.parse(input))
  .handler(async ({ data }) => {
    const room = await liveRoom(data.roomId);
    if (!room) return { ok: false as const, error: "This chamber has closed." };
    const sql = await getSql();
    await sql`
      insert into grove_signals (room_id, to_peer, from_peer, kind, payload)
      values (${data.roomId}, ${data.to}, ${data.from}, ${data.kind}, ${data.payload})
    `;
    return { ok: true as const };
  });
