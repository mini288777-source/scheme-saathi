// Pure deterministic eligibility screening engine for Scheme Saathi.
// Zero DOM access, zero network calls, zero LLM calls.

export const ALLOWED_GENDERS = ["female", "male", "other", "prefer_not_to_say"];
export const ALLOWED_OCCUPATIONS = [
  "farmer",
  "student",
  "entrepreneur",
  "self_employed",
  "salaried",
  "street_vendor",
  "artisan",
  "casual_labour",
  "unemployed",
  "homemaker",
  "senior_citizen",
];
export const ALLOWED_INCOME_BANDS = [
  "under_1l",
  "1l_to_2_5l",
  "2_5l_to_5l",
  "5l_to_8l",
  "above_8l",
];
export const ALLOWED_CATEGORIES = ["general", "obc", "sc", "st", "ews"];

export const INCOME_BAND_MAX_RUPEES = {
  under_1l: 100000,
  "1l_to_2_5l": 250000,
  "2_5l_to_5l": 500000,
  "5l_to_8l": 800000,
  above_8l: null,
};

export function validateProfile(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, reason: "Profile must be an object.", field: "profile" };
  }
  const profile = {};

  if (input.age !== undefined && input.age !== null && input.age !== "") {
    const age = Number(input.age);
    if (!Number.isFinite(age) || !Number.isInteger(age) || age < 0 || age > 120) {
      return { ok: false, reason: "Age must be a whole number between 0 and 120.", field: "age" };
    }
    profile.age = age;
  }

  if (input.state !== undefined && input.state !== null && String(input.state).trim() !== "") {
    const state = String(input.state).trim();
    if (state.length > 60) {
      return { ok: false, reason: "State name must be 60 characters or fewer.", field: "state" };
    }
    profile.state = state;
  }

  if (input.occupation !== undefined && input.occupation !== null && input.occupation !== "") {
    const occ = String(input.occupation).trim().toLowerCase();
    if (!ALLOWED_OCCUPATIONS.includes(occ)) {
      return {
        ok: false,
        reason: `Occupation must be one of: ${ALLOWED_OCCUPATIONS.join(", ")}.`,
        field: "occupation",
      };
    }
    profile.occupation = occ;
  }

  if (input.income_band !== undefined && input.income_band !== null && input.income_band !== "") {
    const band = String(input.income_band).trim().toLowerCase();
    if (!ALLOWED_INCOME_BANDS.includes(band)) {
      return {
        ok: false,
        reason: `Income band must be one of: ${ALLOWED_INCOME_BANDS.join(", ")}.`,
        field: "income_band",
      };
    }
    profile.income_band = band;
  }

  if (input.category !== undefined && input.category !== null && input.category !== "") {
    const cat = String(input.category).trim().toLowerCase();
    if (!ALLOWED_CATEGORIES.includes(cat)) {
      return {
        ok: false,
        reason: `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}.`,
        field: "category",
      };
    }
    profile.category = cat;
  }

  if (input.gender !== undefined && input.gender !== null && input.gender !== "") {
    const gender = String(input.gender).trim().toLowerCase();
    if (!ALLOWED_GENDERS.includes(gender)) {
      return {
        ok: false,
        reason: `Gender must be one of: ${ALLOWED_GENDERS.join(", ")}.`,
        field: "gender",
      };
    }
    profile.gender = gender;
  }

  return { ok: true, profile };
}

