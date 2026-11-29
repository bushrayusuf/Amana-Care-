# Amana Care Website — Progress Report

> Last updated: November 2026

---

## ✅ What Is Complete

### Pages & UI
| Item | Status |
|---|---|
| Home page (`/`) — hero, stats, services, plans, comparison table, trust, how-it-works, FAQ, final CTA | ✅ Done |
| About page (`/about`) — story, mission, team, values | ✅ Done |
| Contact page (`/contact`) — enquiry form with validation, honeypot, plan pre-fill | ✅ Done |
| 404 / Not Found page (noindex, SEO-safe) | ✅ Done |
| Navbar — responsive, hamburger drawer with animation, keyboard/focus management | ✅ Done |
| Footer — links, phone/email from config (hidden if unset), disclaimer | ✅ Done |
| Plan cards — 5 plans, independent expand/collapse, enquire link | ✅ Done |
| Plan comparison table — desktop full table, mobile stacked per-plan view | ✅ Done |
| Torn-paper SVG edge component (reusable) | ✅ Done |
| Image placeholder slots (15 slots) — ready for real photos | ✅ Done |
| Brand logo component (replaceable) | ✅ Done |
| Scroll-to-section from navbar hash links | ✅ Done |

### Design System
| Item | Status |
|---|---|
| Design tokens (Cream, Plum, Pink, Yellow, Peach, Lime, Orange) in CSS variables | ✅ Done |
| Tailwind v4 config with custom theme | ✅ Done |
| Fonts: Newsreader + Figtree via Fontsource (self-hosted, font-display: swap) | ✅ Done |
| Fluid typography with `clamp()` | ✅ Done |
| Responsive layout (320px → 1440px+) | ✅ Done |
| Framer Motion animations (respects prefers-reduced-motion) | ✅ Done |
| WCAG AA colour contrast on all text | ✅ Done |

### Backend (Email API)
| Item | Status |
|---|---|
| Express server with Helmet, CORS, rate limiting | ✅ Done |
| `/api/enquiry` POST endpoint | ✅ Done |
| Enquiry validation (Zod schema — name, email, phone, message) | ✅ Done |
| Duplicate enquiry detection (5-minute idempotency window) | ✅ Done |
| Email to Amana Care team (HTML + text format) | ✅ Done |
| Auto-acknowledgement email to visitor | ✅ Done |
| Console email provider for local development (no Resend needed locally) | ✅ Done |
| Resend email provider for production | ✅ Done |

### Tests
| Suite | Tests | Status |
|---|---|---|
| `shared/` — Zod contact schema | 7 / 7 | ✅ PASS |
| `client/` — plan config | 3 / 3 | ✅ PASS |
| `server/` — API endpoints | 8 / 8 | ✅ PASS |

### Build & Deployment Config
| Item | Status |
|---|---|
| Vite 6 production build | ✅ Done |
| `netlify.toml` — frontend deployment config | ✅ Done |
| `render.yaml` — backend deployment config | ✅ Done |
| Per-route HTML files for SEO (postbuild script) | ✅ Done |
| `robots.txt` and `sitemap.xml` generation | ✅ Done |
| Launch readiness check script (`npm run launch:check`) | ✅ Done |
| Environment variable validation (startup guard) | ✅ Done |

### Documentation
| File | Status |
|---|---|
| `README.md` — full project overview and setup | ✅ Done |
| `CLIENT_CHECKLIST.md` — 12-item sign-off checklist | ✅ Done |
| `IMAGE_CREDITS.md` — 15 image slots with descriptions | ✅ Done |
| `QA_REPORT.md` — QA results | ✅ Done |
| `PROGRESS.md` — this file | ✅ Done |
| `CLIENT_REQUIREMENTS.md` — what to collect from client | ✅ Done |
| `DEPLOYMENT.md` — step-by-step deployment guide | ✅ Done |

---

## ⏳ What Is Remaining (Before Launch)

