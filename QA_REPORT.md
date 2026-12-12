# Amana Care — QA Report

**Report Date:** 12 December 2026  
**Build Scope:** Complete 3-route website (`/`, `/about`, `/contact`, plus `noindex` 404 fallback), Home Sample Collection section removed per client request, all 14 remaining photo slots integrated with client-supplied imagery (9 optimized WebP + JPEG assets, 0 placeholders), official email (`amanacareofficial@gmail.com`), official Facebook/Instagram/LinkedIn footer links, responsive portal mobile drawer, independent card expanders, shared Zod validation, Express + Resend API, and production launch gate (`amanacare.in`).

---

## 1. Automated & Build Verification

| Check | Status | Evidence / Reason |
|---|---|---|
| `npm run typecheck` (`shared`, `server`, `client`) | **PASS** | Exited 0 after final code edits. |
| `npm run lint` (ESLint) | **PASS** | Exited 0; 0 errors, 0 warnings. |
| `shared` Vitest (`contactSchema.test.ts`) | **PASS** | **7/7 tests passed.** |
| `client` Vitest (`plans.test.ts`) | **PASS** | **4/4 tests passed** (plans, prefill, all 12 confirmation booleans `true`, email/placeholder gate, 3 social links). |
| `server` Vitest + Supertest (`app.test.ts`) | **PASS** | **8/8 tests passed** (`BypassSandbox: true`, mocked email provider). |
| Full build (`npm run build`) | **PASS** | Compiled `shared/dist`, `server/dist`, and `client/dist` (`DEPLOY_ENV=preview` locally; production builds gate cleanly). |
| Production Client Gate (`DEPLOY_ENV=production`, `VITE_SITE_URL=https://amanacare.in`, `VITE_API_BASE_URL=https://amana-care-api.onrender.com`) | **PASS** | `npx tsx scripts/launch-check.ts --scope=client` exited `0` (`LAUNCH CHECK PASSED`). |
| Production Server Gate (simulated production env vars) | **PASS** | Exited `0` with `NODE_ENV=production`, `EMAIL_PROVIDER=resend`, verified `@amanacare.in` sender, `amanacareofficial@gmail.com`, and `https://amanacare.in`. *(Local `server/.env` intentionally stays in preview/sandbox config and reports 4 local env diffs until set in Render.)* |

---

## 2. Browser, Visual & Functional QA (Playwright Chromium)

Executed against compiled `node server/dist/index.js` + `vite preview` after final code edits:

| Check | Status | Evidence / Reason |
|---|---|---|
| Horizontal overflow & single `<h1>` (`320`, `390`, `768`, `1440px`) | **PASS** | 0 overflow or H1 failures across `/`, `/about`, `/contact`. |
| Home Sample Collection section removal | **PASS** | `hasSampleCollectionSection: false`, `footerSampleLinkExists: false`. |
| Image integration & zero placeholders | **PASS** | `placeholderCount: 0` across Home & About; `brokenImages: 0` across all pages (`10` Home images including expanded Services, `3` About images, `1` Contact image). Visually inspected screenshots of Trust Band, About Story, and Contact Email card. |
| Official email display & empty phone omission | **PASS** | Footer and Contact render `mailto:amanacareofficial@gmail.com` cleanly; empty `phone` is omitted with no placeholder shown. |
| Independent Service & Plan card heights | **PASS** | Expanding Service 1 or Plan 1 changes only that card's height (`items-start`). |
| Mobile side drawer (`<1100px`) | **PASS** | `280px` dark plum portal drawer opens cleanly, closes on route change and `Escape`, restores focus to toggle. |
| Console & uncaught page errors | **PASS** | `consoleErrors: []`, `pageErrors: []`. |
| Live Resend custom domain delivery (`amanacare.in` → external inboxes) | **NOT TESTED** | Local `server/.env` uses Resend sandbox sender `onboarding@resend.dev`; requires DNS verification of `amanacare.in` in Resend + live Render/Netlify deploy before real two-inbox testing. |
