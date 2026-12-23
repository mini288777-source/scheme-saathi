# Scheme Saathi & Paperwork Desk

**Find the Indian government schemes you qualify for, and exactly what paperwork to carry, without handing your personal details to anyone.**

[![CI](https://github.com/mini288777-source/scheme-saathi/actions/workflows/ci.yml/badge.svg)](https://github.com/mini288777-source/scheme-saathi/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-14532d.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-22%2B-339933.svg)](https://nodejs.org/)
[![Site A](https://img.shields.io/badge/Live-Scheme%20Saathi-14532d.svg)](https://scheme-saathi.scheme-saathi.workers.dev/)
[![Site B](https://img.shields.io/badge/Live-Paperwork%20Desk-1e3a5f.svg)](https://scheme-saathi-desk.scheme-saathi.workers.dev/)

> **Information only.** Confirm all eligibility rules, documents, and deadlines on the official `.gov.in` / `.nic.in` portal before applying.

## Screenshots

- `TODO:` Add 2 hero screenshots from `docs/screenshots/` once captured.

## Why

Eligibility rules and document checklists for Indian welfare schemes are scattered across dozens of portals, and many screening tools ask citizens for sensitive personal information. **Scheme Saathi** keeps screening strictly inside your browser tab and calls an independent read-only partner (**Paperwork Desk**) only for non-personal document checklists — after your explicit consent.

## Live URLs

- **Site A — Scheme Saathi:** https://scheme-saathi.scheme-saathi.workers.dev/
  - Manifest: https://scheme-saathi.scheme-saathi.workers.dev/agent-manifest.json
  - Network: https://scheme-saathi.scheme-saathi.workers.dev/scheme_saathi
- **Site B — Paperwork Desk:** https://scheme-saathi-desk.scheme-saathi.workers.dev/
  - Manifest: https://scheme-saathi-desk.scheme-saathi.workers.dev/agent-manifest.json
  - Network: https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk

## How it works

```mermaid
sequenceDiagram
  participant V as Visitor Browser
  participant A as Scheme Saathi (saathi_front)
  participant C as Consent Card
  participant B as Paperwork Desk (paperwork_desk)
  participant L as Visitor LLM Provider (BYOK)

  V->>A: Fill local profile & ask "Which docs for PM-KISAN?"
  A->>A: Run local deterministic screening.js
  A->>C: Request permission (<140 chars, scheme name only)
  V->>C: Click Allow
  C->>B: Fetch public network JSON (no profile, no API key)
  Note over V,B: Paperwork Desk runs INSIDE the visitor's browser
  V->>L: Model call with visitor's own key
  L-->>V: Grounded checklist answer
  V-->>V: TraceBus updates Live Activity SVG
```

## Features

- **Pure local eligibility screening** (`site-a/screening.js`) over 8 central government schemes with transparent deciding rules.
- **Zero backend, zero database, zero npm dependencies, zero third-party scripts.**
- **Reusable peer site (`paperwork_desk`)** sharing public read-only `get_state` and `get_requirements` actions (`callerOrigins: ["*"]`).
- **Live network activity panel** wired strictly to real browser `TraceBus` spans and consent callbacks.
- **Multilingual sample prompts:** English, Hindi (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు).
- **Security hardened:** strict CSP & CORS headers via `worker.mjs`, `isAllowedOfficialUrl()` HTTPS allowlist, zero `innerHTML`/`eval` sinks, `404.html`, `favicon.svg`.

## Privacy & Security

See [docs/SECURITY_MODEL.md](docs/SECURITY_MODEL.md), [docs/THREAT_MODEL.md](docs/THREAT_MODEL.md), [docs/PRIVACY.md](docs/PRIVACY.md), [docs/RISK_REGISTER.md](docs/RISK_REGISTER.md), and [docs/LIMITATIONS.md](docs/LIMITATIONS.md).

- Your profile, shortlist, and exported checklist stay in your browser tab.
- Your chat messages and page data read by the assistant go directly to the LLM provider you choose in **⚙ AI model settings**.
- Paperwork Desk receives **only** the short, non-personal scheme question shown on the consent card — never your profile or API key.

## Quick start

### Windows PowerShell
```powershell
.\scripts\start-local.ps1
# Site B: http://localhost:8081/   Site A: http://127.0.0.1:8080/
.\scripts\stop-local.ps1
```

### Bash (macOS / Linux / WSL)
```bash
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs site-b --port 8081 --open-as localhost &
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs site-a --port 8080 --open-as 127.0.0.1 &
```

*(Always use two different host names locally — `127.0.0.1` and `localhost` — so saved key cookies stay isolated. Afterwards click **Delete setup** and close the tab.)*

## Tests & Verification

```powershell
node --test "site-b/tests/*.test.mjs"
node --test "site-a/tests/*.test.mjs"
.\scripts\verify-headers.ps1
```

See [docs/CONFORMANCE.md](docs/CONFORMANCE.md) for real conformance and partner check results.

## Project structure

```text
scheme-saathi/
├── site-a/                  # Scheme Saathi (HTML, CSS, ES modules, HOCON, worker.mjs)
│   ├── data/schemes.json
│   ├── runtime/             # Unchanged copy from cognizant-ai-labs/agentic-web
│   └── tests/               # screening, network_and_privacy, quality_and_a11y, security
├── site-b/                  # Paperwork Desk (independent reusable read-only site)
│   ├── bridge/bridge-actions.js
│   ├── data/requirements.json
│   ├── runtime/             # Unchanged copy from cognizant-ai-labs/agentic-web
│   └── tests/
├── scripts/                 # start-local.ps1, stop-local.ps1, check-all.*, verify-headers.ps1
├── docs/                    # Architecture, risk, threat model, conformance, submission docs
└── .github/                 # CI, CodeQL, issue/PR templates, CODEOWNERS
```

## Reuse Paperwork Desk from your own site

```json
{
  "link_labels": {
    "https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk": "Paperwork Desk"
  },
  "allowed_peers": ["https://scheme-saathi-desk.scheme-saathi.workers.dev"],
  "tools_entry": "https://scheme-saathi-desk.scheme-saathi.workers.dev/paperwork_desk"
}
```

## Data sources & review status

8 Indian central government schemes sourced from official `.gov.in` / `.nic.in` portals. See [docs/DATA_REVIEW.md](docs/DATA_REVIEW.md) and [docs/HUMAN_CHECK.md](docs/HUMAN_CHECK.md).

## Roadmap
- Add more state-level schemes after human verification.
- Add Hindi/Tamil/Telugu static UI translations beyond sample prompts.

## Contributing, License & Acknowledgements

- See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [SECURITY.md](SECURITY.md), and [CHANGELOG.md](CHANGELOG.md).
- Licensed under [MIT](LICENSE) © 2026 Yathin.
- Built for the **Open Agentic Web Challenge** using the portable **Neuro SAN** HOCON network format and the `cognizant-ai-labs/agentic-web` browser runtime.
