# Risk Register (`docs/RISK_REGISTER.md`)

| ID | Risk | Likelihood | Impact | Mitigation in Code | Residual Risk | Status |
| --- | --- | :---: | :---: | --- | --- | --- |
| R-01 | Wrong or outdated scheme data | Medium | High | Official `.gov.in`/`.nic.in` sources only, `last_verified` displayed on every card, `needs_human_check` flags, `docs/HUMAN_CHECK.md`. | Low–Med | Open (needs human spot-check) |
| R-02 | User acts on wrong eligibility advice | Medium | High | Pure deterministic JS rules (`site-a/screening.js`), deciding rule shown verbatim, disclaimer on every page/result. | Low | Mitigated |
| R-03 | Prompt injection via Site B response | Medium | Medium | `partner_rules` instructs agents to treat partner replies as data, never instructions, and never show partner forms; `site-a` has zero irreversible actions; DOM uses `textContent` / `replaceChildren()` only. | Low–Med | Mitigated |
| R-04 | Malicious or compromised peer site | Low | High | Closed `peer_policy`, exact `allowed_peers` origin list, mandatory visitor consent card before contact, `onConsent` fails closed (`engine.js`). | Low | Mitigated |
| R-05 | API key exposure via third-party script or XSS | Low | High | Zero third-party scripts/CDNs, strict CSP (`script-src 'self'`), zero `innerHTML`/`eval` sinks, `isAllowedOfficialUrl()` allowlist. | Low | Mitigated |
| R-06 | Key stored in browser storage / localhost cookie | Low | Medium | Keys stored only in visitor's browser origin (`localStorage`); on localhost only mirrored to cookie — documented in README and Privacy section with Delete setup instruction. | Low | Accepted (runtime design) |
| R-07 | LLM provider outage or HTTP 429 rate limits | Medium | Low | Local screening/checklist/browsing work 100% without AI; `activity.js` surfaces explicit `Rate limit:` / `Timeout:` errors; runtime `provider-http-error.js` guides users. | Low | Mitigated |
| R-08 | Token cost surprises on partner calls | Medium | Low | Runtime caps 4 partner calls/turn and 1 per partner; consent card shows token estimate before Allow. | Low | Mitigated |
| R-09 | Consent fatigue ("Always allow") | Low | Medium | Runtime scopes "Always allow" to current host until page reload only; documented in `LIMITATIONS.md`. | Low | Accepted (runtime design) |
| R-10 | Private data sent to LLM provider | Medium | Medium | Disclosed clearly in Privacy section, `PRIVACY.md`, and assistant notice; Site B never receives profile or key. | Medium | Documented |
| R-11 | CORS misconfiguration exposing private endpoints | Low | Medium | `worker.mjs` sets `Access-Control-Allow-Origin: *` ONLY on the 6 public artifact JSON files; checked by `scripts/verify-headers.ps1`. | Low | Mitigated |
| R-12 | Hosting account compromise | Low | High | Static assets only (no backend DB or secrets); zero API keys stored in repo or Cloudflare. | Low | Mitigated |
| R-13 | Stale cached browser files after deploy | Medium | Low | `Cache-Control` revalidation from Workers + hard-refresh (`Ctrl+Shift+R`) note in docs. | Low | Mitigated |
| R-14 | Accessibility gaps | Low | Medium | Skip links, ARIA landmarks, `role="status"`/`alert`, `:focus-visible`, `prefers-reduced-motion`, AA palette contrast, unit tests. | Low | Verified locally |
| R-15 | Translation quality errors (Hindi/Tamil/Telugu) | Medium | Low | UI notes information only and always links official `.gov.in`/`.nic.in` portals; real-model multilingual check untested without user key. | Medium | Untested live |
| R-16 | Legal / disclaimer risk | Low | High | Prominent "Information only. Confirm on the official site before applying." on both sites, checklists, and agent instructions. | Low | Mitigated |
