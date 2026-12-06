import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { Sql } from "./db.ts";
import { handleFeedIngest, signFeedPayload, RATE_LIMIT_PER_MINUTE } from "./feed-ingest.server.ts";

const SECRET = "test-feed-secret";
let pg: PGlite;

function toSql(): Sql {
  const run = async (text: string, params: unknown[] = []) => (await pg.query(text, params)).rows as never[];
  const sql = ((strings: TemplateStringsArray, ...values: unknown[]) => {
    let text = strings[0];
    values.forEach((_, i) => (text += `$${i + 1}${strings[i + 1]}`));
    return run(text, values);
  }) as unknown as Sql;
  sql.query = ((text: string, params?: unknown[]) => run(text, params)) as Sql["query"];
  return sql;
}

const now = Math.floor(Date.now() / 1000);
const item = (over: Record<string, unknown> = {}) => ({
  title: "Bot note",
  body: "Unverified summary",
  country: "GB",
  kind: "legal_update",
  source: "grok-bot-1",
  externalId: "a1",
  ...over,
});

function post(payload: unknown, opts: { secret?: string; ts?: number; raw?: string; sig?: string | null } = {}) {
  const raw = opts.raw ?? JSON.stringify(payload);
  const ts = String(opts.ts ?? now);
  const headers: Record<string, string> = { "x-grok-timestamp": ts };
  if (opts.sig !== null) headers["x-grok-signature"] = opts.sig ?? `sha256=${signFeedPayload(opts.secret ?? SECRET, ts, raw)}`;
  return handleFeedIngest(new Request("http://x/api/newsfeed/ingest", { method: "POST", body: raw, headers }), {
    secret: SECRET,
    getSql: async () => toSql(),
    nowSeconds: now,
  });
}

const count = async () => Number(((await pg.query("select count(*) as n from newsfeed_items")).rows[0] as { n: number }).n);

describe("grok feed ingestion", () => {
  before(async () => {
    pg = new PGlite();
    await pg.exec(await readFile(new URL("../../migrations/0003_payments.sql", import.meta.url), "utf8"));
  });

  it("503s when the secret is not configured", async () => {
    const res = await handleFeedIngest(new Request("http://x", { method: "POST", body: "{}" }), {
      secret: undefined,
      getSql: async () => toSql(),
    });
    assert.equal(res.status, 503);
  });

  it("rejects missing, wrong, and stale signatures without writing", async () => {
    assert.equal((await post(item(), { sig: null })).status, 401);
    assert.equal((await post(item(), { secret: "other" })).status, 401);
    assert.equal((await post(item(), { sig: "sha256=zz" })).status, 401);
    assert.equal((await post(item(), { ts: now - 3600 })).status, 401);
    assert.equal(await count(), 0);
  });

  it("rejects a body altered after signing", async () => {
    const raw = JSON.stringify(item());
    const sig = `sha256=${signFeedPayload(SECRET, String(now), raw)}`;
    assert.equal((await post(null, { raw: raw.replace("Bot note", "Evil"), sig })).status, 401);
  });

  it("validates the item", async () => {
    assert.equal((await post(item({ kind: "matter_created" }))).status, 400);
    assert.equal((await post(item({ source: "platform" }))).status, 400);
    assert.equal((await post(item({ title: "" }))).status, 400);
    assert.equal((await post(item({ extra: 1 }))).status, 400);
    assert.equal((await post(item({ kind: "solicitor_joined", country: undefined }))).status, 400);
    assert.equal((await post(item({ url: "javascript:alert(1)" }))).status, 400);
    assert.equal((await post(null, { raw: "not json" })).status, 400);
    assert.equal(await count(), 0);
  });

  it("stores a signed item in the right feed and ignores replays", async () => {
    const res = await post(item());
    assert.equal(res.status, 201);
    assert.equal((await res.json()).feed, "precedents");
    const again = await post(item());
    assert.equal(again.status, 200);
    assert.equal((await again.json()).duplicate, true);
    assert.equal((await post(item({ kind: "solicitor_joined", country: "US", externalId: "a2" }))).status, 201);
    const rows = (await pg.query("select feed from newsfeed_items order by id")).rows as { feed: string }[];
    assert.deepEqual(rows.map((r) => r.feed), ["precedents", "us_solicitors"]);
  });

  it("rate limits bot submissions", async () => {
    let last = 0;
    for (let i = 0; i < RATE_LIMIT_PER_MINUTE + 1; i++) last = (await post(item({ externalId: `r${i}` }))).status;
    assert.equal(last, 429);
  });
});
