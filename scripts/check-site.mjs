#!/usr/bin/env node
/**
 * Site checker: runs against a running build (`next start`) and fails on
 * anything a visitor or a crawler would hit.
 *
 *   node scripts/check-site.mjs [--base http://localhost:3100] [--external]
 *
 * Checks
 *   - every sitemap URL answers 200, no duplicates, no private routes
 *   - every internal link and image on every page resolves (redirects allowed,
 *     loops and chains reported), no `href="#"`, no `undefined`/`null` hrefs
 *   - every indexable page has a unique title, a description, a canonical that
 *     matches its own URL, Open Graph and Twitter tags, exactly one <h1>
 *   - every share image (og:image, twitter:image, JSON-LD `image`) answers 200
 *     with an image of the declared size
 *   - every JSON-LD block parses
 *   - feed.xml is well-formed and every item link resolves
 *   - every page's <html lang>, canonical and hreflang agree with its address
 *     and with the sitemap, and languages list each other both ways
 *   - robots.txt names the sitemap and disallows private routes
 *   - an unknown URL answers 404
 *   - no confidential original term (read from the registry at runtime) and no
 *     visible "undefined" / "[object Object]" in any page, feed, sitemap or
 *     browser JS chunk
 *   - no empty or excessive bold, no skipped heading level, no link text that
 *     leads to two pages, one identical Person per language
 *   - every page is reachable by links, and no language lost pages against
 *     docs/engineering/BASELINE_METRICS.json
 *   - with --external, every external link is fetched (HEAD, then GET)
 */
import { SNIPPET_MAX_PX, snippetWidth } from "../src/lib/snippet.ts";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { confidentialIn, confidentialTerms } from "./lib-confidential.mjs";

/** Uncompressed. The largest page is the Bangla RPOMS case study, 623 KB on 2027-01-01. */
const MAX_HTML_KB = 650;
const decodeEntities = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const args = process.argv.slice(2);
const BASE = (args.includes("--base") ? args[args.indexOf("--base") + 1] : process.env.CHECK_BASE) || "http://localhost:3100";
const ORIGIN = process.env.SITE_ORIGIN || "https://www.rukon.dev";
const EXTERNAL = args.includes("--external");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const baseline = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/engineering/BASELINE_METRICS.json"), "utf8"));
const failures = [];
const warnings = [];
const fail = (m) => failures.push(m);
const warn = (m) => warnings.push(m);

const toLocal = (u) => (u.startsWith(ORIGIN) ? BASE + u.slice(ORIGIN.length) : u);
const toPath = (u) => (u.startsWith(ORIGIN) ? u.slice(ORIGIN.length) || "/" : u);

const localeOf = (u) => toPath(u).match(/^\/(en|de|ms|bn)(?=\/|$)/)?.[1];
const barePath = (u) => toPath(u).replace(/^\/(en|de|ms|bn)(?=\/|$)/, "") || "/";

const OG_LOCALE = { en: "en_US", de: "de_DE", ms: "ms_MY", bn: "bn_BD" };

/**
 * Words that were once in a title or description and said something wrong.
 * German "Betriebssystem" is an operating system such as Windows; it was used
 * for RPOMS until 2027-01-01.
 */
const MAX_BOLD = 60;
/** The Person node first seen in each language. */
const identity = {};
const MISLEADING = { de: [/Betriebssystem/] };

