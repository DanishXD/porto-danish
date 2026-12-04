import { chromium } from 'playwright';
import path from 'node:path';

const browser = await chromium.launch();

const svg = (size) => `<!doctype html><html><head><meta charset="utf-8"/><style>
  html,body{margin:0;padding:0;width:${size}px;height:${size}px;background:#14161a;}
  .wrap{width:${size}px;height:${size}px;display:grid;place-items:center;background:#14161a;}
  .d{font-family:Georgia,'Times New Roman',serif;font-weight:700;color:#f1f1ed;
     font-size:${Math.round(size * 0.56)}px;line-height:1;letter-spacing:-0.02em;}
  .bar{width:${Math.round(size * 0.36)}px;height:${Math.max(2, Math.round(size * 0.035))}px;background:#c0341c;margin-top:${Math.round(size * 0.02)}px;}
  .col{display:flex;flex-direction:column;align-items:center;justify-content:center;}
</style></head><body><div class="wrap"><div class="col"><div class="d">D</div><div class="bar"></div></div></div></body></html>`;

for (const [name, size] of [['apple-icon.png', 180], ['icon-512.png', 512]]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(svg(size), { waitUntil: 'load' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join('public', name), omitBackground: false });
  await page.close();
  console.log('wrote', name);
}

await browser.close();
