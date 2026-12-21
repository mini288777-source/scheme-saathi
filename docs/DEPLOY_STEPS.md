# Deployment Steps (Phase 6 — Prepared, NOT Deployed)

> Use **Cloudflare Pages** or **Netlify** (both support the `_headers` file at the site root).
> **Do NOT use GitHub Pages** — it cannot send the required `Access-Control-Allow-Origin: *` or sandbox CSP headers.

Deploy **Site B (`site-b/`)** and **Site A (`site-a/`)** as **two separate projects on two separate HTTPS origins**.

## Step 1 — Deploy Site B (Paperwork Desk) first
1. Create a new Cloudflare Pages or Netlify site pointing to the `site-b/` folder (no build command needed; static files only).
2. Copy the live HTTPS URL, e.g. `https://paperwork-desk.example`.
3. Verify its `_headers` are live:
   ```powershell
   curl.exe -I https://paperwork-desk.example/agent-manifest.json
   curl.exe -I https://paperwork-desk.example/paperwork_desk.network.json
   ```
   Confirm `Access-Control-Allow-Origin: *` is present, and NO `X-Frame-Options` is sent for `/bridge/action-bridge.html`.

## Step 2 — Replace `http://localhost:8081` in Site A before deploying Site A
Replace every local reference with Site B's live HTTPS origin/URL (`https://<site-b-host>`):

| File | Find | Replace with |
| --- | --- | --- |
| `site-a/scheme_saathi.hocon` | `"http://localhost:8081/paperwork_desk": "Paperwork Desk"` | `"https://<site-b-host>/paperwork_desk": "Paperwork Desk"` |
| `site-a/scheme_saathi.hocon` | `"http://localhost:8081/paperwork_desk"` (in `saathi_front.tools`) | `"https://<site-b-host>/paperwork_desk"` |
| `site-a/agent-manifest.json` | `"http://localhost:8081"` (in `allowed_peers`) | `"https://<site-b-host>"` |
| `site-a/index.html` | `href="http://localhost:8081/"` (`#paperwork-desk-link`) | `href="https://<site-b-host>/"` |
| `site-a/index.html` | `http://localhost:8081/paperwork_desk` (in About section) | `https://<site-b-host>/paperwork_desk` |
| `site-a/app.js` | `"http://localhost:8081/"` (fallback in `getState`) | `"https://<site-b-host>/"` |

> If Site B is deployed at a **subpath**, the tool name derived from the URL path changes — update the `"How to work"` line in `site-a/scheme_saathi.hocon` to match what `build_network.mjs` prints.

## Step 3 — Rebuild and re-check Site A locally
```powershell
$env:SKILL_DIR = "D:\oaw\agentic-web\skills\agentify-website"
node "$env:SKILL_DIR\scripts\build_network.mjs" site-a/scheme_saathi.hocon --manifest site-a/agent-manifest.json
node --test "site-a/tests/*.test.mjs"
node "$env:SKILL_DIR\scripts\check_partner.mjs" "https://<site-b-host>/paperwork_desk" --origin "https://<site-a-host>"
```

## Step 4 — Deploy Site A (Scheme Saathi)
1. Create a second Cloudflare Pages or Netlify site pointing to the `site-a/` folder (no build command needed).
2. Copy the live HTTPS URL, e.g. `https://scheme-saathi.example`.

## Step 5 — Run the live conformance checks (mandatory for judging)
```powershell
$env:REPO = "D:\oaw\agentic-web"
node "$env:REPO\conformance\check_site.mjs" "https://<site-b-host>/"
node "$env:REPO\conformance\check_site.mjs" "https://<site-a-host>/"
```
Optional — with one real model request (enter your key only in your own terminal, never in chat or files):
```powershell
$env:CONFORMANCE_OTARI_API_KEY = "<your-low-limit-key>"
node "$env:REPO\conformance\check_site.mjs" "https://<site-a-host>/"
Remove-Item Env:CONFORMANCE_OTARI_API_KEY
```
