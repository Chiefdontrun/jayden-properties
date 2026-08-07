// One-off verification script (not part of the app): drives a real,
// foregrounded Chrome instance to check the hero's image-loading behavior
// with actual network timing, independent of any dev-tool tab-visibility
// throttling. Run with: node scripts/verify-hero-loading.mjs
import { chromium } from "playwright-core";

const CHROME_PATH = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
const URL = "http://localhost:3000";
const ROTATE_MS = 5000;
const WATCH_MS = ROTATE_MS * 3 + 1000;

function idFromUrl(url) {
  const m = url.match(/photo-([0-9]+-[a-z0-9]+)/);
  return m ? m[1] : url;
}

async function run() {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: false });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const requestEvents = [];
  const start = Date.now();
  page.on("request", (req) => {
    if (req.url().includes("unsplash")) {
      requestEvents.push({ t: Date.now() - start, id: idFromUrl(decodeURIComponent(req.url())) });
    }
  });

  await page.goto(URL, { waitUntil: "load" });

  // Poll which slide is active and whether its image has finished decoding,
  // to catch a blank-flash the instant a slide becomes active. Shares the
  // same `start` clock as the request log above so the two timelines are
  // directly comparable.
  const pollLog = [];
  let lastActive = -1;
  while (Date.now() - start < WATCH_MS) {
    const snapshot = await page.evaluate(() => {
      const wrappers = Array.from(document.querySelectorAll("section > div.absolute.inset-0 > div"));
      const activeIndex = wrappers.findIndex((w) => w.className.includes("opacity-100"));
      const img = activeIndex >= 0 ? wrappers[activeIndex].querySelector("img") : null;
      return {
        activeIndex,
        naturalWidth: img ? img.naturalWidth : null,
        complete: img ? img.complete : null,
      };
    });
    if (snapshot.activeIndex !== lastActive) {
      pollLog.push({ t: Date.now() - start, ...snapshot });
      lastActive = snapshot.activeIndex;
    }
    await page.waitForTimeout(50);
  }

  const firstSeen = new Map();
  for (const e of requestEvents) {
    if (!firstSeen.has(e.id)) firstSeen.set(e.id, e.t);
  }
  const requestRows = [...firstSeen.entries()].sort((a, b) => a[1] - b[1]);

  console.log("=== Network: first request per hero photo (ms since navigation) ===");
  for (const [id, t] of requestRows) {
    console.log(`  ${t.toString().padStart(6)}ms  photo-${id}`);
  }
  console.log(`Unique hero photos requested in first ${WATCH_MS}ms: ${requestRows.length} of 5`);

  console.log("\n=== Rotation: state of the incoming slide at the moment it becomes active ===");
  for (const row of pollLog) {
    const flash = row.naturalWidth === 0 ? "  <-- BLANK FLASH" : "";
    console.log(
      `  t=${row.t.toString().padStart(6)}ms  activeIndex=${row.activeIndex}  naturalWidth=${row.naturalWidth}  complete=${row.complete}${flash}`
    );
  }

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
