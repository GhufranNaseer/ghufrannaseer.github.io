// Application State
let state = {
  currentRole: 0,
  typedText: '',
  mobileMenuOpen: false,
  selectedProject: null,
  isModalOpen: false,
  activeProjectFilter: 'all'
};

// Analytics Configuration (Set real IDs via ANALYTICS_SETUP.md; never leave placeholder requests)
const ANALYTICS_CONFIG = {
  CLOUDFLARE_TOKEN: '',
  GA4_MEASUREMENT_ID: ''
};

// EmailJS Configuration (Preserved from verified setup)
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_53j7hqq',
  TEMPLATE_CONTACT_ID: 'template_x59a079',
  TEMPLATE_AUTOREPLY_ID: 'template_jiuuei9',
  PUBLIC_KEY: 'LWPy0M60E6P9nACN0'
};

// Hero Typewriter Focus Areas (Phase 2 Positioning)
const roles = [
  "Custom Laravel Applications",
  "CRM, PMS & EMS Platforms",
  "API & Payment Integrations",
  "Workflow & Registration Systems"
];

// 11 Real Projects (Confidentiality-hardened per Phase 4; contributions pending confirmation per Phase 3)
const projects = [
  {
    id: 1,
    filterGroup: "laravel",
    title: "Enterprise Vendor & Visitor Management System",
    category: "Laravel 12 · Access & Workflow System",
    serviceType: "Custom Business Management Systems",
    image: "assets/images/projects/vms/overview.webp",
    imageAlt: "Redacted sign-in interface of a custom Laravel 12 vendor and visitor management system",
    placeholderTitle: "Enterprise Vendor & Visitor Management System",
    placeholderSub: "Laravel 12 + Livewire 3.5 portal",
    foundation: "Custom Laravel 12 Application (PHP 8.3)",
    overview: "Centralized vendor and visitor management portal built on Laravel 12 and Livewire 3.5 with role-based access control, API authentication, PWA support, and automated spreadsheet reporting.",
    problem: "Manual vendor onboarding, access verification, and spreadsheet tracking across multiple stakeholders creates approval delays, inconsistent records, and security gaps.",
    implementation: "Architected using Laravel 12, PHP 8.3, and Livewire 3.5 with Vite bundling. Secured endpoints via Laravel Sanctum, Socialite login options, Spatie/Laratrust role permissions, Google reCAPTCHA, Cloudinary media storage, PhpSpreadsheet exports, and database-backed queues.",
    challenges: "Balancing multi-role permission boundaries with fast reactive Livewire UI updates, secure file uploads, and background queue reliability for report generation.",
    features: [
      "Role-based vendor & visitor access control (Spatie / Laratrust)",
      "Reactive interface with Livewire 3.5 & Progressive Web App (PWA) support",
      "Sanctum API tokens & Socialite authentication",
      "Spreadsheet import/export via PhpSpreadsheet",
      "Cloudinary asset handling, Google reCAPTCHA & queued background jobs"
    ],
    tech: [
      "Laravel 12",
      "PHP 8.3",
      "Livewire 3.5",
      "Laravel Sanctum",
      "Laravel Socialite",
      "Spatie / Laratrust",
      "Cloudinary",
      "Laravel PWA",
      "PhpSpreadsheet",
      "Google reCAPTCHA",
      "Vite",
      "Database Queues"
    ],
    contributionNote: "Detailed individual vs. team contribution for this project is tracked internally and pending final verification.",
    outcome: ""
  },
  {
    id: 2,
    filterGroup: "laravel",
    title: "International Exhibition Registration & Inquiry Portal",
    category: "Laravel 11 · Registration Platform",
    serviceType: "CRM, PMS and EMS Development",
    image: "assets/images/projects/exhibition-registration/overview.webp",
    imageAlt: "Redacted participation category selector and multi-field registration form built with Laravel 11",
    placeholderTitle: "Exhibition Registration & Inquiry Portal",
    placeholderSub: "Laravel 11 + Livewire Volt portal",
    foundation: "Custom Laravel 11 Application (PHP 8.3)",
    overview: "Multi-category registration and inquiry platform supporting tailored intake workflows for exhibitors, international delegates, institutional guests, and general visitors.",
    problem: "Large exhibitions receive inquiries across distinct participant types with different validation rules and follow-up requirements, which break down when handled via generic contact forms or email threads.",
    implementation: "Built with Laravel 11, PHP 8.3, Livewire 3, Livewire Volt, and Tailwind CSS 3. Includes Laravel Breeze authentication, Spatie Laravel Permission for administrative review roles, Maatwebsite Excel export pipelines, and database-backed sessions, cache, and queues.",
    challenges: "Structuring dynamic category-specific form validation and keeping high-volume registration exports responsive using database queues and Maatwebsite Excel.",
    features: [
      "Dynamic participation-type switching (Exhibitor, Foreign Delegate, Official Delegate, Visitor)",
      "Conditional validation & structured inquiry capture",
      "Role-gated admin review panel with Spatie Laravel Permission",
      "Structured Excel reporting via Maatwebsite Excel",
      "Database-backed sessions, cache, and queue processing"
    ],
    tech: [
      "Laravel 11",
      "PHP 8.3",
      "Livewire 3",
      "Livewire Volt",
      "Tailwind CSS 3",
      "Laravel Breeze",
      "Spatie Permission",
      "Maatwebsite Excel",
      "Axios",
      "Vite",
      "Database Queues"
    ],
    contributionNote: "Detailed individual vs. team contribution for this project is tracked internally and pending final verification.",
    outcome: ""
  },
  {
    id: 3,
    filterGroup: "laravel",
    title: "Enterprise Project & Operations Management Platform",
    category: "Laravel 10 · PMS & Workflow Extension",
    serviceType: "CRM, PMS and EMS Development",
    image: "assets/images/projects/operations-pms/overview.webp",
    imageAlt: "Redacted sign-in interface of an enterprise project management system customized on Laravel 10",
    placeholderTitle: "Enterprise Project & Operations Platform",
    placeholderSub: "Customized Laravel Worksuite platform",
    foundation: "Customized & Extended Laravel Worksuite Platform (PHP 8.2)",
    overview: "Customized internal project and operations management system extending Laravel Worksuite with real-time notifications, payment gateways, video/chat integrations, and error monitoring.",
    problem: "Growing operations teams outgrow disconnected task sheets and email chains, needing unified project tracking, client billing, team alerts, and reporting in one controlled environment.",
    implementation: "Configured, customized, and integrated on top of the Laravel 10 Worksuite foundation (PHP 8.2) rather than built from scratch. Integrated real-time broadcasting (Laravel Echo & Pusher), Twilio SMS, Slack, Telegram, OneSignal, Zoom, Google APIs, IMAP mail sync, Cloudinary, Frappe Charts, and Sentry monitoring.",
    challenges: "Maintaining upgrade-safe customizations inside a large existing Worksuite codebase while coordinating multiple external notification and payment webhooks.",
    features: [
      "Project, task, and team workflow customization on Laravel Worksuite",
      "Real-time updates via Laravel Echo & Pusher",
      "Multi-channel notifications (Twilio, Slack, Telegram, OneSignal, IMAP)",
      "Zoom, Google APIs, Cloudinary & payment gateway integrations",
      "Charting (Frappe Charts), PDF/Excel exports & Sentry error tracking"
    ],
    tech: [
      "Laravel 10",
      "PHP 8.2",
      "Worksuite Customization",
      "Laravel Echo & Pusher",
      "Bootstrap & Sass",
      "Frappe Charts",
      "Twilio & Slack",
      "Zoom & Google APIs",
      "Cloudinary",
      "OneSignal & Telegram",
      "IMAP",
      "Sentry"
    ],
    contributionNote: "Customized, configured, and extended existing Laravel Worksuite software; individual task breakdown is pending confirmation.",
    outcome: ""
  },
  {
    id: 4,
    filterGroup: "laravel",
    title: "Cortellect Business Management System",
    category: "Laravel 10 · Business Management",
    serviceType: "CRM, PMS and EMS Development",
    image: "assets/images/projects/cortellect-pms/overview.webp",
    imageAlt: "Cortellect Technology Business Management System login screen customized on Laravel 10 Worksuite",
    placeholderTitle: "Cortellect Business Management System",
    placeholderSub: "Customized Laravel 10 Worksuite platform (redacted dashboard screenshots pending).",
    foundation: "Customized & Extended Laravel Worksuite Platform (PHP 8.2)",
    overview: "Business operations and project management platform for Cortellect, adapting Laravel Worksuite for client management, scheduled workflows, payments, and team collaboration.",
    problem: "Centralizing client onboarding, task execution, invoicing, and multi-channel communication without relying on scattered third-party SaaS subscriptions.",
    implementation: "Configured and extended Laravel 10 Worksuite with social login packages, Laravel Scheduler automation, payment gateways, real-time Echo/Pusher events, Dropify/Cropper.js media workflows, Excel/PDF reporting, and Sentry observability.",
    challenges: "Configuring reliable scheduled tasks, IMAP email sync, and consistent UX across third-party communication integrations.",
    features: [
      "Worksuite-based client, project, and invoicing workflows",
      "Automated recurring tasks via Laravel Scheduler",
      "Social login integration & payment gateway support",
      "Real-time alerts via Echo, Pusher, Twilio, Slack & OneSignal",
      "Zoom, Google APIs, Cloudinary, Excel/PDF exports & Sentry"
    ],
    tech: [
      "Laravel 10",
      "PHP 8.2",
      "Worksuite Customization",
      "Laravel Scheduler",
      "Laravel Echo & Pusher",
      "Social Login",
      "Payment Gateways",
      "Twilio & Slack",
      "Zoom & Google APIs",
      "Cloudinary",
      "IMAP & Sentry",
      "Excel & PDF"
    ],
    contributionNote: "Owned Cortellect project built on customized Laravel Worksuite; exact role breakdown is documented in the internal review checklist.",
    outcome: ""
  },
  {
    id: 5,
    filterGroup: "laravel",
    title: "Energy Sector Business & Billing Management System",
    category: "Laravel 10 · Enterprise PMS & Billing",
    serviceType: "CRM, PMS and EMS Development",
    image: "assets/images/projects/energy-management/overview.webp",
    imageAlt: "Redacted product catalog and inventory management dashboard of an energy sector Laravel 10 Worksuite platform",
    placeholderTitle: "Energy Sector Business & Billing System",
    placeholderSub: "Anonymized Laravel 10 Worksuite extension (redacted screenshots pending).",
    foundation: "Customized & Extended Laravel Worksuite Platform (PHP 8.3)",
    overview: "Multi-gateway business operations and billing platform customizing Laravel 10 Worksuite for multi-timezone teams, accounting sync, and automated client communications.",
    problem: "Cross-region service operations require flexible payment collection, accounting synchronization, timezone-aware scheduling, and reliable invoice generation.",
    implementation: "Extended Laravel 10 Worksuite on PHP 8.3 with Laravel Cashier, Sanctum, Fortify, and Socialite; integrated Stripe, PayPal, Razorpay, Paystack, Mollie, Authorize.net, Square, and QuickBooks; plus DomPDF, Excel import/export, MSG91/Twilio SMS, Moment Timezone, and Sentry.",
    challenges: "Coordinating multiple regional payment providers, webhook verification, and accounting sync alongside timezone-sensitive operational schedules.",
    features: [
      "Multi-gateway billing (Stripe, PayPal, Razorpay, Paystack, Mollie, Authorize.net, Square)",
      "QuickBooks accounting integration & DomPDF invoicing",
      "Sanctum, Fortify & Socialite authentication layers",
      "Multi-timezone scheduling (Moment Timezone) & Laravel Scheduler",
      "Twilio, MSG91, Slack, Telegram, OneSignal, Zoom & Sentry"
    ],
    tech: [
      "Laravel 10",
      "PHP 8.3",
      "Worksuite Customization",
      "Laravel Cashier",
      "Sanctum & Fortify",
      "Stripe / PayPal / Square",
      "QuickBooks",
      "DomPDF & Excel",
      "Twilio & MSG91",
      "Slack & Zoom",
      "Moment Timezone",
      "Sentry"
    ],
    contributionNote: "Customized and extended existing Laravel Worksuite software; individual contribution details are pending confirmation.",
    outcome: ""
  },
  {
    id: 6,
    filterGroup: "wordpress",
    title: "National Sports League & Tournament Platform",
    category: "WordPress · Sports & Event Website",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/sports-league/overview.webp",
    imageAlt: "Redacted Team Module and Draft Pool admin interface of an anonymized sports league platform",
    placeholderTitle: "National Sports League Platform",
    placeholderSub: "Custom WordPress theme (unbranded component screenshots pending).",
    foundation: "WordPress with Custom League Theme",
    overview: "Dedicated sports league website presenting participating regional teams, league leadership, match schedules, media coverage, and registration announcements.",
    problem: "Providing fans, sponsors, and teams a fast, mobile-friendly hub for tournament updates, fixtures, and partner visibility under event traffic spikes.",
    implementation: "Built on WordPress using a custom-developed theme paired with LiteSpeed Cache for page caching and All-in-One WP Migration for deployment portability.",
    challenges: "Keeping media-heavy team, sponsor, and broadcast partner sections responsive and fast-loading across mobile networks.",
    features: [
      "Custom WordPress theme tailored to tournament branding",
      "Team rosters, fixtures, results & registration callouts",
      "Broadcast & media partner showcase grids",
      "Performance caching with LiteSpeed Cache"
    ],
    tech: ["WordPress", "Custom Theme", "LiteSpeed Cache", "All-in-One WP Migration"],
    contributionNote: "Confidential client project anonymized per NDA/search guidelines; individual contribution pending confirmation.",
    outcome: ""
  },
  {
    id: 7,
    filterGroup: "wordpress",
    title: "Agricultural & Livestock Exhibition Website",
    category: "WordPress · Event & Exhibition",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/agri-expo/overview.webp",
    imageAlt: "Redacted homepage hero and countdown interface of an agricultural exhibition WordPress site",
    placeholderTitle: "Agricultural Exhibition Website",
    placeholderSub: "Custom WordPress event theme (unbranded component screenshots pending).",
    foundation: "WordPress with Custom Event Theme",
    overview: "Public-facing trade exhibition website featuring an event countdown, visitor registration entry points, exhibitor space booking CTAs, and event gallery sections.",
    problem: "Converting prospective exhibitors and attendees online requires clear event dates, quick registration navigation, and search-engine visibility ahead of the exhibition.",
    implementation: "Developed on WordPress with a bespoke event theme, LiteSpeed Cache optimization, and Rank Math SEO configuration for structured event metadata.",
    challenges: "Delivering bold hero media and countdown timers while maintaining fast initial load performance.",
    features: [
      "Custom WordPress exhibition theme with live countdown",
      "Exhibitor space booking & visitor registration funnels",
      "Event gallery & editorial blog sections",
      "LiteSpeed Cache & Rank Math SEO setup"
    ],
    tech: ["WordPress", "Custom Event Theme", "LiteSpeed Cache", "Rank Math SEO"],
    contributionNote: "Confidential client project anonymized; individual contribution pending confirmation.",
    outcome: ""
  },
  {
    id: 8,
    filterGroup: "wordpress",
    title: "Engineering & Industrial Trade Fair Portal",
    category: "WordPress · Event & Exhibition",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/engineering-fair/overview.webp",
    imageAlt: "Redacted dark-mode homepage and countdown UI of an engineering trade fair WordPress portal",
    placeholderTitle: "Engineering & Industrial Trade Fair Portal",
    placeholderSub: "Custom WordPress fair theme (unbranded component screenshots pending).",
    foundation: "WordPress with Custom Trade Fair Theme",
    overview: "Industrial exhibition portal showcasing exhibitor profiles, visitor profiles, technical event schedules, and space reservation pathways.",
    problem: "Engineering and industrial exhibitors need clear technical sector categorization, venue timelines, and friction-free booth inquiry access.",
    implementation: "Built on WordPress with a custom dark-themed UI layout, Rank Math SEO optimization, and LiteSpeed Cache tuning.",
    challenges: "Maintaining high visual contrast and clean navigation hierarchy across multi-section exhibitor and media menus.",
    features: [
      "Custom dark-mode engineering fair WordPress theme",
      "Exhibitor & visitor profile navigation pathways",
      "Event countdown & inquiry form integration",
      "Rank Math SEO & LiteSpeed Cache performance tuning"
    ],
    tech: ["WordPress", "Custom Theme", "LiteSpeed Cache", "Rank Math SEO"],
    contributionNote: "Confidential client project anonymized; individual contribution pending confirmation.",
    outcome: ""
  },
  {
    id: 9,
    filterGroup: "wordpress",
    title: "Healthcare Exhibition & Conference Website",
    category: "WordPress · Healthcare Events",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/healthcare-expo/overview.webp",
    imageAlt: "Redacted homepage interface of a healthcare conference and exhibition WordPress website",
    placeholderTitle: "Healthcare Exhibition & Conference Site",
    placeholderSub: "Custom WordPress healthcare theme (unbranded screenshots pending).",
    foundation: "WordPress with Custom Conference Theme",
    overview: "Healthcare trade event and conference website built to drive exhibitor booth bookings, visitor app pass registrations, and conference session discovery.",
    problem: "Medical and clinical trade shows require clear conference tracks, credible visual presentation, and separate conversion paths for exhibitors vs. attendees.",
    implementation: "Implemented with a custom WordPress theme, LiteSpeed Cache, and Rank Math SEO to support organic discovery and fast mobile rendering.",
    challenges: "Balancing full-screen conference photography with accessible typography and clear primary CTAs.",
    features: [
      "Custom healthcare conference WordPress theme",
      "Dual CTA architecture for booth booking and visitor passes",
      "Conference, media & blog sections",
      "LiteSpeed Cache & Rank Math SEO integration"
    ],
    tech: ["WordPress", "Custom Theme", "LiteSpeed Cache", "Rank Math SEO"],
    contributionNote: "Confidential client project anonymized; individual contribution pending confirmation.",
    outcome: ""
  },
  {
    id: 10,
    filterGroup: "wordpress",
    title: "Corporate Event & Exhibition Agency Website",
    category: "WordPress · Corporate Website",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/corporate-website/overview.webp",
    imageAlt: "Redacted corporate WordPress website homepage with navigation and quote CTAs",
    placeholderTitle: "Corporate Event Agency Website",
    placeholderSub: "Custom WordPress corporate theme (unbranded component screenshots pending).",
    foundation: "WordPress with Custom Corporate Theme",
    overview: "Multi-service corporate website presenting international event capabilities, industry verticals, project showcases, insights, and direct quote/WhatsApp contact channels.",
    problem: "Large B2B service organizations need a structured corporate presence that routes prospective partners across industries, international projects, and quote inquiries.",
    implementation: "Built on WordPress with a custom corporate theme, site-wide search, multilingual switcher structure, LiteSpeed Cache, and Rank Math SEO.",
    challenges: "Organizing a large multi-department service catalog and international showcase without overwhelming top-level navigation.",
    features: [
      "Custom corporate WordPress theme with mega-navigation",
      "Services, industries, international projects & insights sections",
      "Header search & direct quote / WhatsApp lead capture",
      "LiteSpeed Cache & Rank Math SEO optimization"
    ],
    tech: ["WordPress", "Custom Theme", "LiteSpeed Cache", "Rank Math SEO"],
    contributionNote: "Confidential client project anonymized; individual contribution pending confirmation.",
    outcome: ""
  },
  {
    id: 11,
    filterGroup: "wordpress",
    title: "Mara Essences: Organic & Herbal WooCommerce Store",
    category: "WordPress · WooCommerce eCommerce",
    serviceType: "WordPress and WooCommerce Development",
    image: "assets/images/projects/mara-essences/overview.webp",
    imageAlt: "Mara Essences organic and herbal WooCommerce eCommerce storefront homepage",
    placeholderTitle: "Mara Essences WooCommerce Store",
    placeholderSub: "WooCommerce eCommerce storefront",
    foundation: "WordPress & WooCommerce Storefront (Herbelyn Theme)",
    overview: "Full WooCommerce eCommerce storefront for an organic and herbal wellness brand featuring product collections, cart drawer, promotional shipping bar, and analytics.",
    problem: "Launching a clean, trustworthy direct-to-consumer online storefront with smooth product discovery, fast page loads, and behavioral analytics.",
    implementation: "Configured WordPress and WooCommerce using the Herbelyn theme, LiteSpeed Cache for storefront performance, Rank Math SEO for product search visibility, Header Footer Code Manager, and Microsoft Clarity for anonymized UX heatmap insights.",
    challenges: "Keeping high-resolution product imagery responsive while preserving WooCommerce cart performance and clean mobile browsing.",
    features: [
      "WooCommerce product catalog, cart & checkout flow",
      "Herbelyn storefront customization & promotional top bar",
      "LiteSpeed Cache & Rank Math SEO setup",
      "Microsoft Clarity & Header Footer Code Manager integration"
    ],
    tech: [
      "WordPress",
      "WooCommerce",
      "Herbelyn Theme",
      "LiteSpeed Cache",
      "Rank Math SEO",
      "Microsoft Clarity",
      "Header Footer Code Manager"
    ],
    contributionNote: "Detailed individual contribution is tracked internally and pending confirmation.",
    outcome: ""
  }
];

