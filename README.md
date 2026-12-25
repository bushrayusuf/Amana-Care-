# Amana Care Website

A responsive, multilingual web application and transactional email enquiry API for **Amana Care**, a local, **non-medical** elder support and coordination service in Aligarh, Uttar Pradesh, India, designed for families whose elderly parents live in Aligarh while family members reside elsewhere.

---

## 1. Project Overview

Amana Care provides **non-medical elder support and care coordination services** — not a hospital, clinic, nursing agency, diagnostic laboratory, or emergency medical provider. The website explains available support plans, service scope, non-medical boundaries, and common family questions, while letting families submit enquiries via a validated contact form, WhatsApp Click-to-Chat, or telephone.

### Website Routes
- **`/` (Home):** Hero section, family-distance context, service overview, six expandable service cards, five subscription plans (`Emergency Activation`, `Care Lite`, `Basic`, `Plus`, `Advance`) with expandable details and a side-by-side comparison table, trust measures, worry cards, an 8-item FAQ accordion, and a final enquiry CTA.
- **`/about` (About):** Non-medical positioning statement, story context, four core promises, provided services list, clear non-medical boundaries, trust highlights, and final CTA.
- **`/contact` (Contact):** Validated enquiry form (supports optional `?plan=<slug>` pre-fill for known plans), public contact details, service area (`Aligarh, Uttar Pradesh, India`), and non-emergency medical disclaimer.
- **Unknown URLs (`*`):** Compact `noindex` 404 fallback page with links back to the main routes.

---

## 2. Key Features

- **Responsive Design:** Built for mobile, tablet, and desktop viewports with a responsive header and slide-out mobile navigation drawer below `1100px`.
- **Subscription Plans & Comparison Matrix:** Single typed plan configuration (`client/src/config/plans.ts`) powering all five plan cards, individual card expansion toggles, `/contact?plan=<slug>` pre-fill links, and an accessible side-by-side comparison table (stacked cards on narrow viewports). All plans include clear wording for free home sample collection of doctor-prescribed laboratory tests (with separate third-party laboratory charges).
- **Multilingual Support (English, हिन्दी, اردو):** Complete translation of navigation, page copy, services, plans, comparison table, FAQs, form labels/validation/status messages, WhatsApp pre-filled messages, and footer content.
- **Urdu Right-to-Left (RTL) Layout:** Dynamically switches `document.documentElement.lang` and `document.documentElement.dir="rtl"` when Urdu (`ur`) is active.
- **Floating Quick-Contact Controls:** Fixed bottom-right **Call Us** (`tel:`) and **WhatsApp** Click-to-Chat (`https://wa.me/...`) buttons across all routes, adapting the pre-filled WhatsApp greeting to the selected language.
- **Enquiry Form & Automated Email Flow:** Validated form supporting Unicode names (including Hindi and Urdu) and Indian/international phone numbers, backed by an Express API that delivers an organization notification email and an automated visitor acknowledgement email via Resend.
- **Social Links & Static SEO Metadata:** Official Facebook, Instagram, and LinkedIn links in the footer, plus a build-time SEO script generating per-route static HTML metadata, `robots.txt`, and `sitemap.xml`.

---

## 3. Technology Stack

| Layer | Technologies | Notes |
|---|---|---|
| **Frontend** | React `^19.1.0`, Vite `^6.2.5`, TypeScript `^5.8.2`, Tailwind CSS `^4.1.3` (`@tailwindcss/vite`), React Router `^7.4.1`, Lucide React `^1.83.0`, Framer Motion `^12.6.2` | Self-hosted fonts via `@fontsource/newsreader` and `@fontsource/figtree` |
| **Shared Package** | TypeScript `^5.8.2`, Zod `^3.24.2` (`@amana-care/shared`) | Shared validation schema (`contactSubmissionSchema`) and TypeScript API types |
| **Backend API** | Node.js `24` (`>=24.0.0 <25.0.0`), Express `^4.21.2`, TypeScript, Zod, Helmet `^8.1.0`, `cors`, `express-rate-limit`, `dotenv` | Stateless REST API with no database |
| **Email Delivery** | Resend SDK `^6.41.0` (`resend`) over HTTPS | Includes a non-production `ConsoleEmailProvider` for local testing |
| **Testing & Quality** | Vitest `^3.1.1`, Supertest `^7.1.0`, Playwright `^1.59.0`, ESLint `^9.23.0`, `tsx` | Workspace unit/integration tests and browser QA |
| **Hosting & Deployment** | Netlify (frontend) & Render (backend web service) | Configured in `netlify.toml` and `render.yaml` |

