# Devpost Submission Pack (`docs/SUBMISSION.md`)

> Fill in the `<...>` placeholders after Phase 6 deployment and your live browser test. Claim only what you demonstrated.

## Project Name
**Scheme Saathi** (with independent partner site **Paperwork Desk**)

## One-line Tagline
Find the Indian government schemes you qualify for, and exactly what paperwork to carry, without handing your personal details to anyone.

## Description
- **Problem:** Indian citizens (farmers, women entrepreneurs, students, senior citizens) and CSC/NGO volunteers miss welfare benefits because eligibility rules and document lists are scattered across many portals, and screening tools often collect personal data.
- **Why two independent agentic sites:**
  - **Site A (`scheme_saathi`)** keeps the citizen's profile and deterministic JavaScript eligibility rules inside the browser tab.
  - **Site B (`paperwork_desk`)** is a separately maintained, independently hosted read-only agent site publishing verified document lists and official application steps. Another team can update it without touching Site A, and any other conforming site can reuse it via its bridge (`callerOrigins: ["*"]`).
- **How a cross-site call works:** When a visitor asks for required documents, Site A asks to contact Site B. A consent card displays Site B's host and the exact short, non-personal request (under 140 characters, scheme name only). On approval, Site B's network JSON runs **inside the visitor's browser** on the visitor's own LLM router and key. Site B never sees the citizen's profile or API key.
- **What is real:** 8 Indian central government schemes researched from official `.gov.in` / `.nic.in` portals (`docs/DATA_REVIEW.md`); deterministic JS rule engine with unit tests; real `TraceBus` live activity SVG graph; real cross-origin `check_partner.mjs` and Chrome `check_site.mjs` checks (see `docs/CONFORMANCE.md`).
- **Impact & shared tools:** Reusable public read-only peer network (`paperwork_desk`), open JSON data schemas for schemes and document requirements, and local verification scripts (`scripts/check-all.ps1` and `scripts/check-all.sh`).

## Devpost Checklist
- [ ] Public HTTPS URL for Site A (`https://<site-a-host>/`)
- [ ] Public HTTPS URL for Site B (`https://<site-b-host>/`)
- [ ] Public GitHub repository URL (`https://github.com/<you>/scheme-saathi`)
- [ ] Public YouTube video (< 2 minutes, own voice, browser footage, no copyrighted music)
- [ ] 8 real screenshots uploaded (see `docs/DEMO_SCRIPT.md`)
- [ ] If Mozilla Otari was used: account email + 1–2 sentences on a real problem faced and how it could improve
- [ ] Submit before target date **Jan 9, 2027** (final deadline **Jan 11, 2027, 9:30 PM IST / 16:00 UTC**)