/** What search engines read besides the title, for one page. */
function checkIndexing(where, p, html, { disallowed, lastmod, sitemapAlternates, pageAlternates, title, desc }) {
  const lang = localeOf(p.url);
  if (/noindex/i.test(p.headers.get("x-robots-tag") || "")) fail(`sitemap page has a noindex header: ${where}`);
  if (/noindex/i.test(meta(html, "googlebot") || "")) fail(`sitemap page is noindex for Google: ${where}`);
  for (const d of disallowed) if (where.startsWith(d)) fail(`robots.txt blocks the sitemap page ${where} (${d})`);
  const canonicals = html.match(/<link rel="canonical"/g) || [];
  if (canonicals.length > 1) fail(`${canonicals.length} canonicals on ${where}`);
  if (meta(html, "og:url") !== p.url) fail(`og:url is ${meta(html, "og:url")} on ${where}`);
  if (meta(html, "og:locale") !== OG_LOCALE[lang]) fail(`og:locale is ${meta(html, "og:locale")} on ${where}`);
  const sorted = (o) => JSON.stringify(Object.entries(o ?? {}).sort());
  if (sorted(sitemapAlternates) !== sorted(pageAlternates)) fail(`the sitemap and ${where} list different languages`);
  for (const re of MISLEADING[lang] ?? []) if (re.test(`${title} ${desc}`)) fail(`misleading term ${re} in the title or description of ${where}`);

  if (lastmod && !(Date.parse(lastmod) >= Date.parse("2026-08-01") && Date.parse(lastmod) <= Date.now() + 86_400_000)) fail(`implausible lastmod ${lastmod} for ${where}`);

  const nodes = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      return JSON.parse(m[1])["@graph"] ?? [];
    } catch {
      return []; // reported where the page's images are read
    }
  });
  // One person, described the same way on every page of a language.
  for (const person of nodes.filter((n) => n["@type"] === "Person")) {
    for (const k of ["@id", "name", "url", "jobTitle", "description", "image", "knowsAbout", "sameAs"]) if (!person[k]?.length) fail(`Person without ${k} on ${where}`);
    const said = JSON.stringify(person);
    if ((identity[lang] ??= said) !== said) fail(`the Person on ${where} differs from the other ${lang} pages`);
    for (const n of nodes) if (n !== person && [n.sameAs ?? []].flat().some((u) => person.sameAs.includes(u))) fail(`${n["@type"]} on ${where} claims to be the same as the author's profile`);
  }
  const ofType = (t) => nodes.filter((n) => [n["@type"]].flat().includes(t));
  for (const t of ["Person", "WebSite"]) if (ofType(t).length !== 1) fail(`${ofType(t).length} ${t} entities on ${where}`);
  if (barePath(p.url) !== "/" && !ofType("BreadcrumbList").some((b) => b.itemListElement?.length >= 2)) fail(`no breadcrumbs in the structured data of ${where}`);
  if (/^\/blog\/(?!page\/|category\/)[^/]+$/.test(barePath(p.url))) {
    const [a] = ofType("BlogPosting");
    if (!a) fail(`no BlogPosting on ${where}`);
    else {
      for (const k of ["headline", "description", "datePublished", "author", "image", "inLanguage"]) if (!a[k]) fail(`BlogPosting without ${k} on ${where}`);
      if (lastmod && (a.dateModified ?? a.datePublished).slice(0, 10) !== lastmod.slice(0, 10)) fail(`dateModified ${a.dateModified} but lastmod ${lastmod} on ${where}`);
    }
  }
}

const plain = (html) => decodeEntities(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

/** What the markup says about the text: emphasis, outline, and where links lead. */
function checkStructure(where, html) {
  const body = html.replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, "");
  const bold = [...body.matchAll(/<(strong|b)(?=[\s>])[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => plain(m[2]));
  if (bold.includes("")) fail(`${bold.filter((t) => !t).length} empty <b>/<strong> on ${where}`);
  if (bold.length > MAX_BOLD) fail(`${bold.length} <b>/<strong> on ${where} (> ${MAX_BOLD}): is one used for styling?`);

  const headings = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [Number(m[1]), plain(m[2])]);
  let previous = 0;
  for (const [level, text] of headings) {
    if (!text) fail(`empty <h${level}> on ${where}`);
    if (previous && level > previous + 1) fail(`<h${level}> "${text}" follows an <h${previous}> on ${where}`);
    previous = level;
  }

  // The same words must not lead to different pages. Sections of the homepage
  // (/en#work beside /en/work) are the navigation's own, and a link inside a
  // paragraph is explained by its sentence.
  const targets = new Map();
  for (const m of body.replace(/<p[\s>][\s\S]*?<\/p>/g, "").matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const href = attr(m[1], "href");
    if (!href?.startsWith("/") || /^\/[a-z]{2}#/.test(href)) continue;
    const text = decodeEntities(attr(m[1], "aria-label") || "") || plain(m[2]) || decodeEntities(attr(m[2], "alt") || "");
    if (!text) fail(`link without text to ${href} on ${where}`);
    targets.set(text, (targets.get(text) ?? new Set()).add(href.split("#")[0]));
  }
  for (const [text, to] of targets) if (to.size > 1) fail(`"${text}" leads to ${[...to].join(" and ")} on ${where}`);
}

/** hreflang: complete, reciprocal, the same page in each language, x-default in English. */
function checkAlternates(where, url, alts, urls) {
  const siblings = urls.filter((u) => barePath(u) === barePath(url));
  const codes = Object.keys(alts);
  if (siblings.length < 2) {
    if (codes.length) fail(`${where} lists other languages but the page has one`);
    return;
  }
  for (const s of siblings) if (alts[localeOf(s)] !== s) fail(`${where} does not list ${s} as ${localeOf(s)}`);
  if (alts["x-default"] !== siblings.find((s) => localeOf(s) === "en")) fail(`${where}: x-default is ${alts["x-default"]}`);
  if (codes.length !== siblings.length + 1) fail(`${where} lists ${codes.join(", ")}, expected ${siblings.length + 1} alternates`);
}

async function get(url, opts = {}) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: "manual", ...opts, signal: AbortSignal.timeout(20000) });
      const body = opts.method === "HEAD" ? "" : await res.text();
      return { status: res.status, location: res.headers.get("location"), body, headers: res.headers };
    } catch (e) {
      if (attempt === 2) return { status: 0, error: String(e), body: "" };
    }
  }
}