export function evaluateScheme(scheme, profile = {}) {
  const rules = scheme.rules || {};
  const failed = [];
  const missing = [];
  const passed = [];

  if (rules.min_age !== undefined) {
    if (profile.age === undefined) {
      missing.push(`Minimum age is ${rules.min_age} (age not provided).`);
    } else if (profile.age < rules.min_age) {
      failed.push(`Minimum age is ${rules.min_age} (your age: ${profile.age}).`);
    } else {
      passed.push(`Meets minimum age ${rules.min_age} (your age: ${profile.age}).`);
    }
  }

  if (rules.max_age !== undefined) {
    if (profile.age === undefined) {
      missing.push(`Maximum age is ${rules.max_age} (age not provided).`);
    } else if (profile.age > rules.max_age) {
      failed.push(`Maximum age is ${rules.max_age} (your age: ${profile.age}).`);
    } else {
      passed.push(`Meets maximum age ${rules.max_age} (your age: ${profile.age}).`);
    }
  }

  if (Array.isArray(rules.states) && rules.states.length > 0) {
    if (!profile.state) {
      missing.push(`Limited to states: ${rules.states.join(", ")} (state not provided).`);
    } else if (!rules.states.map((s) => s.toLowerCase()).includes(profile.state.toLowerCase())) {
      failed.push(`Limited to states: ${rules.states.join(", ")} (your state: ${profile.state}).`);
    } else {
      passed.push(`State ${profile.state} is covered.`);
    }
  }

  if (Array.isArray(rules.occupations) && rules.occupations.length > 0) {
    if (!profile.occupation) {
      missing.push(
        `Targets occupations: ${rules.occupations.join(", ")} (occupation not provided).`
      );
    } else if (
      !rules.occupations.map((o) => o.toLowerCase()).includes(profile.occupation.toLowerCase())
    ) {
      failed.push(
        `Targets occupations: ${rules.occupations.join(", ")} (your occupation: ${profile.occupation}).`
      );
    } else {
      passed.push(`Occupation "${profile.occupation}" matches scheme target.`);
    }
  }

  if (Array.isArray(rules.gender) && rules.gender.length > 0) {
    if (!profile.gender || profile.gender === "prefer_not_to_say") {
      missing.push(`Restricted to gender: ${rules.gender.join(", ")} (gender not provided).`);
    } else if (!rules.gender.map((g) => g.toLowerCase()).includes(profile.gender.toLowerCase())) {
      failed.push(`Restricted to gender: ${rules.gender.join(", ")} (selected: ${profile.gender}).`);
    } else {
      passed.push(`Gender "${profile.gender}" matches scheme rule.`);
    }
  }

  if (Array.isArray(rules.categories) && rules.categories.length > 0) {
    if (!profile.category) {
      missing.push(`Limited to categories: ${rules.categories.join(", ")} (category not provided).`);
    } else if (
      !rules.categories.map((c) => c.toLowerCase()).includes(profile.category.toLowerCase())
    ) {
      failed.push(
        `Limited to categories: ${rules.categories.join(", ")} (selected: ${profile.category}).`
      );
    } else {
      passed.push(`Category "${profile.category}" matches scheme rule.`);
    }
  }

  if (rules.income_max_per_year !== undefined) {
    if (!profile.income_band) {
      missing.push(`Annual income cap is ₹${rules.income_max_per_year.toLocaleString("en-IN")} (income not provided).`);
    } else {
      const upper = INCOME_BAND_MAX_RUPEES[profile.income_band];
      if (upper === null || upper > rules.income_max_per_year) {
        failed.push(
          `Annual income cap is ₹${rules.income_max_per_year.toLocaleString("en-IN")} (selected band exceeds cap).`
        );
      } else {
        passed.push(`Income band is within ₹${rules.income_max_per_year.toLocaleString("en-IN")} cap.`);
      }
    }
  }

  let status = "eligible";
  let deciding_rule = passed[0] || "All machine-checkable rules matched.";

  if (failed.length > 0) {
    status = "not_eligible";
    deciding_rule = failed[0];
  } else if (missing.length > 0) {
    status = "maybe";
    deciding_rule = missing[0];
  } else if (scheme.needs_human_check) {
    status = "maybe";
    deciding_rule =
      "Basic profile rules match, but additional official criteria require confirmation (needs_human_check).";
  }

  // Special verified official rule: PM-JAY covers all citizens aged 70+ regardless of income.
  if (scheme.id === "pm-jay" && profile.age !== undefined && profile.age >= 70) {
    status = "eligible";
    deciding_rule = "All citizens aged 70 and above are eligible for PM-JAY regardless of income.";
  }

  return {
    id: scheme.id,
    name: scheme.name,
    short_name: scheme.short_name || scheme.name,
    ministry: scheme.ministry,
    source_url: scheme.source_url,
    last_verified: scheme.last_verified,
    needs_human_check: Boolean(scheme.needs_human_check),
    benefit_summary: scheme.benefit_summary,
    status,
    deciding_rule,
    passed_rules: passed,
    failed_rules: failed,
    missing_fields: missing,
    rule_notes: scheme.rule_notes,
  };
}

export function screenAllSchemes(schemes, profile = {}) {
  const results = schemes.map((s) => evaluateScheme(s, profile));
  const rank = { eligible: 0, maybe: 1, not_eligible: 2 };
  results.sort((a, b) => rank[a.status] - rank[b.status]);
  return {
    profile: { ...profile },
    counts: {
      eligible: results.filter((r) => r.status === "eligible").length,
      maybe: results.filter((r) => r.status === "maybe").length,
      not_eligible: results.filter((r) => r.status === "not_eligible").length,
    },
    results,
  };
}

export function buildLocalChecklist(schemes, shortlistIds, pastedDocsText = "") {
  const shortlisted = schemes.filter((s) => shortlistIds.includes(s.id));
  if (shortlisted.length === 0) {
    return "No schemes shortlisted yet. Shortlist one or more schemes to build your personal checklist.";
  }
  const lines = [
    "SCHEME SAATHI — PERSONAL CHECKLIST",
    "Generated locally in your browser. Nothing was uploaded.",
    "Information only. Confirm on the official site before applying.",
    "",
  ];
  for (const s of shortlisted) {
    lines.push(`- ${s.name}`);
    lines.push(`  Ministry: ${s.ministry}`);
    lines.push(`  Benefit: ${s.benefit_summary}`);
    lines.push(`  Official source: ${s.source_url} (Last verified: ${s.last_verified})`);
    if (s.needs_human_check) {
      lines.push("  [!] Additional eligibility criteria must be confirmed on the official site.");
    }
    lines.push("");
  }
  const extra = String(pastedDocsText || "").trim();
  if (extra) {
    lines.push("NOTES / DOCUMENTS ADDED FROM PAPERWORK DESK:");
    lines.push(extra);
    lines.push("");
  }
  return lines.join("\n");
}
