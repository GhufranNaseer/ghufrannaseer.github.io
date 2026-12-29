import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  AUTHOR_NAME,
  AUTHOR_SHORT,
  BLOG_DIR,
  ROOT_DIR,
  SITE_URL,
  ensureDir,
  escapeHtml,
  escapeXml,
  estimateReadingTime,
  formatDisplayDate,
  formatShortDate,
  readPosts,
} from './lib/utils.mjs';

function resolveAbsoluteImageUrl(coverImage) {
  if (!coverImage) return `${SITE_URL}/favicon.png`;
  if (/^https?:\/\//i.test(coverImage)) return coverImage;
  const clean = coverImage.replace(/^\/+/, '');
  return `${SITE_URL}/${clean}`;
}

function resolveRelativeAsset(coverImage, basePath) {
  if (!coverImage) return `${basePath}favicon.png`;
  if (/^https?:\/\//i.test(coverImage)) return coverImage;
  return `${basePath}${coverImage.replace(/^\/+/, '')}`;
}

function renderHeader(basePath) {
  return `    <header class="header">
        <div class="header-container">
            <div class="header-content">
                <div class="logo" data-testid="header-logo">
                    <a href="/" class="logo-link">
                        <span class="logo-mark" aria-hidden="true">MG</span>
                        <span class="logo-text">${AUTHOR_SHORT}</span>
                    </a>
                </div>
                <nav class="nav-desktop" aria-label="Primary">
                    <a href="/#services">Services &amp; Pricing</a>
                    <a href="/#about">Capabilities</a>
                    <a href="/#projects">Case Studies</a>
                    <a href="${basePath}blog/">Articles</a>
                    <a href="/#testimonials">How I Work</a>
                    <a href="/#contact">Contact</a>
                </nav>
                <div class="header-actions">
                    <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle theme">
                        <i data-lucide="sun" class="sun-icon"></i>
                        <i data-lucide="moon" class="moon-icon"></i>
                    </button>
                    <a href="/#contact" class="btn-primary header-cta" style="text-decoration:none;">
                        Discuss Project
                    </a>
                    <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle navigation menu">
                        <i data-lucide="menu" class="menu-icon"></i>
                        <i data-lucide="x" class="close-icon"></i>
                    </button>
                </div>
            </div>
            <div class="mobile-menu" id="mobile-menu">
                <nav class="mobile-nav" aria-label="Mobile">
                    <a href="/#services">Services &amp; Pricing</a>
                    <a href="/#about">Capabilities</a>
                    <a href="/#projects">Case Studies</a>
                    <a href="${basePath}blog/">Articles</a>
                    <a href="/#testimonials">How I Work</a>
                    <a href="/#contact">Contact</a>
                    <div class="mobile-theme-toggle">
                        <span class="mobile-theme-label">Theme</span>
                        <button type="button" class="theme-toggle" id="mobile-theme-toggle" aria-label="Toggle theme">
                            <i data-lucide="sun" class="sun-icon"></i>
                            <i data-lucide="moon" class="moon-icon"></i>
                        </button>
                    </div>
                    <a href="/#contact" class="btn-primary mobile-cta" style="text-decoration:none;">
                        Discuss Your Project
                    </a>
                </nav>
            </div>
        </div>
    </header>`;
}

function renderFooter(basePath) {
  const year = new Date().getFullYear();
  return `    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="footer-name">${AUTHOR_NAME}</div>
                    <p class="footer-tagline">Laravel Developer | Custom Business Systems, CRM &amp; API Integrations</p>
                    <p class="footer-description">Building and customizing reliable Laravel business platforms, registration portals, and API integrations.</p>
                </div>
                <div class="footer-links">
                    <h4 class="footer-links-title">Quick Links</h4>
                    <div class="footer-links-list">
                        <a href="/#services">Services &amp; Pricing</a>
                        <a href="/#about">Capabilities</a>
                        <a href="/#projects">Case Studies</a>
                        <a href="${basePath}blog/">Articles</a>
                        <a href="/#contact">Contact</a>
                    </div>
                </div>
                <div class="footer-connect">
                    <h4 class="footer-connect-title">Connect</h4>
                    <div class="footer-connect-list">
                        <a href="mailto:me.ghufrannaseer@gmail.com">
                            <i data-lucide="mail"></i>
                            Email
                        </a>
                        <a href="https://wa.me/923218283392?text=Hi%20Muhammad%2C%20I%20read%20your%20article%20and%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">
                            <i data-lucide="message-circle"></i>
                            WhatsApp
                        </a>
                        <a href="https://www.linkedin.com/in/ghufran-naseer/" target="_blank" rel="noopener noreferrer">
                            <i data-lucide="linkedin"></i>
                            LinkedIn
                        </a>
                        <a href="https://github.com/GhufranNaseer" target="_blank" rel="noopener noreferrer">
                            <i data-lucide="github"></i>
                            GitHub
                        </a>
                        <a href="https://drive.google.com/file/d/1WB3pzAW-gBEmJHYLA5R-wG2PmJs7jXRH/view" target="_blank" rel="noopener noreferrer" class="footer-profile-btn">
                            <i data-lucide="download"></i>
                            Download Profile
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; ${year} ${AUTHOR_NAME}. All rights reserved.</p>
            </div>
        </div>
    </footer>`;
}

function renderPageScript() {
  return `    <script>
        (function () {
            const ANALYTICS_CONFIG = {
                CLOUDFLARE_TOKEN: '',
                GA4_MEASUREMENT_ID: ''
            };

            if (ANALYTICS_CONFIG.CLOUDFLARE_TOKEN) {
                const cf = document.createElement('script');
                cf.defer = true;
                cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
                cf.setAttribute('data-cf-beacon', JSON.stringify({ token: ANALYTICS_CONFIG.CLOUDFLARE_TOKEN }));
                document.head.appendChild(cf);
            }

            if (ANALYTICS_CONFIG.GA4_MEASUREMENT_ID) {
                const ga = document.createElement('script');
                ga.async = true;
                ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALYTICS_CONFIG.GA4_MEASUREMENT_ID);
                document.head.appendChild(ga);
                window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', ANALYTICS_CONFIG.GA4_MEASUREMENT_ID, { anonymize_ip: true });
            }

            const savedTheme = localStorage.getItem('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            document.body.className = savedTheme + '-theme';

            document.querySelectorAll('.theme-toggle').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const isDark = document.body.classList.contains('dark-theme');
                    const next = isDark ? 'light' : 'dark';
                    document.body.className = next + '-theme';
                    localStorage.setItem('theme', next);
                });
            });

            if (window.matchMedia) {
                const mq = matchMedia('(prefers-color-scheme: dark)');
                const followOsTheme = function (e) {
                    if (!localStorage.getItem('theme')) {
                        document.body.className = (e.matches ? 'dark' : 'light') + '-theme';
                    }
                };
                if (mq.addEventListener) mq.addEventListener('change', followOsTheme);
                else if (mq.addListener) mq.addListener(followOsTheme);
            }

            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileBtn && mobileMenu) {
                mobileBtn.addEventListener('click', function () {
                    mobileMenu.classList.toggle('active');
                    mobileBtn.classList.toggle('active');
                });
                mobileMenu.querySelectorAll('a').forEach(function (link) {
                    link.addEventListener('click', function () {
                        mobileMenu.classList.remove('active');
                        mobileBtn.classList.remove('active');
                    });
                });
            }

            const copyBtn = document.getElementById('copy-link-btn');
            if (copyBtn) {
                copyBtn.addEventListener('click', function () {
                    navigator.clipboard.writeText(window.location.href).then(function () {
                        const label = copyBtn.querySelector('.copy-label');
                        if (label) {
                            const prev = label.textContent;
                            label.textContent = 'Copied!';
                            setTimeout(function () { label.textContent = prev; }, 2000);
                        }
                    });
                });
            }

            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        })();
    </script>
    <script type="text/javascript">
        var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
        (function () {
            var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
            s1.async = true;
            s1.src = 'https://embed.tawk.to/68d839db5028ac194d1f8a3c/1j66a4168';
            s1.charset = 'UTF-8';
            s1.setAttribute('crossorigin', '*');
            s0.parentNode.insertBefore(s1, s0);
        })();
    </script>`;
}

function truncateWordSafe(text = '', maxLen = 158) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-]+$/, '') + '...';
}

