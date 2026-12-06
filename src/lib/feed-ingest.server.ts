import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import type { Sql } from "./db.ts";

/** Reject signatures whose timestamp is further than this from the server clock (replay window). */
export const MAX_SKEW_SECONDS = 300;
/** At most this many bot-submitted items are accepted per rolling minute, across all instances. */
export const RATE_LIMIT_PER_MINUTE = 30;
export const MAX_BODY_BYTES = 16 * 1024;

/** Kinds a bot may submit, and the feed each lands in. Matter events stay platform-only. */
const KIND_FEED = {
  precedent: () => "precedents",
  legal_update: () => "precedents",
  repository_update: () => "repositories",
  service_integrated: () => "network",
  solicitor_joined: (country: "GB" | "US") => (country === "GB" ? "uk_solicitors" : "us_solicitors"),
} as const;

const itemSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    body: z.string().trim().max(2000).optional(),
    country: z.enum(["GB", "US"]).optional(),
    kind: z.enum(["precedent", "legal_update", "repository_update", "service_integrated", "solicitor_joined"]),
    source: z
      .string()
      .trim()
      .min(1)
      .max(64)
      .regex(/^[\w .:-]+$/)
      .refine((value) => value.toLowerCase() !== "platform" && value.toLowerCase() !== "placeholder", "reserved"),
    url: z.string().url().max(500).regex(/^https?:\/\//i).optional(),
    externalId: z.string().trim().min(1).max(128).optional(),
  })
  .strict()
  .refine((item) => item.kind !== "solicitor_joined" || item.country, { message: "country is required" });

export type FeedItemInput = z.infer<typeof itemSchema>;

/** Hex HMAC-SHA256 over `${timestamp}.${rawBody}`; this is what a bot sends as `x-grok-signature: sha256=<hex>`. */
export function signFeedPayload(secret: string, timestamp: string, rawBody: string) {
  return createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
}

export function verifyFeedSignature(
  secret: string,
  timestamp: string | null,
  signatureHeader: string | null,
  rawBody: string,
  nowSeconds = Math.floor(Date.now() / 1000),
) {
  if (!timestamp || !signatureHeader || !/^\d{1,12}$/.test(timestamp)) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > MAX_SKEW_SECONDS) return false;
  const provided = signatureHeader.startsWith("sha256=") ? signatureHeader.slice(7) : "";
  if (!/^[0-9a-f]{64}$/i.test(provided)) return false;
  return timingSafeEqual(
    Buffer.from(signFeedPayload(secret, timestamp, rawBody), "hex"),
    Buffer.from(provided, "hex"),
  );
}

function json(status: number, body: Record<string, unknown>, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers });
}

/**
 * Signed feed ingestion for a Grok bot. The signature is checked over the raw
 * body before it is parsed; nothing is written for an unsigned, stale,
 * malformed or rate-limited request.
 */
export async function handleFeedIngest(
  request: Request,
  deps: { secret: string | undefined; getSql: () => Promise<Sql>; nowSeconds?: number },
): Promise<Response> {
  if (!deps.secret) return json(503, { error: "Feed ingestion is not configured" });
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return json(413, { error: "Payload too large" });
  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody) > MAX_BODY_BYTES) return json(413, { error: "Payload too large" });
  const ok = verifyFeedSignature(
    deps.secret,
    request.headers.get("x-grok-timestamp"),
    request.headers.get("x-grok-signature"),
    rawBody,
    deps.nowSeconds,
  );
  if (!ok) return json(401, { error: "Invalid signature" });

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return json(400, { error: "Body must be JSON" });
  }
  const result = itemSchema.safeParse(parsed);
  if (!result.success) {
    return json(400, { error: "Invalid feed item", issues: result.error.issues.map((i) => i.path.join(".") || i.message) });
  }
  const item = result.data;

  const sql = await deps.getSql();
  const recent = await sql<{ n: number }>`
    select count(*) as n from newsfeed_items
    where source not in ('platform', 'placeholder') and created_at > now() - interval '1 minute'`;
  if (Number(recent[0]?.n ?? 0) >= RATE_LIMIT_PER_MINUTE) {
    return json(429, { error: "Rate limit exceeded" }, { "retry-after": "60" });
  }

  const feed = KIND_FEED[item.kind](item.country ?? "GB");
  const inserted = await sql<{ id: number }>`
    insert into newsfeed_items (feed, kind, country, title, body, url, source, external_id)
    values (${feed}, ${item.kind}, ${item.country ?? null}, ${item.title}, ${item.body ?? null},
            ${item.url ?? null}, ${item.source}, ${item.externalId ?? null})
    on conflict (source, external_id) do nothing
    returning id`;
  return inserted.length
    ? json(201, { accepted: true, feed })
    : json(200, { accepted: false, duplicate: true });
}