---

## 4. Project Structure

This repository is an **npm workspaces monorepo** containing `client`, `server`, and `shared`:

```text
amana-care/
├── client/                         # React + Vite frontend application
│   ├── public/                     # Static favicon.svg and og-image.png
│   ├── scripts/
│   │   └── postbuild-seo.ts        # Generates per-route HTML metadata, robots.txt, and sitemap.xml
│   ├── src/
│   │   ├── assets/images/          # Client-provided WebP and JPEG photography
│   │   ├── components/             # UI components (Navbar, Footer, FloatingContactButtons, LanguageSelector, etc.)
│   │   ├── config/                 # siteConfig.ts, plans.ts, claims.ts, confirmations.ts
│   │   ├── i18n/                   # LanguageContext.tsx, config.ts, types.ts, locales/{en,hi,ur}.ts
│   │   ├── lib/api.ts              # Backend API client with timeout and slow-response handling
│   │   ├── pages/                  # HomePage.tsx, AboutPage.tsx, ContactPage.tsx, NotFoundPage.tsx
│   │   └── styles/tokens.css       # Design tokens and typography variables
│   ├── .env.example                # Client environment template
│   ├── package.json
│   └── vite.config.ts
├── server/                         # Express backend API
│   ├── src/
│   │   ├── config/env.ts           # Explicit server environment validation
│   │   ├── email/                  # EmailProvider interface, ResendEmailProvider, ConsoleEmailProvider, HTML/text templates
│   │   ├── services/enquiryService.ts # Deduplication cache, retry handling, per-email 24h cap
│   │   ├── app.ts                  # Express app (CORS, Helmet, rate limiting, /api/health, /api/contact)
│   │   ├── app.test.ts             # Supertest/Vitest integration tests
│   │   └── index.ts                # HTTP server entrypoint
│   ├── .env.example                # Server environment template
│   ├── package.json
│   └── tsconfig.json
├── shared/                         # Shared npm workspace (@amana-care/shared)
│   ├── src/
│   │   ├── api.ts                  # Request/response interfaces and error codes
│   │   ├── contactSchema.ts        # Zod validation schema and phone/name rules
│   │   ├── contactSchema.test.ts
│   │   └── index.ts
│   └── package.json
├── scripts/
│   ├── check-deploy-env.ts         # Pre-build check ensuring hosted builds declare DEPLOY_ENV
│   └── launch-check.ts             # Production readiness gate (launch:check, launch:check:client, launch:check:server)
├── .nvmrc                          # Pinned Node.js major version (24)
├── .gitignore
├── eslint.config.mjs
├── netlify.toml                    # Netlify build, redirects, headers, and DEPLOY_ENV contexts
├── package.json                    # Root monorepo scripts and workspaces
├── render.yaml                     # Render web service configuration
└── tsconfig.base.json
```

---

## 5. Prerequisites

- **Node.js 24.x** (`.nvmrc` specifies `24`; `package.json` enforces `>=24.0.0 <25.0.0`)
- **npm** (included with Node.js, used for npm workspaces)
- **Git**
- For live email and cloud deployment: **GitHub**, **Resend**, **Netlify**, **Render**, and domain DNS management access

---

## 6. Installation and Local Setup

### 1. Clone the repository and install dependencies
```bash
git clone <repository-url>
cd "amana care"
npm install
```

### 2. Configure local environment files
Copy the example environment templates into `.env` files inside `client/` and `server/`.

