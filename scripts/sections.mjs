import { chromium } from 'playwright';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const out = process.env.OUT_DIR ?? '.screenshots';
const base = 'http://localhost:3000';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

const targets = [
  ['sec-work.png', '#work', 1440],
  ['sec-index.png', '#index', 1440],
  ['sec-results.png', '#results', 1440],
  ['sec-stack.png', '#stack', 1440],
  ['sec-about.png', '#about', 1440],
  ['sec-contact.png', '#contact', 1440],
];

for (const [name, sel, width] of targets) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const el = page.locator(sel).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await el.screenshot({ path: path.join(out, name) });
  await page.close();
  console.log('shot', name);
}

// mobile menu open
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(out, 'mobile-menu.png') });
  await page.close();
  console.log('shot mobile-menu.png');
}

// tablet
{
  const page = await browser.newPage({ viewport: { width: 820, height: 1100 } });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(out, 'tablet-fold.png') });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log('tablet overflow:', overflow);
  await page.close();
}

await browser.close();
