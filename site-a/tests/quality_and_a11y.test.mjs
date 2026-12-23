import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_A = path.resolve(__dirname, "..");

test("Site A index.html includes skip link, ARIA landmarks, mobile viewport, and Hindi/Tamil/Telugu sample prompts", async () => {
  const html = await fs.readFile(path.join(SITE_A, "index.html"), "utf8");
  assert.match(html, /class="skip-link"/);
  assert.match(html, /id="main-content"/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /role="status"/);
  assert.match(html, /role="alert"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /हिन्दी:/);
  assert.match(html, /தமிழ்:/);
  assert.match(html, /తెలుగు:/);
  assert.match(html, /Confirm on the official site before applying/i);
});

test("activity.js handles consent pending, declined, timeout, rate limit, and partner unreachable states", async () => {
  const src = await fs.readFile(path.join(SITE_A, "activity.js"), "utf8");
  assert.match(src, /recordConsentRequested/);
  assert.match(src, /recordConsentDecision/);
  assert.match(src, /declined/);
  assert.match(src, /Timeout:/);
  assert.match(src, /Rate limit:/);
  assert.match(src, /Partner unreachable:/);
});

test("styles.css supports prefers-reduced-motion, visible focus, and mobile breakpoint", async () => {
  const css = await fs.readFile(path.join(SITE_A, "styles.css"), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width:\s*640px\)/);
  assert.match(css, /\.skip-link/);
});
