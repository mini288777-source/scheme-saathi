// URL safety allowlist and HTML escaping helpers for Scheme Saathi.
// Only official Indian government portals (https://) are allowed as clickable scheme links.

const ALLOWED_SUFFIXES = [".gov.in", ".nic.in"];
const ALLOWED_EXACT = new Set([
  "pmkisan.gov.in",
  "pmjay.gov.in",
  "beneficiary.nha.gov.in",
  "www.pmuy.gov.in",
  "pmuy.gov.in",
  "jansuraksha.gov.in",
  "www.jansuraksha.gov.in",
  "www.financialservices.gov.in",
  "financialservices.gov.in",
  "pmjdy.gov.in",
  "www.nsiindia.gov.in",
  "nsiindia.gov.in",
  "pmayg.nic.in",
  "www.jansamarth.in",
  "jansamarth.in",
  "pmindia.gov.in",
  "www.pmindia.gov.in",
]);

export function isAllowedOfficialUrl(raw) {
  if (typeof raw !== "string" || !raw.trim()) return false;
  let parsed;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  const host = parsed.hostname.toLowerCase();
  if (ALLOWED_EXACT.has(host)) return true;
  return ALLOWED_SUFFIXES.some((s) => host.endsWith(s) && host.length > s.length);
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
