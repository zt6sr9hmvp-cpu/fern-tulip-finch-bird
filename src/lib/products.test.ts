import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_TIERS, coverTier, findTier, formatMoney, openingTier } from "./products.ts";
import { buildCheckoutParams } from "./checkout-params.server.ts";

describe("service tiers", () => {
  it("covers every size and country for both kinds with unique ids and env names", () => {
    assert.equal(SERVICE_TIERS.length, 4 * 2 * 2);
    assert.equal(new Set(SERVICE_TIERS.map((t) => t.id)).size, SERVICE_TIERS.length);
    assert.equal(new Set(SERVICE_TIERS.map((t) => t.priceIdEnv)).size, SERVICE_TIERS.length);
    for (const tier of SERVICE_TIERS) assert.ok(Number.isInteger(tier.amount) && tier.amount > 0);
  });

  it("prices by country currency and size", () => {
    assert.equal(openingTier("sole", "GB")?.currency, "gbp");
    assert.equal(openingTier("sole", "US")?.currency, "usd");
    assert.equal(coverTier("mid", "GB")?.mode, "subscription");
    assert.equal(findTier("opening-small-gb")?.priceIdEnv, "STRIPE_PRICE_OPENING_SMALL_GB");
    assert.equal(formatMoney(15000, "gbp"), "£150.00");
  });
});

describe("buildCheckoutParams", () => {
  const base = { userId: "u1", matterId: "m1", origin: "https://intercitylaw.com" };

  it("builds one-off inline-price checkout from the server tier", () => {
    const tier = openingTier("small", "GB")!;
    const params = buildCheckoutParams({ ...base, tier });
    assert.equal(params.mode, "payment");
    assert.deepEqual(params.metadata, { user_id: "u1", matter_id: "m1", tier_id: tier.id });
    assert.equal(params.line_items?.[0].price_data?.unit_amount, tier.amount);
    assert.match(params.success_url!, /^https:\/\/intercitylaw\.com\/pay\/success\?session_id=\{CHECKOUT_SESSION_ID\}$/);
    assert.ok(params.cancel_url!.startsWith("https://intercitylaw.com/pay/cancel"));
  });

  it("prefers a configured Stripe Price ID and recurs for cover", () => {
    const tier = coverTier("sole", "US")!;
    const withPrice = buildCheckoutParams({ ...base, tier, priceId: "price_123" });
    assert.deepEqual(withPrice.line_items, [{ price: "price_123", quantity: 1 }]);
    assert.equal(withPrice.mode, "subscription");
    const inline = buildCheckoutParams({ ...base, tier });
    assert.equal(inline.line_items?.[0].price_data?.recurring?.interval, "month");
    assert.equal(inline.subscription_data?.metadata?.matter_id, "m1");
  });
});
