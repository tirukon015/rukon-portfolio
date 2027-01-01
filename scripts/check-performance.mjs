#!/usr/bin/env node
/**
 * Performance budgets. Fails when a page ships noticeably more than it does
 * today, so the site cannot quietly get slower. Budgets and how to change
 * them: docs/performance/README.md.
 *
 *   npm run check:performance            (the built site on localhost:3100, or CHECK_BASE / --base)
 *   ... -- --lighthouse      also runs Lighthouse (mobile, median of 3)
 *
 * Measures the built site as served: per route, the compressed size of the
 * HTML, of the site's own JavaScript and CSS the page loads, and the number of
 * those files. Third-party scripts (Google Analytics) are not counted here;
 * they load after the page (see components/analytics).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";

const args = process.argv.slice(2);
const BASE = ((args.includes("--base") ? args[args.indexOf("--base") + 1] : process.env.CHECK_BASE) || "http://localhost:3100").replace(/\/$/, "");
const budget = JSON.parse(fs.readFileSync(path.join(process.cwd(), "performance-budget.json"), "utf8"));
const failures = [];
const fail = (m) => failures.push(m);
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

const gz = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return gzipSync(Buffer.from(await res.arrayBuffer()), { level: 9 }).length;
};

console.log(`check-performance: ${BASE}`);
console.log("route".padEnd(34), "html".padStart(9), "js".padStart(9), "css".padStart(9), "files".padStart(6));
const cache = new Map();
for (const [route, b] of Object.entries(budget.routes)) {
  const res = await fetch(BASE + route, { redirect: "manual" });
  // A language switched off redirects to English (as in CI, after the
  // language-settings test); it has no page of its own to measure.
  if (res.status === 307 && !route.startsWith("/en")) { console.log(route.padEnd(34), "skipped: language switched off"); continue; }
  if (res.status !== 200) { fail(`${route} answered ${res.status}`); continue; }
  const html = await res.text();
  const htmlGz = gzipSync(Buffer.from(html), { level: 9 }).length;
  // Scripts marked noModule (legacy polyfills) are skipped by every modern browser.
  const assets = new Set(
    [...html.matchAll(/<(?:script|link)\b[^>]*>/g)]
      .map((m) => m[0])
      .filter((tag) => !/noModule/i.test(tag))
      .map((tag) => tag.match(/(?:src|href)="(\/_next\/static\/[^"]+\.(?:js|css))"/)?.[1])
      .filter(Boolean)
  );
  let js = 0, css = 0;
  for (const a of assets) {
    if (!cache.has(a)) cache.set(a, await gz(BASE + a));
    if (a.endsWith(".js")) js += cache.get(a); else css += cache.get(a);
  }
  console.log(route.padEnd(34), kb(htmlGz).padStart(9), kb(js).padStart(9), kb(css).padStart(9), String(assets.size).padStart(6));
  if (htmlGz > b.htmlKB * 1024) fail(`${route}: HTML ${kb(htmlGz)} is over its budget of ${b.htmlKB} KB`);
  if (js > budget.jsKB * 1024) fail(`${route}: JavaScript ${kb(js)} is over the budget of ${budget.jsKB} KB`);
  if (css > budget.cssKB * 1024) fail(`${route}: CSS ${kb(css)} is over the budget of ${budget.cssKB} KB`);
  if (assets.size > budget.maxFiles) fail(`${route}: ${assets.size} script and style files, budget ${budget.maxFiles}`);
}

// Source images: served resized by next/image, but a huge original slows the
// first request for each size and the build. New ones should be compressed.
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(path.join(process.cwd(), "public"))) {
  if (!/\.(png|jpe?g|webp|avif|gif)$/i.test(f)) continue;
  const size = fs.statSync(f).size;
  const rel = path.relative(process.cwd(), f).split(path.sep).join("/");
  const allowed = (budget.imageExceptionsKB[rel] ?? budget.imageKB) * 1024;
  if (size > allowed) fail(`${rel}: ${kb(size)}, over the ${kb(allowed)} image budget. Compress it, or record an exception in performance-budget.json`);
}

if (process.argv.includes("--lighthouse")) {
  const lh = budget.lighthouse;
  for (const route of lh.routes) {
    const runs = [];
    for (let i = 0; i < lh.runs; i++) {
      let out, error;
      // Chrome on CI runners sometimes fails to record the trace (NO_NAVSTART),
      // which Lighthouse itself says to answer by running again. Only that kind
      // of error is retried; a slow page still fails on its figures below.
      for (let attempt = 1; attempt <= 3 && !out; attempt++) {
        try {
          out = execFileSync("npx", ["-y", "lighthouse@12.8.2", BASE + route, "--quiet", "--only-categories=performance", "--output=json", "--output-path=stdout",
            "--chrome-flags=--headless=new --no-sandbox"], { encoding: "utf8", maxBuffer: 64 << 20, env: process.env, stdio: ["ignore", "pipe", "pipe"] });
        } catch (e) {
          error = e;
          const text = String(e.stderr || e.message);
          if (!/run Lighthouse again|NO_NAVSTART|NO_FCP|PROTOCOL_TIMEOUT/.test(text)) break;
          console.log(`lighthouse ${route}: run ${i + 1} attempt ${attempt} hit a Lighthouse runtime error, trying again`);
        }
      }
      if (!out) {
        fail(`${route}: Lighthouse did not run: ${String(error.stderr || error.message).trim().split("\n").slice(-3).join(" | ").slice(0, 400)}`);
        break;
      }
      const r = JSON.parse(out), a = r.audits;
      runs.push({ score: r.categories.performance.score * 100, lcp: a["largest-contentful-paint"].numericValue, tbt: a["total-blocking-time"].numericValue, cls: a["cumulative-layout-shift"].numericValue, fcp: a["first-contentful-paint"].numericValue });
    }
    if (!runs.length) continue;
    const med = (k) => runs.map((r) => r[k]).sort((x, y) => x - y)[Math.floor(runs.length / 2)];
    const m = { score: med("score"), fcp: med("fcp"), lcp: med("lcp"), tbt: med("tbt"), cls: med("cls") };
    console.log(`lighthouse ${route}: performance ${m.score.toFixed(0)}, FCP ${(m.fcp / 1000).toFixed(2)} s, LCP ${(m.lcp / 1000).toFixed(2)} s, TBT ${m.tbt.toFixed(0)} ms, CLS ${m.cls.toFixed(3)}`);
    if (m.score < lh.minScore) fail(`${route}: Lighthouse performance ${m.score.toFixed(0)}, minimum ${lh.minScore}`);
    if (m.lcp > lh.maxLcpMs) fail(`${route}: LCP ${m.lcp.toFixed(0)} ms, maximum ${lh.maxLcpMs}`);
    if (m.tbt > lh.maxTbtMs) fail(`${route}: TBT ${m.tbt.toFixed(0)} ms, maximum ${lh.maxTbtMs}`);
    if (m.cls > lh.maxCls) fail(`${route}: CLS ${m.cls.toFixed(3)}, maximum ${lh.maxCls}`);
  }
}

for (const f of failures) {
  console.log(`  FAIL: ${f}`);
  // Readable on the run's summary page without opening the log.
  if (process.env.GITHUB_ACTIONS) console.log(`::error title=check-performance::${f}`);
}
console.log(failures.length ? `check-performance: ${failures.length} failure(s)` : "check-performance: OK");
process.exit(failures.length ? 1 : 0);
