# Analytics, Tracking & Lead Verification Setup Guide

## What Was Fixed Automatically
1. **Google Tag / GA4 Installed (`GTM-PH772NX9`):** The official Google tag snippet is installed immediately after `<head>` in `index.html` and in `scripts/build-blog.mjs` (covering `/blog/` and all static article pages).
2. **Removed Broken Placeholder Beacon:** `index.html` previously loaded `https://static.cloudflareinsights.com/beacon.min.js` with `data-cf-beacon='{"token": "YOUR_TOKEN"}'`. That broken placeholder request has been removed.
2. **Centralized Conditional Analytics Hook:** `script.js` and `scripts/build-blog.mjs` now include an `ANALYTICS_CONFIG` object that **only** loads Cloudflare Web Analytics or Google Analytics 4 when real IDs are provided.
3. **Custom Event Instrumentation Ready:** `trackPortfolioEvent(eventName, params)` in `script.js` fires clean, non-PII events for:
   - `service_cta_click` (service title & starting price)
   - `case_study_open` (anonymized project title & category)
   - `contact_form_submit` (`success`, `error`, `emailjs_unavailable`, project type, budget)
   - `whatsapp_cta_click` (button location)
   - `email_cta_click` (link location)
4. **UTM Tagging for Weekly Blog Posts:** `scripts/post-to-linkedin.mjs` now appends `?utm_source=linkedin&utm_medium=social&utm_campaign=weekly_blog` to blog links shared on LinkedIn.
5. **Blog Parity:** `scripts/build-blog.mjs` now embeds the same analytics hook and Tawk.to widget on `blog/index.html` and all static `blog/<slug>/index.html` pages.

> **Privacy Note:** Anonymous web analytics (Cloudflare Web Analytics, GA4, Microsoft Clarity) measure aggregate traffic, referrers, countries, and clicks. They **do not** identify individual visitors by name or company—visitors are only identified when they voluntarily submit the contact form, start a Tawk.to chat, message on WhatsApp, or email you directly.

---

## Manual Configuration Required (Your Action Items)

### 1. Cloudflare Web Analytics OR Google Analytics 4 (Recommended: GA4 for Event Tracking)
Cloudflare Web Analytics tracks page views, referrers, and countries cleanly without cookies, while **GA4** is required if you want to see the custom conversion events (`service_cta_click`, `case_study_open`, `contact_form_submit`, `whatsapp_cta_click`) inside a dashboard.

- **To enable GA4:**
  1. Create a GA4 property in [Google Analytics](https://analytics.google.com/) for `https://ghufrannaseer.github.io/`.
  2. Copy your Measurement ID (format: `G-XXXXXXXXXX`).
  3. Paste it into `GA4_MEASUREMENT_ID` inside:
     - `script.js` (`ANALYTICS_CONFIG.GA4_MEASUREMENT_ID`)
     - `scripts/build-blog.mjs` inside `renderPageScript()` (`ANALYTICS_CONFIG.GA4_MEASUREMENT_ID`)
  4. Run `npm run build` so all static blog pages update.

- **To enable Cloudflare Web Analytics:**
  1. Log in to Cloudflare Dashboard → **Web Analytics** → **Add a site** (`ghufrannaseer.github.io`).
  2. Copy the real beacon token.
  3. Paste it into `CLOUDFLARE_TOKEN` in `script.js` and `scripts/build-blog.mjs`, then run `npm run build`.

### 2. Optional: Microsoft Clarity (Heatmaps & Scroll Behaviour)
If you want click heatmaps and anonymized session replays (to see where visitors stop scrolling), create a free Clarity project at [clarity.microsoft.com](https://clarity.microsoft.com/) and add its snippet inside `index.html` and `scripts/build-blog.mjs` (then run `npm run build`).

### 3. Verify EmailJS Delivery & Template Fields
The existing EmailJS credentials in `script.js` were preserved (`SERVICE_ID: 'service_53j7hqq'`, `TEMPLATE_CONTACT_ID: 'template_x59a079'`, `TEMPLATE_AUTOREPLY_ID: 'template_jiuuei9'`).
- **Action needed:**
  1. Log in to [EmailJS](https://dashboard.emailjs.com/) and verify that `service_53j7hqq` is connected and not expired/disconnected.
  2. Submit one live test inquiry on your deployed site after publishing to confirm both the admin email and auto-reply arrive in `me.ghufrannaseer@gmail.com`.
  3. Note: `script.js` passes all new fields (`company`, `project_type`, `budget`, `timeline`) both inside `{{message}}`/`{{subject}}` (backward-compatible with existing templates) and as individual template variables if you want to format them separately in EmailJS later.

### 4. Optional: Cloudflare Turnstile Spam Protection
A zero-friction honeypot trap (`website_url`) is already active on `#contact-form`. If you later experience persistent bot spam, register a free Cloudflare Turnstile sitekey for `ghufrannaseer.github.io` and add the Turnstile widget above `#submit-btn` in `index.html`.

### 5. Tawk.to Live Chat Hours & Offline Greeting
The Tawk.to widget (`68d839db5028ac194d1f8a3c/1j66a4168`) is active on `index.html` and all static `blog/` pages. Verify in your Tawk.to dashboard that offline messages forward to `me.ghufrannaseer@gmail.com` and display an offline inquiry prompt outside your active hours.
