import { spawn } from "node:child_process";
import { chromium } from "playwright";

const PORT = process.env.E2E_PORT ?? "8080";
export const BASE_URL = process.env.E2E_BASE_URL ?? `http://127.0.0.1:${PORT}`;

let server = null;

async function reachable(url) {
  try {
    return (await fetch(url, { signal: AbortSignal.timeout(2000) })).ok;
  } catch {
    return false;
  }
}

/**
 * Use E2E_BASE_URL when given, otherwise start the dev server on its own port
 * with no Stripe or database credentials, so a test can never reach real Stripe
 * and the app runs on the embedded PGlite database.
 */
export async function startServer() {
  if (await reachable(BASE_URL)) return;
  if (process.env.E2E_BASE_URL) throw new Error(`E2E_BASE_URL ${BASE_URL} is not reachable`);
  const env = { ...process.env, GROK_PROJECT_ID: "" };
  for (const key of ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "DATABASE_URL", "GROK_FEED_SECRET"]) delete env[key];
  server = spawn(
    process.execPath,
    ["scripts/with-app-env.mjs", "vite", "dev", "--host", "127.0.0.1", "--port", PORT, "--strictPort"],
    { env, stdio: "ignore" },
  );
  for (let i = 0; i < 120; i += 1) {
    if (await reachable(BASE_URL)) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("dev server did not start");
}

export function stopServer() {
  server?.kill("SIGTERM");
  server = null;
}

export function launchBrowser() {
  return chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox"],
  });
}

/**
 * A fresh browser context whose console errors, uncaught errors and requests to
 * any non-local host are recorded. Stripe is mocked: its hosts are aborted.
 */
export async function newTrackedContext(browser, { passGate = true } = {}) {
  const context = await browser.newContext();
  const problems = [];
  const external = [];
  if (passGate) {
    // The visitor check gates every fresh session; pass it once up front.
    await context.addInitScript(() => {
      try {
        sessionStorage.setItem("intercity-entry", "1");
      } catch {
        // opaque-origin documents (about:blank) have no storage
      }
    });
  }
  await context.addInitScript(() => {
    window.__iceServers = [];
    const Native = window.RTCPeerConnection;
    if (Native) {
      window.RTCPeerConnection = function (config, ...rest) {
        window.__iceServers.push(...((config && config.iceServers) || []));
        return new Native(config, ...rest);
      };
      window.RTCPeerConnection.prototype = Native.prototype;
    }
  });
  await context.route(/^https?:\/\/([^/]*\.)?stripe\.(com|network)\//, (route) => route.abort());
  // Platform branding script (kept on purpose): stubbed so the sandbox's lack of
  // DNS does not surface as a console error, and excluded from the third-party list.
  await context.route("https://grok.com/grok-app-builder/extensions.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  context.on("request", (request) => {
    if (request.url().startsWith("https://grok.com/grok-app-builder/")) return;
    const { protocol, hostname } = new URL(request.url());
    if (protocol.startsWith("http") && hostname !== "127.0.0.1" && hostname !== "localhost") {
      external.push(request.url());
    }
  });
  context.on("page", (page) => {
    page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`console.error: ${message.text()}`);
    });
  });
  return { context, problems, external };
}

export async function enter(page, path = "/") {
  await page.goto(`${BASE_URL}${path}`);
}

export async function register(page, name, email, password) {
  await enter(page, "/register");
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL("**/dashboard", { waitUntil: "commit" });
}

export async function createMatter(page, business) {
  await page.goto(`${BASE_URL}/matters/new`);
  await page.getByLabel("Business").fill(business);
  await page.getByLabel("The current issue").fill("A late payment from a supplier.");
  await page.getByRole("button", { name: /Open the matter and pay/ }).click();
  await page.waitForURL(/\/matters\/[0-9a-f-]{36}$/);
  return new URL(page.url()).pathname.split("/").pop();
}
