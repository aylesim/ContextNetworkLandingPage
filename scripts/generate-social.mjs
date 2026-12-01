/**
 * Generates the social sharing image and the Apple touch icon.
 *
 * Run with `npm run images`. The output is committed so a normal build does
 * not need a browser.
 */
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function font(name, file, weight, style = "normal") {
  const data = readFileSync(join(root, "public/fonts", file)).toString("base64");
  return `@font-face{font-family:"${name}";font-style:${style};font-weight:${weight};src:url(data:font/woff2;base64,${data}) format("woff2");}`;
}

const css = [
  font("Newsreader", "newsreader-latin-wght-normal.woff2", "200 800"),
  font("Schibsted Grotesk", "schibsted-grotesk-latin-wght-normal.woff2", "400 900"),
  font("IBM Plex Mono", "ibm-plex-mono-latin-400-normal.woff2", "400"),
].join("\n");

const mark = `
<svg width="34" height="34" viewBox="0 0 26 26" aria-hidden="true">
  <circle cx="7" cy="13" r="4.5" fill="none" stroke="#141413" stroke-width="1.4"/>
  <line x1="11.5" y1="13" x2="15" y2="13" stroke="#c43d16" stroke-width="1.8"/>
  <circle cx="19.5" cy="13" r="4.5" fill="#141413"/>
</svg>`;

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
${css}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#f3f1ec;color:#141413;font-family:"Schibsted Grotesk",sans-serif;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:12px;font-size:25px;font-weight:600;letter-spacing:-.01em}
.site{font-family:"IBM Plex Mono",monospace;font-size:17px;color:#5b5750}
h1{font-family:"Newsreader",serif;font-weight:400;font-size:76px;line-height:.98;letter-spacing:-.025em;max-width:930px}
.bottom{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-top:24px;border-top:1px solid #d9d5cc}
p{font-size:22px;color:#33312d;max-width:560px;line-height:1.4}
.legend{display:flex;gap:18px;font-family:"IBM Plex Mono",monospace;font-size:14px;color:#5b5750;white-space:nowrap}
.legend span{display:flex;align-items:center;gap:7px}
</style></head>
<body>
  <div class="top">
    <div class="brand">${mark}<span>Context Network</span></div>
    <div class="site">contextnet.work</div>
  </div>
  <h1>The people you don't know you need to know.</h1>
  <div class="bottom">
    <p>An invite-only network being built in Berlin, around what people actually do.</p>
    <div class="legend">
      <span><svg width="16" height="16" viewBox="0 0 18 18"><circle cx="9" cy="9" r="5" fill="#141413"/></svg>on this network</span>
      <span><svg width="16" height="16" viewBox="0 0 18 18"><circle cx="9" cy="9" r="4.5" fill="none" stroke="#141413" stroke-width="1.3"/></svg>found on the web</span>
    </div>
  </div>
</body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, "public/images/og.png") });
await browser.close();

await sharp(join(root, "public/favicon.svg"))
  .resize(180, 180)
  .png()
  .toFile(join(root, "public/images/apple-touch-icon.png"));

console.log("Wrote public/images/og.png and public/images/apple-touch-icon.png");