/** Follows redirects manually so loops and chains are visible. */
async function resolve(url, max = 5) {
  const hops = [];
  let cur = url;
  for (let i = 0; i <= max; i++) {
    const r = await get(cur, { method: "GET" });
    if (r.status >= 300 && r.status < 400 && r.location) {
      const next = new URL(r.location, cur).toString();
      if (hops.includes(next)) return { status: r.status, hops, loop: true };
      hops.push(next);
      cur = next.startsWith(ORIGIN) ? toLocal(next) : next;
      continue;
    }
    return { ...r, hops, final: cur };
  }
  return { status: 0, hops, chain: true };
}

async function pool(items, n, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    }),
  );
  return out;
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return m ? m[1].replace(/&amp;/g, "&") : undefined;
};
const meta = (html, key) => {
  for (const t of html.match(/<meta [^>]*>/gi) || []) {
    if (attr(t, "name") === key || attr(t, "property") === key) return attr(t, "content");
  }
  return undefined;
};

function scanConfidential(label, raw, terms) {
  for (const term of confidentialIn(raw, terms)) fail(`confidential term ${term} in ${label}`);
}

async function main() {
  console.log(`check-site: ${BASE} (canonical origin ${ORIGIN})`);
  const terms = confidentialTerms(ROOT);

  // --- robots
  const robots = await get(`${BASE}/robots.txt`);
  if (robots.status !== 200) fail(`robots.txt ${robots.status}`);
  if (!robots.body.includes(`${ORIGIN}/sitemap.xml`)) fail("robots.txt does not name the sitemap");
  for (const p of ["/admin", "/api/"]) if (!robots.body.includes(`Disallow: ${p}`)) fail(`robots.txt does not disallow ${p}`);

  // --- sitemap
  const sm = await get(`${BASE}/sitemap.xml`);
  if (sm.status !== 200) fail(`sitemap ${sm.status}`);
  const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const dup = urls.filter((u, i) => urls.indexOf(u) !== i);
  if (dup.length) fail(`sitemap duplicates: ${dup.join(", ")}`);
  // Every page has a language in its address, and each language's version
  // lists all the others, itself included.
  const alternates = new Map(
    [...sm.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => [
      m[1].match(/<loc>([^<]+)</)[1],
      Object.fromEntries([...m[1].matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((a) => [a[1], a[2]])),
    ]),
  );
  const lastmods = new Map([...sm.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => [m[1].match(/<loc>([^<]+)</)[1], m[1].match(/<lastmod>([^<]+)</)?.[1]]));
  const disallowed = [...robots.body.matchAll(/^Disallow:\s*(\/[^\s*$]*)/gim)].map((m) => m[1]);
  const languages = new Set(urls.map((u) => localeOf(u)));
  if (languages.has(undefined)) fail(`sitemap URL without a language: ${urls.find((u) => !localeOf(u))}`);
  if (!languages.has("en")) fail("the sitemap has no English page");
  for (const [u, alts] of alternates) checkAlternates(`sitemap entry ${toPath(u)}`, u, alts, urls);
  for (const u of urls) {
    if (!u.startsWith(ORIGIN)) fail(`sitemap URL outside origin: ${u}`);
    if (/\/(admin|api|access)(\/|$)/.test(u)) fail(`private route in sitemap: ${u}`);
  }
  // A page whose translation is out of date is served in English with noindex.
  // On 2026-12-22 Google read /de in that state and dropped it. An article may
  // wait for its translation; a language's homepage may not.
  for (const l of languages) {
    if (!urls.includes(`${ORIGIN}/${l}`)) fail(`the homepage /${l} is not indexable: its translation is missing or out of date (src/content/locales)`);
    for (const page of ["/work", "/blog", "/cv"]) if (!urls.includes(`${ORIGIN}/${l}${page}`)) warn(`/${l}${page} is not indexable until its translation is complete`);
  }
  // Text copies of the site for AI tools; in search results they competed with
  // the real pages.
  for (const f of ["/llms.txt", "/llms-full.txt"]) {
    if (!/noindex/.test((await get(`${BASE}${f}`)).headers?.get("x-robots-tag") || "")) fail(`${f} can appear in search results: no noindex header`);
  }
  scanConfidential("sitemap.xml", sm.body, terms);

  const pages = await pool(urls, 8, async (u) => ({ url: u, ...(await get(toLocal(u))) }));
  const titles = new Map();
  const descs = new Map();
  const links = new Set();
  /** Page -> internal pages it links to. */
  const outgoing = new Map();
  const images = new Set();
  const external = new Set();
  /** Share image URL -> { pages that name it, declared size }. */
  const shareImages = new Map();
  const addShareImage = (src, where, size) => {
    if (!src.startsWith(`${ORIGIN}/`)) return fail(`share image is not an absolute ${ORIGIN} URL on ${where}: ${src}`);
    const known = shareImages.get(src) ?? { pages: [], size };
    known.pages.push(where);
    known.size ??= size;
    shareImages.set(src, known);
  };

  for (const p of pages) {
    const where = toPath(p.url);
    if (p.status !== 200) {
      fail(`sitemap URL ${where} -> ${p.status}${p.location ? ` (${p.location})` : ""}`);
      continue;
    }
    const html = p.body;
    scanConfidential(where, html, terms);
    // The plain-text views (/llms-full.txt, /index.md) are in the sitemap but
    // are not HTML: they are scanned and must be well-formed text, and the
    // page checks below (title, canonical, one h1, …) do not apply.
    if (!/^text\/html/.test(p.headers.get("content-type") || "")) {
      if (!/^text\/(plain|markdown)/.test(p.headers.get("content-type") || "")) fail(`unexpected content type on ${where}`);
      if (!/^# \S/.test(html)) fail(`${where} does not start with an H1`);
      if (/undefined|\[object Object\]/.test(html)) fail(`${where} contains undefined/[object Object]`);
      continue;
    }
    // A rendering bug shows up as a whole text node ("undefined", "null",
    // "NaN") or a stringified object; prose and code samples that mention
    // these words are fine.
    const markup = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<(pre|code)[\s\S]*?<\/\1>/gi, "");
    if (/>\s*(undefined|null|NaN)\s*</.test(markup) || markup.includes("[object Object]")) fail(`"undefined"/"null"/"NaN"/"[object Object]" rendered on ${where}`);

    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
    if (!title) fail(`no <title> on ${where}`);
    // Titles must differ within a language; "Blog" may read the same in two.
    else {
      const key = `${where.split("/")[1]} ${title}`;
      titles.set(key, [...(titles.get(key) || []), where]);
    }
    const desc = meta(html, "description");
    if (!desc) fail(`no meta description on ${where}`);
    else {
      descs.set(desc, [...(descs.get(desc) || []), where]);
      const text = decodeEntities(desc);
      if (snippetWidth(text) > SNIPPET_MAX_PX) fail(`meta description ${snippetWidth(text)} px wide (> ${SNIPPET_MAX_PX}) on ${where}`);
    }
    const kb = Math.round(Buffer.byteLength(html) / 1000);
    if (kb > MAX_HTML_KB) fail(`${where} is ${kb} KB of HTML (> ${MAX_HTML_KB})`);
    const lang = (html.match(/<html[^>]* lang="([^"]+)"/) || [])[1];
    if (lang !== localeOf(p.url)) fail(`<html lang="${lang}"> on ${where}`);
    const pageAlternates = Object.fromEntries((html.match(/<link rel="alternate"[^>]*hrefLang[^>]*>/gi) || []).map((t) => [attr(t, "hrefLang"), attr(t, "href")]));
    checkAlternates(where, p.url, pageAlternates, urls);
    checkStructure(where, html);
    checkIndexing(where, p, html, { disallowed, lastmod: lastmods.get(p.url), sitemapAlternates: alternates.get(p.url), pageAlternates, title, desc });
    const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (!canonical) fail(`no canonical on ${where}`);
    else if (canonical !== p.url) fail(`canonical mismatch on ${where}: ${canonical}`);
    for (const k of ["og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:image", "twitter:creator"]) if (!meta(html, k)) fail(`no ${k} on ${where}`);
    const ogImage = meta(html, "og:image");
    // A shared project or article must show itself, not the site's default card.
    if (/^\/(work|blog)\/(?!page\/|category\/)[^/]+/.test(barePath(p.url)) && /^https?:\/\/[^/]+\/opengraph-image$/.test(ogImage || "")) fail(`${where} is shared with the site's default image`);
    const [w, hgt] = [meta(html, "og:image:width"), meta(html, "og:image:height")];
    if (ogImage) addShareImage(ogImage, where, w && hgt ? `${w}x${hgt}` : undefined);
    const twitterImage = meta(html, "twitter:image");
    if (twitterImage) addShareImage(twitterImage, where);
    const robotsMeta = meta(html, "robots");
    if (robotsMeta && /noindex/.test(robotsMeta)) fail(`sitemap page is noindex: ${where}`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail(`${h1} <h1> elements on ${where}`);
    // The closed phone menu repeats the header's links if it is rendered.
    if (/id="mobile-nav"[^>]*>\s*<nav/.test(html)) fail(`the closed mobile menu is in the HTML of ${where}`);
    // Bangla text waits for this font; other languages must not download it.
    const bangla = /<link rel="preload" href="\/fonts\/noto-sans-bengali/.test(html);
    if (bangla !== /<html[^>]* lang="bn"/.test(html)) fail(`Bangla font ${bangla ? "preloaded" : "not preloaded"} on ${where}`);

    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try {
        for (const node of JSON.parse(m[1])["@graph"] ?? []) {
          for (const src of [node.image ?? []].flat()) if (typeof src === "string") addShareImage(src, where);
        }
      } catch (e) {
        fail(`invalid JSON-LD on ${where}: ${e.message}`);
      }
    }
    for (const m of html.matchAll(/<a [^>]*href="([^"]*)"/g)) {
      const h = m[1].replace(/&amp;/g, "&");
      if (h === "#" || h === "" || /(^|[/=])(undefined|null)([/&?#]|$)/.test(h)) fail(`bad href "${h}" on ${where}`);
      else if (h.startsWith("/")) {
        links.add(h.split("#")[0]);
        outgoing.set(where, (outgoing.get(where) ?? new Set()).add(h.split("#")[0]));
        // A query makes a second address for the same page.
        if (h.includes("?")) fail(`internal link with a query "${h}" on ${where}`);
      }
      else if (/^https?:/.test(h)) external.add(h);
    }
    for (const m of html.matchAll(/<img [^>]*>/g)) {
      const src = attr(m[0], "src");
      if (!src) fail(`<img> without src on ${where}`);
      else if (src.startsWith("/")) images.add(src);
      if (!attr(m[0], "alt")) fail(`<img> without alt on ${where}: ${src}`);
    }
  }
  for (const [t, ps] of titles) if (ps.length > 1) fail(`duplicate title "${t.slice(t.indexOf(" ") + 1)}" on ${ps.join(", ")}`);
  for (const ps of descs.values()) if (ps.length > 1) fail(`duplicate description on ${ps.join(", ")}`);

  // --- every page can be reached by links, not only through the sitemap
  for (const l of languages) {
    const depth = new Map([[`/${l}`, 0]]);
    for (const page of depth.keys()) {
      for (const to of outgoing.get(page) ?? []) if (to.startsWith(`/${l}`) && !depth.has(to)) depth.set(to, depth.get(page) + 1);
    }
    const own = urls.filter((u) => localeOf(u) === l).map(toPath);
    for (const u of own) if (!depth.has(u)) fail(`orphan page: no link path from /${l} to ${u}`);
    const deepest = Math.max(...own.map((u) => depth.get(u) ?? 0));
    if (deepest > baseline.maxClickDepth) fail(`/${l} has a page ${deepest} clicks from its homepage (baseline ${baseline.maxClickDepth})`);
    console.log(`/${l}: ${own.length} pages, deepest ${deepest} clicks from the homepage`);
    // A project needs more than its place in the lists: two other pages that
    // link to it, or visitors and crawlers hardly ever come across it.
    const lists = new Set([`/${l}`, `/${l}/work`, `/${l}/github`]);
    for (const u of own.filter((u) => /^\/\w+\/work\/[^/]+$/.test(u))) {
      const from = own.filter((p) => !lists.has(p) && p !== u && p !== `${u}/case-study` && outgoing.get(p)?.has(u));
      if (from.length < 2) fail(`${u} is linked from ${from.length} page(s) besides the lists, 2 are needed: ${from.join(", ")}`);
    }
    // Pages do not disappear by accident.
    if (own.length < baseline.minPages[l]) fail(`/${l} has ${own.length} indexable pages, the baseline is ${baseline.minPages[l]}. Intended? Update docs/engineering/BASELINE_METRICS.json and say why in docs/CHANGELOG.md`);
  }
  for (const l of Object.keys(baseline.minPages)) if (!languages.has(l)) fail(`/${l} is missing from the sitemap`);
  for (const r of baseline.requiredRoutes) if (!urls.includes(ORIGIN + r)) fail(`${r} is no longer an indexable page`);

  // --- internal links and images
  const linkResults = await pool([...links], 8, async (l) => ({ l, r: await resolve(BASE + l) }));
  for (const { l, r } of linkResults) {
    if (r.loop) fail(`redirect loop: ${l}`);
    else if (r.chain) fail(`redirect chain too long: ${l}`);
    else if (r.status !== 200) fail(`internal link ${l} -> ${r.status}`);
    else if (r.hops.length > 1) fail(`internal link ${l} takes ${r.hops.length} redirects`);
    else if (r.hops.length === 1) warn(`internal link ${l} redirects to ${toPath(r.hops[0])}`);
    for (const h of r.hops || []) scanConfidential(`redirect target of ${l}`, h, terms);
  }
  const imgResults = await pool([...images], 8, async (src) => ({ src, r: await get(BASE + src, { method: "HEAD" }) }));
  for (const { src, r } of imgResults) if (r.status !== 200) fail(`image ${src} -> ${r.status}`);

  // --- share images: fetched, not only named. A tag that points at a 404 looks
  // correct in the source and shows no picture anywhere.
  const shareResults = await pool([...shareImages], 8, async ([src, info]) => {
    for (let attempt = 0; ; attempt++) {
      try {
        const res = await fetch(toLocal(src), { redirect: "manual", signal: AbortSignal.timeout(30000) });
        return { src, info, status: res.status, type: res.headers.get("content-type") || "", body: Buffer.from(await res.arrayBuffer()) };
      } catch (e) {
        if (attempt === 2) return { src, info, status: 0, type: String(e), body: Buffer.alloc(0) };
      }
    }
  });
  let shareOk = 0;
  for (const { src, info, status, type, body } of shareResults) {
    const on = `${info.pages[0]}${info.pages.length > 1 ? ` and ${info.pages.length - 1} more` : ""}`;
    if (status !== 200) fail(`share image ${toPath(src)} -> ${status} (on ${on})`);
    else if (!/^image\//.test(type)) fail(`share image ${toPath(src)} is ${type} (on ${on})`);
    else if (type.startsWith("image/png") && info.size && `${body.readUInt32BE(16)}x${body.readUInt32BE(20)}` !== info.size) {
      fail(`share image ${toPath(src)} is ${body.readUInt32BE(16)}x${body.readUInt32BE(20)}, declared ${info.size}`);
    } else shareOk++;
  }
  console.log(`share images: ${shareOk} of ${shareImages.size} OK`);

  // --- feed
  const feed = await get(`${BASE}/feed.xml`);
  if (feed.status !== 200) fail(`feed.xml ${feed.status}`);
  if (!/^<\?xml[^>]*encoding="UTF-8"/i.test(feed.body.trim())) fail("feed.xml has no UTF-8 XML declaration");
  const items = [...feed.body.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  if (!items.length) fail("feed.xml has no items");
  for (const it of items) {
    const link = (it.match(/<link>([^<]+)<\/link>/) || [])[1];
    if (!link || !link.startsWith(ORIGIN)) fail(`feed item with bad link: ${link}`);
    else if (!urls.includes(link)) fail(`feed item not in sitemap: ${link}`);
    if (!/<title>[^<]+<\/title>/.test(it)) fail(`feed item without title: ${link}`);
    if (!/<pubDate>[^<]+<\/pubDate>/.test(it) || Number.isNaN(Date.parse((it.match(/<pubDate>([^<]+)</) || [])[1]))) fail(`feed item bad pubDate: ${link}`);
  }
  if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(feed.body.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, ""))) fail("feed.xml has an unescaped &");
  scanConfidential("feed.xml", feed.body, terms);

  // --- llms.txt: every link is a canonical sitemap URL, nothing confidential
  const llms = await get(`${BASE}/llms.txt`);
  if (llms.status !== 200) fail(`llms.txt ${llms.status}`);
  else {
    if (!/^text\/plain/.test(llms.headers.get("content-type") || "")) fail("llms.txt is not text/plain");
    if (!/^# \S/.test(llms.body)) fail("llms.txt does not start with an H1");
    const llmsLinks = [...llms.body.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    if (llmsLinks.length < 10) fail(`llms.txt has only ${llmsLinks.length} links`);
    const listed = new Set([...urls, `${ORIGIN}/feed.xml`]);
    for (const l of llmsLinks) if (!listed.has(l)) fail(`llms.txt links to ${l}, which is not a sitemap URL`);
    if (/undefined|\[object Object\]/.test(llms.body)) fail("llms.txt contains undefined/[object Object]");
    scanConfidential("llms.txt", llms.body, terms);
  }

  // --- convenience aliases (next.config.ts aliasRedirects) land on a 200
  for (const [from, to] of [["/index.html", "/en"], ["/about", "/en"], ["/contact", "/en"], ["/resume", "/en/cv"], ["/projects", "/en/work"], ["/en/about", "/en"], ["/rss.xml", "/feed.xml"]]) {
    const r = await resolve(BASE + from);
    const final = r.final ? new URL(r.final).pathname : "";
    if (r.status !== 200 || final !== to) fail(`alias ${from} -> ${final || "?"} (${r.status}), expected ${to}`);
  }

  // --- 404
  const nf = await get(`${BASE}/this-route-does-not-exist-${Date.now()}`);
  if (nf.status !== 404) fail(`unknown route answers ${nf.status}, not 404`);
  const nfWork = await get(`${BASE}/en/work/this-project-does-not-exist`);
  if (nfWork.status !== 404) fail(`unknown project answers ${nfWork.status}, not 404`);
  const nfBlog = await get(`${BASE}/en/blog/this-article-does-not-exist`);
  if (nfBlog.status !== 404) fail(`unknown article answers ${nfBlog.status}, not 404`);

  // --- browser JS
  const staticDir = path.join(ROOT, ".next/static");
  if (fs.existsSync(staticDir)) {
    const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
    const files = walk(staticDir);
    for (const f of files.filter((f) => f.endsWith(".js"))) scanConfidential(`browser chunk ${path.basename(f)}`, fs.readFileSync(f, "utf8"), terms);
    const maps = files.filter((f) => f.endsWith(".map"));
    if (maps.length) fail(`${maps.length} source maps in .next/static`);
  } else warn(".next/static not found: browser chunks not scanned");

  // --- external links (opt-in: network)
  if (EXTERNAL) {
    const ext = [...external].filter((u) => !u.startsWith(ORIGIN));
    const res = await pool(ext, 6, async (u) => {
      let r = await get(u, { method: "HEAD", redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (link check)" } });
      if (r.status === 0 || r.status === 405 || r.status === 403) r = await get(u, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (link check)" } });
      return { u, r };
    });
    for (const { u, r } of res) {
      if (!u.startsWith("https://")) fail(`external link not HTTPS: ${u}`);
      if (r.status >= 400 || r.status === 0) (/linkedin\.com/.test(u) && r.status === 999 ? warn : fail)(`external link ${u} -> ${r.status || r.error}`);
    }
    console.log(`external links checked: ${ext.length}`);
  }

  console.log(`pages: ${pages.length}, internal links: ${links.size}, images: ${images.size}, feed items: ${items.length}`);
  for (const w of warnings) console.log(`  warn: ${w}`);
  for (const f of failures) console.log(`  FAIL: ${f}`);
  console.log(failures.length ? `check-site: ${failures.length} failure(s)` : "check-site: OK");
  process.exit(failures.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
