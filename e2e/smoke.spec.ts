import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('boot-sequence-played', '1');
  });
});

test('English root is server-rendered and canonical', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Danish Hafid Wibisono');

  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  expect(canonical).toMatch(/^http:\/\/localhost:3000\/?$/);
  await expect(page.locator('link[rel="alternate"][hreflang="id"]')).toHaveAttribute(
    'href',
    'http://localhost:3000/id',
  );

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
  await expect(page.getByRole('heading', { name: 'Tentang' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Danish Hafid Wibisono' })).toBeVisible();

  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  expect(canonical).toBe('http://localhost:3000/id');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    'http://localhost:3000',
  );
  await expect(page.getByRole('table', { name: 'Modul termuat' })).toBeVisible();
});

test('achievements section lists the verified results in both locales', async ({ page }) => {
  await page.goto('/');
  const english = page.locator('#achievements');
  await expect(english.getByRole('heading', { level: 2 })).toHaveText('Verified results');
  await expect(english.getByRole('rowheader').first()).toContainText('3rd winner, Beeonic');
  await expect(english.getByRole('rowheader').first()).toContainText('015/EKS/EVENT/ASBE/XI/2026');
  await expect(english).toContainText('8 / 43');

  await page.goto('/id');
  const indonesian = page.locator('#achievements');
  await expect(indonesian.getByRole('heading', { level: 2 })).toHaveText('Hasil terverifikasi');
  await expect(indonesian.getByRole('rowheader').first()).toContainText('Juara 3, Beeonic');
});

test('every real project is rendered as a build record', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects article')).toHaveCount(10);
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

test('terminal commands still work', async ({ page }) => {
  await page.goto('/');
  const input = page.locator('#terminal-input');
  await input.fill('whoami');
  await input.press('Enter');

  const output = page.getByRole('log');
  await expect(output).toContainText('Danish Hafid Wibisono');
  await expect(output).toContainText('AI Student, IPB University');

  await input.fill('barca');
  await input.press('Enter');
  await expect(output).toContainText('loyalty check passed');
});

test('mobile menu traps focus and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const openButton = page.getByRole('button', { name: 'Open navigation' });
  await openButton.click();
  await expect(page.locator('#mobile-tree')).toBeVisible();
  await expect(page.locator('#mobile-tree button').first()).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#mobile-tree a').last()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#mobile-tree button').first()).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-tree')).toBeHidden();
  await expect(openButton).toBeFocused();
});

test('no horizontal overflow at mobile and tablet widths', async ({ page }) => {
  for (const width of [390, 820, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(width === 390 ? '/id' : '/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test('robots and sitemap expose both locales', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap: http://localhost:3000/sitemap.xml');

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('http://localhost:3000/');
  expect(xml).toContain('http://localhost:3000/id');
});
