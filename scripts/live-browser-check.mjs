// Keyless live browser test using installed Chrome + Chrome DevTools Protocol (CDP).
// Requires zero npm packages (Node 22+ built-in WebSocket + fetch).
// Covers ONLY what is possible WITHOUT an API key:
//   - Loads live Site A, monitors all network requests, console errors, and CSP violations
//   - Confirms ZERO requests go to Site B's host before any consent
//   - Fills the profile form, clicks "Find schemes", checks results cards & official source links
//   - Loads Site B's /bridge/action-bridge.html in a hidden iframe from Site A's origin
//     and confirms no CSP or X-Frame-Options blocking error occurred
//
// NOT covered (needs human click-test with a low-limit key):
//   - Real LLM answer, consent Allow/Decline with a live model, multilingual answer quality.

import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import os from "node:os";
import path from "node:path";

const SITE_A = "https://scheme-saathi.scheme-saathi.workers.dev/";
const SITE_B_HOST = "scheme-saathi-desk.scheme-saathi.workers.dev";
const SITE_B_BRIDGE = `https://${SITE_B_HOST}/bridge/action-bridge.html`;
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9223;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForJson(url, tries = 30) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {}
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`JS error: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function main() {
  const userDataDir = path.join(os.tmpdir(), `oaw-live-check-${Date.now()}`);
  const proc = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let client;
  try {
    const targets = await waitForJson(`http://127.0.0.1:${PORT}/json/list`);
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    client = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await client.connect();

    const requests = [];
    const consoleErrors = [];
    const cspViolations = [];

    await client.send("Network.enable");
    await client.send("Runtime.enable");
    await client.send("Page.enable");

    client.on("Network.requestWillBeSent", (p) => {
      requests.push(p.request.url);
    });
    client.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error") {
        const text = (p.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
        consoleErrors.push(text);
        if (/content security policy|refused to/i.test(text)) cspViolations.push(text);
      }
    });
    client.on("Runtime.exceptionThrown", (p) => {
      consoleErrors.push(p.exceptionDetails?.text || "exception");
    });

    await client.send("Page.navigate", { url: SITE_A });

    // Wait up to 15s for schemes.json to load and initial cards to render
    let ready = false;
    for (let i = 0; i < 30; i++) {
      const count = await client.eval(`document.querySelectorAll("#results-grid .scheme-card").length`);
      if (count >= 5) {
        ready = true;
        break;
      }
      await sleep(500);
    }
    assert.equal(ready, true, "Timed out waiting for scheme cards to render");

    // 1. Check zero requests to Site B before consent
    const preConsentToB = requests.filter((u) => u.includes(SITE_B_HOST));
    console.log("PRE_CONSENT_REQUESTS_TO_B=" + preConsentToB.length);
    assert.equal(preConsentToB.length, 0, `Unexpected pre-consent requests to Site B: ${preConsentToB.join(", ")}`);

    // 2. Fill profile and click Find schemes
    const formCheck = await client.eval(`(() => {
      document.getElementById("profile-age").value = "35";
      document.getElementById("profile-state").value = "Tamil Nadu";
      document.getElementById("profile-occupation").value = "farmer";
      document.getElementById("profile-gender").value = "female";
      document.querySelector("#profile-form button[type='submit']").click();
      const summary = document.getElementById("results-summary")?.textContent || "";
      const cards = document.querySelectorAll("#results-grid .scheme-card").length;
      const links = [...document.querySelectorAll("#results-grid a.source-link")];
      const allSafe = links.every((a) => a.href.startsWith("https://") && a.rel.includes("noopener") && a.rel.includes("noreferrer"));
      const assistantStatus = document.getElementById("assistant-status")?.textContent || "";
      return { summary, cards, linkCount: links.length, allSafe, assistantStatus };
    })()`);
    console.log("FORM_CHECK=" + JSON.stringify(formCheck));
    assert.ok(formCheck.cards >= 5, "Expected >= 5 scheme cards");
    assert.equal(formCheck.allSafe, true, "Expected all source links to be HTTPS with noopener noreferrer");

    // 3. Test loading Site B bridge inside a hidden iframe from Site A's origin
    const bridgeResult = await client.eval(`new Promise((resolve) => {
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      const timer = setTimeout(() => resolve({ loaded: false, reason: "timeout" }), 8000);
      iframe.addEventListener("load", () => {
        clearTimeout(timer);
        resolve({ loaded: true, src: iframe.src });
      });
      iframe.addEventListener("error", () => {
        clearTimeout(timer);
        resolve({ loaded: false, reason: "error event" });
      });
      iframe.src = ${JSON.stringify(SITE_B_BRIDGE)};
      document.body.appendChild(iframe);
    })`);
    await sleep(1500);
    console.log("BRIDGE_IFRAME=" + JSON.stringify(bridgeResult));
    assert.equal(bridgeResult.loaded, true, "Expected Site B bridge iframe to load");

    const bridgeJsRequested = requests.some((u) => u.includes(`${SITE_B_HOST}/runtime/action-bridge.js`));
    const bridgeManifestRequested = requests.some((u) => u.includes(`${SITE_B_HOST}/bridge/agent-manifest.json`));
    console.log("BRIDGE_JS_LOADED=" + bridgeJsRequested);
    console.log("BRIDGE_MANIFEST_LOADED=" + bridgeManifestRequested);

    // Filter out expected benign console noise from no-key boot if any
    console.log("CSP_VIOLATIONS=" + JSON.stringify(cspViolations));
    console.log("CONSOLE_ERRORS=" + JSON.stringify(consoleErrors));
    assert.equal(cspViolations.length, 0, `CSP violations detected: ${cspViolations.join(" | ")}`);
    assert.equal(consoleErrors.length, 0, `Console errors detected: ${consoleErrors.join(" | ")}`);

    console.log("LIVE_KEYLESS_BROWSER_TEST=PASS");
  } finally {
    if (client) client.close();
    if (proc && !proc.killed) proc.kill("SIGKILL");
  }
}

main().catch((err) => {
  console.error("LIVE_KEYLESS_BROWSER_TEST=FAIL:", err.message);
  process.exit(1);
});
