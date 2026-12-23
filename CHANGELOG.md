# Changelog

All notable changes to Scheme Saathi & Paperwork Desk are documented here (following [Keep a Changelog](https://keepachangelog.com/)).

## [1.0.0] - 2026-12-23
### Added
- **Site A (`scheme_saathi`):** Local deterministic eligibility screening engine for 8 Indian central government schemes, profile form, shortlist, local `.txt` checklist export, multilingual sample queries (English, Hindi, Tamil, Telugu), and live `TraceBus` SVG activity panel.
- **Site B (`paperwork_desk`):** Independently hosted read-only document checklist browser with reusable cross-origin bridge (`get_state`, `get_requirements`, `callerOrigins: ["*"]`).
- **Security hardening:** `url-safety.js` HTTPS official-host allowlist, `escapeHtml()`, removed all `innerHTML` assignments, `worker.mjs` response headers (CORS strictly on 6 public files, sandbox-worker CSP, no `X-Frame-Options` on `bridge/`, page CSP & HSTS), `404.html`, `favicon.svg`, `verify-headers.ps1`, and security unit tests.
- **Live deployment:** Cloudflare Workers Static Assets (`scheme-saathi` and `scheme-saathi-desk`) with `"html_handling": "none"` + `worker.mjs` root mapping so both `/` and `/bridge/action-bridge.html` return `200 OK`.
- **Governance & docs:** `RISK_REGISTER.md`, `THREAT_MODEL.md`, `SECURITY_MODEL.md`, `PRIVACY.md`, `LIMITATIONS.md`, `DEPLOYMENT.md`, `CONFORMANCE.md`, `DATA_REVIEW.md`, `HUMAN_CHECK.md`, `SUBMISSION.md`, `DEVPOST_PASTE.md`, CI & CodeQL workflows.
