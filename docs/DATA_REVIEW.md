# Data Review Checklist (`docs/DATA_REVIEW.md`)

> **Human action required before recording the demo video:** Spot-check every record below against its official `source_url`, verify any item flagged `needs_human_check: true`, and tick the checkbox.

Information only. Confirm on the official site before applying.
All records were researched on `2026-12-21` from official `.gov.in` / `.nic.in` portals (plus web search summaries referencing those official portals).

## Site A — Eligibility Dataset (`site-a/data/schemes.json`)

| Checked | ID | Scheme Name | Ministry | Source URL | `last_verified` | `needs_human_check` | Human check note |
| :---: | --- | --- | --- | --- | --- | :---: | --- |
| [ ] | `pm-kisan` | PM-KISAN (Pradhan Mantri Kisan Samman Nidhi) | Ministry of Agriculture & Farmers Welfare | https://pmkisan.gov.in | 2026-12-21 | true | Landholding status, family definition, and exclusion categories (income tax, govt employees, professionals) cannot be checked from basic profile alone. |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | Ministry of Health & Family Welfare (NHA) | https://pmjay.gov.in | 2026-12-21 | true | Citizens aged 70+ are eligible regardless of income; under 70 depends on SECC/deprivation/occupation lists and state adoption. Check at beneficiary.nha.gov.in. |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 (PMUY) | Ministry of Petroleum & Natural Gas | https://www.pmuy.gov.in | 2026-12-21 | true | Requires adult woman (18+) with no existing LPG connection in household and eligible poor/deprived household declaration. |
| [ ] | `apy` | Atal Pension Yojana (APY) | Ministry of Finance (DFS / PFRDA) | https://jansuraksha.gov.in | 2026-12-21 | true | Age 18–40 and savings bank account required; income-tax payers are excluded. |
| [ ] | `pmmy` | Pradhan Mantri Mudra Yojana (PMMY) | Ministry of Finance (DFS) | https://www.financialservices.gov.in | 2026-12-21 | true | Requires a non-farm income-generating business plan and non-defaulter credit history. Loan tiers: Shishu, Kishor, Tarun, Tarun Plus. |
| [ ] | `pmjdy` | Pradhan Mantri Jan Dhan Yojana (PMJDY) | Ministry of Finance (DFS) | https://pmjdy.gov.in | 2026-12-21 | false | Unbanked Indian citizens aged 10+ (minors with guardian) can open a zero-balance account. Confirm unbanked status at bank branch. |
| [ ] | `ssy` | Sukanya Samriddhi Yojana (SSY) | Ministry of Finance (NSI) | https://www.nsiindia.gov.in | 2026-12-21 | true | Account is opened in the name of a resident Indian girl child aged 10 or younger (max 2 accounts per family, with exceptions for twins/triplets). |
| [ ] | `pmay-g` | Pradhan Mantri Awas Yojana – Gramin (PMAY-G) | Ministry of Rural Development | https://pmayg.nic.in | 2026-12-21 | true | Rural houseless/kutcha-house selection via SECC / Awaas+ survey and Gram Sabha verification; cannot be decided from basic profile alone. |

## Site B — Documents & Process Dataset (`site-b/data/requirements.json`)

| Checked | ID | Scheme Name | Official Apply / Info URL | `last_verified` | Notes |
| :---: | --- | --- | --- | --- | --- |
| [ ] | `pm-kisan` | PM-KISAN | https://pmkisan.gov.in | 2026-12-21 | Aadhaar, landholding papers, DBT bank account, Aadhaar-linked mobile; mandatory e-KYC. |
| [ ] | `pm-jay` | Ayushman Bharat PM-JAY | https://beneficiary.nha.gov.in | 2026-12-21 | Aadhaar, ID/address proof, Ration Card/Family ID, linked mobile. |
| [ ] | `pmuy` | PM Ujjwala Yojana 2.0 | https://www.pmuy.gov.in | 2026-12-21 | KYC form, Aadhaar of applicant & adult family members, address proof (or migrant self-declaration), ration card/family doc, bank proof, deprivation declaration. |
| [ ] | `apy` | Atal Pension Yojana | https://jansuraksha.gov.in | 2026-12-21 | APY form, Aadhaar, savings bank account details, mobile number, auto-debit mandate. |
| [ ] | `pmmy` | PM Mudra Yojana | https://www.jansamarth.in | 2026-12-21 | ID/address proof, business proof, 6–12 month bank statements (ITR/balance sheet if needed for Kishor/Tarun), application form + photo, caste cert if applicable. |
| [ ] | `pmjdy` | PM Jan Dhan Yojana | https://pmjdy.gov.in | 2026-12-21 | Aadhaar (sufficient alone) or OVD (Voter ID, DL, PAN, Passport, NREGA Job Card) or Small Account photo + thumbprint/signature. |
| [ ] | `ssy` | Sukanya Samriddhi Yojana | https://www.nsiindia.gov.in | 2026-12-21 | Form-1, girl child's birth certificate, parent/guardian ID & address proof, initial deposit (₹250 min). |
| [ ] | `pmay-g` | PM Awas Yojana – Gramin | https://pmayg.nic.in | 2026-12-21 | Aadhaar + consent, bank/post office passbook (Aadhaar-seeded), MGNREGA Job Card (if any), SBM number (if any), mobile, land/site docs if own land. |
