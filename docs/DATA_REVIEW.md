# Data Review Checklist (`docs/DATA_REVIEW.md`)

> **Human action required before recording the demo video:** Spot-check every record below against its official `source_url`, verify any item flagged `needs_human_check: true`, and tick the checkbox. Automated re-checks never tick human boxes.

Information only. Confirm on the official site before applying.
Initial research: `2026-12-21` · Automated official-source re-check: `2026-12-23` (via web search summaries grounded in official `.gov.in` / `.nic.in` portals).

## Official-Source Re-Check Comparison Table (`2026-12-23`)

| Scheme | Field | Our Value (before check) | Official Source Value | Match | Action Taken |
| --- | --- | --- | --- | :---: | --- |
| `pm-kisan` | Benefit / installments | ₹6,000/yr in 3 installments of ₹2,000 via DBT | ₹6,000/yr in 3 equal installments of ₹2,000 via DBT (`pmkisan.gov.in`) | Yes | Updated `last_verified` to `2026-12-23`. |
| `pm-kisan` | Exclusions & docs | Landholding, institutional/tax/govt/professional exclusions; Aadhaar, land records, bank, mobile, e-KYC | Matches `pmkisan.gov.in` | Yes | Kept `needs_human_check: true`. |
| `pm-jay` | 70+ senior citizen rule | All citizens 70+ eligible regardless of income | Eligible for **Ayushman Vay Vandana Card** regardless of income; CGHS/ECHS/CAPF beneficiaries must choose one scheme (`pmindia.gov.in` / `beneficiary.nha.gov.in`) | Partial | Enriched `rule_notes` with Ayushman Vay Vandana Card & CGHS/ECHS/CAPF note. |
| `pmuy` | Eligibility & migrant doc | Adult woman 18+, no existing LPG, ration card / Annexure-I for migrants | Matches `pmuy.gov.in` | Yes | Updated `last_verified` to `2026-12-23`. |
| `apy` | Age, pension, tax rule | Age 18–40, ₹1,000–₹5,000 pension, income-tax payers excluded | Matches; tax-payer exclusion explicitly applies **from October 1, 2022** (`jansuraksha.gov.in`) | Partial | Enriched `rule_notes` with Oct 1, 2022 effective date. |
| `pmmy` | Loan tiers | Shishu ≤ ₹50k, Kishor ₹50k–₹5L, Tarun ₹5L–₹10L, Tarun Plus ₹10L–₹20L (prior Tarun repayers) | Matches `financialservices.gov.in` | Yes | Updated `last_verified` to `2026-12-23`. |
| `pmjdy` | Zero balance, RuPay, OD, OVD | Zero balance, ₹2L accident cover, OD up to ₹10,000, Aadhaar or OVD | Matches; ₹2L cover applies to accounts opened **after Aug 28, 2018** (₹1L earlier) (`pmjdy.gov.in`) | Partial | Enriched `benefit_summary` with Aug 28, 2018 cutoff. |
| `ssy` | Age, limits, docs | Girl child ≤ 10 yrs, ₹250 min, ₹1.5L/yr max, Form-1, birth certificate | Conflicting secondary note on deposit multiple (`₹50` vs `₹100`) | **No / Flagged** | Kept `needs_human_check: true`; updated note in `requirements.json` to confirm exact deposit multiple on `nsiindia.gov.in`. |
| `pmay-g` | Selection & convergence | SECC / Awaas+ survey, Gram Sabha, Aadhaar-seeded DBT bank, MGNREGA, SBM | Matches `pmayg.nic.in` / `dord.gov.in` | Yes | Kept `needs_human_check: true`. |

## Site A — Eligibility Dataset (`site-a/data/schemes.json`) — Human Verification

| Checked | ID | Scheme Name | Source URL | `last_verified` | `needs_human_check` | Human check note |
| :---: | --- | --- | --- | --- | :---: | --- |
| [ ] | `pm-kisan` | PM-KISAN | https://pmkisan.gov.in | 2026-12-23 | true | Confirm landholding/exclusion rules. |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | https://pmjay.gov.in | 2026-12-23 | true | Confirm Vay Vandana Card (70+) and SECC rules (<70). |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 | https://www.pmuy.gov.in | 2026-12-23 | true | Confirm household LPG & deprivation declaration rules. |
| [ ] | `apy` | Atal Pension Yojana | https://jansuraksha.gov.in | 2026-12-23 | true | Confirm Oct 1, 2022 tax-payer exclusion wording. |
| [ ] | `pmmy` | PM Mudra Yojana | https://www.financialservices.gov.in | 2026-12-23 | true | Confirm Shishu/Kishor/Tarun/Tarun Plus limits. |
| [ ] | `pmjdy` | PM Jan Dhan Yojana | https://pmjdy.gov.in | 2026-12-23 | false | Confirm Aug 28, 2018 ₹2L cover note & OVD list. |
| [ ] | `ssy` | Sukanya Samriddhi Yojana | https://www.nsiindia.gov.in | 2026-12-23 | true | **Confirm deposit multiple (₹50 vs ₹100) on nsiindia.gov.in.** |
| [ ] | `pmay-g` | PM Awas Yojana – Gramin | https://pmayg.nic.in | 2026-12-23 | true | Confirm Awaas+ / Gram Sabha process & convergence. |

## Site B — Documents & Process Dataset (`site-b/data/requirements.json`) — Human Verification

| Checked | ID | Scheme Name | Official Apply / Info URL | `last_verified` |
| :---: | --- | --- | --- | --- |
| [ ] | `pm-kisan` | PM-KISAN | https://pmkisan.gov.in | 2026-12-23 |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | https://beneficiary.nha.gov.in | 2026-12-23 |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 | https://www.pmuy.gov.in | 2026-12-23 |
| [ ] | `apy` | Atal Pension Yojana | https://jansuraksha.gov.in | 2026-12-23 |
| [ ] | `pmmy` | PM Mudra Yojana | https://www.jansamarth.in | 2026-12-23 |
| [ ] | `pmjdy` | PM Jan Dhan Yojana | https://pmjdy.gov.in | 2026-12-23 |
| [ ] | `ssy` | Sukanya Samriddhi Yojana | https://www.nsiindia.gov.in | 2026-12-23 |
| [ ] | `pmay-g` | PM Awas Yojana – Gramin | https://pmayg.nic.in | 2026-12-23 |