// Primary Services (Phase 2 & Phase 7 Pricing Alignment — No Mobile Dev, WordPress Secondary)
const services = [
  {
    title: "Custom Business Management Systems",
    selectValue: "Custom Business Management Systems",
    icon: "layers",
    badge: "Primary",
    desc: "Tailored internal portals, vendor/visitor systems, and operational dashboards designed to replace spreadsheets and disconnected manual workflows.",
    features: [
      "Role-based access control & approval flows",
      "Database-backed queues & scheduled jobs",
      "Structured Excel / PDF reporting exports",
      "Clean, maintainable Laravel architecture"
    ],
    price: "From $1,200",
    scopeNote: "Starting price covers a scoped Phase-1 module or MVP; full multi-department platforms are custom quoted."
  },
  {
    title: "Laravel Application Development",
    selectValue: "Laravel Application Development",
    icon: "code",
    badge: "Primary",
    desc: "End-to-end web applications built with Laravel 10–12, PHP 8.2/8.3, Livewire, and relational databases for reliable day-to-day operations.",
    features: [
      "Laravel 10–12 & Livewire 3 reactive UIs",
      "Sanctum / Fortify / Socialite authentication",
      "MySQL & PostgreSQL schema design",
      "Registration & multi-step intake portals"
    ],
    price: "From $1,200",
    scopeNote: "Covers a defined MVP web application. Complex multi-tenant or enterprise builds receive a milestone quote."
  },
  {
    title: "CRM, PMS and EMS Development",
    selectValue: "CRM, PMS and EMS Development",
    icon: "database",
    badge: "Primary",
    desc: "Custom CRM pipelines or tailored, extended Laravel Worksuite PMS/EMS platforms configured around your billing, team, and client workflows.",
    features: [
      "Custom CRM intake & status pipelines",
      "Laravel Worksuite customization & extensions",
      "Invoicing, DomPDF & multi-gateway billing",
      "Real-time alerts via Echo, Pusher & Slack"
    ],
    price: "From $1,500",
    scopeNote: "CRM MVPs start at $1,500; PMS/EMS setups & Worksuite extensions start at $2,000. Custom quoted at scale."
  },
  {
    title: "API Development and Third-Party Integrations",
    selectValue: "API Development and Third-Party Integrations",
    icon: "plug",
    badge: "Primary",
    desc: "Reliable REST APIs and third-party integrations connecting your Laravel app to payment gateways, accounting tools, messaging, and cloud storage.",
    features: [
      "Stripe, PayPal, Square & regional gateways",
      "QuickBooks, Google APIs & Zoom sync",
      "Twilio SMS, Slack, Telegram & IMAP email",
      "Cloudinary media & AI/API workflow hooks"
    ],
    price: "From $500",
    scopeNote: "Starting price covers 1–2 scoped integrations or API endpoints (also available for AI API workflows)."
  },
  {
    title: "Existing Application Maintenance & Enhancements",
    selectValue: "Existing Application Maintenance and Feature Development",
    icon: "wrench",
    badge: "Primary",
    desc: "Targeted debugging, security patching, PHP/Laravel upgrades, queue fixes, and incremental feature additions for live production applications.",
    features: [
      "Bug diagnosis & Sentry error resolution",
      "Laravel & PHP version upgrades",
      "Performance & database query tuning",
      "New modules added without full rewrites"
    ],
    price: "From $500",
    scopeNote: "Ideal for an initial $500–$1,000 sprint covering diagnostics, bug fixes, or a focused feature upgrade."
  },
  {
    title: "WordPress and WooCommerce Development",
    selectValue: "WordPress and WooCommerce Development",
    icon: "globe",
    badge: "Secondary",
    desc: "Custom-themed business websites, event/exhibition portals, and WooCommerce online stores optimized with LiteSpeed Cache and Rank Math SEO.",
    features: [
      "Custom WordPress themes & WooCommerce",
      "Event portals & registration forms",
      "LiteSpeed Cache speed optimization",
      "Rank Math SEO & analytics setup"
    ],
    price: "From $500",
    scopeNote: "Secondary service. Starting price covers core setup; premium licenses, hosting, and copy are excluded."
  }
];