**macOS / Linux:**
```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

**Windows PowerShell:**
```powershell
Copy-Item client\.env.example client\.env
Copy-Item server\.env.example server\.env
```

> By default, `server/.env.example` configures `EMAIL_PROVIDER=console` and `DEPLOY_ENV=preview`, allowing local form submission tests without sending live emails (the UI informs the visitor that test mode did not send an email).

### 3. Run the application locally

**Run shared watcher, backend API (`:3001`), and frontend dev server (`:5173`) together:**
```bash
npm run dev
```

**Or start each part individually (build `@amana-care/shared` first):**
```bash
npm run build:shared
npm run dev --workspace=server
npm run dev --workspace=client
```

### 4. Other workspace scripts

| Command | Purpose |
|---|---|
| `npm run typecheck` | Build `shared` and run TypeScript type checks across `shared`, `server`, and `client` |
| `npm run lint` | Run ESLint across all workspaces |
| `npm run test` | Build `shared` and run Vitest tests across `shared`, `server`, and `client` |
| `npm run build` | Build `shared`, `server`, and `client` (including `postbuild-seo.ts`) |
| `npm start` | Start the compiled backend server (`node server/dist/index.js`) |
| `npm run launch:check` | Validate both client and server production readiness gates |
| `npm run launch:check:client` | Validate client production environment variables and confirmation flags |
| `npm run launch:check:server` | Validate server production environment variables |

---

## 7. Environment Variables

> **Never commit `.env` files to GitHub.** `.gitignore` explicitly ignores `.env` and `.env.*` (except `*.example`). Do not place API keys or secrets inside any `VITE_` variable because `VITE_` values are embedded into public client JavaScript at build time.

### Frontend (`client/.env` and Netlify)

| Variable | Purpose | Required | Example / Placeholder | Where Configured |
|---|---|---|---|---|
| `DEPLOY_ENV` | Controls build/launch gate mode (`preview` or `production`). Hosted builds fail if omitted. | Hosted builds (defaults to `preview` locally) | `preview` or `production` | `netlify.toml` / local shell |
| `VITE_API_BASE_URL` | Full HTTPS base URL of the backend API (no localhost fallback in production). | Required for production build | `https://<your-api-service>.onrender.com` | Netlify Environment Variables / `client/.env` |
| `VITE_SITE_URL` | Canonical HTTPS URL used for `<link rel="canonical">`, Open Graph tags, and `sitemap.xml`. | Required for production build | `https://<your-domain>` | Netlify Environment Variables / `client/.env` |

### Backend (`server/.env` and Render)

| Variable | Purpose | Required | Example / Placeholder | Where Configured |
|---|---|---|---|---|
| `NODE_ENV` | Node runtime mode (`development` or `production`) | Yes | `production` | `render.yaml` / `server/.env` |
| `DEPLOY_ENV` | Deployment gate (`preview` or `production`) | Hosted builds | `production` | `render.yaml` / `server/.env` |
| `PORT` | Port the Express server listens on (Render sets this automatically) | Optional (default `3001`) | `3001` | Render (auto) / `server/.env` |
| `ALLOWED_ORIGINS` | Comma-separated allowlist of exact frontend origins (never `*`) | Yes in production | `https://<your-domain>,https://www.<your-domain>` | Render Environment Variables |
| `EMAIL_PROVIDER` | Email adapter (`resend` for live delivery, `console` for non-production testing only) | Yes | `resend` | `render.yaml` / `server/.env` |
| `RESEND_API_KEY` | Resend sending-only API key (**SECRET**) | Required when `EMAIL_PROVIDER=resend` | `<your-resend-api-key>` | Render Secret Environment Variables only |
| `EMAIL_FROM` | Verified sender address (`Display Name <sender@verified-domain>`) | Required for Resend | `Amana Care <noreply@<your-verified-domain>>` | Render Environment Variables |
| `ORG_NOTIFY_EMAIL` | Organization mailbox that receives submitted enquiries | Required for Resend | `<organization-inbox@yourdomain.com>` | Render Environment Variables |
| `ACK_REPLY_TO` | Monitored mailbox set as `Reply-To` on visitor acknowledgement emails | Required for Resend | `<support-inbox@yourdomain.com>` | Render Environment Variables |
| `SITE_URL` | Public HTTPS URL of the site | Yes in production | `https://<your-domain>` | Render Environment Variables |
| `TRUST_PROXY` | Express `trust proxy` setting (`1` behind Render proxy, `false` locally) | Yes in production | `1` | `render.yaml` / `server/.env` |
| `RATE_LIMIT_MAX` | Maximum `POST /api/contact` requests per IP within `RATE_LIMIT_WINDOW_MS` | Optional (default `5`) | `5` | `render.yaml` / `server/.env` |
| `RATE_LIMIT_WINDOW_MS` | IP rate-limiting window in milliseconds | Optional (default `900000` / 15 min) | `900000` | `render.yaml` / `server/.env` |

