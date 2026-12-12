# Amana Care Website — Progress Report

> Last updated: 12 December 2026

---

## ✅ Completed Code, Assets & Client Sign-Off

| Item | Status |
|---|---|
| 3 routes (`/`, `/about`, `/contact`) + `noindex` 404 fallback | ✅ Done |
| Home Sample Collection section removed (`#sample-collection`, steps, free/note cards, dead footer link) | ✅ Done |
| All 14 image slots integrated with client-supplied photos (9 unique WebP/JPEG assets, 0 placeholders remaining) | ✅ Done |
| Official phone (`+91 88688 85378`), email (`amanacareofficial@gmail.com`) & domain (`amanacare.in`) configured in `siteConfig.ts` | ✅ Done |
| Official Facebook, Instagram & LinkedIn footer links integrated | ✅ Done |
| Responsive mobile side drawer (`<1100px`) & independent service/plan card expansion (`items-start`) | ✅ Done |
| Owner confirmations (`confirmations.ts` all 12 flags `true`, `FAQ_ITEMS` `approved: true`) | ✅ Done |
| `netlify.toml` production context (`DEPLOY_ENV = "production"`) + `render.yaml` configured | ✅ Done |
| `typecheck`, `lint`, `shared` (7/7), `client` (4/4), `server` (8/8), `npm run build`, and Playwright QA verified | ✅ PASS |

---

## ⏳ Live Cloud Deployment & Final Live Verification

These external infrastructure steps happen outside the local repo when publishing to Netlify & Render:

- [ ] **Resend Domain Verification:** Add `amanacare.in` in Resend, add exact SPF / DKIM / DMARC TXT/CNAME records in Hostinger DNS (without touching MX records), and generate a sending-only `RESEND_API_KEY`.
- [ ] **Render API Deploy:** Deploy backend via `render.yaml`, setting `NODE_ENV=production`, `DEPLOY_ENV=production`, `TRUST_PROXY=1`, `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `EMAIL_FROM=Amana Care <noreply@amanacare.in>`, `ORG_NOTIFY_EMAIL=amanacareofficial@gmail.com`, `ACK_REPLY_TO=amanacareofficial@gmail.com`, `SITE_URL=https://amanacare.in`, `ALLOWED_ORIGINS=https://amanacare.in,https://www.amanacare.in`.
- [ ] **Netlify Frontend Deploy:** Set `VITE_SITE_URL=https://amanacare.in` and `VITE_API_BASE_URL=https://<your-render-url>.onrender.com`, connect `amanacare.in` & `www.amanacare.in` via Hostinger DNS, and verify HTTPS.
- [ ] **Live Two-Inbox Email Test:** Submit enquiry on `https://amanacare.in/contact` → verify delivery to `amanacareofficial@gmail.com` (`Reply-To: visitor`) and external Gmail + second provider inbox (`Reply-To: amanacareofficial@gmail.com`), plus SPF/DKIM/DMARC pass headers.
