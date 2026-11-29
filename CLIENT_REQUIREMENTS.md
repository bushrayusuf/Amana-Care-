# Amana Care — Client Requirements Checklist

> **For the developer/project manager:** Use this document to collect everything needed from the client before the website can go live. Nothing on this list is currently on the website — placeholders are used instead.

---

## 1. Business Information

| Item | What We Need | Where It Appears on the Website | Status |
|---|---|---|---|
| **Phone number** | The main contact number for Amana Care (e.g., +91 98765 43210) | Footer, Contact page | ⬜ Not received |
| **Email address** | The email where enquiries should be sent (e.g., hello@amanacare.in) | Footer, Contact page, email system | ⬜ Not received |
| **Physical address** | Office/service address in Aligarh (optional — only if client wants it shown) | Contact page, footer | ⬜ Not received |
| **Business hours** | When the team is available to reply (e.g., Mon–Sat, 9am–7pm IST) | Contact page | ⬜ Not received |
| **Domain name** | The website URL they want (e.g., amanacare.in) | Everywhere (URL, emails, sitemap) | ⬜ Not received |

---

## 2. Photos Required

There are **15 image slots** across the website. All images should show warm, non-clinical elder care scenes. No hospital equipment, no medical uniforms. See [`IMAGE_CREDITS.md`](./IMAGE_CREDITS.md) for slot descriptions.

| Slot | Description | Page / Section | Status |
|---|---|---|---|
| `hero-main` | Elderly man or woman smiling, well-lit home setting in Aligarh. No white coats. | Home – Hero | ⬜ Not received |
| `hero-secondary` | Secondary hero image — could be a family video call with grandparents | Home – Hero | ⬜ Not received |
| `service-visits` | Home visitor sitting with elderly person, talking or having tea | Home – Services | ⬜ Not received |
| `service-medicine` | Organised medicine box or calendar — calm, homely, not clinical | Home – Services | ⬜ Not received |
| `service-emergency` | Phone being used to call for help — no ambulance or hospital imagery | Home – Services | ⬜ Not received |
| `service-sample` | Sample collection kit in a home setting — calm and non-clinical | Home – Services | ⬜ Not received |
| `about-team` | The Amana Care team or founder — real photo preferred | About – Team | ⬜ Not received |
| `about-story` | Aligarh scene or founder working — optional | About – Story | ⬜ Not received |
| `about-values` | Warm family scene — grandparents with grandchildren | About – Values | ⬜ Not received |
| `trust-local` | Local Aligarh street or neighbourhood — familiarity, trust | Home – Trust | ⬜ Not received |
| `trust-family` | Family on a video call — Dubai, London, Delhi family connecting remotely | Home – Trust | ⬜ Not received |
| `how-it-works-1` | Step 1 visual — enquiry / phone call | Home – How it Works | ⬜ Not received |
| `how-it-works-2` | Step 2 visual — visit or introduction | Home – How it Works | ⬜ Not received |
| `how-it-works-3` | Step 3 visual — regular care / check-in | Home – How it Works | ⬜ Not received |
| `contact-banner` | Warm photo for the contact page header | Contact | ⬜ Not received |

**Minimum requirement:** At least `hero-main` and `about-team` before launch. Others can use stock photos with attribution.

---

## 3. Content That Needs Client Approval

### 3.1 Services (Home Page — "Our Services" section)

The following 4 services are written based on the design PDF. Client must confirm:
- The service names are correct
- The descriptions are accurate
- Nothing has been overstated or understated

| Service | Current Description | Approved? |
|---|---|---|
| Regular Home Visits | "Our trained support staff visit your parents at home — daily, twice-weekly or weekly depending on your plan — for wellbeing checks, companionship and practical help." | ⬜ Pending |
| Medicine Reminders | "We remind your parents to take their medicines at the right time, check their pill box and flag any missed doses in your daily family report." | ⬜ Pending |
| Emergency Coordination | "Available 24x7, we coordinate with ambulances, local doctors and hospitals, notify your family immediately and stay with your parents until help arrives." | ⬜ Pending |
| Sample Collection Coordination | "We arrange home sample collection from certified labs at no extra charge for plan subscribers. No hospital visit needed." | ⬜ Pending |

> **Important:** Confirm whether "sample collection coordination" is free or included in certain plans only.

### 3.2 Plans (Home Page — "Our Service Plans" section)

Pricing is currently hidden on the website (`showPricing: false`). If the client wants pricing visible, they must:
1. Confirm the prices are final and approved
2. Confirm the billing periods (monthly / yearly)
3. Confirm whether any GST or additional charges apply

