# Threat Model (`docs/THREAT_MODEL.md`)

## Trust Boundary Diagram

```mermaid
flowchart LR
  subgraph Browser["Visitor Browser (Trusted Tab)"]
    UI["Site A UI + screening.js (local profile)"]
    RT["Browser Runtime (unchanged copy)"]
    ACT["activity.js (TraceBus observer)"]
    UI --> RT
    RT --> ACT
  end

  subgraph OriginA["Site A Host (Workers Static Assets)"]
    A_FILES["scheme_saathi.network.json + agent-manifest.json"]
  end

  subgraph OriginB["Site B Host (Independent Origin)"]
    B_FILES["paperwork_desk.network.json + bridge/"]
  end

  LLM["Visitor-chosen LLM Provider (BYOK)"]

  Browser -->|"HTTPS GET (public JSON)"| OriginA
  Browser -->|"Consent card -> Approved HTTPS GET (non-personal query)"| OriginB
  Browser -->|"HTTPS POST + Visitor API Key (never sent to B)"| LLM
```

## STRIDE Analysis

| Category | Threat | Control in Code | Residual / Notes |
| --- | --- | --- | --- |
| **Spoofing** | Fake partner URL or impersonated scheme link | Closed `peer_policy`, `allowed_peers` exact origin (`site-a/agent-manifest.json`), `isAllowedOfficialUrl()` allowlist (`site-a/url-safety.js`, `site-b/url-safety.js`). | Residual: DNS/hosting compromise outside app scope. |
| **Tampering** | Malicious HTML/script injected via scheme data or partner reply | Zero `innerHTML`/`outerHTML`/`eval`; DOM built via `textContent` and `replaceChildren()`; strict `PAGE_CSP` (`script-src 'self'`). | `style-src 'unsafe-inline'` retained only for unmodified runtime inline CSS vars. |
| **Repudiation** | Hidden agent/partner calls without visibility | `activity.js` logs real `TraceBus` spans and consent decisions (`requested` / `approved` / `declined`). | Tab-scoped only; no server audit log by design. |
| **Information Disclosure** | Profile or API key leaking to Site B | Site A instructions cap partner requests to <140 chars with scheme name only; runtime sends key only to LLM router (`P6 page.key PASS`). | Runtime does not regex-filter request text; consent card is the human gate. |
| **Denial of Service** | Infinite loops, runaway token spend, slow partner | `max_steps: 12`, 90 s `DeadlineClock`, max 4 partner calls/turn, 1 per partner, `maxLength` on inputs. | LLM provider rate limits handled gracefully (`provider-http-error.js`). |
| **Elevation of Privilege** | Partner trying to run Site A actions or show forms | Site B runs in caller's browser with zero access to Site A `local-only` tools; `partner_rules` forbids showing partner forms; zero irreversible actions. | Tested via `check_partner.mjs` and `network_and_privacy.test.mjs`. |
