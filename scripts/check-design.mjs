#!/usr/bin/env node
/**
 * Compares how pages look with the approved design: the live site.
 *
 *   npm run build && npx next start -p 3100
 *   npm run check:design -- --changed /en,/en/work
 *
 * Takes the same full-page screenshots of the local build and of production,
 * on a desktop and a phone, and counts the pixels that differ. A page that was
 * not meant to change (not in --changed) and did is a failure. Changed pages
 * are reported for a look with your own eyes. Pictures of every difference are
 * written to .design-diff/ (not committed): live, new, and the difference.
 *
 *   --base URL       the new version        (default http://localhost:3100)
 *   --against URL    the approved version   (default https://www.rukon.dev)
 *   --changed a,b    pages that are meant to look different
 */
import fs from "node:fs";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const NEW = opt("--base", "http://localhost:3100").replace(/\/$/, "");
const LIVE = opt("--against", "https://www.rukon.dev").replace(/\/$/, "");
const expected = new Set(opt("--changed", "").split(",").filter(Boolean));
/** Share of differing pixels that text smoothing alone can cause. */
const TOLERANCE = 0.002;
const PAGES = [
  "/en", "/de", "/bn", "/en/work", "/en/work/rpoms", "/en/work/rpoms/case-study", "/en/blog",
  "/en/blog/csv-formula-injection-in-exports", "/en/cv",
];
for (const p of expected) if (!PAGES.includes(p)) PAGES.push(p);
const WIDTHS = [[1366, "desktop"], [390, "phone"]];
// GitHub figures are live data, and absent without a token: left out, and so is /en/github.
const QUIET = "html{scroll-behavior:auto!important}#activity{display:none!important}*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}canvas{visibility:hidden!important}";

const OUT = ".design-diff";
fs.rmSync(OUT, { recursive: true, force: true });
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });

async function shot(base, path, width) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", colorScheme: "dark" });
  const page = await context.newPage();
  await page.route(/google-analytics|googletagmanager/, (r) => r.abort());
  const res = await page.goto(base + path, { waitUntil: "load" });
  if (!res || res.status() !== 200) { await context.close(); return null; }
  await page.addStyleTag({ content: QUIET });
  await page.evaluate(async () => {
    for (const i of document.images) i.loading = "eager";
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("scroll"));
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => Promise.race([i.decode().catch(() => {}), new Promise((r) => setTimeout(r, 15000))])));
  });
  await page.waitForTimeout(500);
  const png = await page.screenshot({ fullPage: true });
  await context.close();
  return png;
}

const comparer = await browser.newPage();
/** Share of pixels that differ, and a picture of where. */
const compare = (a, b) => comparer.evaluate(async ([a, b]) => {
  const load = async (s) => createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob());
  const [x, y] = [await load(a), await load(b)];
  const w = Math.max(x.width, y.width), h = Math.max(x.height, y.height);
  const read = (img) => { const c = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true }); c.drawImage(img, 0, 0); return c.getImageData(0, 0, w, h); };
  const p = read(x), q = read(y);
  let n = 0;
  for (let i = 0; i < p.data.length; i += 4) {
    const d = Math.abs(p.data[i] - q.data[i]) + Math.abs(p.data[i + 1] - q.data[i + 1]) + Math.abs(p.data[i + 2] - q.data[i + 2]) + Math.abs(p.data[i + 3] - q.data[i + 3]);
    if (d > 60) { n++; p.data.set([255, 0, 80, 255], i); } else p.data[i + 3] = 70;
  }
  const canvas = new OffscreenCanvas(w, h);
  canvas.getContext("2d").putImageData(p, 0, 0);
  const bytes = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return { share: n / (w * h), from: x.height, to: y.height, diff: btoa(s) };
}, [a.toString("base64"), b.toString("base64")]);

const failures = [];
console.log(`check-design: ${NEW} against ${LIVE}`);
const queue = PAGES.flatMap((path) => WIDTHS.map(([width, label]) => [path, width, label]));
await Promise.all([1, 2, 3].map(async () => {
  for (let job; (job = queue.shift()); ) {
    const [path, width, label] = job;
    const [live, next] = await Promise.all([shot(LIVE, path, width), shot(NEW, path, width)]);
    if (!next) { failures.push(`${path} does not load`); continue; }
    if (!live) { console.log(`${path} ${label}: new page, nothing to compare`); continue; }
    const r = await compare(live, next);
    const same = r.share <= TOLERANCE && r.from === r.to;
    console.log(`${path} ${label}: ${same ? "same" : `${(r.share * 100).toFixed(2)}% differs, height ${r.from} -> ${r.to}`}${!same && expected.has(path) ? " (expected, please look)" : ""}`);
    if (same) continue;
    fs.mkdirSync(OUT, { recursive: true });
    const name = `${OUT}/${path.slice(1).replace(/\W+/g, "-")}-${label}`;
    fs.writeFileSync(`${name}-1-live.png`, live);
    fs.writeFileSync(`${name}-2-new.png`, next);
    fs.writeFileSync(`${name}-3-difference.png`, Buffer.from(r.diff, "base64"));
    if (!expected.has(path)) failures.push(`${path} looks different on a ${label} and was not meant to (${name}-*.png)`);
  }
}));
await browser.close();
for (const f of failures) console.log(`  FAIL  ${f}`);
console.log(failures.length ? "check-design: FAILED" : "check-design: OK");
process.exit(failures.length ? 1 : 0);