| Plan | Current Price | Approved? |
|---|---|---|
| Emergency Activation | ₹999 / year | ⬜ Pending |
| Care Lite | ₹999 / month | ⬜ Pending |
| Basic | ₹2,499 / month | ⬜ Pending |
| Plus | ₹4,499 / month | ⬜ Pending |
| Advance | ₹6,999 / month | ⬜ Pending |

> **Never show prices until the client gives written approval.** The current build keeps pricing hidden.

### 3.3 FAQ (Home Page — "Common Questions" section)

The first FAQ answer is a placeholder. All answers need client review:

| FAQ Question | Current Answer | Approved? |
|---|---|---|
| Is Amana Care a medical service? | _(Placeholder — needs real answer confirming non-medical scope)_ | ⬜ Pending |
| Which areas in Aligarh do you cover? | _(Placeholder — needs real coverage area)_ | ⬜ Pending |
| How do I know my parents are okay? | _(Placeholder — needs real answer about family reports)_ | ⬜ Pending |
| What happens in an emergency? | _(Placeholder — needs real emergency procedure)_ | ⬜ Pending |
| Can I upgrade or change my plan? | _(Placeholder — needs real answer)_ | ⬜ Pending |
| Do I need to sign a long-term contract? | _(Placeholder — needs real answer)_ | ⬜ Pending |
| Are there any items not included? | _(Placeholder — needs real exclusions list)_ | ⬜ Pending |
| How do I get started? | _(Placeholder — needs real onboarding steps)_ | ⬜ Pending |

> FAQ answers are in `client/src/config/claims.ts` → `FAQ_ITEMS` array.

### 3.4 Trust Statements (Home Page — "Why Families Trust Us" section)

The following claims are on the website and must be verified as true:

| Claim | Verified? |
|---|---|
| "Local team in Aligarh, available across time zones" | ⬜ Pending |
| "Family reports sent after every visit" | ⬜ Pending |
| "No lock-in — plans adjusted as your parents' needs change" | ⬜ Pending |
| "Non-medical — focused on support, not treatment" | ⬜ Pending |

### 3.5 About Page

| Item | Needed | Status |
|---|---|---|
| Founder / team story | 2–4 sentences about how and why Amana Care was started | ⬜ Pending |
| Mission statement | 1–2 sentences (a draft is on the page, needs approval) | ⬜ Pending |
| Team bios | Names, roles and brief description of each team member (optional) | ⬜ Pending |
| Years in service / when founded | Needed only if shown publicly — do NOT invent this | ⬜ Pending |

---

## 4. Legal and Compliance

| Item | Action Required | Status |
|---|---|---|
| **Terms of Service** | Client to provide or confirm they don't need one at launch | ⬜ Pending |
| **Privacy Policy** | Required if collecting personal data via the contact form (which we do) — client must provide or approve a draft | ⬜ Pending |
| **Non-medical disclaimer** | The footer disclaimer is currently: _"Amana Care provides non-medical support services only. We do not provide nursing, treatment, medication administration or emergency medical care. For medical emergencies, call 112."_ — client must confirm this is accurate | ⬜ Pending |
| **GST registration** | If the business displays prices, GST number may be required — confirm with client | ⬜ Pending |

---

## 5. Brand and Design

| Item | Current State | Client Action |
|---|---|---|
| Logo | Text "Amana Care" with a heart-handshake Lucide icon — replaceable | ✅ Accept current, or provide a real logo file (SVG preferred) |
| Colour palette | Cream, Deep Plum, Blush Pink, Sunny Yellow, Peach, Soft Lime | ✅ Accept current, or request changes before build |
| Fonts | Newsreader (headings) + Figtree (body) | ✅ Accept current, or request changes |
| WhatsApp buttons | **Not included** — scope excludes WhatsApp website features | ✅ Confirmed excluded |

---

## 6. How to Handover This List

Recommended approach:
1. Print or share this document with the client
2. Go through each section in a meeting or via email
3. Collect written sign-offs for each section
4. Update `client/src/config/siteConfig.ts` with phone/email once received
5. Update `client/src/config/confirmations.ts` — set each flag to `true` as items are confirmed
6. Update FAQ answers in `client/src/config/claims.ts`
7. Run `npm run launch:check` — it will flag any remaining blockers

> See `CLIENT_CHECKLIST.md` for the final go/no-go checklist used at deployment time.
