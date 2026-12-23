# Data Review Checklist (`docs/DATA_REVIEW.md`)

> **Human action required before recording the demo video:** Spot-check every record against its official `source_url` and tick the checkbox. Automated checks never tick human boxes.

Information only. Confirm on the official site before applying.
Last automated official check: `2026-12-23`.

## Sourced Official Summaries for `ssy` & the 3 Enriched Claims

| Scheme | Claim | Official Source URL | Official Rule Summary (from search against official portal) | Status |
| --- | --- | --- | --- | --- |
| `ssy` | Subsequent deposit multiple | https://www.nsiindia.gov.in | Per *Sukanya Samriddhi Account Scheme, 2019*, minimum initial deposit is ₹250, subsequent deposits are in **multiples of ₹50**, minimum annual deposit is ₹250, and maximum annual deposit is ₹1,50,000. | Resolved (`site-b/data/requirements.json` updated to multiples of ₹50; human spot-check still requested) |
| `pm-jay` | Vay Vandana 70+ & CGHS/ECHS/CAPF choice | https://pmindia.gov.in · https://beneficiary.nha.gov.in | Senior citizens aged 70+ are eligible for AB PM-JAY (Ayushman Vay Vandana Card) regardless of income; those already under CGHS, ECHS, or Ayushman CAPF may choose either their existing scheme or AB PM-JAY (cannot use both simultaneously). Private insurance / ESI holders remain eligible. | Sourced (confirm exact PDF wording on portal) |
| `apy` | Oct 1, 2022 income-tax payer exclusion | https://www.jansuraksha.gov.in | Effective 1st October, 2022, any citizen who is or has been an income-tax payer is not eligible to join the Atal Pension Yojana. | Sourced |
| `pmjdy` | Aug 28, 2018 ₹2 lakh accident cover cutoff | https://pmjdy.gov.in | Original RuPay debit card accident insurance cover was ₹1 lakh; enhanced to ₹2 lakh for new PMJDY accounts opened after 28.08.2018. | Sourced |

## Site A — Eligibility Dataset (`site-a/data/schemes.json`) — Human Verification

| Checked | ID | Scheme Name | Source URL | `last_verified` | `needs_human_check` |
| :---: | --- | --- | --- | --- | :---: |
| [ ] | `ssy` | Sukanya Samriddhi Yojana | https://www.nsiindia.gov.in | 2026-12-23 | true |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | https://pmjay.gov.in | 2026-12-23 | true |
| [ ] | `apy` | Atal Pension Yojana | https://jansuraksha.gov.in | 2026-12-23 | true |
| [ ] | `pmjdy` | PM Jan Dhan Yojana | https://pmjdy.gov.in | 2026-12-23 | false |
| [ ] | `pm-kisan` | PM-KISAN | https://pmkisan.gov.in | 2026-12-23 | true |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 | https://www.pmuy.gov.in | 2026-12-23 | true |
| [ ] | `pmmy` | PM Mudra Yojana | https://www.financialservices.gov.in | 2026-12-23 | true |
| [ ] | `pmay-g` | PM Awas Yojana – Gramin | https://pmayg.nic.in | 2026-12-23 | true |

## Site B — Documents & Process Dataset (`site-b/data/requirements.json`) — Human Verification

| Checked | ID | Scheme Name | Official Apply / Info URL | `last_verified` |
| :---: | --- | --- | --- | --- |
| [ ] | `ssy` | Sukanya Samriddhi Yojana | https://www.nsiindia.gov.in | 2026-12-23 |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | https://beneficiary.nha.gov.in | 2026-12-23 |
| [ ] | `apy` | Atal Pension Yojana | https://jansuraksha.gov.in | 2026-12-23 |
| [ ] | `pmjdy` | PM Jan Dhan Yojana | https://pmjdy.gov.in | 2026-12-23 |
| [ ] | `pm-kisan` | PM-KISAN | https://pmkisan.gov.in | 2026-12-23 |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 | https://www.pmuy.gov.in | 2026-12-23 |
| [ ] | `pmmy` | PM Mudra Yojana | https://www.jansamarth.in | 2026-12-23 |
| [ ] | `pmay-g` | PM Awas Yojana – Gramin | https://pmayg.nic.in | 2026-12-23 |
