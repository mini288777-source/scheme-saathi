# Deployment Guide (`docs/DEPLOYMENT.md`)

Both sites are deployed to **Cloudflare Workers Static Assets** using `wrangler` (v4.177.0 delegates `pages` to Workers Static Assets) with separate origins:

- **Site B (`scheme-saathi-desk`):** https://scheme-saathi-desk.scheme-saathi.workers.dev/
- **Site A (`scheme-saathi`):** https://scheme-saathi.scheme-saathi.workers.dev/

## Why `worker.mjs` is included
Each site ships a tiny `worker.mjs` wrapper alongside `"html_handling": "none"` in `wrangler.jsonc`:
1. Serves `/index.html` cleanly at `/` (`200 OK`).
2. Keeps `/bridge/action-bridge.html` returning `200 OK` directly with **no redirect** (so relative `../runtime/action-bridge.js` resolves properly).
3. Serves `/404.html` on missing paths (`404 Not Found`).
4. Guarantees exact security headers and CORS-only-on-public-JSON headers on every response.

## Redeploy commands (Windows PowerShell)
```powershell
npx wrangler deploy --config D:\oaw\scheme-saathi\site-b\wrangler.jsonc
npx wrangler deploy --config D:\oaw\scheme-saathi\site-a\wrangler.jsonc
.\scripts\verify-headers.ps1
```
