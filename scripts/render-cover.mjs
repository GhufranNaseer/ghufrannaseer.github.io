import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import {
  IMAGES_DIR,
  ensureDir,
  escapeHtml,
  findBrowserExecutable,
} from './lib/utils.mjs';

const ACCENT_PALETTE = {
  blue: {
    border: '#bfdbfe',
    bg: '#eff6ff',
    solid: '#1d4ed8',
    text: '#1e40af',
  },
  emerald: {
    border: '#a7f3d0',
    bg: '#ecfdf5',
    solid: '#059669',
    text: '#047857',
  },
  orange: {
    border: '#fed7aa',
    bg: '#fff7ed',
    solid: '#d97706',
    text: '#b45309',
  },
  violet: {
    border: '#ddd6fe',
    bg: '#f5f3ff',
    solid: '#6d28d9',
    text: '#5b21b6',
  },
};

function getIconSvg(name = 'layers', color = '#38bdf8') {
  const icons = {
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    alert: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  };
  return icons[name] || icons.layers;
}

/**
 * Strip potentially unsafe tags, event handlers, and external network URLs
 * so headless Chromium renders bespoke SVG diagrams deterministically offline.
 */
export function sanitizeSvgMarkup(rawSvg = '') {
  let svg = String(rawSvg || '').trim();
  const match = svg.match(/<svg[\s\S]*<\/svg>/i);
  if (!match) return '';
  svg = match[0];

  svg = svg
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:href|xlink:href|src)\s*=\s*("https?:\/\/[^"]*"|'https?:\/\/[^']*'|javascript:[^"'\s>]*)/gi, '')
    .replace(/url\(\s*['"]?https?:\/\/[^)]+\)/gi, 'none');

  // Ensure consistent responsive sizing inside our 1120x440 diagram stage
  svg = svg.replace(/<svg\b([^>]*)>/i, (_, attrs) => {
    let cleanAttrs = attrs
      .replace(/\bwidth\s*=\s*("[^"]*"|'[^']*')/gi, '')
      .replace(/\bheight\s*=\s*("[^"]*"|'[^']*')/gi, '')
      .replace(/\bstyle\s*=\s*("[^"]*"|'[^']*')/gi, '');
    if (!/\bviewBox\s*=/i.test(cleanAttrs)) {
      cleanAttrs += ' viewBox="0 0 1120 440"';
    }
    return `<svg${cleanAttrs} width="1120" height="440" style="display:block;width:100%;height:100%;max-width:1120px;max-height:440px;">`;
  });

  return svg;
}

/**
 * Brand-consistent wrapper around a topic-specific SVG technical diagram.
 */
function buildCustomSvgHtml(spec) {
  const isDark = spec.theme === 'dark';
  const svg = sanitizeSvgMarkup(spec.svgMarkup || '');
  if (!svg) return null;

  const palette = isDark
    ? {
        bg: '#090d16',
        bgGrid: 'rgba(148, 163, 184, 0.06)',
        surface: '#0f1625',
        border: 'rgba(148, 163, 184, 0.18)',
        ink: '#f8fafc',
        muted: '#94a3b8',
        pillBg: 'rgba(96, 165, 250, 0.14)',
        pillBorder: 'rgba(96, 165, 250, 0.32)',
        pillText: '#93c5fd',
        typeBg: 'rgba(148, 163, 184, 0.1)',
        typeText: '#cbd5e1',
      }
    : {
        bg: '#f8fafc',
        bgGrid: 'rgba(15, 23, 42, 0.05)',
        surface: '#ffffff',
        border: '#e2e8f0',
        ink: '#0f172a',
        muted: '#475569',
        pillBg: '#eff6ff',
        pillBorder: '#bfdbfe',
        pillText: '#1d4ed8',
        typeBg: '#f1f5f9',
        typeText: '#334155',
      };

  const category = escapeHtml(spec.category || 'Engineering');
  const visualLabel = escapeHtml(spec.visualTypeLabel || 'ARCHITECTURE');
  const title = escapeHtml(spec.title || 'Engineering Architecture');
  const subtitle = escapeHtml(spec.subtitle || '');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;width:1200px;height:630px;overflow:hidden;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background-color:${palette.bg};background-image:linear-gradient(to right,${palette.bgGrid} 1px,transparent 1px),linear-gradient(to bottom,${palette.bgGrid} 1px,transparent 1px);background-size:32px 32px;color:${palette.ink};box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;padding:24px 40px 20px;">
  <header style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;border-bottom:1px solid ${palette.border};padding-bottom:14px;">
    <div style="min-width:0;flex:1;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
        <span style="background:${palette.pillBg};border:1px solid ${palette.pillBorder};color:${palette.pillText};padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;">${category}</span>
        ${subtitle ? `<span style="font-size:13px;color:${palette.muted};font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${subtitle}</span>` : ''}
      </div>
      <h1 style="margin:0;font-size:26px;font-weight:800;line-height:1.18;letter-spacing:-0.025em;color:${palette.ink};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${title}</h1>
    </div>
    <div style="background:${palette.typeBg};border:1px solid ${palette.border};color:${palette.typeText};padding:5px 12px;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;flex-shrink:0;margin-top:4px;">
      ${visualLabel}
    </div>
  </header>

  <main style="width:1120px;height:440px;margin:12px auto;background:${palette.surface};border:1px solid ${palette.border};border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px -10px rgba(15,23,42,${isDark ? '0.6' : '0.08'});">
    ${svg}
  </main>

  <footer style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:${palette.muted};font-weight:600;padding-top:4px;">
    <span>Muhammad Ghufran Naseer &middot; Engineering Notes</span>
    <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">ghufrannaseer.github.io</span>
  </footer>
</body>
</html>`;
}

function buildArchitectureHtml(spec) {
  const badgeLeft = escapeHtml(spec.badgeLeft || 'SYSTEM ARCHITECTURE • GUIDE');
  const badgeRight = escapeHtml(spec.badgeRight || 'PRODUCTION READY');
  const titleParts = Array.isArray(spec.titleParts) && spec.titleParts.length > 0
    ? spec.titleParts
    : [{ text: spec.headline || spec.title || 'Engineering Architecture', accent: 'blue' }];

  const titleHtml = titleParts
    .map((part) => {
      if (part.accent === 'muted') {
        return `<span style="color:#64748b;font-weight:700;">${escapeHtml(part.text)}</span>`;
      }
      const color = ACCENT_PALETTE[part.accent]?.solid || '#0f172a';
      return `<span style="color:${color};">${escapeHtml(part.text)}</span>`;
    })
    .join(' ');

  const columns = (spec.columns || []).slice(0, 3);
  const accentOrder = ['blue', 'emerald', 'orange'];

  const columnsHtml = columns
    .map((col, idx) => {
      const pal = ACCENT_PALETTE[col.accent] || ACCENT_PALETTE[accentOrder[idx % accentOrder.length]];
      const nodes = (col.nodes || []).slice(0, 3);
      const nodesHtml = nodes
        .map(
          (node) => `
          <div style="background:#ffffff;border:1.5px solid ${pal.border};border-radius:12px;overflow:hidden;box-shadow:0 2px 6px rgba(15,23,42,0.04);">
            <div style="background:${pal.solid};color:#ffffff;padding:5px 12px;display:flex;align-items:center;justify-content:space-between;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:600;">
              <span>${escapeHtml(node.label || 'node')}</span>
              <span style="width:9px;height:9px;border-radius:999px;background:#4ade80;display:inline-block;"></span>
            </div>
            <div style="padding:11px 14px;display:flex;align-items:center;gap:12px;">
              <div style="width:26px;height:26px;border-radius:8px;background:${pal.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                ${getIconSvg('layers', pal.solid)}
              </div>
              <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13.5px;color:#1e293b;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${escapeHtml(node.spec || '')}
              </div>
            </div>
          </div>`
        )
        .join('');

      return `
        <div style="flex:1;background:${pal.bg};border:1.5px solid ${pal.border};border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="width:5px;height:24px;border-radius:4px;background:${pal.solid};display:inline-block;"></span>
              <span style="font-size:19px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;">${escapeHtml(col.title || '')}</span>
            </div>
            <span style="background:#ffffff;border:1px solid ${pal.border};color:${pal.text};padding:4px 10px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;white-space:nowrap;">
              ${escapeHtml(col.tag || '')}
            </span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;flex:1;">
            ${nodesHtml}
          </div>
          <div style="border-top:1px solid ${pal.border};padding-top:10px;margin-top:2px;">
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:4px;">${escapeHtml(col.summary || '')}</div>
            <div style="display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:0.04em;">
              <span style="color:#64748b;text-transform:uppercase;">USE FOR</span>
              <span style="color:${pal.text};text-transform:uppercase;">${escapeHtml(col.useFor || '')}</span>
            </div>
          </div>
        </div>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;width:1200px;height:630px;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background-color:#f8fafc;background-image:radial-gradient(#cbd5e1 1px,transparent 1px);background-size:18px 18px;box-sizing:border-box;display:flex;flex-direction:column;padding:28px 36px 22px;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
    <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:999px;padding:6px 16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:600;color:#334155;letter-spacing:0.04em;">
      ${badgeLeft}
    </div>
    <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:700;color:#0f172a;">
      ${badgeRight}
    </div>
  </div>
  <h1 style="margin:0 0 12px 0;font-size:34px;font-weight:800;line-height:1.15;letter-spacing:-0.025em;">
    ${titleHtml}
  </h1>
  <div style="height:3px;width:100%;background:#e2e8f0;border-radius:999px;margin-bottom:18px;overflow:hidden;">
    <div style="width:92px;height:100%;background:#2563eb;border-radius:999px;"></div>
  </div>
  <div style="display:flex;gap:18px;flex:1;min-height:0;">
    ${columnsHtml}
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:11px;color:#64748b;font-weight:600;">
    <span>Muhammad Ghufran Naseer • Engineering Deep Dive</span>
    <span>ghufrannaseer.github.io</span>
  </div>
</body>
</html>`;
}

function buildInfographicHtml(spec) {
  const eyebrow = escapeHtml(spec.eyebrow || spec.category || 'ENGINEERING DEEP DIVE');
  const headline = escapeHtml(spec.headline || spec.title || 'Production Engineering');
  const highlight = escapeHtml(spec.highlightWord || '');
  const formattedHeadline = highlight && headline.includes(highlight)
    ? headline.replace(highlight, `<span style="color:#60a5fa;">${highlight}</span>`)
    : headline;

  const subtitle = escapeHtml(spec.subtitle || '');
  const highlights = (spec.highlights || []).slice(0, 3);
  const cardAccents = ['#60a5fa', '#34d399', '#f59e0b'];

  const cardsHtml = highlights
    .map((h, idx) => {
      const accent = cardAccents[idx % cardAccents.length];
      return `
        <div style="flex:1;background:rgba(15,23,42,0.8);border:1px solid rgba(148,163,184,0.18);border-radius:12px;padding:14px;">
          <div style="width:34px;height:34px;border-radius:9px;background:rgba(56,189,248,0.12);border:1px solid ${accent}44;display:flex;align-items:center;justify-content:center;margin-bottom:10px;">
            ${getIconSvg(h.icon || 'shield', accent)}
          </div>
          <div style="font-size:13.5px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${escapeHtml(h.title || '')}</div>
          <div style="font-size:11.5px;line-height:1.45;color:#94a3b8;">${escapeHtml(h.detail || '')}</div>
        </div>`;
    })
    .join('');

  const pillars = (spec.pillars || []).slice(0, 4);
  const pillarsHtml = pillars
    .map(
      (p) => `
      <div style="display:flex;align-items:center;gap:7px;background:rgba(30,41,59,0.7);border:1px solid rgba(148,163,184,0.16);border-radius:8px;padding:6px 11px;font-size:11.5px;color:#cbd5e1;font-weight:500;">
        <span style="width:6px;height:6px;border-radius:999px;background:#60a5fa;display:inline-block;"></span>
        ${escapeHtml(p)}
      </div>`
    )
    .join('');

  const panelLines = (spec.panelLines || []).slice(0, 5);
  const linesHtml = panelLines
    .map((line) => {
      const badgeColor = line.status === 'warn' ? '#f59e0b' : line.status === 'ok' ? '#34d399' : '#60a5fa';
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;background:rgba(15,23,42,0.85);border:1px solid rgba(148,163,184,0.14);border-radius:8px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;">
          <span style="color:#cbd5e1;">${escapeHtml(line.key || '')}</span>
          <span style="color:${badgeColor};font-weight:700;">${escapeHtml(line.value || '')}</span>
        </div>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;width:1200px;height:630px;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:linear-gradient(135deg,#090d16 0%,#0f172a 100%);color:#f8fafc;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;padding:40px 46px 28px;">
  <div style="display:flex;gap:36px;align-items:center;flex:1;">
    <div style="flex:1.25;display:flex;flex-direction:column;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
        <span style="width:24px;height:2px;background:#60a5fa;display:inline-block;"></span>
        <span style="font-size:12px;font-weight:700;letter-spacing:0.14em;color:#cbd5e1;text-transform:uppercase;">${eyebrow}</span>
      </div>
      <h1 style="margin:0 0 10px 0;font-size:38px;font-weight:800;line-height:1.12;letter-spacing:-0.025em;color:#ffffff;">
        ${formattedHeadline}
      </h1>
      <p style="margin:0 0 22px 0;font-size:16px;line-height:1.45;color:#cbd5e1;font-weight:400;">
        ${subtitle}
      </p>
      <div style="display:flex;gap:12px;margin-bottom:20px;">
        ${cardsHtml}
      </div>
      <div style="font-size:14.5px;line-height:1.5;color:#94a3b8;margin-bottom:18px;border-left:3px solid #60a5fa;padding-left:14px;">
        ${escapeHtml(spec.takeaway || '')}
        <strong style="color:#bfdbfe;">${escapeHtml(spec.takeawayHighlight || '')}</strong>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${pillarsHtml}
      </div>
    </div>

    <div style="flex:0.85;background:rgba(15,23,42,0.85);border:1px solid rgba(96,165,250,0.28);border-radius:18px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(148,163,184,0.16);padding-bottom:12px;">
        <span style="font-size:12px;color:#94a3b8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${escapeHtml(spec.panelTitle || 'runtime-check.sh')}</span>
        <span style="background:rgba(52,211,153,0.16);border:1px solid rgba(52,211,153,0.4);color:#34d399;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;">
          ${escapeHtml(spec.panelStatus || 'VERIFIED')}
        </span>
      </div>
      <div style="display:flex;align-items:center;gap:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.18);border-radius:12px;padding:12px 14px;">
        <div style="width:38px;height:38px;border-radius:10px;background:rgba(96,165,250,0.18);border:1px solid rgba(96,165,250,0.4);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${getIconSvg('server', '#93c5fd')}
        </div>
        <div>
          <div style="font-size:14px;font-weight:700;color:#f8fafc;">${escapeHtml(spec.panelTopic || 'Production State')}</div>
          <div style="font-size:11.5px;color:#94a3b8;">${escapeHtml(spec.panelSubtopic || 'Automated runtime verification')}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${linesHtml}
      </div>
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(148,163,184,0.14);padding-top:14px;font-size:11.5px;color:#64748b;letter-spacing:0.08em;text-transform:uppercase;font-weight:600;">
    <span>${escapeHtml(spec.footerTag || 'ARCHITECT  /  VERIFY  /  DEPLOY')}</span>
    <span style="text-transform:none;letter-spacing:0;color:#94a3b8;">ghufrannaseer.github.io</span>
  </div>
</body>
</html>`;
}

export async function encodeImageBufferToWebp(page, buffer, mimeType = 'image/png', quality = 0.86) {
  const dataUrl = `data:${mimeType};base64,${buffer.toString('base64')}`;
  const webpDataUrl = await page.evaluate(async ({ src, q }) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || 1200;
    canvas.height = img.naturalHeight || 630;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', q);
  }, { src: dataUrl, q: quality });

  const base64 = webpDataUrl.split(',')[1];
  return Buffer.from(base64, 'base64');
}

export async function launchCoverBrowser() {
  const executablePath = findBrowserExecutable();
  const launchOpts = {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  };
  if (executablePath) {
    launchOpts.executablePath = executablePath;
  }
  return chromium.launch(launchOpts);
}

function buildEditorialCodeHtml(spec) {
  const title = escapeHtml(spec.title || 'Engineering Deep Dive');
  const subtitle = escapeHtml(spec.subtitle || '');
  const category = escapeHtml(spec.category || 'LARAVEL & SYSTEMS');
  const badCode = escapeHtml(spec.badCode || "// Naive approach\n$val = env('APP_KEY');");
  const goodCode = escapeHtml(spec.goodCode || "// Production pattern\n$val = config('app.key');");
  const readTime = escapeHtml(spec.readTime || '5 min read');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; }
    body { width: 1200px; height: 630px; background: #FAF9F6; color: #0F172A; display: flex; flex-direction: column; justify-content: space-between; padding: 54px 64px; border: 1px solid #E2E8F0; }
    .top { display: flex; justify-content: space-between; align-items: center; }
    .tag { background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; padding: 8px 16px; border-radius: 999px; font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
    .brand { font-size: 15px; font-weight: 600; color: #64748B; }
    .main { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 44px; align-items: center; }
    h1 { font-size: 42px; line-height: 1.14; font-weight: 800; letter-spacing: -0.025em; margin-bottom: 16px; }
    .sub { font-size: 19px; line-height: 1.5; color: #475569; }
    .code-card { background: #0F172A; color: #E2E8F0; border-radius: 16px; padding: 26px 28px; box-shadow: 0 20px 40px rgba(15,23,42,0.12); font-family: "Fira Code", Consolas, monospace; font-size: 14px; line-height: 1.65; white-space: pre-wrap; }
    .dots { display: flex; gap: 8px; margin-bottom: 16px; }
    .dot { width: 11px; height: 11px; border-radius: 50%; }
    .r { background: #EF4444; } .y { background: #F59E0B; } .g { background: #10B981; }
    .bad { color: #FCA5A5; opacity: 0.85; margin-bottom: 14px; }
    .good { color: #6EE7B7; }
    .footer { display: flex; justify-content: space-between; font-size: 15px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 18px; }
  </style></head><body>
    <div class="top"><span class="tag">${category}</span><span class="brand">ghufrannaseer.github.io</span></div>
    <div class="main">
      <div><h1>${title}</h1><p class="sub">${subtitle}</p></div>
      <div class="code-card">
        <div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div>
        <div class="bad">${badCode}</div>
        <div class="good">${goodCode}</div>
      </div>
    </div>
    <div class="footer"><span>Muhammad Ghufran Naseer • Engineering Notes</span><span>${readTime}</span></div>
  </body></html>`;
}

function buildBlueprintComparisonHtml(spec) {
  const title = escapeHtml(spec.title || 'Production Architecture Pattern');
  const category = escapeHtml(spec.category || 'SYSTEM ARCHITECTURE');
  const badTitle = escapeHtml(spec.badTitle || 'Naive Approach');
  const goodTitle = escapeHtml(spec.goodTitle || 'Resilient Pattern');
  const badPoints = (spec.badPoints || ['Tightly coupled logic', 'Silent failure risk', 'Hard to scale']).slice(0, 3);
  const goodPoints = (spec.goodPoints || ['Decoupled boundaries', 'Idempotent retries', 'Observable & safe']).slice(0, 3);
  const readTime = escapeHtml(spec.readTime || '5 min read');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; }
    body { width: 1200px; height: 630px; background-color: #FFFFFF; background-image: linear-gradient(#F1F5F9 1px, transparent 1px), linear-gradient(90deg, #F1F5F9 1px, transparent 1px); background-size: 28px 28px; color: #0F172A; display: flex; flex-direction: column; justify-content: space-between; padding: 50px 64px; }
    .top { display: flex; justify-content: space-between; align-items: center; }
    .tag { background: #F5F3FF; color: #5B21B6; border: 1px solid #DDD6FE; padding: 8px 16px; border-radius: 999px; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
    .brand { font-size: 15px; font-weight: 600; color: #64748B; }
    h1 { font-size: 38px; line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; margin: 12px 0 24px; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
    .box { background: #FFFFFF; border-radius: 16px; padding: 26px 28px; border: 1.5px solid #E2E8F0; box-shadow: 0 8px 24px rgba(15,23,42,0.04); }
    .bad { border-top: 5px solid #EF4444; }
    .good { border-top: 5px solid #10B981; }
    .btitle { font-size: 18px; font-weight: 700; margin-bottom: 14px; }
    ul { list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 16px; color: #334155; line-height: 1.4; }
    .footer { display: flex; justify-content: space-between; font-size: 15px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 16px; }
  </style></head><body>
    <div class="top"><span class="tag">${category}</span><span class="brand">ghufrannaseer.github.io</span></div>
    <div>
      <h1>${title}</h1>
      <div class="cols">
        <div class="box bad"><div class="btitle" style="color:#B91C1C;">✕ ${badTitle}</div><ul>${badPoints.map(p => `<li>• ${escapeHtml(p)}</li>`).join('')}</ul></div>
        <div class="box good"><div class="btitle" style="color:#047857;">✓ ${goodTitle}</div><ul>${goodPoints.map(p => `<li>• ${escapeHtml(p)}</li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="footer"><span>Muhammad Ghufran Naseer • Engineering Notes</span><span>${readTime}</span></div>
  </body></html>`;
}

function buildBentoGridHtml(spec) {
  const title = escapeHtml(spec.title || 'Engineering Architecture Summary');
  const category = escapeHtml(spec.category || 'BUSINESS SYSTEMS');
  const tiles = (spec.tiles || [
    { label: '1. The Problem', text: 'Manual workflows and fragmented state.' },
    { label: '2. Core Pattern', text: 'Atomic transactions and idempotent retries.' },
    { label: '3. Key Stack', text: 'Laravel • MySQL • Queues • REST APIs.' },
    { label: '4. Outcome', text: 'Reliable, auditable production operations.' },
  ]).slice(0, 4);
  const readTime = escapeHtml(spec.readTime || '5 min read');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; }
    body { width: 1200px; height: 630px; background: #F8FAFC; color: #0F172A; display: flex; flex-direction: column; justify-content: space-between; padding: 48px 60px; }
    .top { display: flex; justify-content: space-between; align-items: center; }
    .tag { background: #FFF7ED; color: #B45309; border: 1px solid #FED7AA; padding: 7px 15px; border-radius: 999px; font-size: 14px; font-weight: 700; text-transform: uppercase; }
    .brand { font-size: 15px; color: #64748B; font-weight: 600; }
    h1 { font-size: 36px; font-weight: 800; letter-spacing: -0.02em; margin: 10px 0 22px; line-height: 1.15; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
    .tile { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; padding: 22px 24px; }
    .k { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #2563EB; margin-bottom: 6px; }
    .v { font-size: 17px; font-weight: 600; color: #1E293B; line-height: 1.4; }
    .footer { display: flex; justify-content: space-between; font-size: 14px; color: #64748B; }
  </style></head><body>
    <div class="top"><span class="tag">${category}</span><span class="brand">ghufrannaseer.github.io</span></div>
    <div>
      <h1>${title}</h1>
      <div class="grid">${tiles.map(t => `<div class="tile"><div class="k">${escapeHtml(t.label)}</div><div class="v">${escapeHtml(t.text)}</div></div>`).join('')}</div>
    </div>
    <div class="footer"><span>Muhammad Ghufran Naseer • Engineering Notes</span><span>${readTime}</span></div>
  </body></html>`;
}

function buildHtmlForSpec(coverSpec) {
  if (coverSpec?.layout === 'editorial-code') {
    return { html: buildEditorialCodeHtml(coverSpec), isCustomSvg: false };
  }
  if (coverSpec?.layout === 'blueprint-comparison') {
    return { html: buildBlueprintComparisonHtml(coverSpec), isCustomSvg: false };
  }
  if (coverSpec?.layout === 'bento-grid') {
    return { html: buildBentoGridHtml(coverSpec), isCustomSvg: false };
  }
  if (coverSpec?.svgMarkup) {
    const customHtml = buildCustomSvgHtml(coverSpec);
    if (customHtml) return { html: customHtml, isCustomSvg: true };
  }
  if (coverSpec?.style === 'architecture' && Array.isArray(coverSpec?.columns) && coverSpec.columns.length > 0) {
    return { html: buildArchitectureHtml(coverSpec), isCustomSvg: false };
  }
  return { html: buildInfographicHtml(coverSpec || {}), isCustomSvg: false };
}

export async function renderCoverImage(slug, coverSpec, options = {}) {
  const outDir = options.outputDir || IMAGES_DIR;
  ensureDir(outDir);
  const outputPath = path.join(outDir, `${slug}.webp`);

  const { html, isCustomSvg } = buildHtmlForSpec(coverSpec);

  const browser = await launchCoverBrowser();
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    await page.setContent(html, { waitUntil: 'load' });

    if (isCustomSvg) {
      const check = await page.evaluate(() => {
        const svg = document.querySelector('main svg');
        if (!svg) return { ok: false, reason: 'Missing <svg> inside stage' };
        const rect = svg.getBoundingClientRect();
        const shapes = svg.querySelectorAll('rect, circle, ellipse, path, line, polyline, polygon, text').length;
        const overflow = document.documentElement.scrollWidth > 1200 || document.documentElement.scrollHeight > 630;
        if (rect.width < 200 || rect.height < 100 || shapes < 4) {
          return { ok: false, reason: `Insufficient SVG content (${shapes} primitives)` };
        }
        if (overflow) {
          return { ok: false, reason: 'Document overflowed 1200x630 bounds' };
        }
        return { ok: true, shapes };
      });

      if (!check.ok) {
        console.warn(`Custom SVG cover check failed (${check.reason}); falling back to structured layout.`);
        const fallbackHtml = buildInfographicHtml(coverSpec?.fallbackSpec || {
          eyebrow: coverSpec?.category || 'ENGINEERING DEEP DIVE',
          headline: coverSpec?.title || 'Production Engineering',
          subtitle: coverSpec?.subtitle || '',
        });
        await page.setContent(fallbackHtml, { waitUntil: 'load' });
      }
    }

    const pngBuffer = await page.screenshot({ type: 'png' });
    if (options.tempPngPath) {
      fs.writeFileSync(options.tempPngPath, pngBuffer);
    }
    const webpBuffer = await encodeImageBufferToWebp(page, pngBuffer, 'image/png', 0.86);
    fs.writeFileSync(outputPath, webpBuffer);
    return options.outputDir ? outputPath : `blog/images/${slug}.webp`;
  } finally {
    await browser.close();
  }
}
