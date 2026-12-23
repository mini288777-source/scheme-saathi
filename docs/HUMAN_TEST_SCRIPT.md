# Human Live Click-Test Script (`docs/HUMAN_TEST_SCRIPT.md`)

Run this checklist yourself in Chrome using a **low-limit** Otari API key (`https://api.otari.ai/api/v1`, model `openai/gpt-oss-120b`). Never paste your key into chat or screenshots.

- [ ] **1. Open Site A & hard-refresh:** Open https://scheme-saathi.scheme-saathi.workers.dev/ and press `Ctrl+Shift+R`. Confirm no console errors in DevTools (`F12`).
- [ ] **2. Configure BYOK:** Expand **⚙ AI model settings**, enter your low-limit key, select router `https://api.otari.ai/api/v1` and model `openai/gpt-oss-120b`, click **Save and start**.
- [ ] **3. Profile & Find schemes:** Fill Age `35`, State `Tamil Nadu`, Occupation `Farmer`, Gender `Female`, click **Find schemes**. Confirm cards show `Eligible` / `Maybe` / `Not eligible`, deciding rules, and `.gov.in`/`.nic.in` links.
- [ ] **4. Open DevTools Network tab (filter: `scheme-saathi-desk`):** Confirm **0 requests** have gone to `scheme-saathi-desk.scheme-saathi.workers.dev` yet.
- [ ] **5. Trigger partner call:** Ask in chat: `Which documents do I need to apply for PM-KISAN?`
  - Confirm a **consent card** appears naming `scheme-saathi-desk.scheme-saathi.workers.dev` and showing only a short (<140 char), non-personal request (no age, state, gender, occupation, name, phone, email).
  - Confirm DevTools Network still shows **0 requests** to `scheme-saathi-desk` before clicking **Allow**.
- [ ] **6. Test Allow path:** Click **Allow**. Confirm:
  - Live Network Activity SVG highlights `Paperwork Desk` and timeline logs real consent approved + tool/agent events.
  - Assistant returns PM-KISAN documents + official `https://pmkisan.gov.in` link + disclaimer.
  - DevTools shows `Authorization` header went **only** to `api.otari.ai`, **never** to `scheme-saathi-desk.scheme-saathi.workers.dev`.
- [ ] **7. Test Decline path:** Reload the page, re-open chat, ask `Which documents do I need to apply for Ayushman Bharat PM-JAY?`, and click **Decline**. Confirm nothing goes to `scheme-saathi-desk` and the assistant answers honestly that Paperwork Desk was not contacted.
- [ ] **8. Multilingual check:** Click the **हिन्दी**, **தமிழ்**, and **తెలుగు** sample prompt buttons and verify responses are clear, accurate, and include the official source link.
- [ ] **9. Mobile width check:** In DevTools toggle device toolbar → set width to **`360px`** (e.g., Galaxy S8) → confirm no horizontal overflow and every button/input is tappable.
- [ ] **10. Cleanup:** Expand **⚙ AI model settings → Advanced settings (optional) → Delete setup**, then close the tab.