// Proven Production Capability Groups (Replaces arbitrary percentage bars)
const capabilityGroups = [
  {
    title: "Laravel & Backend Engineering",
    icon: "server",
    items: [
      "Laravel 10 / 11 / 12",
      "PHP 8.2 / 8.3",
      "Livewire 3 & Volt",
      "Sanctum, Fortify & Breeze",
      "Socialite OAuth",
      "Spatie Permissions",
      "Queues & Scheduler",
      "Worksuite Customization"
    ]
  },
  {
    title: "API, Payments & Communications",
    icon: "plug",
    items: [
      "REST APIs & Webhooks",
      "Stripe, PayPal & Cashier",
      "Square, Mollie & Razorpay",
      "QuickBooks Sync",
      "Twilio, MSG91 & OneSignal",
      "Slack, Telegram & Zoom",
      "Google APIs & IMAP",
      "Cloudinary"
    ]
  },
  {
    title: "Frontend, Reporting & Monitoring",
    icon: "layout",
    items: [
      "Blade & Tailwind CSS 3",
      "Bootstrap & Sass",
      "Vite & Laravel Mix",
      "JavaScript & Axios",
      "Laravel Echo & Pusher",
      "Frappe Charts",
      "Maatwebsite Excel & DomPDF",
      "Sentry & reCAPTCHA"
    ]
  },
  {
    title: "Databases, Caching & WordPress",
    icon: "database",
    items: [
      "MySQL & PostgreSQL",
      "Database Cache & Queues",
      "WordPress Custom Themes",
      "WooCommerce",
      "LiteSpeed Cache",
      "Rank Math SEO",
      "Microsoft Clarity",
      "Git & GitHub Actions"
    ]
  }
];

