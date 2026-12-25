# Amana Care — QA Report

**Report Date:** 26 December 2026  
**Build Scope:** Complete 3-route website (`/`, `/about`, `/contact`, plus `noindex` 404 fallback), revised 5 subscription plans (`Emergency Activation`, `Care Lite` 1 visit/week · 15–20 min, `Basic` 3×/week visits & WhatsApp reports, `Plus` daily 20–30 min, `Advance` 45–50 min) with Emergency Coordination & Doctor Coordination across all 5 plans and Basic BP Check & WhatsApp Reports across all 4 monthly plans, complete removal of Home Safety Observation and unapproved extra facilities, universal Free Home Sample Collection notice across all plans, full English / Hindi / Urdu (`dir="rtl"`) multilingual support with persistence, floating WhatsApp Click-to-Chat (`https://wa.me/918868885378`) and Call Us (`tel:+918868885378`) buttons, client-supplied photography, and official social media links.

---

## 1. Automated & Build Verification

| Check | Status | Evidence / Reason |
|---|---|---|
| `npm run typecheck` (`shared`, `server`, `client`) | **PASS** | Exited 0 after final edits. |
| `npm run lint` (ESLint) | **PASS** | Exited 0; 0 errors, 0 warnings. |
| `shared` Vitest (`contactSchema.test.ts`) | **PASS** | **7/7 tests passed.** |
| `client` Vitest (`plans.test.ts`) | **PASS** | **5/5 tests passed** (plan slugs, removal of Home Safety Observation & unapproved extras across EN/HI/UR, price preservation, all-plan sample collection, EN/HI/UR WhatsApp URLs + `tel:` reuse of `+91 88688 85378`, 12 confirmations, 3 social URLs). |
| `server` Vitest + Supertest (`app.test.ts`) | **PASS** | **8/8 tests passed** (`BypassSandbox: true`, mocked email provider). |
| Full build (`npm run build`) | **PASS** | Compiled `shared/dist`, `server/dist`, and `client/dist` cleanly. |
| Production Client Launch Gate (`launch:check:client`) | **PASS** | Exited `0` with `DEPLOY_ENV=production`, `VITE_SITE_URL=https://amanacare.in`, `VITE_API_BASE_URL=https://amana-care-api.onrender.com`. |

---

## 2. Browser, Multilingual RTL, Floating Contact & Plan QA (Playwright Chromium)

Executed against compiled `node server/dist/index.js` (`EMAIL_PROVIDER=console`) + `vite preview` after final edits:

| Check | Status | Evidence / Reason |
|---|---|---|
| API health endpoint (`GET /api/health`) | **PASS** | Returned `200 { "status": "ok" }`. |
| Complete plan revision & removal of Home Safety Observation | **PASS** | Expanded all 5 plan cards in browser: `allPlansHaveFreeSampleText: true`, `anyPlanHasHomeSafety: false`, `hasHomeSafetyText: false` across entire Home page. |
| English / Hindi / Urdu switching & persistence | **PASS** | Verified switching EN → HI (`dir="ltr"`, `lang="hi"`) → UR (`dir="rtl"`, `lang="ur"`), reloaded browser → Urdu RTL persisted (`urAfterReload.lang === "ur"`, `dir === "rtl"`). |
| RTL & responsive overflow across viewports | **PASS** | Verified 0 horizontal overflow (`scrollWidth <= clientWidth`) in Urdu RTL across `320`, `390`, `768`, `1100`, `1152`, `1280px` on `/`, `/about`, `/contact`, and English `320px`. Verified Urdu RTL mobile drawer opens cleanly at `left: 0, width: 280`. |
| Floating WhatsApp & Call Us buttons | **PASS** | Verified fixed bottom-right stack (`12px` vertical gap, zero overlap), `tel:+918868885378`, and dynamic `https://wa.me/918868885378?text=...` messages changing for English, Hindi, and Urdu. |
| Localized `?plan=plus`, validation & compiled server form submit | **PASS** | On `/contact?plan=plus` in Urdu: prefill message localized cleanly, invalid submit displayed localized `#fullName-error`, and valid Urdu enquiry submission (`فاطمہ زہرا`) hit compiled Express server and rendered `"ٹیسٹ موڈ: کوئی ای میل نہیں بھیجا گیا۔"`. |
| Revised side-by-side comparison matrix (Playwright EN & UR RTL) | **PASS** | Verified in `client/dist`: Care Lite shows `1 visit / week` & `15–20 min` (`ہفتے میں 1 بار` / `15–20 منٹ`); Emergency & Doctor coordination show `✓` across all 5 plans; Basic BP check & WhatsApp reports show `—` on Emergency (`₹999/year`) and `✓` (Basic `3 times a week`) on all 4 monthly plans; `0` console/page errors and `0` horizontal overflow at `1440px` and `390px`. |
| Console & page errors | **PASS** | `consoleErrors: []`, `pageErrors: []`. |
| Live Resend custom domain delivery (`amanacare.in` → real inboxes) | **NOT TESTED** | Pending Hostinger DNS verification for `amanacare.in` in Resend + live Render/Netlify deploy. |
