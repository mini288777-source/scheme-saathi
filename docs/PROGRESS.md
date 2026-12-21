# Scheme Saathi — Progress Log

Workspace: `D:\oaw\scheme-saathi`
Reference repo: `D:\oaw\agentic-web` (commit `59efd72`)
Date: `2026-12-21`

## Differences between `AGENTS.md` and `agentic-web` repo (repo wins)

1. **`check_site.mjs --files-only` exit code & summary:** Returns exit code `1` and `Result: FAIL. The files meet the Stage 1 criteria, but the page check didn't run (--files-only)...` even when all file checks pass. Stage 1 requires the page check too.
2. **Windows Git SSL backend:** Default `http.sslbackend=schannel` failed cloning GitHub with `SEC_E_UNTRUSTED_ROOT`; `git -c http.sslbackend=openssl clone ...` succeeded with full TLS verification using Git's Mozilla CA bundle.
3. **Protocol name:** Verified in `runtime/README.md` line 227: `<protocol_name>` is `nsdeploy`.
4. **Toolbox agents:** Verified in `runtime/README.md` lines 35-42: `build_network.mjs` adds `{"name": "website_<action>", "toolbox": "website_<action>"}` automatically.

---

## Phase Summary

| Phase | Status | Notes |
| --- | --- | --- |
| Phase 0 — Baseline | PASS | Repo cloned, docs read, pizza example passed `--local-site --show-browser` (`EXIT_LOCAL=0`). |
| Phase 1 — Data + design lock | PASS (pending human review) | 8 schemes researched from official `.gov.in`/`.nic.in` portals; `docs/DATA_REVIEW.md` & `docs/INVENTORY.md` created. |
| Phase 2 — Site B (Paperwork Desk) | PASS | Built with 0 warnings; 5/5 tests pass; `check_partner.mjs` OK; `--local-site` PASS (`EXIT=0`). |
| Phase 3 — Site A core (Scheme Saathi) | PASS | Pure `screening.js` + unit tests written first; 8/8 tests pass; 0 warnings. |
| Phase 4 — Link A → B | PASS | Exact `partner_rules` from template; both `check_partner.mjs` commands OK (`EXIT=0`); consent card tested in Chrome (`P5` PASS). |
| Phase 5 — Activity panel, privacy, polish | PASS | Live SVG graph & timeline wired strictly to real `TraceBus` + `onConsent`; Privacy/Trust section; Hindi/Tamil/Telugu sample prompt buttons; responsive CSS & reduced motion. |
| Phase 6 — Deploy prep | PREPARED (not deployed) | `_headers` for Site A & Site B, `docs/DEPLOY_STEPS.md`, `scripts/check-all.ps1`, `scripts/check-all.sh`. |
| Phase 7 — Submission prep | PREPARED (not submitted) | `README.md`, `docs/CONFORMANCE.md`, `docs/DEMO_SCRIPT.md`, `docs/SUBMISSION.md`. |

## Human-required items
- Spot-check all 8 records in `docs/DATA_REVIEW.md` against official `.gov.in`/`.nic.in` URLs.
- Review `docs/INVENTORY.md` (marked pending human review).
- Add a `LICENSE` file (MIT or Apache-2.0).
- Create Cloudflare Pages or Netlify sites, deploy B then replace `localhost:8081` in A and deploy A (`docs/DEPLOY_STEPS.md`).
- Run live `check_site.mjs` (and optional real-model check with your own `CONFORMANCE_OTARI_API_KEY`).
- Test real LLM queries (English, Hindi, Tamil, Telugu) + consent Approve & Decline paths in browser.
- Capture 8 real screenshots, record < 2 min YouTube video in your own voice, push to public GitHub, submit on Devpost by Jan 9, 2027.
