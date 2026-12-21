import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  validateProfile,
  evaluateScheme,
  screenAllSchemes,
  buildLocalChecklist,
} from "../screening.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_A = path.resolve(__dirname, "..");

async function loadSchemes() {
  const raw = await fs.readFile(path.join(SITE_A, "data", "schemes.json"), "utf8");
  return JSON.parse(raw).schemes;
}

test("validateProfile accepts valid profiles and rejects bad fields without throwing", () => {
  const good = validateProfile({
    age: 32,
    state: "Tamil Nadu",
    occupation: "farmer",
    income_band: "1l_to_2_5l",
    category: "obc",
    gender: "female",
  });
  assert.equal(good.ok, true);
  assert.equal(good.profile.age, 32);

  assert.equal(validateProfile({ age: -1 }).ok, false);
  assert.equal(validateProfile({ age: 121 }).ok, false);
  assert.equal(validateProfile({ age: 25.5 }).ok, false);
  assert.equal(validateProfile({ occupation: "astronaut" }).ok, false);
  assert.equal(validateProfile({ income_band: "millionaire" }).ok, false);
  assert.equal(validateProfile({ category: "invalid" }).ok, false);
  assert.equal(validateProfile({ gender: "unknown" }).ok, false);
});

test("evaluateScheme handles min_age, max_age, occupations, gender, income_max_per_year, states, categories", () => {
  const synthetic = {
    id: "test-scheme",
    name: "Test Scheme",
    ministry: "Test",
    source_url: "https://example.gov.in",
    last_verified: "2026-12-21",
    needs_human_check: false,
    benefit_summary: "Test benefit",
    rules: {
      min_age: 18,
      max_age: 40,
      states: ["Tamil Nadu", "Kerala"],
      occupations: ["farmer", "artisan"],
      gender: ["female"],
      categories: ["sc", "st"],
      income_max_per_year: 250000,
    },
    rule_notes: "Notes",
  };

  const pass = evaluateScheme(synthetic, {
    age: 18,
    state: "Tamil Nadu",
    occupation: "farmer",
    gender: "female",
    category: "sc",
    income_band: "1l_to_2_5l",
  });
  assert.equal(pass.status, "eligible");

  const passMax = evaluateScheme(synthetic, {
    age: 40,
    state: "Kerala",
    occupation: "artisan",
    gender: "female",
    category: "st",
    income_band: "under_1l",
  });
  assert.equal(passMax.status, "eligible");

  const tooYoung = evaluateScheme(synthetic, { age: 17, state: "Tamil Nadu", occupation: "farmer", gender: "female", category: "sc", income_band: "under_1l" });
  assert.equal(tooYoung.status, "not_eligible");

  const tooOld = evaluateScheme(synthetic, { age: 41, state: "Tamil Nadu", occupation: "farmer", gender: "female", category: "sc", income_band: "under_1l" });
  assert.equal(tooOld.status, "not_eligible");

  const wrongState = evaluateScheme(synthetic, { age: 25, state: "Punjab", occupation: "farmer", gender: "female", category: "sc", income_band: "under_1l" });
  assert.equal(wrongState.status, "not_eligible");

  const overIncome = evaluateScheme(synthetic, { age: 25, state: "Tamil Nadu", occupation: "farmer", gender: "female", category: "sc", income_band: "2_5l_to_5l" });
  assert.equal(overIncome.status, "not_eligible");

  const missingFields = evaluateScheme(synthetic, { age: 25 });
  assert.equal(missingFields.status, "maybe");
  assert.ok(missingFields.missing_fields.length > 0);
});

test("real dataset screening covers PM-JAY 70+, PM-KISAN farmer, SSY girl child, PMJDY", async () => {
  const schemes = await loadSchemes();
  const senior = screenAllSchemes(schemes, { age: 72, occupation: "senior_citizen", gender: "male" });
  const pmjay = senior.results.find((r) => r.id === "pm-jay");
  assert.equal(pmjay.status, "eligible");
  assert.match(pmjay.deciding_rule, /70/);

  const farmer = screenAllSchemes(schemes, { age: 35, occupation: "farmer", gender: "male" });
  assert.equal(farmer.results.find((r) => r.id === "pm-kisan").status, "maybe"); // needs_human_check
  assert.equal(farmer.results.find((r) => r.id === "pmuy").status, "not_eligible"); // female only
  assert.equal(farmer.results.find((r) => r.id === "pmjdy").status, "eligible"); // needs_human_check false

  const girlChild = screenAllSchemes(schemes, { age: 8, gender: "female" });
  assert.equal(girlChild.results.find((r) => r.id === "ssy").status, "maybe"); // needs_human_check true, matches rules
  assert.equal(girlChild.results.find((r) => r.id === "pmjdy").status, "not_eligible"); // min_age 10
});

test("buildLocalChecklist generates local plain-text checklist with official sources", async () => {
  const schemes = await loadSchemes();
  const empty = buildLocalChecklist(schemes, []);
  assert.match(empty, /No schemes shortlisted/i);

  const text = buildLocalChecklist(schemes, ["pm-kisan", "pmjdy"], "Bring Aadhaar and passbook.");
  assert.match(text, /PM-KISAN/);
  assert.match(text, /https:\/\/pmkisan\.gov\.in/);
  assert.match(text, /Bring Aadhaar and passbook/);
  assert.match(text, /Confirm on the official site/i);
});