// Delivery Standards (Replaces fabricated/confidential testimonials)
const deliveryStandards = [
  {
    icon: "compass",
    title: "Clear Scope Before Code",
    subtitle: "Starting Prices & Milestone Estimates",
    text: "Every engagement begins with a written breakdown of what is included, what relies on existing tools (such as Laravel Worksuite or third-party APIs), and what belongs in future phases, preventing surprise bills or vague timelines."
  },
  {
    icon: "shield",
    title: "Confidentiality & NDA Respect",
    subtitle: "Anonymized Portfolio Showcase",
    text: "Client domains, logos, operational metrics, and internal data are never exposed publicly without authorization. Direct client references or private walkthroughs are shared only when permitted during active project discussions."
  },
  {
    icon: "git-branch",
    title: "Maintainable, Production-Ready Delivery",
    subtitle: "Built for Long-Term Ownership",
    text: "From role-based access control and queued exports to Sentry error tracking and clean database schemas, systems are structured so your internal team or future engineers can maintain them safely."
  }
];

// Utility Functions
function createElement(tag, className = '', content = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function createIcon(iconName, size = 20) {
  const icon = document.createElement('i');
  icon.setAttribute('data-lucide', iconName);
  icon.style.width = `${size}px`;
  icon.style.height = `${size}px`;
  return icon;
}

// Privacy-Respecting Analytics Hook (No placeholder tokens, no PII)
function initAnalytics() {
  if (ANALYTICS_CONFIG.CLOUDFLARE_TOKEN) {
    const cfScript = document.createElement('script');
    cfScript.defer = true;
    cfScript.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cfScript.setAttribute('data-cf-beacon', JSON.stringify({ token: ANALYTICS_CONFIG.CLOUDFLARE_TOKEN }));
    document.head.appendChild(cfScript);
  }

  if (ANALYTICS_CONFIG.GA4_MEASUREMENT_ID) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_CONFIG.GA4_MEASUREMENT_ID)}`;
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ANALYTICS_CONFIG.GA4_MEASUREMENT_ID, { anonymize_ip: true });
  }
}

function trackPortfolioEvent(eventName, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.body.className = `${savedTheme}-theme`;

  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', toggleTheme);
  });

  // Follow the OS theme live until the visitor picks one with the toggle
  if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const follow = (e) => { if (!localStorage.getItem('theme')) document.body.className = (e.matches ? 'dark' : 'light') + '-theme'; };
    if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
  }
}

function toggleTheme() {
  const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';

  document.body.className = `${newTheme}-theme`;
  localStorage.setItem('theme', newTheme);
}

// Mobile Menu Management
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!mobileMenuBtn || !mobileMenu) return;

  const mobileNavLinks = document.querySelectorAll('#mobile-menu a');
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.mobileMenuOpen) {
      closeMobileMenu();
      mobileMenuBtn.focus();
    }
  });
}

function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (!mobileMenu || !mobileMenuBtn) return;

  if (state.mobileMenuOpen) {
    mobileMenu.classList.add('active');
    mobileMenuBtn.classList.add('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  } else {
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
}

function closeMobileMenu() {
  state.mobileMenuOpen = false;
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (!mobileMenu || !mobileMenuBtn) return;

  mobileMenu.classList.remove('active');
  mobileMenuBtn.classList.remove('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

// Typewriter Effect
function initTypewriter() {
  const typewriterElement = document.getElementById('typewriter-text');
  if (!typewriterElement) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typewriterElement.textContent = roles[0];
    return;
  }

  function typewriterEffect() {
    const currentText = roles[state.currentRole];

    if (state.typedText.length < currentText.length) {
      state.typedText = currentText.slice(0, state.typedText.length + 1);
      typewriterElement.textContent = state.typedText;
      setTimeout(typewriterEffect, 85);
    } else {
      setTimeout(() => {
        state.typedText = '';
        state.currentRole = (state.currentRole + 1) % roles.length;
        typewriterElement.textContent = '';
        setTimeout(typewriterEffect, 90);
      }, 2200);
    }
  }

  typewriterEffect();
}

// Smooth Scrolling
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Intersection Observer for Reveal Animations
function initScrollAnimations() {
  const sections = document.querySelectorAll('.animate-section');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    sections.forEach(section => {
      section.style.opacity = '1';
      section.style.transform = 'none';
      section.classList.add('animate-on-scroll');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.classList.add('animate-on-scroll');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  sections.forEach(section => observer.observe(section));
}

// Services Section (Routes all CTAs to Contact Form with Preselected Project Type)
function renderServices() {
  const servicesGrid = document.getElementById('services-grid');
  if (!servicesGrid) return;
  servicesGrid.innerHTML = '';

  services.forEach((service, index) => {
    const serviceCard = createElement('div', 'card service-card');
    serviceCard.setAttribute('data-testid', `service-card-${index}`);

    const cardContent = createElement('div', 'card-content');

    const serviceHeader = createElement('div', 'service-header');
    const serviceIcon = createElement('div', 'service-icon');
    serviceIcon.appendChild(createIcon(service.icon, 28));

    const titleWrap = document.createElement('div');
    const serviceTitle = createElement('h3', 'service-title', service.title);
    serviceTitle.setAttribute('data-testid', `service-title-${index}`);
    titleWrap.appendChild(serviceTitle);
    if (service.badge === 'Secondary') {
      const badge = createElement('span', 'service-badge-muted', 'Secondary Service');
      titleWrap.appendChild(badge);
    }

    serviceHeader.appendChild(serviceIcon);
    serviceHeader.appendChild(titleWrap);

    const serviceDescription = createElement('p', 'service-description', service.desc);
    serviceDescription.setAttribute('data-testid', `service-description-${index}`);

    const serviceFeatures = createElement('ul', 'service-features');
    service.features.forEach((feature, idx) => {
      const li = createElement('li');
      li.setAttribute('data-testid', `service-feature-${index}-${idx}`);
      li.appendChild(createIcon('check-circle', 16));
      li.appendChild(document.createTextNode(feature));
      serviceFeatures.appendChild(li);
    });

    const scopeNote = createElement('p', 'service-scope-note', service.scopeNote);

    const serviceFooter = createElement('div', 'service-footer');
    const servicePrice = createElement('div', 'service-price', service.price);
    servicePrice.setAttribute('data-testid', `service-price-${index}`);
    const serviceQuoteTag = createElement('div', 'service-timeline', 'Custom scope quote');
    serviceQuoteTag.setAttribute('data-testid', `service-timeline-${index}`);

    serviceFooter.appendChild(servicePrice);
    serviceFooter.appendChild(serviceQuoteTag);

    const serviceButton = createElement('button', 'btn-primary', 'Get Started');
    serviceButton.type = 'button';
    serviceButton.setAttribute('data-testid', `service-button-${index}`);
    serviceButton.addEventListener('click', () => {
      trackPortfolioEvent('service_cta_click', {
        service_name: service.title,
        starting_price: service.price
      });
      handleOpenContactForm(service.selectValue);
    });

    cardContent.appendChild(serviceHeader);
    cardContent.appendChild(serviceDescription);
    cardContent.appendChild(serviceFeatures);
    cardContent.appendChild(scopeNote);
    cardContent.appendChild(serviceFooter);
    cardContent.appendChild(serviceButton);

    serviceCard.appendChild(cardContent);
    servicesGrid.appendChild(serviceCard);
  });
}

// Technical Capabilities Section
function renderCapabilities() {
  const skillsGrid = document.getElementById('skills-grid');
  if (!skillsGrid) return;
  skillsGrid.innerHTML = '';

  capabilityGroups.forEach((group, index) => {
    const card = createElement('div', 'capability-card');
    card.setAttribute('data-testid', `skill-${index}`);

    const header = createElement('div', 'capability-card-header');
    const iconBox = createElement('div', 'service-icon');
    iconBox.appendChild(createIcon(group.icon, 22));
    const title = createElement('h3', 'service-title', group.title);
    title.setAttribute('data-testid', `skill-name-${index}`);

    header.appendChild(iconBox);
    header.appendChild(title);

    const tags = createElement('div', 'capability-tags');
    group.items.forEach((item) => {
      tags.appendChild(createElement('span', 'capability-tag', item));
    });

    card.appendChild(header);
    card.appendChild(tags);
    skillsGrid.appendChild(card);
  });
}

// Projects / Case Studies Section
function initProjectFilters() {
  const filterGroup = document.getElementById('projects-filter-group');
  if (!filterGroup) return;

  const buttons = filterGroup.querySelectorAll('.project-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.activeProjectFilter = btn.getAttribute('data-filter') || 'all';
      renderProjects();
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });
  });
}

function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;
  projectsGrid.innerHTML = '';

  const filtered = state.activeProjectFilter === 'all'
    ? projects
    : projects.filter(p => p.filterGroup === state.activeProjectFilter);

  filtered.forEach(project => {
    const projectCard = createElement('article', 'card project-card');
    projectCard.setAttribute('data-testid', `project-card-${project.id}`);

    projectCard.addEventListener('click', () => openProjectModal(project));

    const imageContainer = createElement('div', 'project-image-container');
    if (project.image) {
      const projectImage = createElement('img', 'project-image');
      projectImage.src = project.image;
      projectImage.alt = project.imageAlt;
      projectImage.loading = project.id <= 3 ? 'eager' : 'lazy';
      projectImage.width = 1200;
      projectImage.height = 750;
      projectImage.setAttribute('data-testid', `project-image-${project.id}`);
      imageContainer.appendChild(projectImage);
    } else {
      const placeholder = createElement('div', 'project-placeholder');
      placeholder.appendChild(createIcon('shield-check', 28));
      placeholder.appendChild(createElement('div', 'project-placeholder-title', project.placeholderTitle || project.title));
      placeholder.appendChild(createElement('p', 'project-placeholder-sub', project.placeholderSub || 'Screenshot pending capture or client redaction.'));
      imageContainer.appendChild(placeholder);
    }

    const projectCategory = createElement('div', 'project-category', project.category);
    projectCategory.setAttribute('data-testid', `project-category-${project.id}`);
    imageContainer.appendChild(projectCategory);

    const projectContent = createElement('div', 'project-content');

    const projectTitle = createElement('h3', 'project-title', project.title);
    projectTitle.setAttribute('data-testid', `project-title-${project.id}`);

    const projectDescription = createElement('p', 'project-description', project.overview);
    projectDescription.setAttribute('data-testid', `project-description-${project.id}`);

    const projectTech = createElement('div', 'project-tech');
    project.tech.slice(0, 5).forEach((tech, idx) => {
      const techTag = createElement('span', 'tech-tag', tech);
      techTag.setAttribute('data-testid', `project-tech-${project.id}-${idx}`);
      projectTech.appendChild(techTag);
    });
    if (project.tech.length > 5) {
      projectTech.appendChild(createElement('span', 'tech-tag', `+${project.tech.length - 5} more`));
    }

    const viewButton = createElement('button', 'project-view-button');
    viewButton.type = 'button';
    viewButton.setAttribute('data-testid', `project-view-button-${project.id}`);
    viewButton.setAttribute('aria-label', `View case study details for ${project.title}`);
    viewButton.addEventListener('click', (e) => {
      e.stopPropagation();
      openProjectModal(project);
    });
    viewButton.appendChild(document.createTextNode('View Case Study'));
    viewButton.appendChild(createIcon('arrow-right', 16));

    projectContent.appendChild(projectTitle);
    projectContent.appendChild(projectDescription);
    projectContent.appendChild(projectTech);
    projectContent.appendChild(viewButton);

    projectCard.appendChild(imageContainer);
    projectCard.appendChild(projectContent);

    projectsGrid.appendChild(projectCard);
  });
}

// Delivery Standards Section (Replaces unverified/confidential testimonials)
function renderDeliveryStandards() {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;
  container.innerHTML = '';

  deliveryStandards.forEach((item, index) => {
    const card = createElement('div', 'card testimonial-card');
    card.setAttribute('data-testid', `testimonial-${index}`);

    const cardContent = createElement('div', 'card-content');

    const iconWrap = createElement('div', 'service-icon');
    iconWrap.style.marginBottom = '1rem';
    iconWrap.appendChild(createIcon(item.icon, 22));

    const text = createElement('p', 'testimonial-text', item.text);
    text.setAttribute('data-testid', `testimonial-text-${index}`);

    const author = createElement('div', 'testimonial-author');
    const title = createElement('h3', 'testimonial-name', item.title);
    title.setAttribute('data-testid', `testimonial-name-${index}`);
    const subtitle = createElement('p', 'testimonial-role', item.subtitle);
    subtitle.setAttribute('data-testid', `testimonial-role-${index}`);

    author.appendChild(title);
    author.appendChild(subtitle);

    cardContent.appendChild(iconWrap);
    cardContent.appendChild(text);
    cardContent.appendChild(author);

    card.appendChild(cardContent);
    container.appendChild(card);
  });
}

// Case Study Modal
let lastFocusedBeforeModal = null;

function openProjectModal(project) {
  lastFocusedBeforeModal = document.activeElement;
  state.selectedProject = project;
  state.isModalOpen = true;

  trackPortfolioEvent('case_study_open', {
    project_title: project.title,
    project_category: project.category
  });

  const modal = document.getElementById('project-modal');
  const modalCategory = document.querySelector('.modal-project-category');
  const modalTitle = document.querySelector('.modal-project-title');
  const modalImage = document.getElementById('modal-project-image');
  const modalPlaceholder = document.getElementById('modal-placeholder');
  const modalPlaceholderTitle = document.getElementById('modal-placeholder-title');
  const modalPlaceholderSub = document.getElementById('modal-placeholder-sub');
  const modalDescription = document.querySelector('.modal-project-description');
  const modalProblem = document.getElementById('modal-project-problem');
  const modalImplementation = document.getElementById('modal-project-implementation');
  const modalChallengesWrap = document.getElementById('modal-challenges-wrap');
  const modalChallenges = document.getElementById('modal-project-challenges');
  const modalFeaturesList = document.querySelector('.modal-features-list');
  const modalTechList = document.querySelector('.modal-tech-list');
  const modalFoundation = document.getElementById('modal-foundation-text');
  const modalContribution = document.getElementById('modal-contribution-text');
  const modalOutcomeCard = document.getElementById('modal-outcome-card');
  const modalOutcomeText = document.getElementById('modal-outcome-text');

  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;

  if (project.image) {
    modalImage.style.display = 'block';
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    if (modalPlaceholder) modalPlaceholder.style.display = 'none';
  } else {
    modalImage.style.display = 'none';
    modalImage.removeAttribute('src');
    modalImage.alt = '';
    if (modalPlaceholder) {
      modalPlaceholder.style.display = 'flex';
      modalPlaceholderTitle.textContent = project.placeholderTitle || project.title;
      modalPlaceholderSub.textContent = project.placeholderSub || 'Redacted screenshots are pending capture.';
    }
  }

  modalDescription.textContent = project.overview;
  if (modalProblem) modalProblem.textContent = project.problem;
  if (modalImplementation) modalImplementation.textContent = project.implementation;

  if (modalChallengesWrap && modalChallenges) {
    if (project.challenges) {
      modalChallengesWrap.style.display = 'block';
      modalChallenges.textContent = project.challenges;
    } else {
      modalChallengesWrap.style.display = 'none';
    }
  }

  modalFeaturesList.innerHTML = '';
  project.features.forEach((feature, idx) => {
    const li = createElement('li');
    li.setAttribute('data-testid', `modal-feature-${idx}`);
    li.appendChild(createIcon('check-circle', 16));
    li.appendChild(document.createTextNode(feature));
    modalFeaturesList.appendChild(li);
  });

  modalTechList.innerHTML = '';
  project.tech.forEach((tech, idx) => {
    const techTag = createElement('span', 'modal-tech-tag', tech);
    techTag.setAttribute('data-testid', `modal-tech-${idx}`);
    modalTechList.appendChild(techTag);
  });

  if (modalFoundation) modalFoundation.textContent = project.foundation;
  if (modalContribution) modalContribution.textContent = project.contributionNote;

  if (modalOutcomeCard && modalOutcomeText) {
    if (project.outcome) {
      modalOutcomeCard.style.display = 'block';
      modalOutcomeText.textContent = project.outcome;
    } else {
      modalOutcomeCard.style.display = 'none';
    }
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) {
    requestAnimationFrame(() => closeBtn.focus());
  }
}

function closeProjectModal() {
  state.selectedProject = null;
  state.isModalOpen = false;

  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';

  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const discussBtn = document.getElementById('modal-discuss-btn');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', closeProjectModal);

  if (discussBtn) {
    discussBtn.addEventListener('click', () => {
      const service = state.selectedProject?.serviceType || '';
      closeProjectModal();
      handleOpenContactForm(service);
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isModalOpen) {
      closeProjectModal();
    }
  });
}

// Contact Form Validation & EmailJS Submission
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function showFormStatus(formStatus, type, htmlOrText, isHtml = false) {
  formStatus.className = `form-status ${type}`;
  if (isHtml) {
    formStatus.innerHTML = htmlOrText;
  } else {
    formStatus.textContent = htmlOrText;
  }
}

function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formStatus = document.getElementById('form-status');
  if (!contactForm || !submitBtn || !formStatus) return;

  if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY) {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    // Honeypot check (bots filling hidden website_url field are silently blocked)
    const honeypot = String(formData.get('website_url') || '').trim();
    if (honeypot) {
      return;
    }

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const company = String(formData.get('company') || '').trim() || 'Not specified';
    const projectType = String(formData.get('project_type') || '').trim();
    const budget = String(formData.get('budget') || '').trim();
    const timeline = String(formData.get('timeline') || '').trim();
    const rawMessage = String(formData.get('message') || '').trim();

    // Client-side validation
    if (name.length < 2) {
      showFormStatus(formStatus, 'error', 'Please enter your full name.');
      document.getElementById('name')?.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showFormStatus(formStatus, 'error', 'Please enter a valid business email address.');
      document.getElementById('email')?.focus();
      return;
    }
    if (!projectType) {
      showFormStatus(formStatus, 'error', 'Please select a project type.');
      document.getElementById('project_type')?.focus();
      return;
    }
    if (!budget) {
      showFormStatus(formStatus, 'error', 'Please select an estimated budget range.');
      document.getElementById('budget')?.focus();
      return;
    }
    if (!timeline) {
      showFormStatus(formStatus, 'error', 'Please select your expected timeline.');
      document.getElementById('timeline')?.focus();
      return;
    }
    if (rawMessage.length < 15) {
      showFormStatus(formStatus, 'error', 'Please share a brief description of your project (at least 15 characters).');
      document.getElementById('message')?.focus();
      return;
    }

    if (typeof emailjs === 'undefined') {
      const mailtoLink = `mailto:me.ghufrannaseer@gmail.com?subject=${encodeURIComponent(`[${projectType}] Inquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\nProject Type: ${projectType}\nBudget: ${budget}\nTimeline: ${timeline}\n\nDescription:\n${rawMessage}`)}`;
      showFormStatus(
        formStatus,
        'warning',
        `<div>Email delivery script could not load in your browser. Please send your inquiry directly via email or WhatsApp:</div>
         <div style="margin-top: 8px; display: flex; gap: 16px; flex-wrap: wrap;">
           <a href="${mailtoLink}" style="color: var(--primary); text-decoration: underline;">Send via Email App</a>
           <a href="https://wa.me/923218283392" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">Message on WhatsApp (+92 321 8283392)</a>
         </div>`,
        true
      );
      trackPortfolioEvent('contact_form_submit', { status: 'emailjs_unavailable', project_type: projectType, budget });
      return;
    }

    const time = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const subject = `[${projectType}] ${budget} - Inquiry from ${name}`;
    const compiledMessage = [
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      `Expected Timeline: ${timeline}`,
      `Company / Business: ${company}`,
      '',
      'Project Description:',
      rawMessage
    ].join('\n');

    const templateParams = {
      name,
      email,
      company,
      project_type: projectType,
      budget,
      timeline,
      project_description: rawMessage,
      user_name: name,
      user_email: email,
      from_name: name,
      from_email: email,
      reply_to: email,
      subject,
      message: compiledMessage,
      time
    };

    // Show loading state
    submitBtn.classList.add('loading');
    const btnText = submitBtn.querySelector('.btn-text');
    const loadingSpinner = submitBtn.querySelector('.loading-spinner');
    if (btnText) btnText.style.opacity = '0';
    if (loadingSpinner) loadingSpinner.style.display = 'block';
    submitBtn.disabled = true;

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_CONTACT_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (EMAILJS_CONFIG.TEMPLATE_AUTOREPLY_ID) {
        try {
          await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_AUTOREPLY_ID,
            templateParams,
            EMAILJS_CONFIG.PUBLIC_KEY
          );
        } catch (autoReplyError) {
          console.warn('EmailJS Auto-Reply Error:', autoReplyError);
        }
      }

      showFormStatus(
        formStatus,
        'success',
        'Thank you, your project inquiry has been sent. I will review your requirements and reply within 24 hours.'
      );
      trackPortfolioEvent('contact_form_submit', {
        status: 'success',
        project_type: projectType,
        budget
      });
      contactForm.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);

      const mailtoLink = `mailto:me.ghufrannaseer@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${compiledMessage}`)}`;
      showFormStatus(
        formStatus,
        'warning',
        `<div>We could not confirm automated email delivery right now. Please reach out directly so your inquiry is not missed:</div>
         <div style="margin-top: 10px; display: flex; gap: 16px; flex-wrap: wrap;">
           <a href="${mailtoLink}" style="color: var(--primary); text-decoration: underline;">Send via Email App</a>
           <a href="https://wa.me/923218283392" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">Message on WhatsApp (+92 321 8283392)</a>
         </div>`,
        true
      );
      trackPortfolioEvent('contact_form_submit', {
        status: 'error',
        project_type: projectType,
        budget
      });
    } finally {
      submitBtn.classList.remove('loading');
      if (btnText) btnText.style.opacity = '1';
      if (loadingSpinner) loadingSpinner.style.display = 'none';
      submitBtn.disabled = false;
    }
  });
}

