# Amana Care Website

A responsive 3-page website and email enquiry backend for **Amana Care**, a local, non-medical elder support service in Aligarh, Uttar Pradesh, India, designed for families whose elderly parents live in Aligarh while their children live far away (for example, in Dubai, London, Toronto, or Delhi).

---

## 1. Overview

### What the site does
- Explains Amana Care's **non-medical** elder support services, service plans, home diagnostic sample collection coordination, trust measures, and answers common family questions across **three routes**:
  - `/` — Home (hero, distance context, what Amana Care is, 6 expandable service cards, 5 service plans + side-by-side comparison, stats band, home sample collection coordination, trust measures, worry cards + 8-item FAQ accordion, final CTA)
  - `/about` — About (hero, story, four promises, provided services list, clear non-medical boundary + trust cards, final CTA)
  - `/contact` — Contact (enquiry form with `?plan=<slug>` pre-fill, phone/email/service area info, emergency disclaimer)
- Unknown URLs render a compact `noindex` 404 fallback page without adding a fourth content route.
- Submits visitor enquiries via `POST /api/contact`, sends an internal notification email to Amana Care (`Reply-To: visitor`), and sends an automated acknowledgement email to the visitor (`Reply-To: ACK_REPLY_TO`). The team replies manually from its mailbox.