function renderPostPage(post, prevPost, nextPost) {
  const basePath = '../../';
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}/`;
  const imageUrl = resolveAbsoluteImageUrl(post.coverImage);
  const relativeImage = resolveRelativeAsset(post.coverImage, basePath);
  const readingTime = post.readingTime || estimateReadingTime(post.contentHtml || '');
  const publishedIso = new Date(post.publishedAt || post.createdAt || Date.now()).toISOString();
  const displayDate = formatDisplayDate(publishedIso);
  const tags = Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : [post.category || 'Engineering'];
  const metaDescription = truncateWordSafe(post.seo?.metaDescription || post.excerpt || post.title, 158);
  const keywords = (post.seo?.keywords && post.seo.keywords.length > 0 ? post.seo.keywords : tags).join(', ');
  const author = post.author || AUTHOR_NAME;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: post.title,
        description: metaDescription,
        image: [imageUrl],
        datePublished: publishedIso,
        dateModified: publishedIso,
        articleSection: post.category || 'Software Engineering',
        keywords,
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: AUTHOR_NAME,
          url: `${SITE_URL}/`,
          sameAs: [
            'https://github.com/GhufranNaseer',
            'https://www.linkedin.com/in/ghufran-naseer/',
          ],
        },
        publisher: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: AUTHOR_NAME,
          url: `${SITE_URL}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
        ],
      },
    ],
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);
  const tagsHtml = tags
    .map((t) => `<span class="blog-tag-chip">#${escapeHtml(t)}</span>`)
    .join('');

  const articleTagsMeta = tags
    .map((t) => `    <meta property="article:tag" content="${escapeHtml(t)}">`)
    .join('\n');

  const navCardsHtml = [
    prevPost
      ? `<a href="../${prevPost.slug}/" class="blog-nav-card">
            <span class="blog-nav-dir"><i data-lucide="arrow-left"></i> Newer Article</span>
            <span class="blog-nav-title">${escapeHtml(prevPost.title)}</span>
         </a>`
      : '<div></div>',
    nextPost
      ? `<a href="../${nextPost.slug}/" class="blog-nav-card blog-nav-card-right">
            <span class="blog-nav-dir">Older Article <i data-lucide="arrow-right"></i></span>
            <span class="blog-nav-title">${escapeHtml(nextPost.title)}</span>
         </a>`
      : '<div></div>',
  ].join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-X2R6EY9P1B"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-X2R6EY9P1B');
    </script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(
      `${post.title} | ${AUTHOR_NAME}`.length <= 65
        ? `${post.title} | ${AUTHOR_NAME}`
        : post.title
    )}</title>
    <meta name="description" content="${escapeHtml(metaDescription)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <meta name="author" content="${escapeHtml(author)}">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="icon" type="image/png" sizes="32x32" href="${basePath}favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="512x512" href="${basePath}favicon.png">
    <link rel="shortcut icon" type="image/png" href="${basePath}favicon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="${basePath}apple-touch-icon.png">

    <!-- Open Graph / LinkedIn / Meta -->
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="${AUTHOR_NAME}">
    <meta property="og:title" content="${escapeHtml(post.title)}">
    <meta property="og:description" content="${escapeHtml(metaDescription)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${imageUrl}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escapeHtml(post.title)}">
    <meta property="article:published_time" content="${publishedIso}">
    <meta property="article:author" content="${escapeHtml(author)}">
    <meta property="article:section" content="${escapeHtml(post.category || 'Engineering')}">