// Consistent Contact Routing (Preselects service in form when triggered from Services or Modal)
function handleOpenContactForm(preselectedService = '') {
  const contactSection = document.getElementById('contact');
  if (!contactSection) return;

  const projectTypeSelect = document.getElementById('project_type');
  if (projectTypeSelect && typeof preselectedService === 'string' && preselectedService) {
    const matchingOption = Array.from(projectTypeSelect.options).find(opt => opt.value === preselectedService);
    if (matchingOption) {
      projectTypeSelect.value = preselectedService;
    }
  }

  contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const focusTarget = () => {
    const nameInput = document.getElementById('name');
    if (nameInput) {
      requestAnimationFrame(() => {
        nameInput.focus({ preventScroll: true });
      });
    }
  };

  setTimeout(focusTarget, 550);
}

// Event Listeners
function initEventListeners() {
  const getQuoteBtn = document.getElementById('get-quote-btn');
  const mobileGetQuoteBtn = document.getElementById('mobile-get-quote-btn');
  const startProjectBtn = document.getElementById('start-project-btn');
  const viewCaseStudiesBtn = document.getElementById('view-case-studies-btn');
  const pricingQuoteBtn = document.getElementById('pricing-quote-btn');

  if (getQuoteBtn) getQuoteBtn.addEventListener('click', () => handleOpenContactForm());
  if (mobileGetQuoteBtn) {
    mobileGetQuoteBtn.addEventListener('click', () => {
      closeMobileMenu();
      handleOpenContactForm();
    });
  }
  if (startProjectBtn) startProjectBtn.addEventListener('click', () => handleOpenContactForm());
  if (pricingQuoteBtn) pricingQuoteBtn.addEventListener('click', () => handleOpenContactForm());
  if (viewCaseStudiesBtn) {
    viewCaseStudiesBtn.addEventListener('click', () => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Track WhatsApp & Email CTA clicks cleanly
  ['whatsapp-direct-link-pk', 'whatsapp-cta-btn', 'footer-whatsapp-pk-link'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        trackPortfolioEvent('whatsapp_cta_click', { location: id });
      });
    }
  });

  ['direct-email-link', 'footer-email-link'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        trackPortfolioEvent('email_cta_click', { location: id });
      });
    }
  });

  const profileLink = document.getElementById('footer-profile-link');
  if (profileLink) {
    profileLink.addEventListener('click', () => {
      trackPortfolioEvent('download_profile_click', { location: 'footer' });
    });
  }
}