### Included vs Excluded
- **Included:** Responsive UI across mobile/tablet/desktop, central typed business config and owner launch gate, four integrated client-supplied photographs (`home-hero`, `family`, `about-hero`, `contact-hero`), official Facebook/Instagram/LinkedIn footer links, validated contact form (Indian and international phone numbers, Hindi/Urdu names), Resend HTTPS email delivery, duplicate/idempotency protection, IP rate limiting, and a best-effort 3-per-24-hour per-email form limit.
- **Excluded (by agreement):** No database, CMS, admin dashboard, authentication, patient portal, online payments, subscriptions, appointment booking, chatbot/live chat, Google Maps embed, live social media feeds/pixels, analytics/tracking, or website WhatsApp integrations (no `wa.me` links or WhatsApp send buttons). *(Note: "Family updates through WhatsApp" and "WhatsApp family report" remain in service/plan copy because they describe Amana Care's offline service to families.)*

---

## 2. Approach & Design Decisions

### Consolidating 7 pages into 3 routes
- The original design concept spanned 7 separate pages (Home, About, Services, Plans, Sample Collection, FAQ, Contact). To match the agreed 3-route scope (`/`, `/about`, `/contact`), **Services**, **Plans**, **Sample Collection**, and **FAQ** are structured as anchored sections on Home (`/#services`, `/#plans`, `/#sample-collection`, `/#faq`) with smooth cross-page hash navigation and footer deep links (`/#home-visits`, `/#medicine-reminders`, `/#emergency-coordination`, `/#sample-collection`).

### Deviations from the design specification
1. **Missing PDF references:** Neither the Design PDF nor the Client Scope PDF was present in the project workspace during implementation. Visual styling, colours, typography, and layout were built strictly from the specification in the build prompt; exact hex/crop verification against PDF screenshots (`~#27061F` footer plum, `pp. 8/23` rose-pink icon stroke, photo crops) could not be performed.
2. **Website WhatsApp removed:** All website WhatsApp triggers ("WhatsApp Us", "Send via WhatsApp", WhatsApp number field, footer "WhatsApp:" label) were removed in favour of the email enquiry form and `/contact`.
3. **Navigation bar:** Restructured to `Home` and `About` on the left, centred `Amana Care` logo, `Services` (`/#services`), `Contact`, and `Talk to Our Team` pill button on the right (collapsing to a hamburger drawer below `1100px`).
4. **Non-clinical logo & icons:** Uses Lucide `HeartHandshake` instead of a clinical heart-with-pulse logo; replaced the play-like circle icon on "Talk to Our Team" with an arrow icon; replaced "T" letter avatars on worry cards with simple icons; replaced the "Most chosen" badge on Plus behind `displayFlags.showMostChosenBadge = false` until supported by real evidence.
5. **Responsive & accessibility fixes:** Stacked promise cards (1 column on mobile, 2×2 on tablet), stacked "What is free?" / "Please note" cards on mobile, 5-column plans only at `1280px+`, per-plan stacked comparison cards below `768px` (zero horizontal page scroll), readable hero contrast, minimum 16px body/input text, and WCAG 2.2 AA contrast/focus states.
6. **Plan comparison inconsistencies preserved:** The comparison table cells are stored separately from plan card features in `client/src/config/plans.ts` and preserve the source inconsistencies (e.g., 24x7 helpline shown only on Emergency Activation in the table; Care Lite missing emergency coordination while annual Emergency Activation lists it) so nothing is silently altered before client sign-off.

---

## 3. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 19, Vite, TypeScript (strict), Tailwind CSS v4, React Router v7, Lucide React, Framer Motion | Fast static bundle with route code splitting, strict type safety, self-hosted Fontsource fonts (`Newsreader` & `Figtree`), accessible UI primitives |
| Shared | TypeScript + Zod (`@amana-care/shared`) | Single validation schema and API types shared by browser form and Express API |
| Backend | Node.js 24 LTS, Express, Helmet, `cors`, `express-rate-limit`, Resend SDK | Lightweight, stateless HTTPS API compatible with Render (no SMTP ports needed) |
| Testing | Vitest, Supertest, Playwright | Fast unit/integration checks with mocked email provider plus real browser viewport/accessibility QA |

---

## 4. Architecture & Folder Structure

```text
amana-care/
├── client/                  # React + Vite frontend (deployed to Netlify)
│   ├── public/              # favicon.svg, og-image.png
│   ├── scripts/             # postbuild-seo.ts (per-route static HTML, robots.txt, sitemap.xml)
│   ├── src/
│   │   ├── assets/images/   # 4 client-supplied photos (WebP + JPEG fallback)
│   │   ├── components/      # BrandLogo, Navbar, Footer, TornEdge, Reveal, SeoHead, FinalCta
│       ├── config/          # siteConfig.ts, plans.ts, claims.ts, confirmations.ts (source of truth)
│       ├── lib/             # api.ts (fetch + 8s/75s timeout handling)
│       └── pages/           # HomePage, AboutPage, ContactPage, NotFoundPage
├── server/                  # Express API (deployed to Render)
│   └── src/
│       ├── config/env.ts    # Explicit env loader & validator
│       ├── email/           # EmailProvider interface, ResendEmailProvider, ConsoleEmailProvider, HTML/text templates
│       └── services/        # EnquiryService (dedupe cache, per-email limit, retry slot reuse)
├── shared/                  # Compiled npm workspace package used by client & built server
├── scripts/                 # launch-check.ts and check-deploy-env.ts
├── netlify.toml             # Netlify build, security headers, SPA redirect, DEPLOY_ENV contexts
├── render.yaml              # Render web service blueprint
├── CLIENT_CHECKLIST.md      # Non-technical sign-off checklist for client
├── IMAGE_CREDITS.md         # Image slot specs & licensing log
└── QA_REPORT.md             # Verification results (PASS / FAIL / NOT TESTED)
```

### Why there is no database
By design and scope agreement, there is **no database**. Completed enquiries exist **only in the Amana Care mailbox (`ORG_NOTIFY_EMAIL`) and Resend delivery logs**, with **no backup stored on the website or server**.

### Request & Email Flow

```text
Visitor Browser (ContactPage)
   │  Generates submissionId (UUID) + submittedAt (ISO)
   │  Keeps same ID/timestamp on unchanged retries; renews on edit or success
   ▼
POST /api/contact (Express)
   ├── 1. Origin allowlist check (403 INVALID_ORIGIN if disallowed)
   ├── 2. Content-Type: application/json check (415) & 10 KB body limit (413)
   ├── 3. IP rate limit (429 IP_RATE_LIMIT)
   ├── 4. Honeypot check (400 if filled) & Zod validation (400 VALIDATION_ERROR)
   ├── 5. Email config check (503 EMAIL_NOT_CONFIGURED if missing/invalid or console in prod)
   ├── 6. Duplicate lookup by submissionId + contentHash (24h in-memory cache)
   │      ├── In-flight match ──► await shared promise
   │      ├── Cached accepted ──► return 200 without re-sending
   │      └── Cached unknown  ──► reuse existing held slot & retry with same payload/key
   └── 7. Per-email 24h limit (max 3; SHA-256 of trimmed lowercase email)
          ├── Synchronous reserveSlot() ──► 429 EMAIL_DAILY_LIMIT + Retry-After if >= 3
          └── Send Organization Email via Resend (10s timeout, idempotencyKey "...:org")
                 ├── Rejected (4xx) ──► release slot ──► 502 SEND_FAILED
                 ├── Unknown (timeout / 5xx / 409 / missing ID) ──► hold slot ──► 502 SEND_UNCONFIRMED
                 └── Accepted (message ID returned)
                        ├── Keep slot (24h from acceptance)
                        └── Send Visitor Ack Email (idempotencyKey "...:ack", NO message/phone echo)
                               ├── Accepted ──► 200 { ok: true, ackSent: true, referenceId }
                               └── Failed/Unknown ──► 200 { ok: true, ackSent: false, referenceId }
```

---

## 5. Local Setup

### Prerequisites
- **Node.js 24 LTS** (pinned in `.nvmrc`; `>=24.0.0 <25.0.0`) and npm 11+.

### Install dependencies
```bash
npm install
```

### Create local `.env` files

**macOS / Linux (bash/zsh):**
```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

**Windows PowerShell:**
```powershell
Copy-Item client\.env.example client\.env
Copy-Item server\.env.example server\.env
```

By default, `server/.env.example` sets `EMAIL_PROVIDER=console` and `DEPLOY_ENV=preview`, which lets you test form submissions locally without sending real emails (the UI will display `"Test mode: no email was sent."`).

### Useful commands
```bash
npm run dev                  # Build shared, then run shared watcher, API (:3001), and Vite (:5173)
npm run typecheck            # Type-check shared, server, and client
npm run lint                 # Run ESLint across all workspaces
npm run test                 # Run Vitest unit & API tests across all workspaces
npm run build                # Build shared, server, and client (preview mode locally)
npm start                    # Start compiled production server (node server/dist/index.js)
npm run launch:check         # Run full production readiness & confirmation gate
npm run launch:check:client  # Run Netlify-side client gate only
npm run launch:check:server  # Run Render-side server gate only
```

---

## 6. Environment Variables

### Client (`client/.env` & Netlify)
| Variable | Purpose | Example | Required | Visibility | Where set |
|---|---|---|---|---|---|
| `DEPLOY_ENV` | Build gate mode (`production` or `preview`). Hosted builds fail if missing. | `preview` / `production` | Hosted builds (defaults `preview` locally) | Build-time | `netlify.toml` / local |
| `VITE_API_BASE_URL` | Full HTTPS base URL of backend API. Production build fails if missing. | `https://amana-care-api.onrender.com` | Required in production | Public (bundled into JS) | Netlify UI (production) |
| `VITE_SITE_URL` | Canonical HTTPS URL for canonicals, OG tags, `sitemap.xml`. | `https://example-amanacare.com` | Required in production | Public (bundled into JS) | Netlify UI (production) |

> **Never put secrets in `VITE_` variables.** Any variable starting with `VITE_` is embedded into public browser JavaScript. After changing any `VITE_` variable in Netlify, trigger a new frontend deploy so the bundle picks it up.

### Server (`server/.env` & Render)
| Variable | Purpose | Example | Required | Visibility | Where set |
|---|---|---|---|---|---|
| `NODE_ENV` | Runtime mode | `production` | Yes | Config | `render.yaml` / `.env` |
| `DEPLOY_ENV` | Deploy gate (`production` or `preview`) | `production` | Hosted builds | Config | `render.yaml` / `.env` |
| `PORT` | HTTP listen port (Render injects this automatically) | `3001` | Optional (default `3001`) | Config | Render auto / `.env` |
| `ALLOWED_ORIGINS` | Comma-separated exact allowed origins (never `*`) | `https://example.com,https://www.example.com` | Yes in prod | Config | Render UI |
| `EMAIL_PROVIDER` | `resend` (live) or `console` (non-prod only) | `resend` | Yes | Config | `render.yaml` / `.env` |
| `RESEND_API_KEY` | Resend sending-only API key | `re_...` | Yes for Resend | **SECRET** | Render UI only |
| `EMAIL_FROM` | Verified sender (`Name <addr@verified-domain>`) | `Amana Care <noreply@mail.example.com>` | Yes for Resend | Config | Render UI |
| `ORG_NOTIFY_EMAIL` | Amana Care mailbox receiving enquiries | `care@example.com` | Yes for Resend | Config | Render UI |
| `ACK_REPLY_TO` | Monitored mailbox receiving visitor replies to ack emails | `care@example.com` | Yes for Resend | Config | Render UI |
| `SITE_URL` | Public site URL | `https://example.com` | Yes in prod | Config | Render UI |
| `TRUST_PROXY` | Express proxy hops (`1` on Render, `false` locally) | `1` | Yes in prod | Config | `render.yaml` / `.env` |
| `RATE_LIMIT_MAX` | Max POST attempts per IP per window | `5` | Optional (default `5`) | Config | `render.yaml` / `.env` |
| `RATE_LIMIT_WINDOW_MS` | IP rate-limit window in milliseconds | `900000` | Optional (default 15m) | Config | `render.yaml` / `.env` |

---

## 7. Email Setup (Step by Step)

### 1. Gmail vs Custom-Domain Mailbox vs Resend
- **Gmail (`@gmail.com`):** A personal inbox. It **cannot** be used as a verified `EMAIL_FROM` sender in Resend because you do not control `gmail.com` DNS. Gmail *can* be used as the receiving address (`ORG_NOTIFY_EMAIL`) if the client does not yet have a custom-domain mailbox, though a custom-domain mailbox is more professional for replying.
- **Custom-domain mailbox (e.g. Google Workspace or Zoho Mail):** Where the Amana Care team reads incoming enquiries and writes personal replies. This relies on your domain's **MX records** (and SPF/DKIM for that mail host).
- **Transactional email service (Resend):** Sends automated website emails (`New Website Enquiry` and `We Received Your Enquiry`) over HTTPS. **Resend does not replace your inbox.** Your team still needs Google Workspace, Zoho Mail, or another mailbox to read and reply to visitors.

### 2. Why we use Resend HTTPS API (not SMTP)
Render's free web services block outbound SMTP ports (`25`, `465`, `587`). Using Resend's official Node SDK sends mail over standard HTTPS (`443`), which works on both free and paid Render instances.

### 3. Domain, DNS & Verification Setup
1. Purchase or access the client's domain in their DNS provider (e.g. Cloudflare, GoDaddy, Namecheap).
2. Create a Resend account and click **Domains → Add Domain**.
   - **Tip:** Consider a sending subdomain such as `mail.yourdomain.com` (or `send.yourdomain.com`). Using a subdomain isolates website sending DNS records (`MX`/`TXT` for bounce handling & SPF) so they cannot collide with your root domain's `MX` and `SPF` records used by Google Workspace or Zoho Mail!
3. Copy the **exact** DNS records shown in the Resend dashboard into your DNS provider:
   - **DKIM (`TXT`):** Exact host and public key value from Resend.
   - **SPF (`TXT`):** Exact SPF record on your sending subdomain, **OR** if using the root domain, merge Resend's `include:` into your single existing `v=spf1 ...` record. **Never create two `v=spf1` TXT records on the same hostname** (that invalidates SPF).
   - **MX (return-path / bounce handling):** Add only on the Resend sending subdomain if instructed by Resend — **never overwrite your root domain's existing mailbox MX records!**
   - **DMARC (`TXT` at `_dmarc.yourdomain.com`):** Start with `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com`, monitor reports after launch, then tighten to `p=quarantine` or `p=reject`.
4. Wait for Resend to show **Verified** for all records.
5. In Resend → **API Keys**, create a **Sending access** key restricted to that verified domain only. Never commit it to Git.
6. Set `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `EMAIL_FROM` (matching the verified domain), `ORG_NOTIFY_EMAIL`, and `ACK_REPLY_TO` in Render, and restart/redeploy.

### 4. Testing Real Email Delivery (Required Before Launch)
> Note: Resend's sandbox sender `onboarding@resend.dev` can **only** send to the Resend account owner's own email address and cannot test public visitor acknowledgements. A verified custom domain is required.
1. Submit a test enquiry from the live/staging form using an external Gmail address and a second external provider (e.g. Outlook/Yahoo).
2. Confirm the notification arrives at `ORG_NOTIFY_EMAIL` and clicking **Reply** addresses the visitor.
3. Confirm the acknowledgement arrives at the visitor's inbox (also check Spam) and clicking **Reply** addresses `ACK_REPLY_TO`.
4. Inspect message headers (`Show original` in Gmail) to verify `SPF: PASS`, `DKIM: PASS`, and `DMARC: PASS`, and review Resend logs.
5. Remember: **Email authentication improves deliverability, but never guarantees inbox placement.** Also, **"accepted by Resend" (200) is not identical to "delivered to inbox"** (delivery happens asynchronously afterward).

### 5. Rate Limits, Duplicate Protection, Quotas & Costs
- **Resend Free Plan limits (verified 29 November 2026):** Up to **3,000 emails/month** and **100 emails/day** (hard daily cap; up to 3 verified domains). Because each successful enquiry sends **2 emails** (1 organization notification + 1 visitor acknowledgement), 100 emails/day equals at most **50 successful enquiries/day** on the free plan.
- **Per-email limit (3 per rolling 24 hours):** The 4th website submission from the same trimmed/lowercased email address within 24 hours receives HTTP `429 EMAIL_DAILY_LIMIT` with `Retry-After` and sends nothing.
  - **Honest limitations:** Stored in server memory only, so counts reset on server restart/redeploy and apply per running instance; dots and `+` aliases are treated as distinct addresses; someone could exhaust the 3-submission limit for another person's email address; and visitors can always email `ORG_NOTIFY_EMAIL` directly from their own mail app.
- **IP rate limit:** Default 5 `POST /api/contact` attempts per 15 minutes per client IP (`TRUST_PROXY` must match the proxy setup so visitors don't share a single limit).
- **Idempotency & retries:** Retrying an `unknown` (`SEND_UNCONFIRMED`) submission with unchanged fields reuses the same `submissionId`, `submittedAt`, deterministic payload, and Resend `idempotencyKey` (24-hour Resend retention). After 24 hours, if the visitor edits the form after an unknown result, or if a deployment changed the email template, the server cannot guarantee against a duplicate reaching the mailbox — check the mailbox and Resend logs if unsure.
- **Separate costs:** Domain registration, custom mailbox (Google Workspace / Zoho Mail), Render paid hosting, and paid Resend tiers (if volume grows) are ongoing client subscriptions separate from development.
- **Rotating a leaked API key:** Immediately create a new restricted sending key in Resend, update `RESEND_API_KEY` in Render, redeploy/restart the backend, then revoke/delete the old key in Resend.

### 6. Switching Email Providers or Adding Cloudflare Turnstile
- **Provider adapters:** `EMAIL_PROVIDER` only switches between **implemented** adapters (`resend`, plus `console` in non-production). To use another provider (such as Brevo or Postmark), create a new adapter class implementing `EmailProvider` in `server/src/email/` and wire it in `server/src/app.ts`.
- **Cloudflare Turnstile (not enabled by default):** There is no hidden Turnstile toggle. To add it later if bot spam appears:
  1. Add Turnstile site key (`VITE_TURNSTILE_SITE_KEY`) to `client/` and render the widget in `ContactPage.tsx`, appending `turnstileToken` to `POST /api/contact`.
  2. Add `TURNSTILE_SECRET_KEY` to `server/`, update `contactSubmissionSchema` in `shared/`, and verify the token against `https://challenges.cloudflare.com/turnstile/v0/siteverify` in `server/src/app.ts` before calling `EnquiryService`.
  3. Allow `https://challenges.cloudflare.com` in `netlify.toml` CSP `script-src` and `frame-src`.

---

## 8. Deployment (Netlify + Render)

### Platform Plan Trade-offs (verified 29 November 2026)
- **Frontend — Netlify:** Netlify's Free plan permits commercial websites and includes **300 credits/month** (hard limit; deploy previews are 0 credits, production deploys cost 15 credits, bandwidth 20 credits/GB). If credits run out, sites pause until reset. *(Vercel's free Hobby plan is restricted to non-commercial personal projects and is not recommended for a client site.)*
- **Backend — Render:** Render's Free web service spins down after **15 minutes of inactivity**, causing **30–60 second delays** on the next visitor enquiry (and resets in-memory limits on spin-down). **For the live client site, Render's Starter plan ($7/month, always-on)** is strongly recommended in `render.yaml`. Do not use keep-alive ping hacks.

