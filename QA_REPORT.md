# Amana Care — QA Report

**Report Date:** 29 November 2026  
**Build Scope:** Complete 3-route website (`/`, `/about`, `/contact`, plus `noindex` 404 fallback), shared Zod validation, Express + Resend email API, deployment configuration, and handover documentation.  
**Overall Readiness Status:** **Ready for client review** *(NOT ready for production launch until `CLIENT_CHECKLIST.md` sign-off, `launch:check` pass, real photography, and live two-inbox email delivery verification are completed).*

---

## 1. Reference & Scope Verification

| Check | Status | Evidence / Reason |
|---|---|---|
| Design PDF visual comparison (pp. 3–44) | **NOT TESTED** | Design PDF was not present in the workspace; styling, palette, typography, and layout were built from the Section 1–4 specification in the build prompt. |
| Client Scope PDF conflict check | **NOT TESTED** | Client Scope PDF was not present in the workspace; scope strictly follows Section 1 (3 routes, email enquiry, listed exclusions). |
| Three-route & exclusion compliance | **PASS** | Verified in `client/src/App.tsx` (`/`, `/about`, `/contact`, `*` → `NotFoundPage` with `noindex`), no database, no website WhatsApp links/buttons (`wa.me` absent), no excluded features. |

---

## 2. Build, Typecheck, Lint & Launch Gate

| Check | Status | Evidence / Reason |
|---|---|---|
| TypeScript strict typecheck (`npm run typecheck`) | **PASS** | Executed after final edit across `shared`, `server`, and `client`; exited with code 0. |
| ESLint (`npm run lint`) | **PASS** | Executed after final edit across all workspaces; 0 errors, 0 warnings. |
| Production/preview build (`npm run build`) | **PASS** | Compiled `shared` (`dist/`), `server` (`dist/`), and `client` (`dist/` with route-split chunks and `postbuild-seo.ts`). |
| Static per-route SEO metadata (`dist/`) | **PASS** | Inspected `client/dist/about/index.html`, `client/dist/robots.txt`, and `client/dist/sitemap.xml`; verified per-route `<title>`, `<link rel="canonical">`, `og:url`, `noindex` on preview, and 3-URL sitemap. |
| Launch gate fails before sign-off (`npm run launch:check`) | **PASS** | Intentionally failed with 25 numbered issues (2 client config, 2 client env, 12 owner confirmations, 9 server env); no secrets printed. |
| Hosted build blocks missing `DEPLOY_ENV` | **PASS** | Tested `NETLIFY=true npx tsx scripts/check-deploy-env.ts --scope=client`; failed with `BUILD BLOCKED: DEPLOY_ENV is missing or invalid`. |
| Production build blocks unconfirmed config | **PASS** | Tested `DEPLOY_ENV=production npx tsx scripts/check-deploy-env.ts --scope=client`; failed with 16 numbered client issues. |

---

## 3. Automated Tests (`Vitest` & `Supertest`)

| Suite | Status | Evidence / Reason |
|---|---|---|
| Shared validation (`shared/src/contactSchema.test.ts`) | **PASS** | **7/7 tests passed** after final edit: English/Hindi/Urdu names with Unicode marks, whitespace-only rejection, URL/newline rejection in name, Indian 10-digit + international phone formats, message/email bounds, dot/plus preservation in `normalizeEmail`, IST timestamp window validation. |
| Client config & plan prefill (`client/src/config/plans.test.ts`) | **PASS** | **3/3 tests passed** after final edit: 5 known slugs only, XSS/raw `?plan=` rejection, `"I would like to know more about the Plus plan."` prefill, all 12 `confirmations` start `false`, placeholder detection. |
| Backend API & mocked email (`server/src/app.test.ts`) | **PASS** | **8/8 tests passed** (run with `BypassSandbox: true` because Supertest binds an ephemeral `127.0.0.1` port): `/api/health` 200 without email config, 503 when unconfigured or `console` in prod, `ConsoleEmailProvider` throws in prod, 403 disallowed Origin, 415 non-JSON, 413 >10 KB body, honeypot 400 with 0 sends, IP rate limit + `TRUST_PROXY` visitor IP isolation, HTML escaping + `Reply-To` headers + no message/phone/link echo in ack, per-email 3/24h limit (case folding, dot/plus preservation, fake clock expiry, parallel race safety, ack-fail still counts, org-reject releases slot, unknown holds & reuses slot on retry), concurrent/sequential deduplication + identical payload/key after simulated restart + changed content produces new key, Resend SDK `{ data, error }` without throwing, missing message ID → `SEND_UNCONFIRMED`, timeout → `SEND_UNCONFIRMED`, 409 `invalid_idempotent_request` & `concurrent_idempotent_requests` → `SEND_UNCONFIRMED`. |

