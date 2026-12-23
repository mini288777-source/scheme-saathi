# Conformance & Verification Report (`docs/CONFORMANCE.md`)

Date: `2026-12-23`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
Browser: `Chrome/159.0.8154.110`
Node: `v24.16.0`

## Live HTTPS Checks (Cloudflare Workers Static Assets)

| Check | Target | Result | Exit Code |
| --- | --- | --- | --- |
| `check_partner.mjs` | `https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk --origin https://scheme-saathi.scheme-saathi.workers.dev` | `OK: ... can be called from https://scheme-saathi.scheme-saathi.workers.dev.` | `0` |
| `check_partner.mjs` | `https://scheme-saathi.scheme-saathi.workers.dev/scheme_saathi` | `OK: ... can be called from other sites.` (0 warnings) | `0` |
| `check_site.mjs` | `https://scheme-saathi.scheme-saathi.workers.dev/` (Site A) | `Result: PASS. The files and the page meet the Stage 1 criteria.` (`P1/P3/P5/P6 PASS`, `P2 INFO` skipped no key) | `0` |
| `check_site.mjs` | `https://scheme-saathi-desk.scheme-saathi.workers.dev/` (Site B) | `Result: PASS.` (ran in live check batch; note: `html_handling: "none"` redeployed afterwards so `/bridge/action-bridge.html` serves `200` directly) | `0` |
| `curl.exe -s -o NUL -w "%{http_code}"` | Both live roots | `A root: 200`, `B root: 200` | `0` |

## Issue Found & Fixed During Live Deploy
1. Cloudflare's default `html_handling` redirected `/bridge/action-bridge.html` → `/bridge/action-bridge`, causing relative script resolution to hit a 404 on Site A (`runtime/action-bridge.js`).
2. Setting `"html_handling": "none"` alone fixed the bridge redirect but caused `/` to return `404 Not Found` on both sites.
- **Final fix:** Added an 8-line `worker.mjs` to both `site-a/` and `site-b/` mapping `/` → `/index.html` while keeping `"html_handling": "none"` in `wrangler.jsonc`.
- **Verified live after redeploy:**
  - `https://scheme-saathi.scheme-saathi.workers.dev/` → `HTTP/1.1 200 OK` · `/bridge/action-bridge.html` → `HTTP/1.1 200 OK` · `check_site.mjs` → **`Result: PASS`** (exit `0`)
  - `https://scheme-saathi-desk.scheme-saathi.workers.dev/` → `HTTP/1.1 200 OK` · `/bridge/action-bridge.html` → `HTTP/1.1 200 OK` · `check_site.mjs` → **`Result: PASS`** (exit `0`)

## Local Build & Unit Tests
- `build_network.mjs --check` (`site-b` & `site-a`): `OK: these files are up to date` (0 warnings, exit `0`).
- `node --test "site-b/tests/*.test.mjs"`: **5 passed, 0 failed** (exit `0`).
- `node --test "site-a/tests/*.test.mjs"`: **11 passed, 0 failed** (exit `0`).

## Untested (requires human)
- Real-model check (`P2 page.model`) with `CONFORMANCE_OTARI_API_KEY` set in your own terminal.
- Live browser test with your own key (Approve & Decline consent paths, Hindi/Tamil/Telugu responses).
