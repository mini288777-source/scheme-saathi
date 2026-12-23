// Link checker for local static files and external HTTPS links in Scheme Saathi & Paperwork Desk.
import fs from "node:fs";
import path from "node:path";

const ROOT = "D:/oaw/scheme-saathi";
const sites = ["site-a", "site-b"];
const externalUrls = new Set();
let brokenInternal = 0;

for (const s of sites) {
  const html = fs.readFileSync(path.join(ROOT, s, "index.html"), "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (!html.includes(`id="${id}"`)) {
        console.log(`FAIL  ${s}/index.html missing anchor #${id}`);
        brokenInternal++;
      } else {
        console.log(`PASS  ${s} anchor ${href}`);
      }
    } else if (href.startsWith("./")) {
      const file = path.join(ROOT, s, href.slice(2));
      if (!fs.existsSync(file)) {
        console.log(`FAIL  ${s}/index.html missing local file ${href}`);
        brokenInternal++;
      } else {
        console.log(`PASS  ${s} file ${href}`);
      }
    } else if (href.startsWith("https://")) {
      externalUrls.add(href);
    }
  }
}

for (const jsonPath of ["site-a/data/schemes.json", "site-b/data/requirements.json"]) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, jsonPath), "utf8"));
  for (const item of data.schemes) {
    if (item.source_url) externalUrls.add(item.source_url);
    if (item.where_to_apply) externalUrls.add(item.where_to_apply);
  }
}

console.log("=== EXTERNAL URL CHECKS ===");
let warnOrFail = 0;
for (const url of [...externalUrls].sort()) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl.signal });
    clearTimeout(t);
    const tag = res.status < 400 ? "PASS" : "WARN";
    if (res.status >= 400) warnOrFail++;
    console.log(`${tag}  ${res.status}  ${url}`);
  } catch (err) {
    warnOrFail++;
    console.log(`WARN  ERR  ${url}  (${err.name}: ${err.message})`);
  }
}

console.log(`SUMMARY: brokenInternal=${brokenInternal} externalWarnings=${warnOrFail}`);
if (brokenInternal > 0) process.exit(1);
