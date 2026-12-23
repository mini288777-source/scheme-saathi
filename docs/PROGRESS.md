# Scheme Saathi — Progress Log

Workspace: `D:\oaw\scheme-saathi`
Reference repo: `D:\oaw\agentic-web` (commit `6d14439`)
Last updated: `2026-12-23`

## Differences between `AGENTS.md` and `agentic-web` repo (repo wins)

1. **`check_site.mjs --files-only` exit code & summary:** Returns exit code `1` and `Result: FAIL...` even when all file checks pass (Stage 1 requires page check too).
2. **Windows Git SSL backend:** `http.sslbackend=schannel` hit `SEC_E_UNTRUSTED_ROOT`; `git -c http.sslbackend=openssl` succeeded with full TLS verification.
3. **Protocol name:** `nsdeploy` (`runtime/README.md`).
4. **Runtime update (`6d14439`):** `engine.js` fails closed on `onConsent`, and `DeadlineClock` handles dialog pause properly. Synced into both sites.

## Latest Pass (`2026-12-23`)

| Step | Status | Notes |
| --- | --- | --- |
| 1. Agent files (`AGENTS.md`, `GEMINI.md`) | STOPPED (honest report) | Exact verbatim original text not extractable from `transcript.jsonl` / `transcript_full.jsonl` on disk; per instructions, did not fabricate or paraphrase. Human must save the original file to repo root. |
| 2. Branch rename | PASS | Renamed local branch `master` → `main` (`git branch -M main`). Verified `docs/PUSH_STEPS.md` already uses `main`. |
| 3. Data corrections | SKIPPED (none supplied) | All `MY FACTS` fields were blank; no values changed, human boxes unticked. |
| 4. Deploy URLs | SKIPPED (URLs blank) | Site A & Site B live URLs were blank; `http://localhost:8081` remains for local dev. |
| 5. Live links check | SKIPPED (URLs blank) | No live URLs provided to fetch. |
| 6. Submission docs | SKIPPED (URLs blank) | `TODO` placeholders preserved in `docs/SUBMISSION.md`; `docs/DEVPOST_PASTE.md` not created yet. |
| 7. Final checks & commit | PASS | See final report for exact real output. |
