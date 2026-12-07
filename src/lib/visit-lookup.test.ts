import assert from "node:assert/strict";
import test from "node:test";
import { lookupIp } from "./visit-lookup.server.ts";

test("position lookup never contacts the provider without explicit consent", async () => {
  const unexpectedFetch: typeof fetch = async () => {
    throw new Error("provider was contacted");
  };
  assert.equal(await lookupIp("8.8.8.8", false, unexpectedFetch), null);
});

test("an opted-in lookup contacts the provider and normalizes its response", async () => {
  let url = "";
  const fetcher: typeof fetch = async (input) => {
    url = String(input);
    return Response.json({ ip: "8.8.8.8", city: "London", latitude: 51.5, longitude: -0.1 });
  };
  const result = await lookupIp("8.8.8.8", true, fetcher);
  assert.equal(url, "https://ipwho.is/8.8.8.8");
  assert.equal(result?.city, "London");
});

test("an unsuccessful provider response does not produce a position", async () => {
  const fetcher: typeof fetch = async () => Response.json({ success: false });
  assert.equal(await lookupIp("8.8.8.8", true, fetcher), null);
});
