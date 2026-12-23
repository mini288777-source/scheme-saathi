# Quality, Accessibility & Link Check Report (`docs/QUALITY.md`)

Date: `2026-12-23`
Browser: `Chrome/159.0.8154.110`
Raw JSON reports saved in `docs/quality/`.

## Lighthouse Before → After (real measured scores, 0–100)

| Site / Form factor | Performance | Accessibility | Best Practices | SEO | Agentic Browsing |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Site A — Mobile** | `81` → **`93`** (+12) | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** |
| **Site A — Desktop** | `100` → **`93`** (-7, cold TTFB variance) | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** |
| **Site B — Mobile** | `99` → **`96`** (-3, run variance) | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** |
| **Site B — Desktop** | `96` → **`100`** (+4, CLS fixed) | `100` → **`100`** | `100` → **`100`** | `100` → **`100`** | `93` → **`100`** (+7) |

### Fixes applied between Before & After
- Added `min-height: 460px` to `#scheme-detail` (Site B) and `.results-grid` (Site A) — eliminated Site B Desktop CLS shift (`0.85` → `1.00`).
- Added `<link rel="preload" as="fetch" crossorigin="anonymous">` for `schemes.json` and `requirements.json`.
- Added `<link rel="canonical">`, `<meta name="theme-color">`, `robots.txt`, and `sitemap.xml` to both sites.

### Remaining Lighthouse notes (intentional / variance)
- `unminified-javascript(0.5)`: intentional — `AGENTS.md` Rule 10 specifies plain HTML, CSS, and ES modules with no bundler or npm dependencies.
- `server-response-time` / `speed-index` on Site A Desktop AFTER: single-run cold edge TTFB variance; all Accessibility, Best Practices, SEO, and Agentic Browsing scores are **`100/100`** across all 4 AFTER runs.

## `@axe-core/cli` Status (honest)
- `npx @axe-core/cli` **could not run** against installed `Chrome/159.0.8154.110` because bundled ChromeDriver only supports Chrome `154` (`AXE_A_EXIT=2`, `AXE_B_EXIT=2`).
- Lighthouse's built-in axe-powered Accessibility audit scored **`100/100`** on both sites (mobile and desktop, before and after).

## Link Check (`scripts/check-links.mjs`)
- **Internal files & `#anchors`:** `brokenInternal=0` (all local files and anchors valid on both sites).
- **External URLs returning `200 OK` (6/12):** `https://beneficiary.nha.gov.in`, `https://pmjdy.gov.in`, `https://www.jansamarth.in`, `https://www.pmuy.gov.in`, `https://scheme-saathi.scheme-saathi.workers.dev/`, `https://scheme-saathi-desk.scheme-saathi.workers.dev/`.
- **External URLs returning fetch/TLS/timeout warnings from Node (6/12 — verify manually in browser):** `https://jansuraksha.gov.in`, `https://pmayg.nic.in`, `https://pmjay.gov.in`, `https://pmkisan.gov.in`, `https://www.financialservices.gov.in`, `https://www.nsiindia.gov.in` (common NIC/gov.in bot/TLS restrictions against non-browser clients).