${articleTagsMeta}

    <!-- Twitter / X Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(post.title)}">
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}">
    <meta name="twitter:image" content="${imageUrl}">

    <!-- Fonts & Icons -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script defer src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.js"></script>
    <link rel="stylesheet" href="${basePath}styles.css">

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 4)}
    </script>
</head>
<body class="light-theme">
    <script>(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.body.className=t+'-theme';}catch(e){}})();</script>
${renderHeader(basePath)}

    <main class="blog-article-main">
        <article class="blog-article-container" itemscope itemtype="https://schema.org/BlogPosting">
            <nav class="blog-breadcrumb" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <a href="${basePath}blog/">Articles</a>
                <span>/</span>
                <span>${escapeHtml(post.category || 'Engineering')}</span>
            </nav>

            <header class="blog-article-header">
                <div class="blog-article-meta">
                    <span class="blog-category-badge">${escapeHtml(post.category || 'Engineering')}</span>
                    <span class="blog-meta-item">
                        <i data-lucide="calendar"></i>
                        <time datetime="${publishedIso}" itemprop="datePublished">${escapeHtml(displayDate)}</time>
                    </span>
                    <span class="blog-meta-item">
                        <i data-lucide="clock"></i>
                        <span>${escapeHtml(readingTime)}</span>
                    </span>
                    <span class="blog-meta-item" itemprop="author" itemscope itemtype="https://schema.org/Person">
                        <i data-lucide="user"></i>
                        <span itemprop="name">${escapeHtml(author)}</span>
                    </span>
                </div>

                <h1 class="blog-article-title" itemprop="headline">${escapeHtml(post.title)}</h1>
                <p class="blog-article-subtitle" itemprop="description">${escapeHtml(post.excerpt || metaDescription)}</p>

                <div class="blog-share-bar">
                    <span class="blog-share-label">Share:</span>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="blog-share-btn" aria-label="Share on LinkedIn">
                        <i data-lucide="linkedin"></i> LinkedIn
                    </a>
                    <a href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" rel="noopener noreferrer" class="blog-share-btn" aria-label="Share on X">
                        <i data-lucide="share-2"></i> X / Twitter
                    </a>
                    <button type="button" id="copy-link-btn" class="blog-share-btn">
                        <i data-lucide="link"></i> <span class="copy-label">Copy Link</span>
                    </button>
                </div>

                <figure class="blog-cover-figure">
                    <img src="${escapeHtml(relativeImage)}" alt="${escapeHtml(post.title)}" class="blog-cover-img" width="1200" height="630" itemprop="image">
                </figure>
            </header>

            <div class="blog-prose" itemprop="articleBody">