// Automated Blog Carousel Loader (Preserves data/posts.json pipeline)
function initBlogCarousel() {
  const blogsGrid = document.querySelector(".blogs-grid");
  if (!blogsGrid) return;

  function renderBlogSkeletons() {
    blogsGrid.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      blogsGrid.innerHTML += `
        <div class="card project-card">
          <div class="skeleton-image skeleton"></div>
          <div class="project-content">
            <div class="skeleton-title skeleton"></div>
            <div class="skeleton-text skeleton"></div>
            <div class="skeleton-text skeleton short"></div>
            <div class="skeleton-category skeleton"></div>
            <div class="skeleton-footer">
              <div class="skeleton-btn skeleton"></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  renderBlogSkeletons();

  fetch("data/posts.json")
    .then(response => response.json())
    .then(data => {
      if (data && data.posts && data.posts.length > 0) {
        blogsGrid.innerHTML = "";

        data.posts.forEach(post => {
          blogsGrid.innerHTML += `
            <div class="card project-card">
              <div class="project-image-container">
                <img class="project-image" src="${post.coverImage}" alt="Article cover: ${post.title}" loading="lazy">
              </div>
              <div class="project-content">
                <h3 class="project-title">${post.title}</h3>
                <p class="project-description">${post.excerpt}</p>
                <div class="project-category">${post.category || 'Blog'}</div>
                <div class="project-tech">
                  <span class="tech-tag">${post.readingTime || 'Blog Post'}</span>
                  <span class="tech-tag" style="display: flex; align-items: center; gap: 4px;">
                    <i data-lucide="calendar" style="width: 14px; height: 14px;"></i>
                    ${new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <a href="blog/${post.slug}/" class="project-view-button" style="text-decoration: none;">
                  Read Post <i data-lucide="arrow-right"></i>
                </a>
              </div>
            </div>
          `;
        });
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        const nextBtn = document.getElementById('blogs-next-btn');
        const prevBtn = document.getElementById('blogs-prev-btn');
        if (!nextBtn || !prevBtn) return;

        let currentSlide = 0;

        function updateCarousel() {
          const card = blogsGrid.querySelector('.project-card');
          if (!card) return;
          const visibleCards = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
          const maxSlide = Math.max(0, data.posts.length - visibleCards);

          if (currentSlide > maxSlide) currentSlide = maxSlide;
          if (currentSlide < 0) currentSlide = 0;

          prevBtn.disabled = currentSlide === 0;
          nextBtn.disabled = currentSlide >= maxSlide;

          const cardWidth = card.offsetWidth;
          const gap = parseFloat(getComputedStyle(blogsGrid).gap) || 32;
          blogsGrid.style.transform = `translateX(-${currentSlide * (cardWidth + gap)}px)`;
        }

        nextBtn.addEventListener('click', () => {
          currentSlide++;
          updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
          currentSlide--;
          updateCarousel();
        });

        window.addEventListener('resize', updateCarousel);

        const viewport = blogsGrid.closest('.carousel-viewport');
        if (viewport) {
          let touchStartX = 0;
          let touchStartY = 0;

          viewport.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
          }, { passive: true });

          viewport.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
              if (dx < 0) currentSlide++;
              else currentSlide--;
              updateCarousel();
            }
          }, { passive: true });
        }

        setTimeout(updateCarousel, 100);
      }
    })
    .catch(error => {
      console.error("Error fetching blog posts:", error);
    });
}

// Initialize Application
function initApp() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
    return;
  }

  initAnalytics();
  initTheme();
  initMobileMenu();
  initSmoothScrolling();
  initScrollAnimations();
  initProjectModal();
  initContactForm();
  initEventListeners();
  initProjectFilters();

  renderServices();
  renderCapabilities();
  renderProjects();
  renderDeliveryStandards();
  initBlogCarousel();

  initTypewriter();

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

initApp();
