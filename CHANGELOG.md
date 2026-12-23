# Changelog

All notable changes to Scheme Saathi & Paperwork Desk are documented here (following [Keep a Changelog](https://keepachangelog.com/)).

## [1.0.1] - 2026-12-23
### Fixed
- **Accurate AI privacy wording** across both `.hocon` files, both `index.html` pages, `README.md`, `docs/PRIVACY.md`, `docs/SUBMISSION.md`, and `docs/DEVPOST_PASTE.md` (clearly stating chat messages and read page data go to the visitor's chosen AI provider, while screening runs in the browser and Paperwork Desk receives only the scheme name).
- **Site B Desktop CLS:** added `min-height: 460px` to `#scheme-detail` and `.results-grid` (`site-b` Desktop Lighthouse jumped `96/93` → `100/100/100/100/100`; `site-a` Mobile Performance jumped `81` → `93`).

### Security
- Added repo-wide automated unit test asserting misleading local-only privacy claims cannot re-enter non-runtime files.
- Expanded `saathi_front` partner-request instructions to explicitly forbid `name, phone, email` alongside `age, income, state, category, gender, Aadhaar`, and forbid promising eligibility.
- Added `scripts/live-browser-check.mjs` (zero-dependency CDP live test verifying zero pre-consent requests to Site B, safe HTTPS source links, bridge iframe loading, and zero CSP/console errors).

### Added
- `robots.txt`, `sitemap.xml`, `canonical`, `theme-color`, and `data/*.json` fetch preloads on both sites.
- `scripts/check-links.mjs`, `scripts/summarize-quality.mjs`, raw Lighthouse reports in `docs/quality/`, `docs/QUALITY.md`, `docs/GITHUB_SETTINGS.md`, `docs/SCREENSHOT_CHECKLIST.md`, and `docs/HUMAN_TEST_SCRIPT.md`.

## [1.0.0] - 2026-12-23
### Added
- **Site A (`scheme_saathi`):** Local deterministic eligibility screening engine for 8 Indian central government schemes, profile form, shortlist, local `.txt` checklist export, multilingual sample queries (English, Hindi, Tamil, Telugu), and live `TraceBus` SVG activity panel.
- **Site B (`paperwork_desk`):** Independently hosted read-only document checklist browser with reusable cross-origin bridge (`get_state`, `get_requirements`, `callerOrigins: ["*"]`).
- **Security hardening:** `url-safety.js` HTTPS official-host allowlist, `escapeHtml()`, removed all `innerHTML` assignments, `worker.mjs` response headers (CORS strictly on 6 public files, sandbox-worker CSP, no `X-Frame-Options` on `bridge/`, page CSP & HSTS), `404.html`, `favicon.svg`, `verify-headers.ps1`, and security unit tests.
- **Live deployment:** Cloudflare Workers Static Assets (`scheme-saathi` and `scheme-saathi-desk`) with `"html_handling": "none"` + `worker.mjs` root mapping so both `/` and `/bridge/action-bridge.html` return `200 OK`.
- **Governance & docs:** `RISK_REGISTER.md`, `THREAT_MODEL.md`, `SECURITY_MODEL.md`, `PRIVACY.md`, `LIMITATIONS.md`, `DEPLOYMENT.md`, `CONFORMANCE.md`, `DATA_REVIEW.md`, `HUMAN_CHECK.md`, `SUBMISSION.md`, `DEVPOST_PASTE.md`, CI & CodeQL workflows.