${post.contentHtml}
            </div>

            <div class="blog-tags-footer">
                ${tagsHtml}
            </div>

            <aside class="blog-cta-box">
                <h2 class="blog-cta-title">Need a Custom Laravel System, CRM, or API Integration?</h2>
                <p class="blog-cta-desc">I help businesses replace spreadsheets, customize management platforms, and connect payment or workflow APIs reliably, with starting scopes from $500.</p>
                <div class="blog-cta-actions">
                    <a href="/#contact" class="btn-primary" style="text-decoration:none;">
                        Discuss Your Project
                    </a>
                    <a href="https://wa.me/923218283392?text=Hi%20Muhammad%2C%20I%20read%20your%20article%20and%20would%20like%20to%20discuss%20a%20Laravel%20or%20business%20system%20project." target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none;">
                        Message on WhatsApp
                    </a>
                </div>
            </aside>

            <aside class="blog-author-box">
                <div class="blog-author-avatar">MG</div>
                <div class="blog-author-info">
                    <div class="blog-author-name">${AUTHOR_NAME}</div>
                    <p class="blog-author-bio">Laravel Developer specializing in custom business management systems, CRM/PMS/EMS platforms, registration portals, and API integrations.</p>
                    <div class="blog-author-links">
                        <a href="/#projects">Case Studies</a>
                        <a href="https://github.com/GhufranNaseer" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://www.linkedin.com/in/ghufran-naseer/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="/#contact">Discuss Project</a>
                    </div>
                </div>
            </aside>

            <nav class="blog-prev-next" aria-label="Article navigation">
                ${navCardsHtml}
            </nav>

            <div class="blog-back-row">
                <a href="${basePath}blog/" class="btn-outline" style="text-decoration:none;">
                    <i data-lucide="arrow-left"></i> All Articles
                </a>
                <a href="/#blogs" class="btn-primary" style="text-decoration:none;">
                    Back to Portfolio
                </a>
            </div>
        </article>
    </main>

