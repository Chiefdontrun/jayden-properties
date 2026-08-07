// One-off verification script (not part of the app): captures real pixel
// screenshots via a foregrounded system Chrome, for manual visual review.
// Run with: node scripts/screenshot-review.mjs
import { chromium } from "playwright-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "scripts", "review-shots");
const CHROME_PATH = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
const BASE_URL = process.env.REVIEW_URL || "http://localhost:3000";

const PAGES = ["/", "/buy", "/land", "/property-management", "/about", "/contact"];

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo(0, 0);
  });
}

async function run() {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: false });

  for (const [label, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 375, height: 812 }],
  ]) {
    for (const route of PAGES) {
      const page = await browser.newPage({ viewport });
      await page.goto(BASE_URL + route, { waitUntil: "load" });
      await page.waitForTimeout(600);
      await scrollThrough(page);
      await page.waitForTimeout(600);
      const slug = route === "/" ? "home" : route.replace(/\//g, "");
      await page.screenshot({ path: path.join(OUT_DIR, `${label}-${slug}.png`), fullPage: true });
      await page.close();
    }
  }

  // Header scrolled + drawer open, home page only.
  for (const [label, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 375, height: 812 }],
  ]) {
    const page = await browser.newPage({ viewport });
    await page.goto(BASE_URL, { waitUntil: "load" });
    await page.waitForTimeout(600);

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, `${label}-header-scrolled.png`) });

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    const menuButton = await page.$(
      viewport.width >= 900 ? 'button[aria-label="Open full menu"]' : 'button[aria-label="Open menu"]'
    );
    await menuButton.click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, `${label}-drawer-open.png`) });

    await page.close();
  }

  await browser.close();
  console.log("Screenshots written to", OUT_DIR);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
