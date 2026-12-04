import { chromium } from 'playwright';

const base = 'http://localhost:3000';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(base + '/', { waitUntil: 'networkidle' });

// Sample opacity during the switch to prove the fade actually runs.
const samples = [];
const sampler = (async () => {
  for (let i = 0; i < 14; i += 1) {
    samples.push(
      await page.evaluate(() => ({
        opacity: Number(getComputedStyle(document.body).opacity),
        attr: document.body.dataset.langSwitching ?? 'unset',
      })),
    );
    await page.waitForTimeout(30);
  }
})();

await page.getByRole('button', { name: 'Switch to Indonesian' }).first().click();
await sampler;
await page.waitForURL(/\/id$/, { timeout: 5000 });

console.log('opacity samples:', samples.map((s) => s.opacity).join(' '));
console.log('attrs:', [...new Set(samples.map((s) => s.attr))].join(' | '));
console.log('saw dimming:', samples.some((s) => s.opacity < 0.9));
console.log('final lang:', await page.locator('html').getAttribute('lang'));
console.log(
  'dim attribute cleared:',
  await page.evaluate(() => document.body.dataset.langSwitching ?? 'cleared'),
);
console.log(
  'final opacity:',
  await page.evaluate(() => getComputedStyle(document.body).opacity),
);

// Reverse direction
await page.getByRole('button', { name: 'Ganti ke bahasa Inggris' }).first().click();
await page.waitForURL(/\/$/, { timeout: 5000 });
await page.waitForTimeout(400);
console.log('back to en:', await page.locator('html').getAttribute('lang'));
console.log(
  'opacity after return:',
  await page.evaluate(() => getComputedStyle(document.body).opacity),
);
console.log('console errors:', errors.length ? errors.join(' | ') : 'none');

// New copy checks
const body = await page.locator('body').innerText();
console.log('has South Tangerang:', body.includes('South Tangerang'));
console.log('has Bogor:', body.includes('Bogor'));
console.log('has AI engineering:', body.includes('AI engineering'));
console.log('has cybersecurity:', body.includes('cybersecurity'));
console.log('has backend engineering:', body.includes('backend engineering'));

await page.screenshot({ path: process.env.OUT_DIR + '/hero-stats.png', clip: { x: 0, y: 700, width: 1280, height: 200 } }).catch(() => {});
await browser.close();
