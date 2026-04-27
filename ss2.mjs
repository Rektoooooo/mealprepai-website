import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5174/', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);

// Scroll through entire page slowly
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < totalHeight; y += 200) {
  await page.evaluate(s => window.scrollTo(0, s), y);
  await page.waitForTimeout(50);
}
await page.waitForTimeout(1000);

// Capture bottom sections
const offsets = [4200, 5000, 5800, 6400];
const names = ['testimonials', 'faq', 'download', 'footer'];
for (let i = 0; i < offsets.length; i++) {
  await page.evaluate(s => window.scrollTo(0, s), offsets[i]);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `/tmp/sec2-${names[i]}.png` });
  console.log(`Captured ${names[i]}`);
}
await browser.close();