### From the Client (Blocking)
- [ ] **Phone number** — real phone number for Amana Care
- [ ] **Contact email address** — where enquiry emails should go (e.g., `hello@amanacare.in`)
- [ ] **Domain name** — e.g., `amanacare.in` (must be purchased and DNS accessible)
- [ ] **15 photos** — see `IMAGE_CREDITS.md` for descriptions of each slot
- [ ] **FAQ answers** — 7 of 8 FAQs use placeholder answers; client must approve the copy
- [ ] **Service and plan approval** — client must review and approve all service descriptions and plan features
- [ ] **Brand approval** — client must approve logo style (text + icon) and colour palette
- [ ] **Legal text** — Terms of service and Privacy policy (not yet written — client may already have these)

### From the Developer (Before Live)
- [ ] **Live email test** — send a real enquiry, confirm both emails arrive (team inbox + visitor inbox)
- [ ] **Resend account setup** — create account, verify domain, copy API key to production env
- [ ] **Production deployment** — deploy to Netlify (frontend) + Render (backend)
- [ ] **DNS setup** — point domain to Netlify, configure MX/SPF/DKIM/DMARC
- [ ] **Lighthouse audit** — run on live URL, target 90+ on all categories
- [ ] **Enable indexing** — change `noindex` → `index` in `SeoHead.tsx` for the 3 main pages
- [ ] **Update `confirmations.ts`** — set all 12 flags to `true` after client sign-off
- [ ] **Custom OG image** — replace auto-generated `og-image.png` with a real branded image

---

## 📧 Email Setup — How It Works

### Overview
The website uses **Resend** (https://resend.com) to send emails. Resend is a modern email API service with a free tier of 100 emails/day (3,000/month) — more than enough for a contact form.

When a visitor submits the contact form:
1. The browser sends the form data to the Express server (`/api/enquiry`)
2. The server validates the data
3. The server sends **two emails** via Resend:
   - **Email 1 → Amana Care team** — notification with the visitor's name, email, phone and message
   - **Email 2 → Visitor** — acknowledgement saying "we received your enquiry and will reply within 24–48 hours"

### Step-by-Step Email Setup

#### Step 1: Create a Resend account
- Go to https://resend.com and sign up (free)
- Verify your email address

#### Step 2: Add and verify your domain
- In the Resend dashboard → Domains → Add Domain
- Enter your domain (e.g., `amanacare.in`)
- Resend will show you **DNS records to add** (SPF, DKIM, DMARC)
- Add these records in your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare)
- Wait for Resend to confirm the domain is verified (usually 5–30 minutes)

#### Step 3: Create an API key
- In Resend dashboard → API Keys → Create API Key
- Give it a name like `amana-care-production`
- Select "Sending access" only
- Copy the key (it starts with `re_...`) — **save it somewhere safe, you only see it once**

#### Step 4: Set the sender email address
- Once your domain is verified, you can send from any address at that domain
- Example: `hello@amanacare.in` or `noreply@amanacare.in`
- Update `server/.env` (or Render environment variables):
  ```
  EMAIL_FROM=hello@amanacare.in
  EMAIL_TO=hello@amanacare.in
  RESEND_API_KEY=re_your_key_here
  ```

#### Step 5: Test (CRITICAL — never skip)
1. Deploy the server to Render (see `DEPLOYMENT.md`)
2. Submit the contact form on the live website
3. Check **two inboxes**:
   - The `EMAIL_TO` inbox should receive the team notification
   - The email address you used in the form should receive the acknowledgement
4. Check spam folders if emails don't arrive
5. Only mark email as "production-ready" once real emails have landed in real inboxes

### What if something goes wrong?
- **Emails go to spam**: Add proper DMARC/DKIM records (Resend shows these)
- **API key error**: Check `RESEND_API_KEY` is set correctly in Render env vars
- **Domain not verified**: Wait longer or check DNS records are correct
- **Rate limit hit**: Free tier is 100 emails/day — plenty for a contact form

---

## 🔒 Important Rules (Do Not Change Without Review)

- `confirmations.ts` — all 12 flags are `false`. Do NOT set any to `true` until the client has given written approval for that item.
- `siteConfig.ts` — phone and email are empty strings. The site hides phone/email in `tel:` links and footer until these are filled in AND confirmed.
- WhatsApp links and buttons are **excluded from scope** — do not add any `wa.me` links.
- Pricing on the website is hidden (`showPricing: false`) until client approves it.