---

## 8. API and Backend Documentation

The backend (`server/`) is a lightweight, stateless Express service. It has **no database** and **no user authentication**.

### Base URL & Client Communication
- In the browser (`client/src/lib/api.ts`), requests target `VITE_API_BASE_URL` (empty `VITE_API_BASE_URL` in development relies on Vite/local proxy or same-origin calls; production builds require an explicit HTTPS `VITE_API_BASE_URL`).
- The client sets a **75-second** request timeout and shows an informational waiting notice after **8 seconds** to accommodate slow cold starts if hosted on a sleeping tier.

### Endpoints

#### `GET /api/health`
- Returns `200 OK` with `{ "status": "ok" }` for Render health checks and uptime verification. Does not send emails or expose environment details.

#### `POST /api/contact`
Accepts `application/json` (strict `10 KB` limit) with:
- `fullName` (2–80 chars, Unicode letters/marks including Hindi and Urdu scripts, spaces, `.`, `'`, `’`, `-`; no URLs or line breaks)
- `email` (valid email format, max 254 chars)
- `phone` (Indian 10-digit numbers starting `6–9`, with optional leading `0`, or `+` international E.164 format with 8–15 digits)
- `message` (10–2000 chars)
- `submissionId` (client UUID reused on unchanged retries; regenerated after edits or success)
- `submittedAt` (client ISO timestamp)
- Honeypot field (hidden off-screen; if populated, returns HTTP `400` without sending)

### Security, Validation, and Email Behavior
- **Origin & CORS Enforcement:** Rejects requests from unlisted `Origin` headers with `403 INVALID_ORIGIN` using the exact `ALLOWED_ORIGINS` list (no `*` wildcard).
- **Security Headers & Sanitisation:** Uses `helmet`, strips CR/LF characters from email headers/subjects, HTML-escapes all user-supplied fields in HTML email templates, and never echoes the visitor's phone number or message back in the visitor acknowledgement email.
- **Rate Limits:**
  - **IP rate limit:** Configurable via `RATE_LIMIT_MAX` / `RATE_LIMIT_WINDOW_MS` (`429 IP_RATE_LIMIT`).
  - **Per-email limit:** Maximum **3** accepted (or held-unknown) submissions per trimmed, lowercased email address over a rolling 24-hour window (`429 EMAIL_DAILY_LIMIT` with `Retry-After`). Only a SHA-256 hash of the email is retained in memory.
- **Resend HTTPS Email Flow & Idempotency:**
  1. Sends the organization notification email first (`From: EMAIL_FROM`, `To: ORG_NOTIFY_EMAIL`, `Reply-To: <visitor email>`), using a 10-second timeout and deterministic Resend `idempotencyKey`.
  2. Only if the organization email returns a provider message ID does it send the visitor acknowledgement email (`From: EMAIL_FROM`, `To: <visitor email>`, `Reply-To: ACK_REPLY_TO`).
  3. Caches submission outcomes in memory for 24 hours by `submissionId` + content hash. Definitely rejected sends return `502 SEND_FAILED`; timeouts, missing message IDs, 5xx errors, or Resend 409 conflicts return `502 SEND_UNCONFIRMED`.
  4. If email configuration is missing/invalid (or `EMAIL_PROVIDER=console` is attempted in production), `/api/contact` returns `503`.

---

## 9. Contact Integrations

