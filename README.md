# Muhammad Ghufran Naseer | Laravel Developer Portfolio

**Laravel Developer | Custom Business Systems, CRM & API Integrations**

Live site: [https://ghufrannaseer.github.io/](https://ghufrannaseer.github.io/)

A conversion-focused, static developer portfolio and automated SEO technical blog built with vanilla HTML5, CSS3, ES6+ JavaScript, and Node.js static site generation. Designed for international SMEs and organizations across the UK, US, UAE, Canada, and Australia looking for custom Laravel applications, CRM/PMS/EMS platforms, API integrations, and WordPress/WooCommerce solutions.

---

## Core Positioning & Services

- **Custom Business Management Systems** (From `$1,200`) - Tailored internal portals, vendor/visitor workflows, role-based access, queues, and structured reporting.
- **Laravel Application Development** (From `$1,200`) - Scoped web applications using Laravel 10-12, PHP 8.2/8.3, Livewire 3, Sanctum/Fortify/Breeze, and MySQL/PostgreSQL.
- **CRM, PMS & EMS Development** (From `$1,500` / `$2,000`) - Custom intake/status pipelines and configured, extended Laravel Worksuite operations platforms.
- **API Development & Third-Party Integrations** (From `$500`) - Payment gateways (Stripe, PayPal, Square, Mollie, Razorpay, Paystack, Authorize.net), QuickBooks, Twilio, Slack, Zoom, Google APIs, IMAP, and Cloudinary.
- **Existing Application Maintenance & Enhancements** (From `$500`) - Targeted bug diagnosis, Sentry error fixes, PHP/Laravel upgrades, and incremental feature delivery.
- **WordPress & WooCommerce Development** *(Secondary, From `$500`)* - Custom themes, event/exhibition sites, WooCommerce stores, LiteSpeed Cache, and Rank Math SEO.

*All listed prices are starting anchors for a defined MVP, module, or enhancement. Larger platforms are custom quoted after requirements review.*

---

## Key Architecture & Features

### 1. Portfolio & Case Studies (`index.html`, `script.js`, `styles.css`)
- **11 Real Projects** filterable across **Laravel & Business Systems (5)** and **WordPress & WooCommerce (6)**.
- Client-confidential engagements are anonymized and screenshots are redacted into optimized `1200x750` (16:10) WebP assets under `assets/images/projects/`.
- Detailed case study modal covering project overview, business problem, main features, technical implementation, foundation clarity (custom build vs. Worksuite customization), and direct inquiry routing.
- Accessible Light/Dark theme persistence via `localStorage`.

### 2. Lead Conversion & Contact System
- All service CTAs, navigation quote buttons, and case-study inquiry buttons route smoothly to `#contact` and preselect the matching `Project Type`.
- Structured qualification fields (Full Name, Business Email, Company, Project Type, Estimated Budget, Expected Timeline, Project Description).
- Client-side validation, hidden honeypot spam protection, EmailJS delivery with graceful fallback, and direct WhatsApp (`+92 321 8283392`) + Tawk.to live chat.

### 3. Automated Static SEO Blog Pipeline (`scripts/`, `data/posts.json`, `.github/workflows/daily-blog.yml`)
- **Weekly GitHub Actions Automation:** Runs every Monday (`0 13 * * 1`) to generate a business-focused engineering article, render a custom 1200x630 WebP architecture diagram via Playwright (`scripts/render-cover.mjs`), rebuild all static HTML pages (`scripts/build-blog.mjs`), update `sitemap.xml` and `robots.txt`, and publish to LinkedIn with UTM tracking (`scripts/post-to-linkedin.mjs`).
- Zero runtime backend dependency: homepage carousel loads `data/posts.json` directly, while `/blog/` and `/blog/<slug>/` are served as pre-rendered static HTML with `BlogPosting` & `BreadcrumbList` JSON-LD, Open Graph tags, and B2B lead CTAs.

### 4. SEO & Privacy-Respecting Analytics Hooks
- Semantic heading hierarchy, canonical URLs, Open Graph / Twitter metadata, `Person` + `ProfessionalService` JSON-LD, deferred `<head>` scripts, and clean `sitemap.xml` / `robots.txt`.
- Conditional `ANALYTICS_CONFIG` hook in `script.js` and `scripts/build-blog.mjs` (no placeholder beacon requests; see `ANALYTICS_SETUP.md`).

---

## Project Structure

```text
ghufrannaseer.github.io/
├── index.html                          # Main portfolio landing page & structured data
├── styles.css                          # Design system, light/dark themes, responsive grid & blog styles
├── script.js                           # Services, capabilities, 11 case studies, filters, modal, EmailJS, blog carousel
├── blog.html & blog.js                 # Legacy query-param redirector to static /blog/<slug>/ routes
├── assets/images/projects/             # Redacted 1200x750 WebP case study screenshots
├── data/posts.json                     # Blog post store consumed by build script & homepage carousel
├── blog/                               # Static generated blog archive, article pages, and WebP diagrams
├── scripts/
│   ├── build-blog.mjs                  # Static HTML blog, sitemap.xml, and robots.txt generator
│   ├── generate-daily-post.mjs         # Two-stage Gemini article + diagram generator
│   ├── post-to-linkedin.mjs            # LinkedIn REST publisher with UTM tagging
│   ├── render-cover.mjs                # Playwright Chromium cover diagram renderer (WebP)
│   └── lib/utils.mjs                   # Shared file, slug, date, and HTML utilities
├── .github/workflows/daily-blog.yml    # Weekly Monday automated publishing workflow
├── PROJECT_CONTRIBUTION_REVIEW.md      # Internal checklist for confirming individual vs. team roles
├── PROJECT_SCREENSHOT_REQUIREMENTS.md  # Screenshot inventory & redaction guide
└── ANALYTICS_SETUP.md                  # Manual setup guide for GA4, Cloudflare, Clarity & EmailJS
```

---

## Local Development & Commands

### Preview Locally
```bash
# Using Python
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

### Blog Build Scripts
```bash
# Install Node dependencies (Playwright core for cover rendering / automated builds)
npm ci

# Rebuild static blog archive, all article pages, sitemap.xml, and robots.txt
npm run build

# Generate a new weekly article + diagram cover (requires GEMINI_API_KEY)
npm run generate

# Publish latest generated post to LinkedIn (requires LINKEDIN_ACCESS_TOKEN)
npm run linkedin
```

---

## Contact

- **Email:** [me.ghufrannaseer@gmail.com](mailto:me.ghufrannaseer@gmail.com)
- **WhatsApp:** [+92 321 8283392](https://wa.me/923218283392)
- **LinkedIn:** [linkedin.com/in/ghufran-naseer](https://www.linkedin.com/in/ghufran-naseer/)
- **GitHub:** [github.com/GhufranNaseer](https://github.com/GhufranNaseer)
