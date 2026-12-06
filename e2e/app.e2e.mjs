import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import {
  BASE_URL,
  createMatter,
  enter,
  launchBrowser,
  newTrackedContext,
  register,
  startServer,
  stopServer,
} from "./helpers.mjs";

const run = Date.now().toString(36);
const PASSWORD = "correct-horse-battery";
let browser;

before(async () => {
  await startServer();
  browser = await launchBrowser();
});

after(async () => {
  await browser?.close();
  stopServer();
});

test("register, sign in, create a matter, and the dashboard scopes matters to each user", async () => {
  const alice = await newTrackedContext(browser);
  const bob = await newTrackedContext(browser);
  try {
    const page = await alice.context.newPage();
    await register(page, "Alice", `alice-${run}@example.com`, PASSWORD);
    const aliceMatterId = await createMatter(page, `Alice Trading ${run}`);
    await page.goto(`${BASE_URL}/dashboard`);
    await page.getByText(`Alice Trading ${run}`).first().waitFor();

    // Sign out (drop the session) and sign back in with the same credentials.
    await alice.context.clearCookies();
    await page.evaluate(() => sessionStorage.removeItem("grok-auth.bearer-token"));
    await enter(page, "/login");
    await page.getByLabel("Email").fill(`alice-${run}@example.com`);
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.waitForURL("**/dashboard", { waitUntil: "commit" });
    await page.getByText(`Alice Trading ${run}`).first().waitFor();

    const other = await bob.context.newPage();
    await register(other, "Bob", `bob-${run}@example.com`, PASSWORD);
    await createMatter(other, `Bob Holdings ${run}`);
    await other.goto(`${BASE_URL}/dashboard`);
    await other.getByText(`Bob Holdings ${run}`).first().waitFor();
    assert.equal(await other.getByText(`Alice Trading ${run}`).count(), 0, "bob must not see alice's matter");

    await page.goto(`${BASE_URL}/dashboard`);
    await page.getByText(`Alice Trading ${run}`).first().waitFor();
    assert.equal(await page.getByText(`Bob Holdings ${run}`).count(), 0, "alice must not see bob's matter");

    // A second user cannot open the first user's matter.
    await other.goto(`${BASE_URL}/matters/${aliceMatterId}`);
    await other.getByRole("heading", { name: "That matter is not here" }).waitFor();
    assert.equal(await other.getByText(`Alice Trading ${run}`).count(), 0);

    assert.deepEqual(alice.problems, []);
    // Bob's deliberately forbidden fetch is the only expected failed load.
    assert.deepEqual(
      bob.problems.filter((problem) => !/status of 40[34]/.test(problem)),
      [],
    );
    assert.deepEqual([...alice.external, ...bob.external], []);
  } finally {
    await alice.context.close();
    await bob.context.close();
  }
});

test("policy pages and the newsfeed render without console errors", async () => {
  const { context, problems, external } = await newTrackedContext(browser);
  try {
    const page = await context.newPage();
    for (const [path, heading] of [
      ["/privacy", "Privacy policy"],
      ["/terms", "Terms of use"],
      ["/refunds", "Refund policy"],
    ]) {
      await enter(page, path);
      await page.getByRole("heading", { level: 1, name: new RegExp(heading, "i") }).waitFor();
    }
    await register(page, "Carol", `carol-${run}@example.com`, PASSWORD);
    await enter(page, "/newsfeed");
    await page.getByRole("heading", { name: "What is moving" }).waitFor();
    // Seed feeds are labelled as samples, never presented as real data.
    await page.getByText(/sample/).first().waitFor();
    assert.deepEqual(problems, []);
    assert.deepEqual(external, []);
  } finally {
    await context.close();
  }
});

test("the location check contacts no third party unless the visitor opts in", async () => {
  const { context, problems, external } = await newTrackedContext(browser, { passGate: false });
  try {
    const page = await context.newPage();
    await page.route(/^https:\/\/ipwho\.is\//, (route) => route.abort());
    await page.goto(`${BASE_URL}/`);
    await page.getByRole("heading", { name: /public position|Real network position|datacenter|network/i }).waitFor();
    await page.getByRole("button", { name: "Look up my network position" }).waitFor({ state: "visible" });
    await page.waitForFunction(() => !document.body.innerText.includes("Checking"), null, { timeout: 15000 });
    assert.deepEqual(await page.evaluate(() => window.__iceServers), [], "no STUN server before opt-in");
    assert.deepEqual(external, [], "no third-party request before opt-in");

    await page.getByRole("button", { name: "Look up my network position" }).click();
    await page.waitForFunction(() => window.__iceServers.length > 0);
    assert.ok(
      (await page.evaluate(() => JSON.stringify(window.__iceServers))).includes("stun:"),
      "STUN is used once the visitor opts in",
    );
    assert.deepEqual(
      problems.filter((problem) => !/ipwho|ERR_FAILED|Failed to load resource/.test(problem)),
      [],
    );
  } finally {
    await context.close();
  }
});