### Step-by-Step Deployment
1. **Complete `CLIENT_CHECKLIST.md`** and update `client/src/config/siteConfig.ts`, `client/src/config/confirmations.ts` (set flags `true` only after written client sign-off), and `IMAGE_CREDITS.md` / images.
2. **Deploy Backend (Render):**
   - Connect the repository to Render using `render.yaml` (`buildCommand`: `npm ci && npm run build:shared && npm run build --workspace=server`, `startCommand`: `npm run start --workspace=server`, `healthCheckPath`: `/api/health`).
   - Set secret/environment values in Render (`RESEND_API_KEY`, `EMAIL_FROM`, `ORG_NOTIFY_EMAIL`, `ACK_REPLY_TO`, `SITE_URL`, `ALLOWED_ORIGINS`). Keep `DEPLOY_ENV=production`.
   - Deploy and verify `https://<your-render-service>.onrender.com/api/health` returns `{"status":"ok"}`.
3. **Deploy Frontend (Netlify):**
   - Connect the repository to Netlify (`netlify.toml` sets `DEPLOY_ENV=production` for production and `DEPLOY_ENV=preview` for deploy previews/branch deploys).
   - In Netlify Site Settings → Environment Variables, set `VITE_API_BASE_URL` (the Render HTTPS URL) and `VITE_SITE_URL` (the confirmed production HTTPS URL).
   - Note: Client review previews run on Netlify Deploy Previews (`DEPLOY_ENV=preview`, automatically `noindex`). If a review backend is needed for previews, deploy a separate Render preview service with `DEPLOY_ENV=preview` and its `ALLOWED_ORIGINS` set to the exact preview URL.