---

## 4. Browser, Responsive & Accessibility QA (Playwright Chromium)

Executed against compiled `node server/dist/index.js` (`EMAIL_PROVIDER=console`, `DEPLOY_ENV=preview`) + `vite preview` after the final `HomePage.tsx` edit:

| Check | Status | Evidence / Reason |
|---|---|---|
| Compiled production server startup & health check | **PASS** | `node server/dist/index.js` resolved `@amana-care/shared` cleanly and returned `200 { "status": "ok" }` on `GET /api/health`. |
| Horizontal overflow (`scrollWidth <= clientWidth`) & single `<h1>` | **PASS** | Tested `/`, `/about`, `/contact` across **320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920px**, landscape phone (`667×375`), and 200% zoom (`720×450`): **0 failures** (`OVERFLOW/H1 FAILURES: []`). |
| Visual screenshot inspection (`360, 390, 768, 1440, 1920px`) | **PASS** | Visually inspected screenshots across Home, About, and Contact. Fixed two issues found during visual review: (1) updated `Reveal.tsx` so below-the-fold sections remain at `opacity: 1` (preventing blank sections in full-page / fast-scroll states), and (2) changed `#plans` desktop breakpoint to `xl:grid-cols-5` so all 5 plan cards align in a single row at `1280px+`. |
| Mobile hamburger menu & focus management | **PASS** | At `390×844`: opened menu (`aria-expanded="true"`), pressed `Escape` (`aria-expanded="false"`), verified focus restored to toggle button (`focusRestored: true`). |
| Service expanders, plan expanders, comparison & FAQ accordion | **PASS** | Verified "Read more" → "Show less", "View details" → "Hide details", keyboard `Enter` on FAQ button (`aria-expanded="true"`), and mobile stacked comparison cards. |
| Plan prefill & XSS safety (`/contact?plan=...`) | **PASS** | `?plan=plus` prefilled `"I would like to know more about the Plus plan."`; `?plan=<script>alert(1)</script>` left message empty (`""`). |
| Cross-page hash navigation, reload & 404 `noindex` | **PASS** | `/about` reload + clicking `FAQ` navigated to `/#faq`; `/does-not-exist` rendered `"We could not find that page."` with `<meta name="robots" content="noindex, nofollow">`. |
| Contact form validation & end-to-end submission | **PASS** | Invalid submit focused `#fullName` and set `aria-invalid="true"`; valid submit hit compiled `server/dist/index.js`, displayed `"Test mode: no email was sent."`, and cleared form inputs. |
| Browser console & uncaught page errors | **PASS** | `CONSOLE ERRORS: []`, `PAGE ERRORS: []`. |
| Lighthouse Mobile audit (Performance / A11y / Best Practices / SEO) | **NOT TESTED** | Lighthouse CLI / PageSpeed Insights was not executed in this environment; verify against the deployed Netlify preview URL before launch. |

---

## 5. Live Email Delivery & Infrastructure

| Check | Status | Evidence / Reason |
|---|---|---|
| Real Resend notification delivery to `ORG_NOTIFY_EMAIL` | **NOT TESTED** | No Resend API key, verified sending domain, or owner mailboxes were provided. |
| Real Resend acknowledgement delivery (Gmail + 2nd provider) | **NOT TESTED** | Requires verified custom domain in Resend (`onboarding@resend.dev` only delivers to the Resend account owner). |
| Reply-To routing (`org` → visitor, `ack` → `ACK_REPLY_TO`) | **NOT TESTED** | Verified in mocked unit tests; live inbox Reply-To test pending domain & credentials. |
| SPF / DKIM / DMARC header inspection & spam placement | **NOT TESTED** | Pending client DNS setup and live email test. |
| Live Netlify + Render deployment & CORS verification | **NOT TESTED** | Deployment configs (`netlify.toml`, `render.yaml`) created and ready; live cloud accounts not connected here. |
