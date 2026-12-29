# Muhammad Ghufran Naseer - Laravel Developer Portfolio

A modern, responsive personal portfolio website showcasing Laravel development services, anonymized project case studies, production capabilities, and an automated technical blog. Built with vanilla HTML, CSS, JavaScript, and a static Node.js blog generator for fast performance and clean SEO.

## 🌐 Live Demo

- **Corporate Laravel & Systems Portfolio:** **[https://ghufrannaseer.github.io/](https://ghufrannaseer.github.io/)**
- **3D & Brand UI/UX Studio (13 Live Demos):** **[https://ghufrannaseer.github.io/studio/](https://ghufrannaseer.github.io/studio/)**

---

## 🛠️ Tech Stack

**Frontend:**
- HTML5 (Semantic markup with test IDs and ARIA attributes for accessibility)
- CSS3 (Custom properties for light/dark theming and responsive grid layouts)
- Vanilla JavaScript (ES6+, zero frontend framework bloat)

**Libraries, Tooling & Services:**
- [Lucide Icons](https://lucide.dev/) - Icon library via CDN
- [Google Fonts](https://fonts.google.com/) - Inter & Plus Jakarta Sans typography
- [EmailJS](https://www.emailjs.com/) - Client-side email delivery for the structured inquiry form
- [Tawk.to](https://www.tawk.to/) - Live chat widget across portfolio and blog pages
- **Node.js & Playwright Core** - Static blog page builder, `sitemap.xml` generator, and WebP diagram renderer

**Design System:**
- Light/Dark theme support with CSS custom properties
- Mobile-first responsive design
- Reduced-motion and high-contrast (`forced-colors`) accessibility support

---

## ✨ Features

### 1. **Focused Hero Section**
   - Positioning focused on custom Laravel applications, CRM/PMS/EMS platforms, and API integrations
   - Dynamic typewriter effect cycling through core engineering focus areas
   - Core Engineering Focus snapshot card (`Laravel 10-12`, `CRM / PMS`, `APIs & Pay`, `WordPress`)
   - Conversion-focused calls-to-action (`Discuss Your Project`, `View Case Studies`)

### 2. **Services & Starting Prices**
   - 6 structured service offerings with transparent starting prices (`$500` - `$2,000`) and scope notes
   - Starting Price & Scope Expectations guide table explaining inclusions and custom-quoted scope
   - Every `Get Started` button routes directly to the contact form and preselects the selected service

### 3. **Proven Production Technologies**
   - 4 grouped technical capability cards (`Laravel & Backend Engineering`, `API, Payments & Communications`, `Frontend, Reporting & Monitoring`, `Databases, Caching & WordPress`)
   - Grounded strictly in technologies used across shipped projects (no arbitrary percentage bars)

### 4. **Case Studies & Real Project Builds**
   - 11 real projects filterable by **All Projects (11)**, **Laravel & Business Systems (5)**, and **WordPress & WooCommerce (6)**
   - Client-sensitive engagements are anonymized with redacted `1200x750` WebP screenshots
   - Interactive case-study modal covering Overview, Business Problem, Main Features, Technical Implementation, Foundation (`Custom` vs. `Worksuite Customization`), and a `Discuss a Similar Project` CTA

### 5. **How I Work & Delivery Standards**
   - Clear scope-before-code process, NDA/confidentiality standards, and maintainable delivery practices

### 6. **Contact & Lead Conversion**
   - Structured EmailJS inquiry form (`Full Name`, `Business Email`, `Company`, `Project Type`, `Estimated Budget`, `Expected Timeline`, `Project Description`)
   - Client-side validation, honeypot spam protection, and graceful fallback contact options
   - Live chat widget via Tawk.to across both homepage and static blog pages

### 7. **Theme System**
   - Light/Dark theme toggle
   - Persistent theme preference (`localStorage`)
   - Smooth theme transitions across all pages

### 8. **Mobile Optimization**
   - Responsive mobile navigation menu with keyboard Escape support
   - Touch-friendly layouts tested down to `390px` viewports with zero horizontal overflow

### 9. **Performance & SEO Features**
   - Deferred `<head>` scripts (`lucide`, `emailjs`, `script.js`)
   - Optimized `1200x750` WebP project images with lazy loading
   - `Person` + `ProfessionalService` JSON-LD structured data, Open Graph, Twitter cards, `robots.txt`, and `sitemap.xml`

### 10. **Automated Static SEO Blog System**
   - Static data store (`data/posts.json`) feeding the responsive homepage carousel with mobile touch-swipe support
   - Static HTML generator (`scripts/build-blog.mjs`) creating `/blog/` archive and `/blog/<slug>/` pages with `BlogPosting` + `BreadcrumbList` JSON-LD and B2B lead CTAs
   - Weekly Monday GitHub Actions automation (`.github/workflows/daily-blog.yml`) generating articles, bespoke WebP architecture diagrams (`scripts/render-cover.mjs`), and LinkedIn shares with UTM tracking

---

## 📁 Folder Structure

```text
ghufrannaseer.github.io/
├── index.html                   # Main HTML document with portfolio structure & JSON-LD
├── blog.html                    # Legacy query-param redirector to static /blog/ routes
├── styles.css                   # Complete styling with light/dark theme tokens & blog styles
├── script.js                    # Application state, 11 case studies, services, form validation & blog carousel
├── blog.js                      # Redirect helper for legacy blog.html?slug= URLs
├── package.json                 # Node scripts (build, generate, linkedin) & playwright-core
├── sitemap.xml & robots.txt     # Search engine indexing files (auto-updated on blog build)
├── assets/
│   └── images/projects/         # Redacted 1200x750 WebP project screenshots
├── data/
│   └── posts.json               # Blog article store for carousel and static page builder
├── blog/                        # Generated static blog archive, article pages, and WebP diagrams
├── scripts/                     # Static blog generator, cover renderer, and LinkedIn publisher
├── .github/workflows/           # Weekly automated blog publishing workflow
├── ANALYTICS_SETUP.md           # Guide for connecting GA4, Cloudflare Web Analytics, and Clarity
└── README.md                    # Project documentation
```

---

## 🚀 Installation & Setup

### Prerequisites
- Modern web browser (ES6+ support)
- Node.js 22+ (for static blog build scripts) or Python 3.7+ (for simple local static preview)
- Git

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/GhufranNaseer/ghufrannaseer.github.io.git
   cd ghufrannaseer.github.io
   ```

2. **Start a local web server**:

   **Option A: Using Python**
   ```bash
   python -m http.server 8000
   ```
   Then open: `http://localhost:8000`

   **Option B: Using Live Server** (VS Code extension)
   - Install the Live Server extension
   - Right-click on `index.html` -> "Open with Live Server"

---

## 📝 Available Scripts / Commands

### Local Preview
```bash
python -m http.server 8000
```

### Static Blog & SEO Commands
```bash
# Install dependencies (playwright-core)
npm ci

# Rebuild static blog archive, all article pages, sitemap.xml, and robots.txt
npm run build

# Generate weekly article + WebP architecture cover (requires GEMINI_API_KEY)
npm run generate

# Publish latest post summary + cover to LinkedIn (requires LINKEDIN_ACCESS_TOKEN)
npm run linkedin
```

---

## 🔐 Configuration

### EmailJS Configuration
The contact form uses **EmailJS** for client-side email delivery. The configuration lives in `script.js`:

```javascript
const EMAILJS_CONFIG = {
  SERVICE_ID: 'your_service_id',
  TEMPLATE_CONTACT_ID: 'your_contact_template_id',
  TEMPLATE_AUTOREPLY_ID: 'your_autoreply_template_id',
  PUBLIC_KEY: 'your_public_key'
};
```

### Analytics Configuration
`script.js` and `scripts/build-blog.mjs` expose a conditional `ANALYTICS_CONFIG` object (`CLOUDFLARE_TOKEN`, `GA4_MEASUREMENT_ID`) that loads tracking scripts only when real IDs are set. See `ANALYTICS_SETUP.md` for details.

### Theme Persistence
- **localStorage key**: `theme`
- **Values**: `'light'` or `'dark'`
- **Default**: `'light'`

### Contact Information
- **Primary Email**: `me.ghufrannaseer@gmail.com`
- **LinkedIn**: https://www.linkedin.com/in/ghufran-naseer/
- **GitHub**: https://github.com/GhufranNaseer

---

## 🌍 Deployment

### GitHub Pages (Primary)
Push changes to `main` and GitHub Pages serves the static root automatically:
```bash
git add .
git commit -m "Deploy portfolio updates"
git push origin main
```

### Production Recommendations
- Verify EmailJS templates and `Use Default Email Address` settings in your EmailJS dashboard
- Configure real GA4 / Cloudflare Web Analytics tokens in `ANALYTICS_SETUP.md`
- Test light/dark themes, case study modals, and mobile responsiveness (`390px+`)
- Ensure HTTPS is enforced on the production domain

---

## 📸 Portfolio Sections

| Section | Description |
|---------|-------------|
| Hero Section | Laravel & business systems positioning with typewriter focus and core stack snapshot |
| Services & Pricing | 6 service offerings with starting prices (`$500` - `$2,000`) and scope expectations table |
| Capabilities | 4 grouped production technology cards |
| Case Studies | 11 real anonymized projects with category filters and detailed case-study modals |
| Articles | Automated weekly technical & business software blog carousel and static `/blog/` archive |
| How I Work | Scope clarity, confidentiality, and delivery standards |
| Contact | Structured EmailJS inquiry form, direct contact details, and Tawk.to live chat |

---

## 🔮 Future Improvements

- [x] Static SEO blog system & automated weekly publishing workflow
- [x] Project filtering by category (`Laravel & Business Systems` / `WordPress & WooCommerce`)
- [x] Anonymized case studies with problem, implementation, and foundation clarity
- [ ] Search functionality for projects and services
- [ ] Booking system integration for discovery calls
- [ ] Newsletter subscription feature
- [ ] Live Google Analytics / Cloudflare dashboard connection (hook ready in `ANALYTICS_SETUP.md`)

---

## 👨‍💻 Author / Contact Information

**Muhammad Ghufran Naseer**
- Laravel Developer | Custom Business Systems, CRM & API Integrations
- Focused on Laravel 10-12 applications, CRM/PMS/EMS platforms, API integrations, and WordPress/WooCommerce solutions

**Contact & Social:**
- 📧 **Email**: [me.ghufrannaseer@gmail.com](mailto:me.ghufrannaseer@gmail.com)
- 🔗 **LinkedIn**: [linkedin.com/in/ghufran-naseer](https://www.linkedin.com/in/ghufran-naseer/)
- 🐙 **GitHub**: [github.com/GhufranNaseer](https://github.com/GhufranNaseer)
- 💬 **Live Chat**: Available via Tawk.to widget on the website

**Core Stack:**
- Laravel (10-12), PHP (8.2/8.3), Livewire 3, Sanctum / Fortify / Breeze
- MySQL, PostgreSQL, REST APIs, Payment Gateways (Stripe, PayPal, QuickBooks)
- Blade, Tailwind CSS, Bootstrap, JavaScript, Axios, Sentry
- WordPress Custom Themes, WooCommerce, LiteSpeed Cache, Rank Math SEO

---

## 📄 License

This portfolio website is created for personal use. All content, including case studies and design, belongs to Muhammad Ghufran Naseer.

**Usage Rights:**
- ✅ You may reference the code structure and design patterns for learning
- ❌ You may not claim credit for the original work
- ❌ You may not reuse the personal profile, redacted project screenshots, or private details without permission.

For inquiries, contact: **me.ghufrannaseer@gmail.com**

---

## 📚 Additional Resources

- [Lucide Icons Documentation](https://lucide.dev/)
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Fonts](https://fonts.google.com/)

---

## 🤝 Support & Feedback

Have questions or feedback about the portfolio?
- Open an issue on GitHub
- Send an email to `me.ghufrannaseer@gmail.com`
- Use the live chat widget available on the website

---

**Last Updated**: December 2026  
**Status**: Actively Maintained  
**Version**: 2.0.0
