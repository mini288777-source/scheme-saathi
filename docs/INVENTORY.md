# Network Inventory & Design (`docs/INVENTORY.md`)

> **Status: PENDING HUMAN REVIEW** (auto-approved in turbo mode so build can proceed; please review before final submission).

## Site A — Scheme Saathi (`scheme_saathi`)

| Kind | Details |
| --- | --- |
| **Data** | `site-a/data/schemes.json`: 8 Indian central government schemes with `id`, `name`, `ministry`, `source_url`, `last_verified`, `needs_human_check`, `benefit_summary`, `rules`, `rule_notes`. |
| **State** | In-browser only: `profile` (age, state, occupation, annual income band, category, gender), `lastScreening` (results from deterministic JS engine), `shortlist` (array of scheme IDs), `checklist` (locally generated text). |
| **Operations (Site Actions)** | All local, reversible page state — **zero irreversible actions**. |
| `get_state` (`read`) | Returns profile, shortlist, last screening results, scheme count, today's date, disclaimer, and visible Paperwork Desk link (`href` read from the page). |
| `set_profile` (`write`) | Validates and updates the local profile fields; refuses invalid values with `{ok:false, reason, field}` without modifying state. |
| `screen_schemes` (`read`) | Runs pure deterministic JS eligibility rules over `schemes.json` for the current (or supplied) profile; returns `eligible` / `maybe` / `not_eligible` with the deciding rule. Does not mutate page state. |
| `get_scheme` (`read`) | Returns benefit summary, ministry, rule notes, `source_url`, `last_verified`, and `needs_human_check` for one `scheme_id`. |
| `shortlist_scheme` (`write`) | Adds a valid `scheme_id` to the local shortlist. |
| `unshortlist_scheme` (`write`) | Removes a `scheme_id` from the local shortlist. |
| `export_checklist` (`read`) | Builds a plain-text personal checklist locally from shortlisted schemes and any document notes the visitor pasted back. No network call. |
| **Agents (2)** | `saathi_front` (front agent: talks to visitor, manages profile/shortlist/screening, delegates detailed explanations to `eligibility_specialist`, calls partner Paperwork Desk when visitor asks for documents/how to apply). `eligibility_specialist` (explains why schemes are eligible/maybe/not eligible citing the exact rule from `screen_schemes` / `get_scheme`; never overrides the JS rules). |
| **Partner Tool** | `http://localhost:8081/paperwork_desk` (local dev; replaced with `https://<site-b>/paperwork_desk` before live deploy). Label: `"Paperwork Desk"`. |
| **Not Supported** | Submitting applications to government portals; checking personal land/tax/SECC/ration card records; verifying live eligibility against official databases; storing profiles on any server; providing legal/financial advice. |
| **External** | Site B (Paperwork Desk) for required documents & application steps; visitor's chosen LLM router (BYOK). |

### Site A Bridge Policy
- Site A exposes no visitor profile data via its bridge (`bridge/bridge-actions.js` is not required for Site A since it holds visitor-private screening state; callers only get the public generated `bridge/action-bridge.html` and `bridge/agent-manifest.json`).

---

## Site B — Paperwork Desk (`paperwork_desk`)

| Kind | Details |
| --- | --- |
| **Data** | `site-b/data/requirements.json`: 8 schemes with `id`, `name`, `ministry`, `source_url`, `where_to_apply`, `last_verified`, `needs_human_check`, `documents` (`name`, `note`), `steps`. |
| **State** | In-browser only: `selectedSchemeId` (current scheme shown in browser panel), `searchQuery`. |
| **Operations (Site Actions)** | All local reads — **zero writes, zero irreversible actions**. |
| `get_state` (`read`) | Returns list of available scheme IDs/names, disclaimer, and public page info. |
| `get_requirements` (`read`) | Takes `scheme_id` (validated against enum); returns documents list, `where_to_apply`, `steps`, `source_url`, `last_verified`, `needs_human_check`. |
| **Shared Bridge Reads** | `get_requirements` is shared in `bridge/bridge-actions.js` with `availability: "bridge"` and `callerOrigins: ["*"]` (returns strictly public checklist facts already shown on Site B's public page; zero personal data). |
| **Agents (2)** | `desk_front` (front agent: greets visitors, handles queries, delegates detailed checklist breakdown to `document_specialist`, or calls `website_get_requirements` directly when answering a partner site so there's no extra hop). `document_specialist` (reads `website_get_requirements` and formats clear document checklists and steps). |
| **Not Supported** | Determining personal eligibility; collecting personal details (age, income, Aadhaar, phone, email, name); submitting applications; offering forms. |
| **External** | Visitor's (or caller's) chosen LLM router (BYOK). |
