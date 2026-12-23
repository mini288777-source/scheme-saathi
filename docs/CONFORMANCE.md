# Conformance & Verification Report (`docs/CONFORMANCE.md`)

Date: `2026-12-23` (release `v1.0.1`)
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
Browser: `Chrome/159.0.8154.110`
Node: `v24.16.0`

## Live HTTPS Verification (`v1.0.1`)

| Check | Target | Result | Exit Code |
| --- | --- | --- | :---: |
| `curl.exe` root & bridge | Site A & Site B `/`, `/bridge/action-bridge.html`, `/agent-manifest.json` | `200 OK` | `0` |
| `curl.exe` 404 check | Site A & Site B `/does-not-exist-404` | `404` (serves `404.html`) | `0` |
| `scripts/verify-headers.ps1` | All 28 security, CORS, sandbox CSP, and bridge checks | **28/28 PASS, 0 failures** | `0` |
| `check_partner.mjs` | `https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk --origin https://scheme-saathi.scheme-saathi.workers.dev` | `OK` (0 warnings) | `0` |
| `check_partner.mjs` | `https://scheme-saathi.scheme-saathi.workers.dev/scheme_saathi` | `OK` (0 warnings) | `0` |
| `check_site.mjs` | `https://scheme-saathi-desk.scheme-saathi.workers.dev/` (Site B) | **`Result: PASS`** (`P1/P3/P5/P6 PASS`, `P2 INFO` skipped no key) | `0` |
| `check_site.mjs` | `https://scheme-saathi.scheme-saathi.workers.dev/` (Site A) | **`Result: PASS`** (`P1/P3/P5/P6 PASS`, `P2 INFO` skipped no key) | `0` |
| `build_network.mjs --check` | `site-b` & `site-a` | `OK: these files are up to date` (0 warnings) | `0` |
| `node --test` | `site-b/tests/*.test.mjs` | **5 passed, 0 failed** | `0` |
| `node --test` | `site-a/tests/*.test.mjs` | **17 passed, 0 failed** | `0` |

## Untested (needs human click-test with a low-limit key)
- Real-model check (`P2 page.model`) with `CONFORMANCE_OTARI_API_KEY` set in your own terminal.
- Live LLM answer, consent **Allow** / **Decline** with a live model, and Hindi/Tamil/Telugu quality (`docs/HUMAN_TEST_SCRIPT.md`).
