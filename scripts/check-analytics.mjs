#!/usr/bin/env node
/**
 * One page view per page, never two. Runs against the live site, because the
 * Google tag and its settings exist only there.
 *
 *   npm run check:analytics [-- --base https://www.rukon.dev]
 *
 * A real browser opens a page and follows two links. What the tag would send
 * to Google is read and answered here, so the test is not counted as a visit.
 * Uses an installed Chrome (BROWSER_CHANNEL, default chrome).
 */
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const BASE = (args.includes("--base") ? args[args.indexOf("--base") + 1] : "https://www.rukon.dev").replace(/\/$/, "");
const STEPS = ["/de", "/de/work", "/de/blog"];

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
const page = await browser.newPage();
const views = [];
let tags = 0;
page.on("request", (r) => { if (/googletagmanager\.com\/gtag\/js/.test(r.url())) tags++; });
await page.route(/\/g\/collect/, (route) => {
  const request = route.request();
  const common = new URL(request.url()).searchParams;
  // Several events can share one request, one per line of its body.
  for (const line of (request.postData() || "").split("\n").filter(Boolean).concat(request.postData() ? [] : [""])) {
    const own = new URLSearchParams(line);
    if ((own.get("en") || common.get("en")) === "page_view") views.push(new URL(own.get("dl") || common.get("dl")).pathname);
  }
  return route.fulfill({ status: 204 });
});

await page.goto(BASE + STEPS[0], { waitUntil: "load" });
for (const [i, path] of STEPS.entries()) {
  if (i) {
    await page.locator(`a[href="${path}"]:visible`).first().click();
    await page.waitForURL(`**${path}`);
  }
  // The tag loads once the page is idle and sends with a delay of some seconds.
  for (let s = 0; s < 20 && !views.includes(path); s++) await page.waitForTimeout(1000);
  await page.waitForTimeout(6000);
}
await browser.close();

const failures = [];
if (tags !== 1) failures.push(`the Google tag was loaded ${tags} times`);
for (const path of STEPS) {
  const n = views.filter((v) => v === path).length;
  console.log(`${path}: ${n} page view${n === 1 ? "" : "s"}`);
  if (n !== 1) failures.push(`${path} sent ${n} page views`);
}
for (const f of failures) console.log(`  FAIL  ${f}`);
console.log(failures.length ? "check-analytics: FAILED" : "check-analytics: OK");
process.exit(failures.length ? 1 : 0);
