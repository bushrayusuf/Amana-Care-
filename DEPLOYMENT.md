# Amana Care — Deployment Guide

> **Audience:** Developer deploying the site for the first time, or handing it over to another developer.
> **Prerequisite reading:** `PROGRESS.md` (what's done), `CLIENT_REQUIREMENTS.md` (what to collect from client first).

---

## Before You Deploy — Non-Negotiable Prerequisites

Do **not** deploy until these are done:

- [ ] Client has approved all content (see `CLIENT_REQUIREMENTS.md`)
- [ ] `siteConfig.ts` has real phone and email (not empty strings)
- [ ] All 12 flags in `confirmations.ts` are set to `true`
- [ ] A real Resend account is set up and domain is verified
- [ ] You have tested the contact form locally and emails arrive

---

## Accounts You Need

| Service | Purpose | Cost | Sign-up URL |
|---|---|---|---|
| **Netlify** | Hosts the frontend (React website) | Free tier is enough | https://netlify.com |
| **Render** | Hosts the backend (Express email API) | Free tier (sleeps after inactivity) or \$7/month for always-on | https://render.com |
| **Resend** | Sends emails from the contact form | Free: 100 emails/day, 3,000/month | https://resend.com |
| **Domain registrar** | Where the domain (e.g., amanacare.in) is purchased/managed | Varies by registrar | GoDaddy / Namecheap / Google Domains |

---

## Step 1 — Update Configuration Files

### 1a. Update `siteConfig.ts`

Open `client/src/config/siteConfig.ts` and fill in:

```ts
phone: '+91 XXXXX XXXXX',   // Real phone number
email: 'hello@amanacare.in', // Real contact email
```

### 1b. Update `confirmations.ts`

Open `client/src/config/confirmations.ts` and set each flag to `true` only after the client has given written approval for that item. Do **not** set all to `true` without review — each flag represents a specific commitment.

### 1c. Update FAQ answers

Open `client/src/config/claims.ts` → find `FAQ_ITEMS` and replace placeholder answers with client-approved text.

### 1d. Run the launch check

```powershell
cd "c:\Users\kunal\OneDrive\Desktop\amana care"
npm run launch:check
```

Fix all items flagged as FAIL before proceeding.

---

## Step 2 — Set Up Resend (Email)

### 2a. Create account
1. Go to https://resend.com → sign up
2. Verify your account email

### 2b. Add and verify your domain
1. Dashboard → Domains → **Add Domain**
2. Enter `amanacare.in` (or whichever domain the client is using)
3. Resend shows you DNS records — add all of them in your domain registrar:
   - **MX record** (for receiving)
   - **TXT record** (SPF — for sending authentication)
   - **CNAME record** (DKIM — for signing emails)
   - **TXT record** (DMARC — for anti-spoofing policy)
4. Wait for Resend to show "Verified" (usually 5–30 minutes; sometimes up to 48 hours)

### 2c. Create API key
1. Dashboard → API Keys → **Create API Key**
2. Name: `amana-care-production`
3. Permission: **Sending access** only
4. Copy the key (starts with `re_...`) — save it securely

---

## Step 3 — Deploy the Backend to Render

### 3a. Create a new Web Service on Render
1. Go to https://render.com → Dashboard → **New** → **Web Service**
2. Connect your GitHub repository (push the code there first if you haven't)
3. Set:
   - **Name:** `amana-care-server`
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `node dist/index.js`
   - **Node Version:** 20 or higher (22 recommended)

### 3b. Set environment variables on Render
Go to your service → **Environment** → add these variables:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `10000` (Render assigns this automatically — leave as is) |
| `RESEND_API_KEY` | `re_your_api_key_here` |
| `EMAIL_FROM` | `hello@amanacare.in` (must match your verified Resend domain) |
| `EMAIL_TO` | `hello@amanacare.in` (where enquiries go) |
| `CORS_ORIGIN` | `https://www.amanacare.in` (your Netlify domain — set this after Step 4) |
| `RATE_LIMIT_WINDOW_MS` | `900000` |
| `RATE_LIMIT_MAX` | `5` |

### 3c. Deploy and get the backend URL
- Click **Deploy**
- Wait for the build to complete (3–5 minutes)
- Copy your Render service URL — it looks like: `https://amana-care-server.onrender.com`
- **Save this URL** — you need it for the frontend config

> **Note:** The free Render tier "sleeps" after 15 minutes of inactivity and takes ~30 seconds to wake up. If this is unacceptable, upgrade to the \$7/month "Starter" plan to keep it always on.

---

## Step 4 — Deploy the Frontend to Netlify

### 4a. Push the code to GitHub
Make sure the full monorepo is pushed to a GitHub repository.

### 4b. Create a new Netlify site
1. Go to https://netlify.com → **Add new site** → **Import from Git**
2. Select your GitHub repository
3. Set:
   - **Base directory:** _(leave blank — Netlify uses the monorepo root)_
   - **Build command:** `npm run build --workspace=client`
   - **Publish directory:** `client/dist`

> The `netlify.toml` file in the repo root already configures this — Netlify will read it automatically.

### 4c. Set environment variables on Netlify
Go to Site settings → **Environment variables** → add:

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://amana-care-server.onrender.com` (your Render URL from Step 3c) |
| `VITE_DEPLOY_ENV` | `production` |

### 4d. Trigger a deploy
- Go to **Deploys** → **Trigger deploy** → **Deploy site**
- Wait for the build (2–5 minutes)
- Your site will be live at a Netlify URL like `https://amanacare.netlify.app`

### 4e. Update CORS on Render
Now that you have the Netlify URL, go back to Render → Environment:
- Update `CORS_ORIGIN` to your Netlify URL (or your custom domain once it's set up)

---

## Step 5 — Custom Domain + DNS

### 5a. Add the custom domain to Netlify
1. Netlify → Site settings → **Domain management** → **Add domain**
2. Enter `amanacare.in` and `www.amanacare.in`
3. Netlify shows you the DNS records needed

### 5b. Update DNS at your domain registrar
Add these records at your registrar (GoDaddy / Namecheap / etc.):

| Record Type | Name | Value |
|---|---|---|
| `A` | `@` | Netlify's load balancer IP (shown in Netlify dashboard) |
| `CNAME` | `www` | `amanacare.netlify.app` |

> DNS changes take 5 minutes to 48 hours to propagate.

### 5c. Enable HTTPS
Netlify automatically provisions a free SSL/TLS certificate (via Let's Encrypt) once DNS is pointing to them. This usually takes a few minutes after DNS propagates.

### 5d. Update CORS on Render (again)
Once the custom domain is live, update `CORS_ORIGIN` on Render to `https://www.amanacare.in`.

---

## Step 6 — Live Email Test (CRITICAL — Do Not Skip)

> **Never mark email as "working" until real emails have arrived in real inboxes.**

1. Open `https://www.amanacare.in/contact` in your browser
2. Fill in the form with:
   - **Full Name:** Test User
   - **Email:** _(use a real email address you can check)_
   - **Phone:** +91 98765 43210
   - **Message:** This is a test enquiry.
3. Click **Send Enquiry**
4. Check **two inboxes**:
   - The `EMAIL_TO` inbox (Amana Care team inbox) should receive a notification with the test details
   - The email address you entered in the form should receive an acknowledgement
5. Check spam folders if emails don't arrive within 5 minutes
6. Only after both emails arrive, write: **Email: PASS** and proceed

**If emails don't arrive:**
- Check Render logs (Render dashboard → your service → **Logs**)
- Check Resend dashboard → **Emails** to see if emails were attempted
- Verify `RESEND_API_KEY`, `EMAIL_FROM` and `EMAIL_TO` are set correctly on Render
- Ensure your domain is verified on Resend

---

## Step 7 — Run the Launch Check Script

```powershell
cd "c:\Users\kunal\OneDrive\Desktop\amana care"
npm run launch:check
```

All items must pass. Fix any FAIL before continuing.

---

## Step 8 — Enable Search Engine Indexing

> **Only do this after the site is fully live, tested and approved.**

Currently all pages have `noindex` set to prevent Google from indexing the site while it's in development or preview. To enable indexing:

1. Open `client/src/components/SeoHead.tsx`
2. Find this line:
   ```ts
   <meta name="robots" content="noindex, nofollow" />
   ```
3. Change it to:
   ```ts
   <meta name="robots" content="index, follow" />
   ```
4. The 404 page (`NotFoundPage.tsx`) must remain `noindex` — do not change it.
5. Rebuild and redeploy (`npm run build --workspace=client`)
6. Submit the sitemap to Google Search Console:
   - Go to https://search.google.com/search-console
   - Add your domain property
   - Submit `https://www.amanacare.in/sitemap.xml`

---

## Step 9 — Post-Launch Checks

| Check | How |
|---|---|
| All 3 pages load without errors | Open `/`, `/about`, `/contact` in a private browser window |
| Contact form submits successfully | Submit a test enquiry, confirm emails |
| Mobile layout works | Test on a real phone or use Chrome DevTools device emulation |
| HTTPS is active | URL bar shows the padlock icon |
| 404 page works | Visit `https://www.amanacare.in/xyz` |
| sitemap.xml is accessible | Visit `https://www.amanacare.in/sitemap.xml` |
| robots.txt is correct | Visit `https://www.amanacare.in/robots.txt` |
| Lighthouse score | Run Lighthouse in Chrome DevTools on the live URL — target 90+ |

---

## Rollback Procedure

If something goes wrong after deployment:

### Frontend rollback (Netlify)
1. Go to Netlify → Deploys
2. Find the previous successful deploy
3. Click **Publish deploy** to roll back instantly

### Backend rollback (Render)
1. Go to Render → your service → **Deploys**
2. Find the previous successful deploy
3. Click the three-dot menu → **Rollback to this deploy**

### Emergency (if site is completely broken)
- Set Netlify to serve a simple maintenance page while you investigate
- Do NOT delete any deploy history — you can always roll back

---

## Environment Files Reference

### `server/.env` (local development only — never commit this file)
```env
NODE_ENV=development
PORT=3001
RESEND_API_KEY=        # Leave empty to use console provider locally
EMAIL_FROM=noreply@amanacare.in
EMAIL_TO=hello@amanacare.in
CORS_ORIGIN=http://localhost:5173
```

### `client/.env.local` (local development only — never commit)
```env
VITE_API_BASE_URL=http://localhost:3001
```

### Production environment variables are set in the Render and Netlify dashboards — not in files.

---

## Quick Reference — Key Files

| File | Purpose |
|---|---|
| `client/src/config/siteConfig.ts` | Phone, email, display flags |
| `client/src/config/confirmations.ts` | 12 client sign-off flags |
| `client/src/config/plans.ts` | Plan definitions and prices |
| `client/src/config/claims.ts` | Services, FAQ, trust content |
| `server/src/config/env.ts` | Server environment validation |
| `netlify.toml` | Netlify build and redirect config |
| `render.yaml` | Render service config |
| `scripts/launch-check.ts` | Pre-launch validation script |

---

## Support

If you encounter issues not covered here, check:
- Render docs: https://render.com/docs
- Netlify docs: https://docs.netlify.com
- Resend docs: https://resend.com/docs
- Vite docs: https://vitejs.dev
