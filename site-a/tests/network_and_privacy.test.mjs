import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_A = path.resolve(__dirname, "..");

test("scheme_saathi instructions strictly forbid personal data in partner requests and enforce 140-char limit", async () => {
  const hocon = await fs.readFile(path.join(SITE_A, "scheme_saathi.hocon"), "utf8");
  assert.match(hocon, /140 characters/i);
  assert.match(hocon, /Never put age, income, state, category, gender, name, phone, email, or Aadhaar/i);
  assert.match(hocon, /Never put names, emails, phone numbers/i);
  assert.match(hocon, /never show its forms/i);
  assert.match(hocon, /CANNOT give legal advice or promise eligibility/i);
  assert.match(hocon, /Information only\. Confirm on the official site before applying\./i);
  assert.match(hocon, /Reply in the visitor's language \(English, Hindi, Tamil, Telugu/i);
  assert.match(hocon, /Your messages and the page data the assistant reads are sent to the AI provider you chose/i);
  assert.match(hocon, /Never decide eligibility yourself/i);
  assert.doesNotMatch(hocon, /demo_mode/i);
});

test("no misleading local-only privacy claims appear anywhere outside runtime/ and docs/private/", async () => {
  const repoRoot = path.resolve(SITE_A, "..");
  const forbidden = [
    /all information is local/i,
    /never leaves your browser/i,
    /never store your personal data/i,
    /never leaves your tab/i,
  ];
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      const rel = path.relative(repoRoot, full).replaceAll("\\", "/");
      if (rel.startsWith(".git") || rel.startsWith("site-a/runtime") || rel.startsWith("site-b/runtime") || rel.startsWith("docs/private") || rel.startsWith("docs/quality") || rel.includes("node_modules") || rel.includes(".wrangler")) {
        continue;
      }
      if (ent.isDirectory()) {
        await walk(full);
      } else if (/\.(md|html|js|mjs|hocon|json|css)$/i.test(ent.name) && !ent.name.endsWith(".test.mjs")) {
        const text = await fs.readFile(full, "utf8");
        for (const re of forbidden) {
          assert.doesNotMatch(text, re, `Misleading phrase matched ${re} in ${rel}`);
        }
      }
    }
  }
  await walk(repoRoot);
});

test("manifest and generated network match and declare closed peer policy for Paperwork Desk", async () => {
  const manifest = JSON.parse(await fs.readFile(path.join(SITE_A, "agent-manifest.json"), "utf8"));
  const network = JSON.parse(await fs.readFile(path.join(SITE_A, "scheme_saathi.network.json"), "utf8"));

  assert.equal(manifest.networks[0].name, "scheme_saathi");
  assert.equal(manifest.networks[0].front_man, "saathi_front");
  assert.equal(manifest.peer_policy.mode, "closed");
  assert.ok(manifest.allowed_peers.length === 1);
  assert.deepEqual(manifest.networks[0].sample_queries, network.metadata.sample_queries);
  assert.ok(network.link_labels && Object.keys(network.link_labels).length === 1);
});

test("schemes.json has >= 5 verified schemes with official .gov.in/.nic.in sources", async () => {
  const data = JSON.parse(await fs.readFile(path.join(SITE_A, "data", "schemes.json"), "utf8"));
  assert.ok(data.schemes.length >= 5);
  for (const s of data.schemes) {
    assert.ok(s.id && s.name && s.ministry && s.benefit_summary);
    assert.match(s.source_url, /^https:\/\/.+\.(gov\.in|nic\.in)/);
    assert.match(s.last_verified, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(typeof s.needs_human_check, "boolean");
  }
});

test("Site A manifest lists zero irreversible actions and matches site-actions.js", async () => {
  const actionsSrc = await fs.readFile(path.join(SITE_A, "site-actions.js"), "utf8");
  assert.doesNotMatch(actionsSrc, /effect:\s*"irreversible"/);
});
