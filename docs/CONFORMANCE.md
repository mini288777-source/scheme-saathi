# Conformance & Verification Report (`docs/CONFORMANCE.md`)

Date: `2026-12-23`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
Browser: `Chrome/159.0.8154.110`
Node: `v24.16.0`

## Summary

| Check | Target | Result | Exit Code |
| --- | --- | --- | --- |
| `build_network.mjs --check` | `site-b/paperwork_desk.hocon` | OK (up to date, 0 warnings) | `0` |
| `build_network.mjs --check` | `site-a/scheme_saathi.hocon` | OK (up to date, 0 warnings) | `0` |
| `node --test "site-b/tests/*.test.mjs"` | Site B unit tests | 5 passed, 0 failed | `0` |
| `node --test "site-a/tests/*.test.mjs"` | Site A unit tests (screening + privacy + quality/a11y) | 11 passed, 0 failed | `0` |
| `check_partner.mjs` | `http://localhost:8081/paperwork_desk --origin http://127.0.0.1:8080` | `OK: ... can be called from http://127.0.0.1:8080.` | `0` |
| `check_partner.mjs` | `http://127.0.0.1:8080/scheme_saathi` | `OK: ... can be called from other sites.` | `0` |
| `check_site.mjs --local-site` | `http://127.0.0.1:8080/` (Site A) | `Result: PASS.` (P1/P3/P5/P6 PASS; P2 skipped — no key) | `0` |
| `check_site.mjs --local-site` | `http://localhost:8081/` (Site B) | `Result: PASS.` (P1/P3/P5/P6 PASS; P2 skipped — no key) | `0` |

## Key Local Conformance Lines

### Site A (`http://127.0.0.1:8080/`)
- `S1 site.url`: PASS
- `S2 site.https`: WARN (localhost http only; must be https when deployed)
- `M1–M5`, `L1`, `N1–N12`, `F1`, `R1`: PASS
- `P1 page.runs`: PASS (12 model requests for `api.otari.ai` with instructions of `saathi_front`)
- `P2 page.model`: INFO (skipped — `CONFORMANCE_OTARI_API_KEY` not set)
- `P3 page.grounded`: PASS (`website_get_scheme` offered, called, returned)
- `P4 page.asks`: INFO (zero irreversible actions)
- `P5 page.partner`: PASS (asked before contacting `paperwork_desk`; declined, sent nothing)
- `P6 page.key`: PASS (key went only to `api.otari.ai`)
- `Result: PASS. The files and the page meet the Stage 1 criteria.`

### Site B (`http://localhost:8081/`)
- `S1 site.url`: PASS
- `S2 site.https`: WARN (localhost http only; must be https when deployed)
- `M1–M5`, `L1`, `N1–N12`, `F1`, `R1`: PASS
- `P1 page.runs`: PASS (5 model requests for `api.otari.ai` with instructions of `desk_front`)
- `P2 page.model`: INFO (skipped — `CONFORMANCE_OTARI_API_KEY` not set)
- `P3 page.grounded`: PASS (`website_get_requirements` offered, called, returned)
- `P4 page.asks`: INFO (zero irreversible actions)
- `P5 page.partner`: PASS (no partner)
- `P6 page.key`: PASS (key went only to `api.otari.ai`)
- `Result: PASS. The files and the page meet the Stage 1 criteria.`

## Untested (requires human)
- Live real-model check (`P2 page.model`) with `CONFORMANCE_OTARI_API_KEY` set in your own terminal.
- Live HTTPS deployment checks on Cloudflare Pages / Netlify (see `docs/DEPLOY_STEPS.md`).
- Manual visual/UX review in Chrome and mobile viewport, plus Hindi/Tamil/Telugu real-model responses.
- Live approval path in browser (`Allow` on consent card -> real cross-origin fetch of Site B -> real response).
