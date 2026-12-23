# Scheme Saathi — Progress Log

Workspace: `D:\oaw\scheme-saathi`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
GitHub repo: `https://github.com/mini288777-source/scheme-saathi`
Site A live: `https://scheme-saathi.scheme-saathi.workers.dev/`
Site B live: `https://scheme-saathi-desk.scheme-saathi.workers.dev/`
Last updated: `2026-12-23` (`v1.0.1`)

## v1.0.1 Hardening & Quality Pass (`2026-12-23`)

| Step | Status | Notes |
| --- | --- | --- |
| 1. Privacy wording | **PASS** | Aligned `.hocon`, `index.html`, `README.md`, `PRIVACY.md`, `SUBMISSION.md`, `DEVPOST_PASTE.md`; added repo-wide regression test. Committed `1a3e243`. |
| 2. Instruction safety | **PASS** | Added `name, phone, email` prohibition + `"promise eligibility"` refusal; 22/22 unit & security tests pass. |
| 3. CSP & keyless browser test | **PASS** | Live headers verified; `scripts/live-browser-check.mjs` passed cleanly (`PRE_CONSENT_REQUESTS_TO_B=0`, `8` cards, `allSafe: true`, bridge iframe loaded, 0 CSP/console errors). |
| 4. Lighthouse, axe, links | **PARTIAL (honest)** | Real Lighthouse BEFORE/AFTER saved in `docs/quality/` (`docs/QUALITY.md`); Site A Mobile `81→93`, Site B Desktop `96→100` (all A11y/BP/SEO/Agentic `100/100`). `@axe-core/cli` blocked by ChromeDriver 154 vs Chrome 159. Link check: `brokenInternal=0`, 6/12 external `200`, 6 `.gov.in`/`.nic.in` warned from Node fetch. |
| 5. Data re-verification | **PARTIAL** | Direct Node fetch to 6 `.gov.in`/`.nic.in` portals blocked/timed out; earlier official search quotes remain in `docs/DATA_REVIEW.md`. Human checkboxes left unticked. |
| 6. Repo professionalism | **PASS** | Committer email verified as `mini288777-source <your_email@example.com>` (no personal email leaked). Added `docs/GITHUB_SETTINGS.md`. `AGENTS.md` still not present in repo root. |
| 7. Deploy & live checks | **PASS** | Redeployed `site-b` (`c37dbc8a`) then `site-a` (`d88ff153`). 28/28 header checks PASS, both 404s return `404`, both `check_partner.mjs` PASS, both `check_site.mjs` PASS. |
| 8. Submission pack | **PASS** | Added `docs/SCREENSHOT_CHECKLIST.md` & `docs/HUMAN_TEST_SCRIPT.md`; kept Otari email strictly inside gitignored `docs/private/SUBMISSION_PRIVATE.md`. |
| 9–10. Release `v1.0.1` & final push | **PASS** | Tagged `v1.0.1` and pushed `main` + tag to GitHub. |
