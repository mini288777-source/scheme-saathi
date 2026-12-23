# Security Model (`docs/SECURITY_MODEL.md`)

- **Static-only architecture:** Zero backend, zero database, zero server-side API keys.
- **Zero third-party dependencies:** `package.json` count is `0`; no external scripts, fonts, or CDNs are loaded.
- **Browser runtime:** Copied unchanged from `cognizant-ai-labs/agentic-web` commit `6d14439` (`skills/agentify-website/runtime/`).
- **Safe DOM & URLs:** Both sites avoid `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, and `new Function`. Official scheme links are validated via `isAllowedOfficialUrl()` (HTTPS + `.gov.in` / `.nic.in` / allowlisted portals) with `rel="noopener noreferrer"`.
- **HTTP Headers (`worker.mjs`):**
  - `Access-Control-Allow-Origin: *` only on the 6 public agent discovery/network JSON files.
  - Sandbox worker CSP (`default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'`) on `/runtime/sandbox-worker.js`.
  - No `X-Frame-Options` or `frame-ancestors` on `/bridge/*` (required for cross-origin hidden-frame bridge).
  - Normal HTML pages send `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, and `Content-Security-Policy` (`script-src 'self'`, `style-src 'self' 'unsafe-inline'` for runtime inline `--ns-primary` theme vars, `connect-src` restricted to the runtime's BYOK router options — `https://api.otari.ai`, `https://eu.api.otari.ai`, `https://openrouter.ai`, `https://api.openai.com` — plus Site B's exact origin on Site A, and `frame-src` restricted to Site B's exact origin on Site A).
- **Automated security tests:** `site-a/tests/security.test.mjs` and `site-a/tests/network_and_privacy.test.mjs`.
- **Header verification script:** `scripts/verify-headers.ps1`.