Business contact data and helper functions are centralized in `client/src/config/siteConfig.ts`:
- `getPublicPhone()` reads the configured phone string and hides placeholder or empty values in production.
- `getTelHref()` formats the configured number as `tel:+<digits>`.
- `getWhatsAppUrl(prefillMessage)` constructs `https://wa.me/<digits>?text=<encoded_message>`.

### Floating WhatsApp & Call Us Buttons (`client/src/components/FloatingContactButtons.tsx`)
- Rendered inside the shared site `Layout` in a fixed bottom-right container (`z-40`, `dir="ltr"` so icon alignment stays consistent even when Urdu RTL is active).
- **WhatsApp Button:** Opens the official `wa.me` Click-to-Chat link in a new tab (`target="_blank"`, `rel="noopener noreferrer"`) with a pre-filled message read from `t.floatingContact.whatsappPrefillMessage` so the greeting matches the currently active language (**English**, **हिन्दी**, or **اردو**). Users can edit the message before sending.
- **Call Us Button:** Uses a standard `tel:` link so mobile and desktop users can launch their device dialer with the business number pre-filled without placing an automatic call.

---

## 10. Multilingual Support

- **Supported Languages:** English (`en`), Hindi (`hi` / हिन्दी), and Urdu (`ur` / اردو), configured in `client/src/i18n/config.ts`.
- **Language Switching:** `client/src/components/LanguageSelector.tsx` renders in both the desktop navigation bar and the mobile slide-out navigation drawer.
- **Persistence:** `client/src/i18n/LanguageContext.tsx` persists the active code in `window.localStorage` under the key `amana-care-language` (defaulting to `'en'` on first visit).
- **Urdu RTL Implementation:** When `language === 'ur'`, `LanguageProvider` sets `document.documentElement.lang = 'ur'` and `document.documentElement.dir = 'rtl'` (reverting to `dir = 'ltr'` for `en` and `hi`). Components and the mobile drawer adapt layout direction cleanly in RTL.

---

## 11. Deployment Guide

### Architecture Overview
- **Frontend:** Static Vite build (`client/dist`) deployed on **Netlify**.
- **Backend:** Node/Express API (`server/dist/index.js`) deployed on **Render**.
- **Email:** Transactional HTTPS email via **Resend**.

### Frontend Deployment (Netlify)
`netlify.toml` configures:
- **Build command:** `npm ci && npm run build:shared && npm run build --workspace=client`
- **Publish directory:** `client/dist`
- **Node version:** `24`
- **Deploy contexts:** Sets `DEPLOY_ENV = "production"` on production deploys and `DEPLOY_ENV = "preview"` on deploy previews and branch deploys. (Hosted builds intentionally fail if `DEPLOY_ENV` is missing.)
- **SPA Routing & Headers:** Rewrites `/*` to `/index.html` (`200`), disables `index.html` caching, caches `/assets/*` as immutable, and applies strict CSP, `X-Frame-Options: DENY`, and `nosniff` headers.
- **Netlify Environment Variables:** Set `VITE_API_BASE_URL` and `VITE_SITE_URL` in Netlify Site Settings. Trigger a fresh deploy whenever any `VITE_` variable changes.

### Backend Deployment (Render)
`render.yaml` defines a `node` web service (`amana-care-api`):
- **Build command:** `npm ci && npm run build:shared && npm run build --workspace=server`
- **Start command:** `npm run start --workspace=server`
- **Health check path:** `/api/health`
- **Instance tier:** Configured for Render `starter` (always-on) to avoid free-tier 15-minute idle spin-down delays.
- **Render Environment Variables:** Set `ALLOWED_ORIGINS`, `RESEND_API_KEY`, `EMAIL_FROM`, `ORG_NOTIFY_EMAIL`, `ACK_REPLY_TO`, and `SITE_URL` in the Render dashboard (`NODE_ENV=production`, `DEPLOY_ENV=production`, `TRUST_PROXY=1`, `EMAIL_PROVIDER=resend` are pre-declared in `render.yaml`).

