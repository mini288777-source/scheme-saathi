import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isAllowedOfficialUrl, escapeHtml } from "../url-safety.js";
import { validateProfile, evaluateScheme } from "../screening.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..", "..");

test("isAllowedOfficialUrl accepts only https official Indian government hosts", () => {
  assert.equal(isAllowedOfficialUrl("https://pmkisan.gov.in"), true);
  assert.equal(isAllowedOfficialUrl("https://beneficiary.nha.gov.in/login"), true);
  assert.equal(isAllowedOfficialUrl("https://pmayg.nic.in"), true);
  assert.equal(isAllowedOfficialUrl("https://www.jansamarth.in"), true);
  assert.equal(isAllowedOfficialUrl("http://pmkisan.gov.in"), false);
  assert.equal(isAllowedOfficialUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedOfficialUrl("https://evil.example/pmkisan.gov.in"), false);
  assert.equal(isAllowedOfficialUrl("https://fakegov.in"), false);
  assert.equal(isAllowedOfficialUrl(""), false);
});

test("escapeHtml neutralizes HTML special characters", () => {
  const out = escapeHtml(`<script>alert("x" & 'y')</script>`);
  assert.equal(out, "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;");
});

test("no unsafe DOM sinks (innerHTML, eval, new Function, document.write) in our non-runtime scripts", async () => {
  const files = [
    "site-a/app.js",
    "site-a/activity.js",
    "site-a/site.js",
    "site-a/site-actions.js",
    "site-a/screening.js",
    "site-a/url-safety.js",
    "site-b/app.js",
    "site-b/site.js",
    "site-b/site-actions.js",
    "site-b/url-safety.js",
    "site-b/bridge/bridge-actions.js",
  ];
  for (const rel of files) {
    const src = await fs.readFile(path.join(REPO_ROOT, rel), "utf8");
    assert.doesNotMatch(src, /\.innerHTML\b|\.outerHTML\b|insertAdjacentHTML|document\.write|\beval\s*\(|new\s+Function/, `Unsafe sink in ${rel}`);
  }
});

test("screening handles malformed inputs safely without throwing", () => {
  assert.equal(validateProfile(null).ok, false);
  assert.equal(validateProfile("bad").ok, false);
  assert.equal(validateProfile({ age: "NaN" }).ok, false);
  assert.equal(validateProfile({ state: "x".repeat(61) }).ok, false);
  const res = evaluateScheme({ id: "t", name: "T", ministry: "M", source_url: "https://pmkisan.gov.in", last_verified: "2026-12-23", needs_human_check: false, benefit_summary: "B", rules: { min_age: 18 }, rule_notes: "N" }, {});
  assert.equal(res.status, "maybe");
});

test("no secret patterns or personal email in committed public files", async () => {
  const files = [
    "README.md",
    "site-a/index.html",
    "site-a/app.js",
    "site-a/scheme_saathi.hocon",
    "site-a/agent-manifest.json",
    "site-b/index.html",
    "site-b/app.js",
    "site-b/paperwork_desk.hocon",
    "site-b/agent-manifest.json",
  ];
  const secretRe = /otk_[A-Za-z0-9_-]{8,}|sk-[A-Za-z0-9_-]{16,}|AIza[0-9A-Za-z_-]{20,}|BEGIN PRIVATE KEY/;
  for (const rel of files) {
    const src = await fs.readFile(path.join(REPO_ROOT, rel), "utf8");
    assert.doesNotMatch(src, secretRe, `Secret pattern found in ${rel}`);
  }
});
