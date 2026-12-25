# Amana Care Website — Progress Report

> Last updated: 26 December 2026

---

## ✅ Completed Code, Plan Revision, Multilingual & Contact Features

| Item | Status |
|---|---|
| 3 routes (`/`, `/about`, `/contact`) + `noindex` 404 fallback | ✅ Done |
| **Revised Subscription Plans (`plans.ts`) & Comparison Matrix:** Care Lite (1 visit/week, 15–20 min), Basic (3×/week visits & WhatsApp reports), Plus (daily 20–30 min), Advance (45–50 min); Emergency Coordination & Doctor Coordination in all 5 plans; Basic BP Check & WhatsApp Reports in all 4 monthly plans (all except ₹999/year) | ✅ Done |
| **Home Safety Observation & unapproved extras removed** across all plans, comparison table, services list, FAQs, and translations | ✅ Done |
| **Free Home Sample Collection** (doctor-prescribed, preferred/recommended lab subject to availability & coverage, separate lab charges note) added to all 5 plans | ✅ Done |
| **Multilingual Support (`en`, `hi`, `ur`):** Header selector (desktop + mobile), `localStorage` persistence, complete UI/plan/FAQ/form/validation translations, and full **Urdu RTL** (`dir="rtl"`) layout | ✅ Done |
| **Floating WhatsApp Click-to-Chat + Call Us buttons** fixed at bottom-right across all routes reusing verified `+91 88688 85378` (`wa.me/918868885378` with EN/HI/UR pre-filled messages + `tel:+918868885378`) | ✅ Done |
| Client-supplied images integrated across all 14 slots (0 placeholders remaining) + official Facebook, Instagram & LinkedIn links | ✅ Done |
| `typecheck`, `lint` (0 errors, 0 warnings), `shared` (7/7), `client` (5/5), `server` (8/8), `npm run build`, and Playwright multilingual/RTL/matrix QA | ✅ PASS |

---

## ⏳ Remaining Live Infrastructure & Final Client Clarifications

- **Plan clarifications to reconfirm with client:**
  - Exact Emergency Activation annual activation count/limits and third-party transport/ambulance cost terms.
  - Advance Plan visit frequency (45–50 min duration confirmed; weekly/daily visit schedule left marked for confirmation).
- **External Cloud Setup:**
  - Verify `amanacare.in` in Resend (`SPF`, `DKIM`, `DMARC` in Hostinger DNS without modifying MX records) and create a sending-only `RESEND_API_KEY`.
  - Deploy Render API (`DEPLOY_ENV=production`, `EMAIL_FROM=Amana Care <noreply@amanacare.in>`, `ORG_NOTIFY_EMAIL=amanacareofficial@gmail.com`, `ACK_REPLY_TO=amanacareofficial@gmail.com`, `ALLOWED_ORIGINS=https://amanacare.in,https://www.amanacare.in`).
  - Deploy Netlify frontend (`VITE_SITE_URL=https://amanacare.in`, `VITE_API_BASE_URL=https://<render-service>.onrender.com`) and verify live two-inbox email delivery.
