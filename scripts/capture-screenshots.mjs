import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "docs", "screenshots");

const pages = [
  ["/", "landing"],
  ["/pricing", "pricing"],
  ["/how-it-works", "how-it-works"],
  ["/login", "login"],
  ["/signup", "signup"],
  ["/app", "app-brief"],
  ["/app/feed", "app-feed"],
  ["/app/watchlists", "app-watchlists"],
  ["/app/alerts", "app-alerts"],
  ["/app/settings", "app-settings"],
];

const baseUrl = process.env.BASE_URL ?? "http://localhost:3001";

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

async function triggerScrollAnimations(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.max(400, window.innerHeight * 0.6);
    let y = 0;
    const max = document.body.scrollHeight;
    while (y < max) {
      window.scrollTo(0, y);
      await delay(120);
      y += step;
    }
    window.scrollTo(0, 0);
    await delay(200);
  });
}

for (const [route, name] of pages) {
  for (const viewport of [
    { width: 1440, height: 900, suffix: "" },
    { width: 390, height: 844, suffix: "-mobile" },
  ]) {
    const context = await browser.newContext({
      viewport,
      colorScheme: "dark",
    });
    const page = await context.newPage();
    await page.goto(`${baseUrl}${route}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(800);
    await triggerScrollAnimations(page);
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(outDir, `${name}${viewport.suffix}.png`),
      fullPage: true,
    });
    await context.close();
    console.log(`Captured ${name}${viewport.suffix}`);
  }
}

await browser.close();
