#!/usr/bin/env node
/**
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver and others; not
 * Google) about every address in the live sitemap. The key is public by
 * design: it is the file public/<key>.txt, which proves the site is ours.
 *
 *   node scripts/submit-indexnow.mjs [--base https://www.rukon.dev] [--since 3] [--dry-run]
 *
 * --since N sends only pages whose <lastmod> is at most N days old: what the
 * workflow after each release uses, so unchanged pages are not sent again.
 *
 * A 200 or 202 answer means the list was accepted, not that anything is
 * indexed. Check Bing Webmaster Tools for that.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const BASE = (opt("--base") || "https://www.rukon.dev").replace(/\/$/, "");
const DRY = args.includes("--dry-run");

const keyFile = fs.readdirSync(path.join(process.cwd(), "public")).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (32 hex characters + .txt) in public/");
const key = keyFile.replace(/\.txt$/, "");
const keyLocation = `${BASE}/${keyFile}`;

const served = await fetch(keyLocation);
if (!served.ok || (await served.text()).trim() !== key) throw new Error(`${keyLocation} does not serve the key; deploy it first`);

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const since = Number(opt("--since") ?? 0);
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  url: m[1].match(/<loc>([^<]+)</)[1],
  lastmod: m[1].match(/<lastmod>([^<]+)</)?.[1],
}));
const urls = [...new Set(entries.filter((e) => !since || (e.lastmod && Date.parse(e.lastmod) >= Date.now() - since * 86_400_000)).map((e) => e.url))];
console.log(`indexnow: ${urls.length} addresses from ${BASE}/sitemap.xml`);
if (DRY || urls.length === 0) process.exit(0);

// The protocol takes up to 10,000 addresses per request.
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(BASE).host, key, keyLocation, urlList }),
  });
  console.log(`indexnow: ${urlList.length} sent, answer ${res.status} ${res.statusText}`);
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}
