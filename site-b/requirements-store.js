// Shared read-only data module for Paperwork Desk.
// Safe to import in both the main page and the hidden bridge frame (no DOM access).

export const REQUIREMENTS_URL = new URL("./data/requirements.json", import.meta.url);

let cachedData = null;

export async function loadRequirements() {
  if (cachedData) return cachedData;
  if (typeof globalThis.fetch === "function" && REQUIREMENTS_URL.protocol.startsWith("http")) {
    const res = await fetch(REQUIREMENTS_URL.href);
    if (!res.ok) {
      throw new Error(`Could not load requirements.json (HTTP ${res.status}).`);
    }
    cachedData = await res.json();
    return cachedData;
  }
  // Fallback for Node unit tests where import.meta.url is file://
  const fs = await import("node:fs/promises");
  const raw = await fs.readFile(REQUIREMENTS_URL, "utf8");
  cachedData = JSON.parse(raw);
  return cachedData;
}

export function setRequirementsForTest(data) {
  cachedData = data;
}

export function getSchemeList(data) {
  return data.schemes.map((s) => ({
    id: s.id,
    name: s.name,
    ministry: s.ministry,
    source_url: s.source_url,
    last_verified: s.last_verified,
    needs_human_check: Boolean(s.needs_human_check),
  }));
}

export function findSchemeRequirements(data, schemeId) {
  const key = String(schemeId || "").trim().toLowerCase();
  const match = data.schemes.find(
    (s) => s.id.toLowerCase() === key || s.name.toLowerCase() === key
  );
  if (!match) {
    return {
      ok: false,
      reason: `Scheme "${schemeId}" is not in Paperwork Desk. Available IDs: ${data.schemes.map((s) => s.id).join(", ")}.`,
    };
  }
  return {
    ok: true,
    id: match.id,
    name: match.name,
    ministry: match.ministry,
    source_url: match.source_url,
    where_to_apply: match.where_to_apply,
    last_verified: match.last_verified,
    needs_human_check: Boolean(match.needs_human_check),
    documents: match.documents.map((d) => ({ name: d.name, note: d.note })),
    steps: [...match.steps],
    disclaimer: data.disclaimer,
  };
}
