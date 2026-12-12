# Amana Care — Deployment Guide

> **Audience:** Developer deploying the monorepo to **Render** (API) and **Netlify** (frontend) using the exact configuration files already in the repository (`render.yaml`, `netlify.toml`, `scripts/launch-check.ts`).
>
> For detailed architecture, troubleshooting, and Resend/DNS instructions, also see Section 7–9 of [`README.md`](./README.md).

---

## Prerequisites Before Live Production

Do **not** switch `DEPLOY_ENV` to `production` until all of the following are complete:

1. Written sign-off obtained on all 12 items in [`CLIENT_CHECKLIST.md`](./CLIENT_CHECKLIST.md).
2. `client/src/config/siteConfig.ts` updated with real confirmed `phone` and `email`.
3. `client/src/config/confirmations.ts` updated (`true` only for written-approved items).
4. FAQ answers (`client/src/config/claims.ts`) and plan details (`client/src/config/plans.ts`) finalized per client feedback.
5. Domain DNS access (e.g., Hostinger) + verified sending domain in **Resend**.

---

## Step 1 — Set Up Resend (Sending Domain & API Key)

> **Important:** Resend's sandbox sender (`onboarding@resend.dev`) only delivers to the Resend account owner's own address and **cannot** send visitor acknowledgements to the public. A custom domain verified in Resend is required for production.

1. Create a Resend account (<https://resend.com>) and add the client's sending domain (or a dedicated subdomain such as `mail.<client-domain>`).
2. Add the **exact** DNS records shown by Resend in the domain registrar (e.g. Hostinger):
   - **SPF** (`TXT`) and **DKIM** (`TXT`/`CNAME`) — do **not** overwrite existing `MX` records used for the client's receiving mailbox, and never create duplicate SPF records on the same hostname.
   - **DMARC** (`TXT` at `_dmarc`, starting with `p=none`).
3. Wait until Resend shows the domain as **Verified**.
4. Create a **Sending access**-only API key (`RESEND_API_KEY`).

---

## Step 2 — Deploy the Backend to Render

The repository includes [`render.yaml`](./render.yaml) configured for the monorepo root (do **not** set Root Directory to `server/` because `@amana-care/shared` must be built from the workspace root).

1. Connect the GitHub repository in Render (**New → Blueprint** or **Web Service**).
2. Confirm build and start settings match `render.yaml`:
   - **Node version:** `24` (pinned in `.nvmrc`)
   - **Build Command:** `npm ci && npm run build:shared && npm run build --workspace=server`
   - **Start Command:** `npm run start --workspace=server`
   - **Health Check Path:** `/api/health`
   - **Plan:** Paid `starter` recommended so free-tier sleep never delays visitor enquiries.
3. Configure Environment Variables in Render:
   - `NODE_ENV` = `production`
   - `DEPLOY_ENV` = `production` (or `preview` for a staging API)
   - `TRUST_PROXY` = `1`
   - `EMAIL_PROVIDER` = `resend`
   - `RESEND_API_KEY` = `re_...` *(secret)*
   - `EMAIL_FROM` = `Amana Care <noreply@...>` *(verified Resend domain)*
   - `ORG_NOTIFY_EMAIL` = `<confirmed Amana Care inbox>`
   - `ACK_REPLY_TO` = `<confirmed monitored reply inbox>`
   - `SITE_URL` = `https://<confirmed-domain>`
   - `ALLOWED_ORIGINS` = `https://<confirmed-domain>,https://www.<confirmed-domain>` *(no wildcard `*`, no trailing slash)*
   - `RATE_LIMIT_MAX` = `5`
   - `RATE_LIMIT_WINDOW_MS` = `900000`
4. Verify `/api/health` returns HTTP `200` `{ "status": "ok" }`.

---

## Step 3 — Deploy the Frontend to Netlify

The repository includes [`netlify.toml`](./netlify.toml):
- **Build Command:** `npm ci && npm run build:shared && npm run build --workspace=client`
- **Publish Directory:** `client/dist`
- **SPA Redirect:** `/* -> /index.html (200)`
- **Security Headers & CSP:** Configured in `netlify.toml` (`connect-src 'self' https:; img-src 'self' data:`)

1. Connect the GitHub repository in Netlify (**Base directory:** leave blank at monorepo root).
2. Set Netlify Environment Variables:
   - `VITE_API_BASE_URL` = `https://<your-render-service>.onrender.com` *(required for production builds; build fails if omitted)*
   - `VITE_SITE_URL` = `https://<confirmed-domain>`
3. Keep `[context.production.environment] DEPLOY_ENV = "preview"` while sharing preview links with the client (all preview builds stay `noindex, nofollow`).
4. **Only after client approval and confirmation updates (`confirmations.ts`):** change `[context.production.environment] DEPLOY_ENV` in `netlify.toml` to `"production"`.
   - Setting `DEPLOY_ENV = "production"` automatically runs `launch:check:client`, blocks unconfirmed builds, and instructs `SeoHead.tsx` + `postbuild-seo.ts` to output `index, follow`, `robots.txt` (`Allow: /`), and `sitemap.xml` with no manual file edits needed!

> Whenever any `VITE_*` variable changes in Netlify, trigger a fresh deploy ("Clear cache and deploy site") because Vite bakes `VITE_*` values at build time.

---

## Step 4 — Connect Custom Domain (Hostinger / Registrar DNS) & CORS

1. Add both apex (`example.com`) and `www` (`www.example.com`) in Netlify **Domain management** and point DNS per Netlify instructions (`A` / `ALIAS` + `CNAME`).
2. Verify automatic HTTPS SSL certificate provisioning completes in Netlify.
3. Update `ALLOWED_ORIGINS` and `SITE_URL` on Render if the domain changed, then restart/redeploy Render.

---

## Step 5 — Run Launch Gate & Live Email Delivery Verification

1. Run local verification with production env values:
   ```powershell
   npm run launch:check:client
   npm run launch:check:server
   ```
2. On the live site `/contact`, submit an enquiry using a real external visitor email (test **Gmail** and a **second provider**):
   - Confirm notification arrives at `ORG_NOTIFY_EMAIL` and hitting **Reply** addresses the visitor.
   - Confirm acknowledgement arrives at the visitor inbox and hitting **Reply** addresses `ACK_REPLY_TO`.
   - Check email headers for `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS` and verify neither message lands in spam.

---

## Step 6 — Rollback Procedure

- **Netlify:** Go to **Deploys**, select the previous working deploy, and click **Publish deploy**.
- **Render:** Go to **Events / Deploys**, select the previous healthy deploy, and roll back.
