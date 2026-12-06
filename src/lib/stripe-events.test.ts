import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type Stripe from "stripe";
import type { Sql } from "./db.ts";
import { handleStripeEvent } from "./stripe-events.server.ts";

let pg: PGlite;
let failNext = false;

function toSql(): Sql {
  const run = async (text: string, params: unknown[] = []) => {
    if (failNext && /insert into payments/.test(text)) {
      failNext = false;
      throw new Error("boom");
    }
    return (await pg.query(text, params)).rows as never[];
  };
  const sql = ((strings: TemplateStringsArray, ...values: unknown[]) => {
    let text = strings[0];
    values.forEach((_, i) => (text += `$${i + 1}${strings[i + 1]}`));
    return run(text, values);
  }) as unknown as Sql;
  sql.query = ((text: string, params?: unknown[]) => run(text, params)) as Sql["query"];
  return sql;
}

const event = (id: string, type: string, object: unknown) =>
  ({ id, type, data: { object } }) as unknown as Stripe.Event;

const session = (over: Record<string, unknown> = {}) => ({
  id: "cs_1",
  mode: "payment",
  payment_status: "paid",
  payment_intent: "pi_1",
  amount_total: 45000,
  currency: "gbp",
  metadata: { user_id: "u1", matter_id: "m1", tier_id: "opening-small-gb" },
  ...over,
});

describe("handleStripeEvent", () => {
  before(async () => {
    pg = new PGlite();
    await pg.exec(await readFile(new URL("../../migrations/0003_payments.sql", import.meta.url), "utf8"));
  });

  it("marks the payment paid, activates the matter, and ignores a replay", async () => {
    const sql = toSql();
    await pg.query(
      "insert into matters (id, user_id, business_name, size, direction, issue) values ('m1','u1','Acme','small','we-approach','x')",
    );
    const e = event("evt_1", "checkout.session.completed", session());
    assert.equal(await handleStripeEvent(sql, e), "processed");
    assert.equal(await handleStripeEvent(sql, e), "duplicate");
    const payments = (await pg.query("select status, amount from payments")).rows;
    assert.deepEqual(payments, [{ status: "paid", amount: 45000 }]);
    const matter = (await pg.query("select status from matters where id='m1'")).rows;
    assert.deepEqual(matter, [{ status: "active" }]);
  });

  it("releases the claim when processing fails so a retry can succeed", async () => {
    const sql = toSql();
    const e = event("evt_2", "checkout.session.completed", session({ id: "cs_2" }));
    failNext = true;
    await assert.rejects(handleStripeEvent(sql, e), /boom/);
    assert.equal((await pg.query("select 1 from stripe_events where event_id='evt_2'")).rows.length, 0);
    assert.equal(await handleStripeEvent(sql, e), "processed");
  });

  it("records subscription lifecycle and renewal invoices without double counting", async () => {
    const sql = toSql();
    const sub = {
      id: "sub_1",
      customer: "cus_1",
      status: "active",
      metadata: { user_id: "u1", matter_id: "m1", tier_id: "cover-small-gb" },
      items: { data: [{ current_period_end: 1800000000 }] },
    };
    await handleStripeEvent(sql, event("evt_3", "customer.subscription.created", sub));
    await handleStripeEvent(sql, event("evt_4", "customer.subscription.updated", { ...sub, status: "past_due" }));
    const rows = (await pg.query("select status, user_id from subscriptions")).rows;
    assert.deepEqual(rows, [{ status: "past_due", user_id: "u1" }]);

    const invoice = (id: string, reason: string) => ({
      id,
      billing_reason: reason,
      amount_paid: 29900,
      currency: "gbp",
      parent: { subscription_details: { subscription: "sub_1", metadata: sub.metadata } },
    });
    await handleStripeEvent(sql, event("evt_5", "invoice.paid", invoice("in_1", "subscription_create")));
    await handleStripeEvent(sql, event("evt_6", "invoice.paid", invoice("in_2", "subscription_cycle")));
    const invoices = (await pg.query("select stripe_invoice_id, product_slug from payments where stripe_invoice_id is not null")).rows;
    assert.deepEqual(invoices, [{ stripe_invoice_id: "in_2", product_slug: "cover-small-gb" }]);
  });

  it("marks async failures and full refunds, and never revives a refunded payment", async () => {
    const sql = toSql();
    await handleStripeEvent(sql, event("evt_7", "checkout.session.completed", session({ id: "cs_3", payment_status: "unpaid", payment_intent: "pi_3" })));
    await handleStripeEvent(sql, event("evt_8", "checkout.session.async_payment_failed", { id: "cs_3" }));
    assert.deepEqual((await pg.query("select status from payments where stripe_session_id='cs_3'")).rows, [{ status: "failed" }]);

    await handleStripeEvent(sql, event("evt_9", "charge.refunded", { payment_intent: "pi_1", refunded: false }));
    assert.deepEqual((await pg.query("select status from payments where stripe_session_id='cs_1'")).rows, [{ status: "paid" }]);
    await handleStripeEvent(sql, event("evt_10", "charge.refunded", { payment_intent: "pi_1", refunded: true }));
    await handleStripeEvent(sql, event("evt_11", "checkout.session.completed", session()));
    assert.deepEqual((await pg.query("select status from payments where stripe_session_id='cs_1'")).rows, [{ status: "refunded" }]);
  });

  it("migration 0003 can be applied twice without error", async () => {
    const text = await readFile(new URL("../../migrations/0003_payments.sql", import.meta.url), "utf8");
    await pg.exec(text);
    await pg.exec(text);
  });
});
