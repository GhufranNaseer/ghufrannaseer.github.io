# Project Screenshot Collection & Redaction Requirements

This document tracks the screenshot inventory under `assets/images/projects/` for all 11 real projects, including which images are already processed and redacted vs. which screenshots still need to be captured.

## Global Standards
- **Format & Size:** `.webp` (1200x750px for 16:10 cards, or 1200x675px for 16:9 modal previews), optimized under ~120 KB each.
- **Suggested Naming Convention:**
  - `overview.webp` (primary card & modal hero image)
  - `dashboard.webp` (main admin/operations view)
  - `user-management.webp` (roles/permissions or vendor/member table)
  - `reports.webp` (Excel/PDF export or analytics screen)
  - `workflow.webp` (forms, approvals, or integration settings)
  - `mobile-view.webp` (responsive mobile viewport `390x844`)
- **Mandatory Redaction Rules (Client Confidentiality):**
  - Remove or mask **all** client company logos, partner/government/military crests, company names, event brand acronyms, phone numbers, email addresses, internal staging/production URLs, and real customer/user PII.
  - Keep **zero** client names inside public `assets/images/projects/` filenames or HTML `alt` text for anonymized engagements.

---

## Directory Structure Created
Under `assets/images/projects/`:
- `vms/` (Project 1 — redacted `overview.webp` **READY**)
- `exhibition-registration/` (Project 2 public anonymized assets — redacted `overview.webp` **READY**)
- `pimec-registration/` (Staging folder for Project 2 raw captures before redaction)
- `operations-pms/` (Project 3 public anonymized assets — redacted `overview.webp` **READY**)
- `visitor-management/` (Requested staging folder)
- `cortellect-pms/` (Project 4 — `overview.webp` **READY**)
- `energy-management/` (Project 5 — redacted `overview.webp` **READY**)
- `ptpl/` (Project 6 staging folder — redacted admin view stored in `sports-league/overview.webp`)
- `dalfa-expo/` (Project 7 staging folder — awaiting unbranded component screenshots)
- `ieeep-fair/` (Project 8 staging folder — awaiting unbranded component screenshots)
- `healthcare-expo/` (Project 9 — awaiting unbranded component screenshots)
- `corporate-website/` (Project 10 — awaiting unbranded component screenshots)
- `mara-essences/` (Project 11 — `overview.webp` **READY**)

---

## Project-by-Project Screenshot Checklist

| Project | Current Status | Where Used | Required Screenshots | Suggested Screen Size | Interface to Capture | Must Be Redacted / Hidden |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Enterprise Vendor & Visitor Management System** (`vms/`) | `overview.webp` **Ready** (redacted login) | Card #1 + Modal #1 | `dashboard.webp`, `user-management.webp`, `reports.webp` | `1440x900` (crop `1200x750`), `390x844` mobile | Admin dashboard, vendor approval queue, role permissions table, Excel export view | Client & partner logos, vendor emails/phones, internal URLs |
| **2. International Exhibition Registration Portal** (`exhibition-registration/`) | `overview.webp` **Ready** (cropped form) | Card #2 + Modal #2 | `dashboard.webp`, `workflow.webp`, `reports.webp` | `1440x900` (crop `1200x750`) | Admin inquiry review table, Excel export trigger, permission roles view | Event name, organizer names, domain URLs, applicant PII |
| **3. Enterprise Project & Operations Management System** (`operations-pms/`) | `overview.webp` **Ready** (redacted login) | Card #3 + Modal #3 | `dashboard.webp`, `workflow.webp`, `reports.webp` | `1440x900` (crop `1200x750`) | Worksuite task board, Frappe Charts overview, Slack/Twilio/Zoom settings | Sidebar company logo, project/client names, staff emails, API keys |
| **4. Cortellect Business Management System** (`cortellect-pms/`) | `overview.webp` **Ready** (login UI) | Card #4 + Modal #4 | `dashboard.webp`, `workflow.webp` | `1440x900` (crop `1200x750`) | Main Cortellect PMS dashboard, task/invoice view, scheduler/integration settings | Real client invoices, user emails, API keys, DB errors |
| **5. Energy Sector Business & Billing Management System** (`energy-management/`) | `overview.webp` **Ready** (redacted Products inventory UI) | Card #5 + Modal #5 | `dashboard.webp`, `reports.webp` | `1440x900` (crop `1200x750`) | Billing/invoice dashboard, payment gateway settings (Stripe/PayPal/QuickBooks), DomPDF preview | Client company name/logo, real invoice numbers, customer PII, API keys |
| **6. National Sports League Website** (`sports-league/` / `ptpl/`) | `overview.webp` **Ready** (redacted Admin Team Module & Draft Pool; player PII blurred) | Card #6 + Modal #6 | `workflow.webp` (public fixtures/results), `mobile-view.webp` | `1440x900` or `390x844` | Public fixture/results view cropped cleanly without organizer branding | League organizer logo, player photos/names/emails, header/footer brand text |
| **7. Agricultural & Livestock Exhibition Website** (`agri-expo/` / `dalfa-expo/`) | `overview.webp` **Ready** (redacted hero/countdown) | Card #7 + Modal #7 | `workflow.webp` (gallery/inquiry section) | `1440x900` (crop `1200x750`) | Gallery or inquiry section cropped cleanly | Event logo, venue/organizer branding, contact phone/email |
| **8. Engineering & Industrial Trade Fair Portal** (`engineering-fair/` / `ieeep-fair/`) | `overview.webp` **Ready** (redacted dark hero/countdown) | Card #8 + Modal #8 | `workflow.webp` (exhibitor/inquiry section) | `1440x900` (crop `1200x750`) | Exhibitor profile cards or registration inquiry section | Fair acronym/logo, organizer details, venue/contact info |
| **9. Healthcare Exhibition & Conference Website** (`healthcare-expo/`) | `overview.webp` **Ready** (redacted hero/countdown) | Card #9 + Modal #9 | `mobile-view.webp`, `workflow.webp` | `1440x900` or `390x844` | Conference schedule or visitor pass form | Event logo, venue, organizer details |
| **10. Corporate Event & Exhibition Agency Website** (`corporate-website/`) | `overview.webp` **Ready** (redacted homepage hero/nav) | Card #10 + Modal #10 | `workflow.webp` (services/industries section) | `1440x900` (crop `1200x750`) | Services grid or capabilities section cropped cleanly | Company logo, phone number, email address, brand name in body copy |
| **11. Mara Essences WooCommerce Store** (`mara-essences/`) | `overview.webp` **Ready** | Card #11 + Modal #11 | `workflow.webp` (product/cart view), `mobile-view.webp` | `1440x900` / `390x844` | Single product page, slide-out cart or WooCommerce checkout | Test customer addresses/orders if capturing admin screens |

> **Important:** After capturing redacted screenshots for Projects 4–10, place the public anonymized `.webp` files in non-client-named folders (or update `image:` in `script.js` only after verifying zero client logos/text appear in the file or path).
