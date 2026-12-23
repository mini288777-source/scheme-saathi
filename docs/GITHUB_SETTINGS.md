# GitHub Repository Settings Checklist (`docs/GITHUB_SETTINGS.md`)

Because the `gh` CLI is not installed on this machine, apply these settings manually in the GitHub web UI on **https://github.com/mini288777-source/scheme-saathi**:

1. **About (right sidebar gear icon on repo home):**
   - **Description:** `Open Agentic Web Challenge: browser-local Indian government scheme screening (Site A) + reusable read-only document desk (Site B) with consent-gated cross-origin calls.`
   - **Website:** `https://scheme-saathi.scheme-saathi.workers.dev/`
   - **Topics:** `agentic-web`, `ai-agents`, `browser-agents`, `open-source`, `govtech`, `india`, `mcp`, `hocon`
   - Save changes.
2. **Settings → Code security:**
   - Enable **Private vulnerability reporting** (matches `SECURITY.md`).
   - Enable **Dependabot alerts** (if available on your plan).
   - Enable **Secret scanning** and **Push protection** (if available on your plan).
3. **Actions tab:**
   - Confirm `.github/workflows/ci.yml` and `.github/workflows/codeql.yml` run on `main` and check their real status (never assume green until GitHub shows green).
4. **Releases → Draft a new release:**
   - Choose tag **`v1.0.1`** (or latest pushed tag).
   - Paste release notes from `CHANGELOG.md`.
   - Click **Publish release**.
5. **Social preview image (optional):**
   - **Settings → General → Social preview** → Upload a clean 1280×640 screenshot of Scheme Saathi once captured.
