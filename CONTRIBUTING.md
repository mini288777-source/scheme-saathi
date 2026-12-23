# Contributing to Scheme Saathi

Thank you for helping improve open, privacy-preserving access to Indian government welfare schemes!

## Ground Rules
- Never add API keys, tokens, passwords, or personal email addresses to any file or PR.
- Never edit `site-a/runtime/` or `site-b/runtime/` directly (they are unchanged copies from `cognizant-ai-labs/agentic-web`).
- Edit `*.hocon` or `agent-manifest.json` and rebuild generated files using `build_network.mjs`.
- Every scheme fact must come from an official `.gov.in` / `.nic.in` portal with `source_url` and `last_verified`.

## Local Checks Before Opening a PR
```powershell
node --test "site-b/tests/*.test.mjs"
node --test "site-a/tests/*.test.mjs"
```
And run `build_network.mjs --check` against both `site-b/paperwork_desk.hocon` and `site-a/scheme_saathi.hocon`.
