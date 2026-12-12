# Amana Care Website — Client Approval & Launch Checklist

This checklist lists every item Amana Care must confirm or provide before the website can go live. Until each item below is approved in writing and updated in the website configuration, the live launch check (`npm run launch:check`) will intentionally block production launch.

---

## A. Missing Reference Documents (to confirm)
- [ ] Confirm whether a **Design PDF** or **Client Scope PDF** should be reviewed against the built 3-page site before launch (neither file was present in the project folder during build).

---

## B. Business Contact Details & Email Setup (Checklist Item 1)
1. **Business phone number:** __________________________ *(must replace unconfirmed placeholder)*
2. **Public contact email address:** __________________________ *(must replace unconfirmed placeholder)*
3. **Confirmed website domain (URL):** `https://` __________________________
4. **Mailbox receiving website enquiries (`ORG_NOTIFY_EMAIL`):** __________________________
5. **Mailbox receiving visitor replies (`ACK_REPLY_TO`):** __________________________
6. **Verified sending domain & Resend API key:** Confirm domain owner access to add DNS records (SPF, DKIM, DMARC) and create a sending-only Resend API key.

---

## C. Plans, Pricing & Service Inclusions (Checklist Items 2–5)
Please review and confirm in writing:
- [ ] **Item 2 — Prices, plan inclusions, and terms:**
  - Emergency Activation: ₹999 / year
  - Care Lite: ₹999 / month
  - Basic: ₹2,499 / month
  - Plus: ₹4,499 / month
  - Advance: ₹6,999 / month
  - Confirm what additional charges, service terms, and limits apply.
- [ ] **Item 3 — 24x7 helpline eligibility:**
  - The comparison table lists "24x7 emergency helpline" only under **Emergency Activation**, whereas the Contact page mentions "plan members" and Home/About present it generally. Confirm which plans include the 24x7 helpline.
- [ ] **Item 4 — Care Lite vs Emergency Activation emergency coordination:**
  - In the comparison table, **Care Lite** (₹999/month) shows "—" for Emergency coordination, whereas **Emergency Activation** (₹999/year) includes it. Confirm whether this is intentional or should be updated.
- [ ] **Item 5 — Doctor and hospital coordination plans:**
  - Confirm exactly which plans include doctor appointment and hospital coordination (Home general lists mention it, while the table lists it under Emergency Activation, Plus, and Advance).

---

## D. Trust, Operational & Non-Medical Claims (Checklist Items 6–9)
- [ ] **Item 6 — Trust measures:** Confirm each claim is actively in place before publishing:
  - 100% of staff are police-verified
  - Staff carry company ID cards at every visit
  - Visits are GPS-tracked
  - Families can meet the assigned staff member before service begins
  - Staff replacement if parents are uncomfortable
  - Insurance arrangements (confirm insurance type and coverage)
- [ ] **Item 7 — "Same friendly face" wording:** Confirm this wording accurately reflects operations alongside staff leave and staff replacement.
- [ ] **Item 8 — BP and blood sugar checks & non-medical wording:** Confirm who performs basic BP and blood sugar checks, and confirm (with legal/professional advice recommended) that the non-medical wording is accurate and compliant.
- [ ] **Item 9 — "No pressure, no obligation" & "Free" sample collection:**
  - Confirm "no pressure, no obligation" wording under the plan comparison.
  - Confirm who is eligible for free sample collection coordination, who physically collects the sample (a third-party lab phlebotomist or partner, not Amana Care staff), and any lab or handling conditions.

---

## E. FAQ, Images, Logo & Privacy (Checklist Items 10–12)
- [ ] **Item 10 — FAQ answers 2–8:** Review and approve draft answers 2 through 8 on the Home page FAQ section.
- [ ] **Item 11 — Photography & logo icon:**
  - Confirm commercial/public usage rights for the 4 integrated photographs (`home-hero`, `family`, `about-hero`, `contact-hero`), and optionally supply photos for the 11 remaining placeholder slots (see `IMAGE_CREDITS.md`).
  - Approve the non-clinical heart-handshake logo icon (replacing the heart-with-pulse icon in the earlier design concept).
- [ ] **Item 12 — Privacy & data retention:**
  - Approve the enquiry form privacy note: *"We use these details to respond to your enquiry. Please do not include sensitive medical records."*
  - Confirm how long the Amana Care team retains enquiry emails in its mailbox: __________________________

---

## F. Client Sign-Off

| Field | Details |
|---|---|
| **Approved by (Full Name & Role)** | |
| **Organization** | Amana Care |
| **Signature / Written Confirmation Ref** | |
| **Date** | |
