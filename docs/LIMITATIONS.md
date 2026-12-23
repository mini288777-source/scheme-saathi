# Known Limitations (`docs/LIMITATIONS.md`)

- **Static hosting only** with the unchanged `agentify-website` patched copy of the nsDeploy browser runtime.
- **Write actions without dialog:** In the reference runtime, `effect: "write"` actions (`set_profile`, `shortlist_scheme`, `unshortlist_scheme`) execute without a confirmation dialog. All actions in this project are **reversible page-state only** (zero irreversible actions).
- **Token cost & budgets:** Each partner call uses the visitor's LLM tokens (max 4 partner calls per message, 1 per partner, 90 s `DeadlineClock`, `max_steps: 12`).
- **Consent card preview:** Shows the first 140 characters of a request. Agent instructions cap partner requests below 140 characters and forbid personal data, but the runtime does not regex-filter request text.
- **Session consent scope:** "Always allow" applies to a host until the page is reloaded.
- **Public network definitions:** `.network.json` files (including instructions) are public by design.
- **Browser CORS requirement:** The visitor's chosen LLM provider must support browser CORS.
- **Inline styles CSP relaxation:** `style-src 'self' 'unsafe-inline'` is used because the unmodified browser runtime writes inline CSS custom properties (`--ns-primary`).
- **Information only:** Eligibility and document rules may change; always confirm on the official portal.
- **Untested with live model key by agent:** Real-model response quality (including Hindi, Tamil, Telugu) and live Approve/Decline UI clicks must be verified by the user with their own key.
