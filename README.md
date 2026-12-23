# Scheme Saathi & Paperwork Desk

**Open Agentic Web Challenge** — Find the Indian government welfare schemes you qualify for, and exactly what paperwork to carry, without handing your personal details to anyone.

> **Information only.** Confirm all eligibility rules, documents, and deadlines on the official `.gov.in` / `.nic.in` portal before applying.

## How the two independent sites work together

- **Site A — Scheme Saathi (`site-a/`, network: `scheme_saathi`)**
  - Screens 8 Indian central government schemes locally using **pure deterministic JavaScript rules** (`site-a/screening.js`).
  - Your profile (age, state, occupation, income band, category, gender), shortlist, and downloaded checklist stay strictly in your browser tab.
  - Agents: `saathi_front` → `eligibility_specialist` (explains rules; never overrides JS decisions).
  - Site actions: `get_state`, `set_profile`, `screen_schemes`, `get_scheme`, `shortlist_scheme`, `unshortlist_scheme`, `export_checklist`. **Zero irreversible actions.**
- **Site B — Paperwork Desk (`site-b/`, network: `paperwork_desk`)**
  - Independently hosted, read-only agent site publishing verified document lists, official application URLs, and step-by-step guidance.
  - Agents: `desk_front` → `document_specialist`.
  - Shares read-only `get_state` and `get_requirements` via `bridge/bridge-actions.js` with `callerOrigins: ["*"]` so **any** conforming agentic site can reuse it.
- **Cross-site call flow (consent + key isolation):**
  1. When you ask for required documents, `saathi_front` asks to call `paperwork_desk`.
  2. A **consent card** shows Paperwork Desk's host and the exact request text (under 140 characters, scheme name only — no age, income, state, name, phone, email, or Aadhaar).
  3. After you approve, Paperwork Desk's network JSON is fetched and runs **inside your browser** on **your** LLM router and key.
  4. The **Live network activity** panel mirrors real runtime events from `TraceBus` and consent callbacks.

## Live URLs

- **Site A (Scheme Saathi):** https://scheme-saathi.scheme-saathi.workers.dev/
- **Site A manifest / network:** https://scheme-saathi.scheme-saathi.workers.dev/agent-manifest.json · https://scheme-saathi.scheme-saathi.workers.dev/scheme_saathi
- **Site B (Paperwork Desk):** https://scheme-saathi-desk.scheme-saathi.workers.dev/
- **Site B manifest / network:** https://scheme-saathi-desk.scheme-saathi.workers.dev/agent-manifest.json · https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk
- **GitHub Repository:** https://github.com/mini288777-source/scheme-saathi

## Privacy & security model

- **Local only:** profile, screening results, shortlist, and exported checklist.
- **Sent to your LLM provider:** your chat messages and the page data read by the assistant (with your own BYOK API key).
- **Sent to Paperwork Desk:** only the short, non-personal scheme question shown on the consent card. Paperwork Desk never receives your profile or your LLM key.
- **No backend, no database, no embedded secrets.**
- **Local testing note:** On `localhost` / `127.0.0.1`, the browser runtime mirrors saved setups in a cookie across ports. Always serve linked sites on **different host names** (`127.0.0.1` and `localhost`), use a low-limit key, and click **Delete setup** + close the tab afterwards.

## Run locally (Windows PowerShell)

```powershell
$env:SKILL_DIR = "D:\oaw\agentic-web\skills\agentify-website"
# Terminal 1 — Site B (host: localhost)
node "$env:SKILL_DIR\scripts\serve_site.mjs" site-b --port 8081 --open-as localhost
# Terminal 2 — Site A (host: 127.0.0.1)
node "$env:SKILL_DIR\scripts\serve_site.mjs" site-a --port 8080 --open-as 127.0.0.1
```

Open `http://127.0.0.1:8080/` for Scheme Saathi and `http://localhost:8081/` for Paperwork Desk.

## Tests & verification

```powershell
.\scripts\check-all.ps1
.\scripts\check-all.ps1 -IncludeBrowser
```

## Reuse Paperwork Desk from your own agentic site

Add Paperwork Desk's network URL to your front agent's `tools`, add its origin to `allowed_peers`, and add an entry in `link_labels`:

```json
{
  "link_labels": {
    "https://<site-b-host>/paperwork_desk": "Paperwork Desk"
  },
  "allowed_peers": ["https://<site-b-host>"],
  "tools_entry": "https://<site-b-host>/paperwork_desk"
}
```

## Data sources & review status

8 Indian central government schemes researched from official `.gov.in` / `.nic.in` portals on `2026-12-21`. See [`docs/DATA_REVIEW.md`](docs/DATA_REVIEW.md) for the human spot-check table before submission.

## Known limitations

- Static hosting only; uses the `agentify-website` patched copy of the nsDeploy browser runtime unchanged.
- `write` actions (`set_profile`, `shortlist_scheme`, `unshortlist_scheme`) run without a confirmation dialog in the reference runtime; all actions in this project are **reversible page-state only** (zero irreversible actions).
- Each partner call uses the visitor's LLM tokens (max 4 per message, 1 per partner).
- The consent card shows only the first 140 characters of a request; agent instructions cap requests below 140 characters, but the runtime itself does not filter request text.
- "Always allow" applies to a host until the page is reloaded.
- Published `.network.json` files (including instructions) are public by design.
- The visitor's chosen LLM provider must support browser CORS.
- Information only — always verify eligibility and documents on the official portal.

## Licence

Choose and add a `LICENSE` file (Apache-2.0 or MIT) before publishing your repository.
