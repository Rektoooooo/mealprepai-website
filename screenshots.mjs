import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

// Scroll slowly through the page to trigger whileInView animations
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < totalHeight; y += 300) {
  await page.evaluate(s => window.scrollTo(0, s), y);
  await page.waitForTimeout(100);
}

// Now scroll back to each section and screenshot
const sections = ['top', 'features', 'feature-highlight', 'why-choose', 'testimonials', 'faq', 'download', 'footer'];
const offsets = [0, 900, 1800, 2700, 3600, 4500, 5400, 6000];

for (let i = 0; i < offsets.length; i++) {
  if (offsets[i] < totalHeight) {
    await page.evaluate(s => window.scrollTo(0, s), offsets[i]);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `/tmp/sec-${i}-${sections[i]}.png` });
    console.log(`Captured ${sections[i]} at ${offsets[i]}`);
  }
}
await browser.close();
