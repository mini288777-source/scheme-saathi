# Screenshot Checklist (`docs/SCREENSHOT_CHECKLIST.md`)

Save all 8 PNG screenshots in `docs/screenshots/`. **Never reveal your API key** (keep the eye icon OFF and blur the key field).

| # | File name | Page | State & exact click steps | Why it matters |
| :---: | --- | --- | --- | --- |
| 1 | `01-site-a-landing.png` | Site A (`/`) | Top of page right after load (1280×800), showing hero, headline, and privacy note. | Shows calm civic design and product purpose. |
| 2 | `02-profile-and-results.png` | Site A (`/`) | Enter Age `35`, State `Tamil Nadu`, Occupation `Farmer`, Gender `Female` → click **Find schemes** → scroll so profile + Eligible/Maybe/Not eligible cards with deciding rules and `.gov.in` links are visible. | Proves deterministic browser-local screening works. |
| 3 | `03-assistant-answer.png` | Site A (`/#assistant`) | After entering your key and asking *"Which schemes match my profile right now, and why?"*, show the grounded answer citing deciding rules and official source URL. | Proves grounded agent answers without hallucination. |
| 4 | `04-consent-card.png` | Site A (`/#assistant`) | Ask *"Which documents do I need to apply for PM-KISAN?"* → stop when the consent card appears showing Paperwork Desk's host and the short non-personal request text. | Core Open Agentic Web consent & privacy boundary proof. |
| 5 | `05-activity-panel.png` | Site A (`/#activity`) | Right after clicking **Allow** on the consent card, capture the Live Network Activity SVG + real `TraceBus` timeline events showing `paperwork_desk` running. | Proves real cross-site execution inside the browser. |
| 6 | `06-byok-settings-hidden.png` | Site A (`/#assistant`) | Expand **⚙ AI model settings** showing provider `https://api.otari.ai/api/v1` and model `openai/gpt-oss-120b` with the API key **masked (dots only, eye icon OFF)** or empty. | Proves Tenet 3 (visitor's own key & router) safely. |
| 7 | `07-site-b-paperwork-desk.png` | Site B (`/`) | Show the PM-KISAN document checklist, official apply URL, and the **Use this network from your site** snippet. | Proves independent reusable second site. |
| 8 | `08-conformance-pass.png` | Terminal | Run `node D:\oaw\agentic-web\conformance\check_site.mjs https://scheme-saathi.scheme-saathi.workers.dev/` and capture the `Result: PASS` output. | Proves Stage 1 conformance for judges. |
