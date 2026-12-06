import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { createMatterSchema, matterReference, type Matter } from "@/lib/matters";
import { recordNewsfeedEvent } from "@/lib/newsfeed.server";

type MatterRow = {
  id: string;
  business_name: string;
  size: Matter["size"];
  direction: Matter["direction"];
  issue: string;
  country: Matter["country"];
  status: Matter["status"];
  created_at: string | Date;
  updated_at: string | Date;
};

export type PaymentSummary = {
  id: string;
  matterId: string | null;
  amount: number;
  currency: string;
  status: string;
  productSlug: string;
  createdAt: string;
};

type PaymentRow = {
  id: string;
  matter_id: string | null;
  amount: number;
  currency: string;
  status: string;
  product_slug: string;
  created_at: string | Date;
};

const MATTER_COLUMNS = "id, business_name, size, direction, issue, country, status, created_at, updated_at";

function toMatter(row: MatterRow): Matter {
  return {
    id: row.id,
    reference: matterReference(row.id),
    businessName: row.business_name,
    size: row.size,
    direction: row.direction,
    issue: row.issue,
    country: row.country,
    status: row.status,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

function toPayment(row: PaymentRow): PaymentSummary {
  return {
    id: row.id,
    matterId: row.matter_id,
    amount: row.amount,
    currency: row.currency,
    status: row.status,
    productSlug: row.product_slug,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

const idSchema = z.object({ id: z.string().uuid() });

export const createMatter = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => createMatterSchema.parse(input))
  .handler(async ({ data, context }) => {
    const sql = await getSql();
    const id = crypto.randomUUID();
    const rows = await sql.query<MatterRow>(
      `insert into matters (id, user_id, business_name, size, direction, issue, country)
       values ($1, $2, $3, $4, $5, $6, $7) returning ${MATTER_COLUMNS}`,
      [id, context.userId, data.businessName, data.size, data.direction, data.issue, data.country],
    );
    await recordNewsfeedEvent(sql, {
      feed: "network",
      kind: "matter_created",
      country: data.country,
      title: "A matter was opened",
      body: `${data.size} business · ${data.country}`,
    });
    return toMatter(rows[0]);
  });

export const getDashboard = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const matters = await sql.query<MatterRow>(
      `select ${MATTER_COLUMNS} from matters where user_id = $1 order by created_at desc limit 100`,
      [context.userId],
    );
    const payments = await sql<PaymentRow>`
      select id, matter_id, amount, currency, status, product_slug, created_at
      from payments where user_id = ${context.userId}
      order by created_at desc limit 20`;
    return { matters: matters.map(toMatter), payments: payments.map(toPayment) };
  });

export const getMatter = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: unknown) => idSchema.parse(input))
  .handler(async ({ data, context }) => {
    const sql = await getSql();
    const rows = await sql.query<MatterRow>(
      `select ${MATTER_COLUMNS} from matters where id = $1 and user_id = $2`,
      [data.id, context.userId],
    );
    if (!rows[0]) return null;
    const payments = await sql<PaymentRow>`
      select id, matter_id, amount, currency, status, product_slug, created_at
      from payments where matter_id = ${data.id} and user_id = ${context.userId}
      order by created_at desc`;
    return { matter: toMatter(rows[0]), payments: payments.map(toPayment) };
  });

export const closeMatter = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => idSchema.parse(input))
  .handler(async ({ data, context }) => {
    const sql = await getSql();
    const rows = await sql.query<MatterRow>(
      `update matters set status = 'closed', updated_at = now()
       where id = $1 and user_id = $2 and status <> 'closed' returning ${MATTER_COLUMNS}`,
      [data.id, context.userId],
    );
    if (!rows[0]) return null;
    await recordNewsfeedEvent(sql, {
      feed: "network",
      kind: "matter_closed",
      country: rows[0].country,
      title: "A matter was closed",
    });
    return toMatter(rows[0]);
  });

/** Server-side check behind CoverGate: does the caller have a paid, active matter? */
export const getAccess = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const rows = await sql<{ id: string }>`
      select id from matters where user_id = ${context.userId} and status = 'active' limit 1`;
    return { hasActiveMatter: rows.length > 0 };
  });