### Domain, DNS, and Email Verification
1. **Website DNS:** Point the custom apex domain and `www` subdomain to Netlify, enable HTTPS (Let's Encrypt), and verify both live origins are listed in Render's `ALLOWED_ORIGINS`.
2. **Resend Domain Verification:** Add your sending domain (or dedicated subdomain such as a sending subdomain) in Resend, copy Resend's exact `DKIM` and `SPF` DNS records into your domain DNS manager without overwriting existing mailbox `MX` records or creating duplicate `v=spf1` records, add a `_dmarc` TXT record, and wait for **Verified** status before creating a domain-restricted sending API key.
3. **Live Test:** After deploying both services with verified DNS, verify `/api/health` and perform a live test enquiry checking delivery and `Reply-To` headers in both `ORG_NOTIFY_EMAIL` and an external visitor inbox.

---

## 12. Maintenance and Updates

Content and settings are separated from UI components for safe updates:
- **Subscription plans & comparison table:** `client/src/config/plans.ts`
- **Service descriptions, trust measures, worry cards, and FAQs:** `client/src/config/claims.ts`
- **Contact details, social URLs, and display flags:** `client/src/config/siteConfig.ts`
- **Localized strings:** `client/src/i18n/locales/en.ts`, `hi.ts`, and `ur.ts`

### Standard Git Update Workflow
```bash
git checkout main
git pull origin main
git checkout -b update/content-or-feature

# Make edits, then review and verify locally:
npm run typecheck
npm run lint
npm test
npm run build

git status
git add <changed-files>
git commit -m "Describe the update clearly"
git push -u origin update/content-or-feature
```
Merge the approved pull request into the production branch (`main`) so GitHub-connected Netlify and Render pipelines rebuild and deploy automatically.

---

## 13. Security Guidelines

- **Never commit `.env` files** or local environment dumps to version control.
- **Never expose private keys on the frontend:** Keep `RESEND_API_KEY` and internal recipient configurations exclusively on the Render backend; never prefix secrets with `VITE_`.
- **Use least-privilege API keys:** Generate a Resend API key restricted strictly to **Sending access** for the verified domain.
- **Manage collaborator access:** Keep GitHub, hosting, domain, and email accounts restricted to authorized collaborators only.
- **Rotate compromised credentials immediately:** If an API key is accidentally exposed, create a new restricted key in Resend, update `RESEND_API_KEY` in Render, redeploy, and revoke the exposed key.

---

## 14. Important Notes and Limitations

- **Non-Medical Positioning:** Amana Care is strictly a non-medical elder support and coordination service. BP checking is presented only as basic measurement (not diagnosis or treatment), 24×7 helpline availability refers to helpline and coordination support (not guaranteed emergency medical response or ambulance availability), and home sample collection is free coordination for doctor-prescribed tests (laboratory testing fees are separate and paid to the chosen laboratory).
- **Stateless Backend / No Database:** Enquiries are not stored on the server or in a database. Completed enquiries exist only in `ORG_NOTIFY_EMAIL` and Resend provider logs.
- **In-Memory Rate Limits & Deduplication Cache:** Both the 3-per-24h per-email limit and the 24h `submissionId` duplicate cache are stored in server memory, meaning they reset on server restart/redeploy and apply per running instance.
- **Resend Sandbox & Plan Quotas:** Resend's default `onboarding@resend.dev` address cannot deliver visitor acknowledgements to arbitrary external addresses; a verified custom domain is required. Each successful enquiry sends 2 emails (1 notification + 1 acknowledgement).
- **Email Provider Adapters:** Changing `EMAIL_PROVIDER` only supports implemented providers (`resend`, plus `console` outside production). Supporting another provider requires implementing a new `EmailProvider` adapter under `server/src/email/`.
- **Build-Time Frontend Variables:** Any change to `VITE_API_BASE_URL` or `VITE_SITE_URL` requires a rebuild/redeploy on Netlify to take effect.

---

## 15. Support and Ownership

The GitHub repository, custom domain/DNS account, Resend account, Netlify project, and Render service should remain under the **client's direct ownership**. Ongoing development, maintenance, and deployment updates should be granted to developers via scoped collaborator permissions rather than transferring primary ownership of client infrastructure.