${renderFooter(basePath)}
${renderPageScript()}
</body>
</html>
`;
}

function renderArchivePage(posts) {
  const basePath = '../';
  const canonicalUrl = `${SITE_URL}/blog/`;
  const categories = [...new Set(posts.map((p) => p.category || 'Engineering'))];
  const latestImage = posts[0] ? resolveAbsoluteImageUrl(posts[0].coverImage) : `${SITE_URL}/favicon.png`;

  const filterButtons = [
    `<button type="button" class="blog-filter-btn active" data-category="all">All (${posts.length})</button>`,
    ...categories.map(
      (cat) => `<button type="button" class="blog-filter-btn" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
    ),
  ].join('\n');

  const cardsHtml = posts
    .map((post) => {
      const relImg = resolveRelativeAsset(post.coverImage, basePath);
      const dateLabel = formatShortDate(post.publishedAt || post.createdAt);
      const readingTime = post.readingTime || estimateReadingTime(post.contentHtml || '');
      return `
                <article class="card project-card blog-archive-card" data-category="${escapeHtml(post.category || 'Engineering')}" data-title="${escapeHtml((post.title + ' ' + (post.excerpt || '')).toLowerCase())}">
                    <a href="./${post.slug}/" class="project-image-container" style="display:block;">
                        <img class="project-image" src="${escapeHtml(relImg)}" alt="${escapeHtml(post.title)}" width="1200" height="630" loading="lazy">
                    </a>
                    <div class="project-content">
                        <div class="project-category">${escapeHtml(post.category || 'Engineering')}</div>
                        <h2 class="project-title" style="font-size:1.15rem;">
                            <a href="./${post.slug}/" style="color:inherit;text-decoration:none;">${escapeHtml(post.title)}</a>
                        </h2>
                        <p class="project-description">${escapeHtml(post.excerpt || '')}</p>
                        <div class="project-tech" style="margin-top:auto;">
                            <span class="tech-tag" style="display:inline-flex;align-items:center;gap:4px;">
                                <i data-lucide="calendar" style="width:13px;height:13px;"></i> ${escapeHtml(dateLabel)}
                            </span>
                            <span class="tech-tag" style="display:inline-flex;align-items:center;gap:4px;">
                                <i data-lucide="clock" style="width:13px;height:13px;"></i> ${escapeHtml(readingTime)}
                            </span>
                        </div>
                        <a href="./${post.slug}/" class="project-view-button" style="text-decoration:none;margin-top:0.75rem;">
                            Read Article <i data-lucide="arrow-right"></i>
                        </a>
                    </div>
                </article>`;
    })
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Business Software & Laravel Articles | ${AUTHOR_NAME}`,
    description: 'Practical engineering insights on Custom Laravel Systems, CRM & Workflow Automation, API Integrations, and WordPress/WooCommerce Performance.',
    url: canonicalUrl,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: `${SITE_URL}/`,
    },
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-X2R6EY9P1B"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-X2R6EY9P1B');
    </script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Business Software &amp; Laravel Articles | ${AUTHOR_NAME}</title>
    <meta name="description" content="Practical insights on Custom Laravel Business Applications, CRM/PMS Systems, API &amp; Payment Integrations, and WordPress/WooCommerce by Muhammad Ghufran Naseer.">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="icon" type="image/png" sizes="32x32" href="${basePath}favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="512x512" href="${basePath}favicon.png">
    <link rel="shortcut icon" type="image/png" href="${basePath}favicon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="${basePath}apple-touch-icon.png">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${AUTHOR_NAME}">
    <meta property="og:title" content="Business Software &amp; Laravel Articles | ${AUTHOR_NAME}">
    <meta property="og:description" content="Practical insights on Custom Laravel Business Applications, CRM/PMS Systems, API Integrations, and WordPress/WooCommerce.">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${latestImage}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Business Software &amp; Laravel Articles | ${AUTHOR_NAME}">
    <meta name="twitter:image" content="${latestImage}">

    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script defer src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.js"></script>
    <link rel="stylesheet" href="${basePath}styles.css">

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 4)}
    </script>
</head>
<body class="light-theme">
    <script>(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.body.className=t+'-theme';}catch(e){}})();</script>
${renderHeader(basePath)}

    <main class="blog-archive-main">
        <div class="container">
            <div class="section-header" style="margin-bottom:2rem;">
                <h1 class="section-title" style="font-size:2.5rem;">Business Software &amp; Laravel Articles</h1>
                <p class="section-description">
                    Practical guides on Custom Laravel Business Applications, CRM &amp; Workflow Systems, Payment &amp; API Integrations, and WordPress/WooCommerce Reliability.
                </p>
            </div>

            <div class="blog-archive-controls">
                <div class="blog-filter-group" id="blog-filter-group">
                    ${filterButtons}
                </div>
                <div class="blog-search-wrap">
                    <i data-lucide="search" class="blog-search-icon"></i>
                    <input type="search" id="blog-search-input" class="blog-search-input" placeholder="Search articles...">
                </div>
            </div>

            <div class="projects-grid" id="blog-archive-grid">
                ${cardsHtml}
            </div>
        </div>
    </main>

${renderFooter(basePath)}
${renderPageScript()}
    <script>
        (function () {
            const buttons = document.querySelectorAll('.blog-filter-btn');
            const searchInput = document.getElementById('blog-search-input');
            const cards = document.querySelectorAll('.blog-archive-card');
            let activeCat = 'all';

            function applyFilters() {
                const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
                cards.forEach(function (card) {
                    const cat = card.getAttribute('data-category');
                    const text = card.getAttribute('data-title') || '';
                    const matchesCat = activeCat === 'all' || cat === activeCat;
                    const matchesQuery = !q || text.includes(q);
                    card.style.display = matchesCat && matchesQuery ? 'flex' : 'none';
                });
            }

            buttons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    buttons.forEach(function (b) { b.classList.remove('active'); });
                    btn.classList.add('active');
                    activeCat = btn.getAttribute('data-category') || 'all';
                    applyFilters();
                });
            });

            if (searchInput) {
                searchInput.addEventListener('input', applyFilters);
            }
        })();
    </script>
</body>
</html>
`;
}

