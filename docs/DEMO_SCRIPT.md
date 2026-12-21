# Demo Video Script (target 1:45, your own voice, browser footage, no music)

> Record only what actually works in your live browser. Blur your API key when entering it. No third-party trademarks or copyrighted music.

- **0:00–0:12 — Problem & Home (Site A):**
  "Finding which government schemes you qualify for in India is scattered across portals, and many tools ask for personal data. Scheme Saathi screens schemes locally in your browser."
- **0:12–0:35 — BYOK & Local Screening:**
  Open **⚙ AI model settings**, enter your low-limit key (blur it!). Fill a sample profile (e.g. age `35`, state `Tamil Nadu`, occupation `Farmer`, gender `Female`) and click **Find schemes**. Point out the Eligible / Maybe / Not eligible chips, deciding rules, and official `.gov.in` links.
- **0:35–1:05 — Cross-Site Call with Consent:**
  Ask in chat: *"Which documents do I need to apply for PM-KISAN?"* Show the **consent card** naming Paperwork Desk's host and the exact short, non-personal request text. Click **Allow**. Point to the **Live network activity** panel lighting up real `TraceBus` steps as Paperwork Desk runs inside this browser and returns the document checklist.
- **1:05–1:20 — Decline Path:**
  Reload (or ask again in a fresh chat), click **Decline** on the consent card, and show Scheme Saathi answering honestly that Paperwork Desk was not contacted.
- **1:20–1:40 — Independent Site B & Conformance:**
  Switch tab to **Paperwork Desk** (`site-b`), show its browsable checklist and the **Use this network from your site** snippet (manifest + network URL). Mention that Site B never sees the citizen's profile or LLM key. Briefly show the `check_site.mjs` **Result: PASS** output.
- **1:40–1:45 — Closing:**
  Show both live HTTPS URLs and the GitHub repo URL.

## Required Screenshots (capture manually from your browser)
1. Site A landing hero + privacy promise
2. Profile form + screening results with status chips and deciding rules
3. Assistant answer citing rule + official source
4. Consent card naming Paperwork Desk host and exact non-personal request
5. Live network activity SVG + real timeline events during/after a partner call
6. BYOK AI model settings panel (API key blurred/hidden)
7. Site B (Paperwork Desk) page with checklist browser and reuse snippet
8. Live `check_site.mjs` `Result: PASS` output
