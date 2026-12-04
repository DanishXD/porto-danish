import { chromium } from 'playwright';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const out = process.env.OUT_DIR ?? '.screenshots';
const scratch = process.env.SCRATCH ?? '.';
const base = 'http://localhost:3000';

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

async function shot(name, url, viewport, opts = {}) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  if (opts.scrollTop) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: path.join(out, name), fullPage: opts.fullPage ?? false });
  console.log(`${name}: ${errors.length ? 'ERRORS ' + errors.join(' | ') : 'clean'}`);
  await page.close();
}

// OG image
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto('file:///' + path.join(scratch, 'og.html').replace(/\\/g, '/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(out, 'og.png') });
  await page.close();
  console.log('og.png written');
}

await shot('desktop-home.png', base + '/', { width: 1440, height: 900 }, { fullPage: true, scrollTop: true });
await shot('desktop-fold.png', base + '/', { width: 1440, height: 900 });
await shot('mobile-home.png', base + '/', { width: 390, height: 844 }, { fullPage: true, scrollTop: true });
await shot('id-home.png', base + '/id', { width: 1440, height: 900 }, { fullPage: true, scrollTop: true });

// Overflow + a11y sanity
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log('mobile overflow px:', overflow);
  const h1 = await page.locator('h1').first().innerText();
  console.log('h1:', JSON.stringify(h1));
  const sections = await page.locator('section[id]').evaluateAll((els) => els.map((e) => e.id));
  console.log('sections:', sections.join(','));
  await page.close();
}

await browser.close();