const STATIC_PAGES = [
  { path: '/studio/', file: 'studio/index.html' },
  { path: '/showcase/barber/', file: 'showcase/barber/index.html' },
  { path: '/showcase/brim/', file: 'showcase/brim/index.html' },
  { path: '/showcase/cleaning/', file: 'showcase/cleaning/index.html' },
  { path: '/showcase/coffee/', file: 'showcase/coffee/index.html' },
  { path: '/showcase/dental/', file: 'showcase/dental/index.html' },
  { path: '/showcase/gym/', file: 'showcase/gym/index.html' },
  { path: '/showcase/hvac/', file: 'showcase/hvac/index.html' },
  { path: '/showcase/kore/', file: 'showcase/kore/index.html' },
  { path: '/showcase/medspa/', file: 'showcase/medspa/index.html' },
  { path: '/showcase/nails/', file: 'showcase/nails/index.html' },
  { path: '/showcase/quellume/', file: 'showcase/quellume/index.html' },
  { path: '/showcase/spa/', file: 'showcase/spa/index.html' },
  { path: '/showcase/zeroknot/', file: 'showcase/zeroknot/index.html' },
];

function getGitLastMod(relFile, fallbackDate) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', relFile], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch (_) {}
  return fallbackDate;
}

function buildSitemapXml(posts) {
  const latestDate = posts[0]?.publishedAt
    ? new Date(posts[0].publishedAt).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  const homeLastMod = getGitLastMod('index.html', latestDate);

  const postUrls = posts
    .map((post) => {
      const lastmod = new Date(post.publishedAt || post.createdAt || Date.now()).toISOString().slice(0, 10);
      return `    <url>
        <loc>${escapeXml(`${SITE_URL}/blog/${post.slug}/`)}</loc>
        <lastmod>${lastmod}</lastmod>
    </url>`;
    })
    .join('\n');

  const staticUrls = STATIC_PAGES
    .map((page) => `    <url>
        <loc>${escapeXml(`${SITE_URL}${page.path}`)}</loc>
        <lastmod>${getGitLastMod(page.file, homeLastMod)}</lastmod>
    </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${SITE_URL}/</loc>
        <lastmod>${homeLastMod}</lastmod>
    </url>
    <url>
        <loc>${SITE_URL}/blog/</loc>
        <lastmod>${latestDate}</lastmod>
    </url>
${staticUrls}
${postUrls}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function updateHomepageBlogCards(posts) {
  const indexPath = path.join(ROOT_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) return;
  const startMarker = '<!-- BLOG_CARDS_START -->';
  const endMarker = '<!-- BLOG_CARDS_END -->';
  let html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes(startMarker) || !html.includes(endMarker)) return;

  const latest = posts.slice(0, 6);
  const cards = latest
    .map((post) => {
      const relImg = resolveRelativeAsset(post.coverImage, '');
      const dateLabel = formatShortDate(post.publishedAt || post.createdAt);
      const readingTime = post.readingTime || estimateReadingTime(post.contentHtml || '');
      return `
                            <article class="card blog-card">
                                <a href="blog/${escapeHtml(post.slug)}/" class="blog-card-link" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;height:100%;">
                                    <div class="blog-image-container">
                                        <img class="blog-image" src="${escapeHtml(relImg)}" alt="${escapeHtml(post.title)}" width="1200" height="630" loading="lazy">
                                    </div>
                                    <div class="blog-content">
                                        <div class="blog-meta">
                                            <span class="blog-category">${escapeHtml(post.category || 'Engineering')}</span>
                                            <span class="blog-date">${escapeHtml(dateLabel)} · ${escapeHtml(readingTime)}</span>
                                        </div>
                                        <h3 class="blog-title">${escapeHtml(post.title)}</h3>
                                        <p class="blog-excerpt">${escapeHtml(post.excerpt || '')}</p>
                                    </div>
                                </a>
                            </article>`;
    })
    .join('\n');

  const re = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
  html = html.replace(re, `${startMarker}\n${cards}\n                            ${endMarker}`);
  fs.writeFileSync(indexPath, html, 'utf8');
}

export function buildAllBlogPages() {
  const posts = readPosts();
  ensureDir(BLOG_DIR);

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const prevPost = i > 0 ? posts[i - 1] : null;
    const nextPost = i < posts.length - 1 ? posts[i + 1] : null;

    const postDir = path.join(BLOG_DIR, post.slug);
    ensureDir(postDir);
    const html = renderPostPage(post, prevPost, nextPost);
    fs.writeFileSync(path.join(postDir, 'index.html'), html, 'utf8');
  }

  fs.writeFileSync(path.join(BLOG_DIR, 'index.html'), renderArchivePage(posts), 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), buildSitemapXml(posts), 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), buildRobotsTxt(), 'utf8');
  updateHomepageBlogCards(posts);

  console.log(`Built ${posts.length} static blog pages, blog/index.html, sitemap.xml, and robots.txt.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  buildAllBlogPages();
}
