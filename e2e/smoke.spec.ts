import { expect, test } from '@playwright/test';

test('English root is server-rendered and canonical', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Danish Hafid');

  const canonical = new URL(
    (await page.locator('link[rel="canonical"]').getAttribute('href')) ?? '',
  );
  expect(canonical.pathname).toBe('/');
  const alternate = new URL(
    (await page.locator('link[rel="alternate"][hreflang="id"]').getAttribute('href')) ?? '',
  );
  expect(alternate.pathname).toBe('/id');

  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(jsonLd ?? '{}')).toMatchObject({
    '@type': 'Person',
    name: 'Danish Hafid Wibisono',
  });
});

test('Indonesian route renders localized server copy', async ({ page }) => {
  const response = await page.goto('/id');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  await expect(page.getByRole('heading', { level: 2, name: 'Karya pilihan' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Tentang' })).toBeVisible();

  const canonical = new URL(
    (await page.locator('link[rel="canonical"]').getAttribute('href')) ?? '',
  );
  expect(canonical.pathname).toBe('/id');
});

test('five featured case studies expose a measured metric', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  await expect(work.locator('article')).toHaveCount(5);
  await expect(work).toContainText('0.211');
  await expect(work).toContainText('90%');
  await expect(work).toContainText('EcoSmart Feeder');
});

test('results list documented placements exactly as awarded', async ({ page }) => {
  await page.goto('/');
  const results = page.locator('#results');
  await expect(results).toContainText('3rd place');
  await expect(results).toContainText('015/EKS/EVENT/ASBE/XI/2026');
  await expect(results).toContainText('8 / 43');
  // No ungrammatical "1 wins" style summary.
  await expect(results).not.toContainText('1 wins');
});

test('the project index lists the remaining builds', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#index li')).toHaveCount(5);
  await expect(page.locator('#index')).toContainText('DigiDesa Clone');
});

test('the language toggle navigates between / and /id', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to Indonesian' }).first().click();
  await expect(page).toHaveURL(/\/id$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');

  await page.getByRole('button', { name: /Ganti ke bahasa Inggris|Switch to English/ }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('switching language dims the page and restores it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');

  const dimming = page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        const started = performance.now();
        const check = () => {
          const opacity = Number(getComputedStyle(document.body).opacity);
          if (opacity < 0.9) return resolve(true);
          if (performance.now() - started > 2500) return resolve(false);
          requestAnimationFrame(check);
        };
        check();
      }),
  );

  await page.getByRole('button', { name: 'Switch to Indonesian' }).first().click();
  expect(await dimming).toBe(true);

  await expect(page).toHaveURL(/\/id$/);
  await expect
    .poll(() => page.evaluate(() => Number(getComputedStyle(document.body).opacity)), {
      timeout: 4000,
    })
    .toBe(1);
  expect(await page.evaluate(() => document.body.dataset.langSwitching ?? null)).toBeNull();
});

test('in-page navigation reaches every section', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  for (const id of ['work', 'results', 'stack', 'about', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await page.getByRole('link', { name: 'Results', exact: true }).click();
  await expect(page).toHaveURL(/#results$/);
});

test('mobile menu traps focus and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const openButton = page.getByRole('button', { name: 'Open navigation' });
  await openButton.click();
  await expect(page.locator('#site-menu')).toBeVisible();
  await expect(page.locator('#site-menu a').first()).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#site-menu a').last()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#site-menu a').first()).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.locator('#site-menu')).toBeHidden();
  await expect(openButton).toBeFocused();
});

test('no horizontal overflow at mobile and tablet widths', async ({ page }) => {
  for (const width of [390, 768, 820, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(width === 390 ? '/id' : '/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test('no em or en dashes in rendered copy', async ({ page }) => {
  for (const path of ['/', '/id']) {
    await page.goto(path);
    const text = await page.locator('body').innerText();
    expect(text).not.toContain('\u2014');
    expect(text).not.toContain('\u2013');
  }
});

test('robots and sitemap expose both locales', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  expect(locs).toContain('/');
  expect(locs).toContain('/id');
});
