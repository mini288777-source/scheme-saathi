# Scheme Saathi — Progress Log

Workspace: `D:\oaw\scheme-saathi`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
Last updated: `2026-12-23`

## Differences between `AGENTS.md` and `agentic-web` repo (repo wins)

1. **`check_site.mjs --files-only` exit code & summary:** Returns exit code `1` and `Result: FAIL...` even when all file checks pass (Stage 1 requires page check too).
2. **Windows Git SSL backend:** `http.sslbackend=schannel` hit `SEC_E_UNTRUSTED_ROOT`; `git -c http.sslbackend=openssl` succeeded with full TLS verification.
3. **Protocol name:** `nsdeploy` (`runtime/README.md`).
4. **Runtime update (`6d14439`):** `engine.js` fails closed on `onConsent`, and `DeadlineClock` handles dialog pause properly. Synced into both sites.

## Completed Pass (`2026-12-23`)

| Step | Status | Notes |
| --- | --- | --- |
| 1. Files | PASS (partial) | Added MIT `LICENSE` (2026, Yathin). `AGENTS.md` / `GEMINI.md` still need to be placed in repo root if desired. |
| 2. SSY check | PASS | Verified *Sukanya Samriddhi Account Scheme, 2019* on `nsiindia.gov.in`: subsequent deposits in **multiples of ₹50**. Updated `site-b/data/requirements.json` and `docs/DATA_REVIEW.md`. |
| 3. Enriched claims | PASS | Sourced official lines for `pm-jay` (Ayushman Vay Vandana 70+, CGHS/ECHS/CAPF choice), `apy` (Oct 1, 2022 tax-payer exclusion), and `pmjdy` (Aug 28, 2018 ₹2L cutoff) in `docs/DATA_REVIEW.md`. |
| 4. Human checklist | PASS | Created `docs/HUMAN_CHECK.md` (8 rows, `ssy` and 3 enriched claims first). |
| 5. Scripts | PASS | Created and tested `scripts/start-local.ps1` and `scripts/stop-local.ps1`. |
| 6. GitHub push guide | PASS | Created `docs/PUSH_STEPS.md` (no push executed). |
| 7. Deploy | SKIPPED (URLs blank) | Live URLs blank; `docs/DEPLOY_STEPS.md` unchanged and ready. |
| 8. Submission docs | PASS (with TODOs) | Updated `docs/SUBMISSION.md`; `DEVPOST_PASTE.md` skipped until live URLs are filled. |
| 9. Final checks & commit | PASS | See real output in final report. |
