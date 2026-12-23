# Devpost Paste-Ready Text (`docs/DEVPOST_PASTE.md`)

> Never paste your email address into public fields. Your Otari email is stored privately in gitignored `docs/private/SUBMISSION_PRIVATE.md`.

- **Project Name:** Scheme Saathi
- **Tagline:** Find the Indian government schemes you qualify for, and exactly what paperwork to carry, without handing your personal details to anyone.
- **Built With:** `html`, `css`, `javascript`, `es-modules`, `neuro-san`, `hocon`, `open-agentic-web`, `cloudflare-workers`
- **Site A Live URL:** https://scheme-saathi.scheme-saathi.workers.dev/
- **Site B Live URL:** https://scheme-saathi-desk.scheme-saathi.workers.dev/
- **GitHub Repository URL:** https://github.com/mini288777-source/scheme-saathi
- **YouTube Video URL:** `TODO: <under 2 min, own voice, browser footage, no music>`
- **Otari Feedback (private Devpost field, if Otari used):** `TODO: <1–2 sentences on a real problem faced + improvement idea>` (email is in `docs/private/SUBMISSION_PRIVATE.md`)

## Description (ready to paste)

**The problem:** Indian citizens (farmers, women entrepreneurs, students, senior citizens) and CSC/NGO volunteers miss welfare benefits because eligibility rules and document lists are scattered across many portals, and screening tools ask for personal data.

**Why two independent agentic sites:**
- **Scheme Saathi (Site A)** runs pure, deterministic JavaScript eligibility rules in this browser. Your messages and the page data the assistant reads are sent to the AI provider you chose, using your own key. A request to Paperwork Desk contains only the scheme name. Nothing is submitted to any government portal.
- **Paperwork Desk (Site B)** is a separately hosted, read-only agent site publishing verified document lists and official application steps. It exposes public read actions (`get_state`, `get_requirements`) via its action bridge with `callerOrigins: ["*"]` so any other Open Agentic Web site can reuse it.

**How a cross-site call works:**
1. Visitor asks for required documents for a scheme.
2. Scheme Saathi requests consent via a card naming Paperwork Desk's host and the exact short, non-personal question (under 140 characters, scheme name only).
3. On approval, Paperwork Desk's network JSON runs **inside the visitor's browser** on the visitor's own LLM router and key. Paperwork Desk never sees the citizen's profile or key.
4. The Live Network Activity SVG and timeline mirror real `TraceBus` runtime events and consent decisions.

**What is real & verified:**
- 8 Indian central government schemes sourced from official `.gov.in` / `.nic.in` portals (`docs/DATA_REVIEW.md`).
- Zero backend, zero database, zero npm dependencies, zero third-party scripts.
- Strict security headers (`worker.mjs`), `isAllowedOfficialUrl()` HTTPS allowlist, zero `innerHTML`/`eval` sinks, unit & security tests (`node --test`).
- Both live HTTPS sites pass `check_partner.mjs` and `check_site.mjs` (`Result: PASS` in Chrome; see `docs/CONFORMANCE.md`).
