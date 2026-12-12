# Amana Care — Client Requirements Checklist

> **Purpose:** Non-technical summary of everything required from the client before switching the launch gate to live production. See [`CLIENT_CHECKLIST.md`](./CLIENT_CHECKLIST.md) for the formal sign-off form matching the 12 code flags in `client/src/config/confirmations.ts`.

---

## 1. Confirmed Assets Already Received

| Asset | Status | Website Placement |
|---|---|---|
| Client Photo I-1 (`1024×572`) | ✅ Integrated | Home — Hero (`home-hero`) |
| Client Photo I-2 (`1024×572`) | ✅ Integrated | About Us — Hero (`about-hero`) |
| Client Photo I-3 (`1024×572`) | ✅ Integrated | Contact Us — Hero (`contact-hero`) |
| Client Photo I-4 (`1024×572`) | ✅ Integrated | Home — What Is Amana Care? (`family`) |
| Official Facebook URL | ✅ Integrated | Footer (`Connect with us`) |
| Official Instagram URL | ✅ Integrated | Footer (`Connect with us`) |
| Official LinkedIn URL | ✅ Integrated | Footer (`Connect with us`) |

---

## 2. Business & Domain Information Still Required (#1)

| Item | What Is Needed | Current Website State |
|---|---|---|
| **Public phone number** | Real Amana Care phone number | Hidden in production (`phone: ''` in `siteConfig.ts`) |
| **Public contact email** | Public email shown on Contact & Footer | Hidden in production (`email: ''` in `siteConfig.ts`) |
| **Enquiry recipient (`ORG_NOTIFY_EMAIL`)** | Monitored mailbox where form submissions should arrive | Currently only test address in local `server/.env` |
| **Reply mailbox (`ACK_REPLY_TO`)** | Monitored mailbox receiving replies to visitor acknowledgement emails | Currently only test address in local `server/.env` |
| **Custom domain & DNS access** | Domain name (e.g., `https://...`) + access to registrar DNS (e.g. Hostinger) for Netlify HTTPS + Resend SPF/DKIM/DMARC records | Required before custom sending (`EMAIL_FROM`) and `VITE_SITE_URL` |

---

## 3. Content & Policy Approvals Required (#2–#12)

1. **Plans, Pricing & Inclusions (#2–#5):** Confirm prices (`Emergency Activation ₹999/year`, `Care Lite ₹999/month`, `Basic ₹2,499/month`, `Plus ₹4,499/month`, `Advance ₹6,999/month`), clarify 24x7 helpline eligibility, Care Lite vs Emergency coordination table difference, and which plans include doctor/hospital coordination.
2. **Trust Claims (#6):** Confirm operational accuracy of: 100% police-verified staff, company ID cards, GPS-tracked visits, meet before you start, staff replacement, and insurance arrangements.
3. **Operational Wording (#7–#9):** Confirm "same friendly face" alongside staff leave/replacement, legal/professional accuracy of non-medical wording for BP & blood sugar checks, "no pressure, no obligation", and "free" sample collection coordination conditions (third-party lab collects sample, lab test charges paid separately).
4. **FAQ Answers 2–8 (#10):** Review and approve draft answers 2 through 8 in `client/src/config/claims.ts` (`FAQ_ITEMS`).
5. **Image Rights & Logo (#11):** Confirm commercial/public usage rights for the 4 supplied photographs (and confirm non-clinical heart-handshake logo icon).
   - *Optional:* Supply photos for the 11 remaining placeholder slots listed in [`IMAGE_CREDITS.md`](./IMAGE_CREDITS.md) (`distance`, `service-*`, `trust-band`, `sample-collection`, `about-story`, `about-provides`).
6. **Privacy Note & Email Retention (#12):** Confirm enquiry form privacy notice and how long Amana Care retains enquiry emails in its mailbox.
