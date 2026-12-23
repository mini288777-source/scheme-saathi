# Privacy Policy (`docs/PRIVACY.md`)

**Scheme Saathi** and **Paperwork Desk** are static, browser-only web applications with **no backend and no database**.

Your profile and eligibility screening run in this browser. Your messages and the page data the assistant reads are sent to the AI provider you chose, using your own key. A request to Paperwork Desk contains only the scheme name. Nothing is submitted to any government portal.

1. **Screening in this browser:** Your screening profile (age, state, occupation, annual income band, category, gender), shortlist, screening results, and exported `.txt` checklist are processed locally in this browser tab.
2. **Sent to your AI provider:** When you use the AI assistant with your own API key in **⚙ AI model settings**, your chat messages and the page data the assistant reads are sent directly to the AI provider you chose (default router: `https://api.otari.ai/api/v1`).
3. **Sent to Paperwork Desk (Site B):** Only a short, non-personal question naming the scheme (under 140 characters, e.g. *"Which documents are needed for PM-KISAN?"*), displayed on the consent card before any contact. Site B's agents then run inside **your** browser on **your** router/key. Site B does not receive your profile or API key.
4. **Key handling:** No API key is embedded in this repository or hosted files. Keys are stored only in your browser origin (on `localhost`/`127.0.0.1`, also mirrored in a local cookie so settings follow ports); use a low-limit key and click **Delete setup** after testing.
5. **No analytics, no tracking cookies, no third-party scripts.**
6. **Information only:** Always confirm eligibility and documents on the official `.gov.in` / `.nic.in` portal before applying.
