# Scheme Saathi — Progress Log

Workspace: `D:\oaw\scheme-saathi`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439` — updated from `59efd72` on `2026-12-23`)
Last updated: `2026-12-23`

## Differences between `AGENTS.md` and `agentic-web` repo (repo wins)

1. **`check_site.mjs --files-only` exit code & summary:** Returns exit code `1` and `Result: FAIL. The files meet the Stage 1 criteria, but the page check didn't run (--files-only)...` even when all file checks pass. Stage 1 requires the page check too.
2. **Windows Git SSL backend:** Default `http.sslbackend=schannel` failed cloning/pulling GitHub with `SEC_E_UNTRUSTED_ROOT`; `git -c http.sslbackend=openssl` succeeded with full TLS verification using Git's Mozilla CA bundle.
3. **Protocol name:** Verified in `runtime/README.md` line 227: `<protocol_name>` is `nsdeploy`.
4. **Runtime update (`6d14439`, 2026-12-23):** `engine.js` now fails closed on `onConsent` (anything other than `"allow"`, `"always"`, `"decline"` is treated as `"decline"`), and `DeadlineClock` checks match dialog pause properly. Synced into both `site-a/runtime/` and `site-b/runtime/`.

## Step Status (`2026-12-23` Autonomous Finish Pass)

| Step | Status | Notes |
| --- | --- | --- |
| 1. Repo hygiene | PASS (partial — awaiting your name) | Pulled `agentic-web` (`6d14439`), synced runtime, tightened `.gitignore`, ran secret scan (0 real secrets; 1 doc placeholder in `DEPLOY_STEPS.md`). `LICENSE` skipped because name was blank; `AGENTS.md`/`GEMINI.md` need user copy if desired in repo. |
| 2. Local verification | PASS | All `--check`, unit tests, both `check_partner.mjs`, and both `check_site.mjs --local-site` passed with exit `0` after runtime sync. |
| 3. Data check | PASS (flagged 1 item) | Re-checked all 8 schemes against official `.gov.in`/`.nic.in` sources (`2026-12-23`); enriched `pm-jay`, `apy`, `pmjdy`; flagged `ssy` deposit multiple (`₹50` vs `₹100`) for human check in `docs/DATA_REVIEW.md`. |
| 4. Quality pass | PASS | Verified all 8 states, added Rate limit / Partner unreachable labels in `activity.js`, added skip links + mobile CSS + `quality_and_a11y.test.mjs` (3 new tests). |
| 5. Deploy prep | PREPARED (URLs blank) | Live URLs were blank, so `http://localhost:8081` replacements and live checks were skipped per rules. `docs/DEPLOY_STEPS.md` is ready. |
| 6. Submission pack | PASS (with TODOs) | Updated `docs/CONFORMANCE.md` and `docs/SUBMISSION.md` with ready-to-paste Devpost fields, `TODO` URLs, and 8 screenshot explanations. |
| 7. Local commits | PASS | Committed cleanly locally (no `git push`). |
