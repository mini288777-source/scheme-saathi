# Devpost Submission Pack (`docs/SUBMISSION.md`)

> All URLs and your name were left blank, so clearly marked `TODO` placeholders remain below. Claim only what you actually demonstrated in your live browser.

## Devpost Fields (ready to paste after filling TODOs)

- **Project Name:** Scheme Saathi (with independent partner site Paperwork Desk)
- **Tagline:** Find the Indian government schemes you qualify for, and exactly what paperwork to carry, without handing your personal details to anyone.
- **Site A Live URL (Scheme Saathi):** https://scheme-saathi.scheme-saathi.workers.dev/
- **Site B Live URL (Paperwork Desk):** https://scheme-saathi-desk.scheme-saathi.workers.dev/
- **GitHub Repository URL:** https://github.com/mini288777-source/scheme-saathi
- **YouTube Demo Video URL (< 2 min, own voice):** `TODO: https://youtu.be/<video-id>`
- **Otari Account Email & Feedback (only if Mozilla Otari was used):** `TODO: <email> + 1–2 sentences on a real problem faced and how it could improve`

## Project Description (copy-paste)

**Problem:** Indian citizens (farmers, women entrepreneurs, students, senior citizens) and CSC/NGO helpers miss government welfare benefits because eligibility rules and required documents are scattered across dozens of portals, and many screening tools ask for personal data.

**Why two independent agentic sites:**
- **Site A — Scheme Saathi (`scheme_saathi`)** runs your profile and deterministic JavaScript eligibility screening in this browser. Your messages and the page data the assistant reads are sent to the AI provider you chose, using your own key. A request to Paperwork Desk contains only the scheme name. Nothing is submitted to any government portal.
- **Site B — Paperwork Desk (`paperwork_desk`)** is a separately maintained, independently hosted read-only agent site publishing verified document lists, official application URLs, and step-by-step guidance. Another team can update it without touching Site A, and any conforming agentic site can reuse it (`callerOrigins: ["*"]`).

**How a cross-site call works (Open Agentic Web):**
When a visitor asks for required documents, Site A asks to contact Paperwork Desk. A consent card displays Site B's host and the exact short, non-personal request (under 140 characters, scheme name only — never age, income, state, category, gender, name, phone, email, or Aadhaar). After approval, Site B's network JSON runs **inside the visitor's browser** on the visitor's own LLM router and key. Site B never sees the citizen's profile or API key.

**What is real:**
- 8 Indian central government schemes checked against official `.gov.in` / `.nic.in` portals (`docs/DATA_REVIEW.md`).
- Deterministic JS screening engine with unit tests (`site-a/tests/`), privacy/instruction checks, and accessibility/state checks.
- Live SVG network activity panel wired strictly to real browser runtime `TraceBus` events and consent callbacks.
- Real cross-origin `check_partner.mjs` and Chrome `check_site.mjs` checks passing on live HTTPS URLs (`https://scheme-saathi.scheme-saathi.workers.dev/` and `https://scheme-saathi-desk.scheme-saathi.workers.dev/`).

**Impact & reusable tools:**
- Any agentic website can call `paperwork_desk` as a read-only peer network.
- Open JSON schemas for schemes and document requirements.
- Local verification scripts (`scripts/check-all.ps1` and `scripts/check-all.sh`).

## 8 Screenshots You Still Need to Take (and Why Each Matters)

1. **Site A landing hero + privacy promise** — Shows clear value proposition and calm civic design.
2. **Profile form + screening results with status chips & deciding rules** — Proves local deterministic screening works transparently.
3. **Assistant answer citing deciding rule + official `.gov.in` source** — Proves grounded answers, zero hallucinated rules.
4. **Consent card naming Paperwork Desk host and exact non-personal request** — Core Open Agentic Web trust boundary proof.
5. **Live network activity SVG + real timeline events during/after partner call** — Proves real `TraceBus` execution and partner delegation.
6. **BYOK AI model settings panel (API key blurred/hidden)** — Confirms Tenet 3 (visitor's own router & key).
7. **Site B (Paperwork Desk) page with checklist browser & reuse snippet** — Shows independent second site and ecosystem reusability.
8. **Live `check_site.mjs` `Result: PASS` output** — Proves Stage 1 conformance for judges.