4. **Custom Domain, DNS & HTTPS:**
   - Point apex (`yourdomain.com`) and `www` (`www.yourdomain.com`) to Netlify per Netlify DNS instructions, enable HTTPS (Let's Encrypt), configure primary domain redirect (`www` → apex or vice versa), and ensure **both** origins are in Render's `ALLOWED_ORIGINS` if both can serve traffic (or redirect one to the canonical origin).
5. **Final Live Verification:**
   - Run `npm run launch:check` locally with production values, verify `/`, `/about`, `/contact` load cleanly, and complete the live two-inbox email test.
6. **Rollback:** In Netlify Deploys or Render Events, click **Rollback / Redeploy previous commit** to revert immediately.

---

## 9. Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| `SEND_UNCONFIRMED` or 409 idempotency conflict | Network timeout, 5xx, or Resend still processing the same `idempotencyKey` | Have the visitor click "Send enquiry" again without editing fields (reuses same `submissionId` & key); check Resend dashboard Logs to confirm whether the first attempt delivered |
| `429 EMAIL_DAILY_LIMIT` | Visitor email hit 3 accepted/held enquiries in rolling 24h | Wait for `Retry-After` seconds or ask the visitor to email `ORG_NOTIFY_EMAIL` directly |
| Resend authentication error (`401` / `invalid_api_key`) | Wrong or revoked `RESEND_API_KEY` | Generate a new sending-only key in Resend, update Render env var, redeploy |
| Unverified or mismatched domain error | `EMAIL_FROM` domain not verified in Resend | Match `EMAIL_FROM` domain to the exact verified domain/subdomain in Resend |
| SPF / DKIM check fails in email headers | Missing DNS TXT records or duplicate SPF records on hostname | Verify exact records from Resend; ensure only one `v=spf1` record exists on that host |
| Acknowledgement lands in Spam | New domain reputation, missing DMARC, or unverified domain | Verify SPF/DKIM/DMARC `PASS` in headers; check Resend domain status |
| `403` Resend test-sender restriction | Using `onboarding@resend.dev` to email external recipients | Verify your own domain in Resend and set `EMAIL_FROM` to that domain |
| Resend quota / `429` from Resend | Exceeded 100 emails/day or 3,000/month on Free tier | Check Resend Usage; upgrade plan if legitimate volume exceeds 50 enquiries/day |
| CORS error (`403 INVALID_ORIGIN`) | Frontend origin missing from `ALLOWED_ORIGINS` (or trailing slash mismatch) | Add exact `https://domain` (no trailing slash, no `*`) to `ALLOWED_ORIGINS` on Render |
| `502` or `503 EMAIL_NOT_CONFIGURED` | Missing/invalid server env vars or `EMAIL_PROVIDER=console` in production | Set `EMAIL_PROVIDER=resend` and all required email env vars on Render, then redeploy |
| Slow first enquiry (~30–60s) | Render Free service spun down after 15 min idle | Upgrade Render service to Starter ($7/mo) so backend stays warm |
| Env vars not taking effect on frontend | `VITE_` variables are baked in at build time | Trigger a fresh Netlify build/deploy after updating any `VITE_` env var |
| `SMTP` connection timeout / blocked | Using Nodemailer/SMTP on Render free plan | Keep `EMAIL_PROVIDER=resend` (uses HTTPS port 443, not SMTP ports 25/465/587) |
| Route 404 on browser refresh | Missing SPA fallback rule | Ensure `netlify.toml` has `from = "/*"`, `to = "/index.html"`, `status = 200` |
| Build fails (`BUILD BLOCKED`) | `DEPLOY_ENV` missing on hosted build or `launch:check` failed in production | Set `DEPLOY_ENV=preview` for previews, or complete all `CLIENT_CHECKLIST.md` items & `confirmations.ts` before setting `DEPLOY_ENV=production` |

---

## 10. Maintenance

- **Copy & trust/service claims:** Edit `client/src/config/claims.ts` and `client/src/config/siteConfig.ts`.
- **Plans & pricing:** Edit `client/src/config/plans.ts` (cards, table cells, and `?plan=` prefill all read from this single file).
- **Images & logo:** Replace `BrandImagePlaceholder` usages with real WebP/AVIF photos recorded in `IMAGE_CREDITS.md`; update the brand icon in `client/src/components/BrandLogo.tsx`.
- **Recipient or contact details:** Update `ORG_NOTIFY_EMAIL` / `ACK_REPLY_TO` in Render for email routing, and `siteConfig.ts` for public phone/email display.
- **Dependencies:** Run `npm outdated` periodically, update packages cleanly, commit `package-lock.json`, and run `npm run typecheck && npm run lint && npm test && npm run build`.
