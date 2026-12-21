// Shared loader for Site A's verified schemes dataset.
export const SCHEMES_URL = new URL("./data/schemes.json", import.meta.url);

let cached = null;

export async function loadSchemesData() {
  if (cached) return cached;
  if (typeof globalThis.fetch === "function" && SCHEMES_URL.protocol.startsWith("http")) {
    const res = await fetch(SCHEMES_URL.href);
    if (!res.ok) {
      throw new Error(`Could not load schemes.json (HTTP ${res.status}).`);
    }
    cached = await res.json();
    return cached;
  }
  const fs = await import("node:fs/promises");
  const raw = await fs.readFile(SCHEMES_URL, "utf8");
  cached = JSON.parse(raw);
  return cached;
}

export function setSchemesDataForTest(data) {
  cached = data;
}
