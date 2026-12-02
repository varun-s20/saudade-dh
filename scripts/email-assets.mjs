/**
 * Draws the three images the HTML emails use (lib/email/html.ts) into public/email/:
 *   logo.png      the Suente primary wordmark (public/brand/suente-wordmark.svg) in Burgundy Ink
 *   postmark.png  the Suente submark seal (public/brand/suente-submark.svg)
 *   airmail.png   the checkered postcard edge, Burgundy and Faded Blue squares (--pattern-edge)
 * Email apps don't render SVG reliably, so these are PNGs at 2× for sharp screens.
 * Re-run after a brand change (art from public/brand/, colours from styles/tokens.css):
 *   node scripts/email-assets.mjs
 * Needs the Playwright Chromium used by scripts/e2e.mjs (no internet: the art is local).
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "email");
const BRAND = path.join(process.cwd(), "public", "brand");
const C = { burgundy: "#5f1723", blue: "#acc0eb" };
const svg = (file) => fs.readFileSync(path.join(BRAND, file), "utf8");

const ASSETS = {
  // 170 × 34 in the email (the wordmark's 772 × 155 aspect)
  "logo.png": `<div id="a" style="width:170px;height:34px">${svg("suente-wordmark.svg").replace("<svg ", '<svg width="170" height="34" ')}</div>`,
  // 72 × 72 in the email, with room for the seal's shadow-free edge
  "postmark.png": `<div id="a" style="width:72px;height:72px">${svg("suente-submark.svg").replace("<svg ", '<svg width="72" height="72" ')}</div>`,
  "airmail.png": `<div id="a" style="width:560px;height:8px;background:conic-gradient(${C.burgundy} 0 25%, ${C.blue} 0 50%, ${C.burgundy} 0 75%, ${C.blue} 0) 0 0 / 16px 16px"></div>`,
};

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const [file, body] of Object.entries(ASSETS)) {
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${body}</body></html>`, { waitUntil: "load" });
  await page.locator("#a").screenshot({ path: path.join(OUT, file), omitBackground: file !== "airmail.png" });
  console.log(`✓ public/email/${file}`);
}
await browser.close();
