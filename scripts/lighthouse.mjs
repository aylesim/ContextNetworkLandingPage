/**
 * Lighthouse reports for the built site. Start the preview server first:
 *   npm run build && npm run preview -- --port 4321
 *   npm run lighthouse
 */
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";
import { mkdir, writeFile } from "node:fs/promises";

const url = process.env.LH_URL ?? "http://localhost:4321/";
const out = "lighthouse";
await mkdir(out, { recursive: true });

const chrome = await launch({
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});

const runs = [
  {
    name: "mobile",
    settings: {
      formFactor: "mobile",
      screenEmulation: {
        mobile: true,
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        disabled: false,
      },
      throttling: {
        rttMs: 150,
        throughputKbps: 1638.4,
        requestLatencyMs: 562.5,
        downloadThroughputKbps: 1474.56,
        uploadThroughputKbps: 675,
        cpuSlowdownMultiplier: 4,
      },
    },
  },
  {
    name: "desktop",
    settings: {
      formFactor: "desktop",
      screenEmulation: {
        mobile: false,
        width: 1350,
        height: 940,
        deviceScaleFactor: 1,
        disabled: false,
      },
      throttling: {
        rttMs: 40,
        throughputKbps: 10240,
        requestLatencyMs: 0,
        downloadThroughputKbps: 0,
        uploadThroughputKbps: 0,
        cpuSlowdownMultiplier: 1,
      },
    },
  },
];

try {
  for (const run of runs) {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: ["json", "html"],
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      ...run.settings,
    });

    for (const [index, output] of result.report.entries()) {
      const extension = index === 0 ? "json" : "html";
      await writeFile(`${out}/${run.name}.${extension}`, output);
    }

    const categories = result.lhr.categories;
    const scores = Object.fromEntries(
      Object.entries(categories).map(([key, value]) => [
        key,
        Math.round((value.score ?? 0) * 100),
      ]),
    );
    console.log(
      `${run.name}:`,
      scores,
      `LCP ${result.lhr.audits["largest-contentful-paint"].displayValue},`,
      `CLS ${result.lhr.audits["cumulative-layout-shift"].displayValue}`,
    );
  }
} finally {
  await chrome.kill();
}
