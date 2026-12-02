/**
 * QA capture. Requires a running preview server:
 *   npm run build && npm run preview -- --port 4321
 *   npm run screenshots
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.env.BASE_URL ?? "http://localhost:4321";
const out = "screenshots";
const viewports = [
  ["320", 320, 720],
  ["375", 375, 812],
  ["390", 390, 844],
  ["768", 768, 1024],
  ["1024", 1024, 900],
  ["1440", 1440, 1000],
  ["1920", 1920, 1080],
];
const pages = [
  ["home", "/"],
  ["privacy", "/privacy"],
  ["imprint", "/imprint"],
  ["404", "/this-page-does-not-exist"],
];

await mkdir(out, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const errors = [];

for (const [name, width, height] of viewports) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !page.url().endsWith("/this-page-does-not-exist")
    ) {
      errors.push(`${name}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => errors.push(`${name}: ${error.message}`));

  for (const [pageName, path] of pages) {
    if (width !== 1440 && width !== 390 && pageName !== "home") {
      continue;
    }
    await page.goto(`${base}${path}`, { waitUntil: "networkidle" });

    // Render below-the-fold sections (content-visibility) and lazy images.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(80);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    await page.screenshot({
      path: `${out}/${pageName}-${name}.png`,
      fullPage: true,
    });
    if (pageName === "home") {
      await page.screenshot({
        path: `${out}/home-${name}-fold.png`,
        fullPage: false,
      });
    }
  }

  await context.close();
}

await browser.close();

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Captured ${viewports.length} viewports into ${out}/`);
}
