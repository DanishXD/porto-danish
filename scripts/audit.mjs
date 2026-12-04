import { chromium } from 'playwright';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const base = 'http://localhost:3000';
const out = process.env.OUT_DIR ?? '.screenshots';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

// axe-core via CDN is blocked offline; do a manual contrast + structure audit instead.
const pages = await browser.newContext();
const page = await pages.newPage({ viewport: { width: 1440, height: 900 } });

for (const pathname of ['/', '/id']) {
  await page.goto(base + pathname, { waitUntil: 'networkidle' });

  const report = await page.evaluate(() => {
    const results = { contrastFailures: [], headingSkips: [], missingLabels: [], smallText: [] };
    const srgb = (v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const lum = ([r, g, b]) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
    const parse = (color) => {
      const m = color.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const parts = m[1].split(',').map((p) => parseFloat(p.trim()));
      return { rgb: parts.slice(0, 3), a: parts.length > 3 ? parts[3] : 1 };
    };
    const bgOf = (el) => {
      let node = el;
      while (node && node !== document.documentElement) {
        const style = getComputedStyle(node);
        const parsed = parse(style.backgroundColor);
        if (parsed && parsed.a > 0.5) return parsed.rgb;
        node = node.parentElement;
      }
      return [241, 241, 237];
    };

    const textNodes = [...document.querySelectorAll('p, h1, h2, h3, h4, a, li, span, dt, dd, td, th, button')]
      .filter((el) => el.textContent.trim().length > 0 && el.offsetParent !== null)
      .slice(0, 400);

    for (const el of textNodes) {
      const style = getComputedStyle(el);
      const fg = parse(style.color);
      if (!fg) continue;
      const bg = bgOf(el);
      const l1 = lum(fg.rgb);
      const l2 = lum(bg);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const px = parseFloat(style.fontSize);
      const bold = parseInt(style.fontWeight, 10) >= 600;
      const large = px >= 24 || (px >= 18.66 && bold);
      const min = large ? 3 : 4.5;
      if (ratio < min) {
        results.contrastFailures.push({
          text: el.textContent.trim().slice(0, 40),
          ratio: Math.round(ratio * 100) / 100,
          px,
          need: min,
        });
      }
      if (px < 12) {
        results.smallText.push({ text: el.textContent.trim().slice(0, 30), px });
      }
    }

    const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) =>
      parseInt(h.tagName[1], 10),
    );
    for (let i = 1; i < headings.length; i += 1) {
      if (headings[i] - headings[i - 1] > 1) {
        results.headingSkips.push(`h${headings[i - 1]} -> h${headings[i]} at index ${i}`);
      }
    }

    for (const el of document.querySelectorAll('a, button')) {
      const name =
        el.getAttribute('aria-label') ||
        el.textContent.trim() ||
        el.getAttribute('title');
      if (!name) results.missingLabels.push(el.outerHTML.slice(0, 80));
    }
    return results;
  });

  console.log(`\n=== ${pathname} ===`);
  console.log('h1 count:', await page.locator('h1').count());
  console.log('contrast failures:', report.contrastFailures.length);
  report.contrastFailures.slice(0, 10).forEach((f) => console.log('  ', JSON.stringify(f)));
  console.log('heading skips:', report.headingSkips.length, report.headingSkips.join('; '));
  console.log('unlabelled controls:', report.missingLabels.length);
  report.missingLabels.slice(0, 5).forEach((l) => console.log('  ', l));
  console.log('text under 12px:', report.smallText.length);
}

await page.close();

// Screens to scratchpad
for (const [name, pathname, viewport, opts] of [
  ['final-desktop.png', '/', { width: 1440, height: 900 }, { fullPage: true }],
  ['final-desktop-fold.png', '/', { width: 1440, height: 900 }, {}],
  ['final-mobile.png', '/', { width: 390, height: 844 }, { fullPage: true }],
  ['final-id.png', '/id', { width: 1440, height: 900 }, { fullPage: true }],
]) {
  const p = await pages.newPage({ viewport });
  await p.goto(base + pathname, { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(out, name), fullPage: opts.fullPage ?? false });
  await p.close();
  console.log('shot', name);
}

await browser.close();
