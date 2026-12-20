#!/usr/bin/env node
/**
 * Language settings, end to end: signs in as the administrator, saves changes
 * through the API, and checks that the first-visit router and the cached
 * pages follow without a restart or a deploy.
 *
 *   ADMIN_PASSWORD=… node scripts/check-language-settings.mjs [--base http://localhost:3100]
 *
 * It changes settings, so it refuses anything but a local server, and puts
 * the defaults back at the end. The server needs a throwaway database,
 * ADMIN_PASSWORD, ADMIN_SECRET, and VERCEL=1 so that it reads the country header.
 *
 * Languages with a finished translation are also switched on and off, and
 * their pages, hreflang, sitemap entries and menu are checked both ways.
 * Without one, the check is that they cannot be switched on.
 */
const args = process.argv.slice(2);
const BASE = (args.includes("--base") ? args[args.indexOf("--base") + 1] : process.env.CHECK_BASE) || "http://localhost:3100";
const SITE = process.env.SITE_ORIGIN || "https://www.rukon.dev";
const ORIGIN = new URL(BASE).origin;
if (!["localhost", "127.0.0.1"].includes(new URL(BASE).hostname)) {
  console.log("check-language-settings: REFUSED. It changes settings, so it only runs against a local server.");
  process.exit(1);
}

let passed = 0;
const failures = [];
const check = (name, ok, detail = "") => {
  if (ok) passed++;
  else failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

const get = (path, headers = {}) => fetch(BASE + path, { redirect: "manual", headers });
const login = await fetch(`${BASE}/api/admin/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: ORIGIN },
  body: JSON.stringify({ password: process.env.ADMIN_PASSWORD }),
});
const cookie = (login.headers.get("set-cookie") || "").split(";")[0];
if (!login.ok || !cookie) {
  console.log(`check-language-settings: could not sign in (status ${login.status})`);
  process.exit(1);
}
async function save(method, path, body) {
  const r = await fetch(`${BASE}/api/admin/i18n/${path}`, {
    method,
    headers: { "Content-Type": "application/json", Origin: ORIGIN, cookie },
    body: body && JSON.stringify(body),
  });
  return { status: r.status, json: await r.json() };
}
const firstVisit = async (country, preference) => {
  const r = await get("/", { ...(country ? { "x-vercel-ip-country": country } : {}), ...(preference ? { cookie: `portfolio_locale=${preference}` } : {}) });
  return new URL(r.headers.get("location"), BASE).pathname;
};

const start = await save("POST", "restore-defaults");
check("defaults restored", start.status === 200, `status ${start.status} ${start.json.error ?? ""}`);
check("Germany is the only automatic country", start.json.config?.countries.filter((c) => c.automatic).map((c) => c.code).join() === "DE");

const page = await (await get("/admin/language-settings", { cookie })).text();
check("the admin page shows the settings", /Global fallback/.test(page) && /Germany/.test(page) && /Bangladesh/.test(page) && /Malaysia/.test(page));

// Countries
check("add a country", (await save("POST", "countries", { code: "at", locale: "en", automatic: true })).status === 200);
check("a duplicate is refused", (await save("POST", "countries", { code: "AT", locale: "en", automatic: true })).status === 409);
check("an invalid code is refused", (await save("POST", "countries", { code: "ZZ", locale: "en", automatic: true })).status === 400);
check("an invalid language is refused", (await save("POST", "countries", { code: "FR", locale: "fr", automatic: true })).status === 400);
check("change a country", (await save("PATCH", "countries/AT", { automatic: false })).status === 200);
check("remove a country", (await save("DELETE", "countries/AT")).status === 200);
check("remove it again", (await save("DELETE", "countries/AT")).status === 404);
check("English cannot be disabled", (await save("PATCH", "languages/en", { enabled: false })).status === 409);

const expected = [];
for (const [locale, country] of [["de", "DE"], ["ms", "MY"], ["bn", "BD"]]) {
  const on = await save("PATCH", `languages/${locale}`, { enabled: true });
  if (!on.json.ok) {
    check(`${locale}: an unfinished translation cannot be enabled`, on.status === 409, `status ${on.status}`);
    check(`${locale}: ${country} gets English`, (await firstVisit(country)) === "/en");
    expected.push(`${locale} untranslated`);
    continue;
  }
  expected.push(`${locale} translated`);
  if (country !== "DE") {
    check(`${locale}: no visit is routed before the owner sets a rule`, (await firstVisit(country)) === "/en");
    await save("PATCH", `countries/${country}`, { locale, automatic: true });
  }
  check(`${locale}: ${country} gets it`, (await firstVisit(country)) === `/${locale}`, await firstVisit(country));
  check(`${locale}: elsewhere gets English`, (await firstVisit("US")) === "/en");
  check(`${locale}: a saved choice of English wins`, (await firstVisit(country, "en")) === "/en");
  const home = await get(`/${locale}`);
  const html = await home.text();
  check(`${locale}: its homepage is served`, home.status === 200 && new RegExp(`<html[^>]* lang="${locale}"`).test(html), `status ${home.status}`);
  // Indexing is checked on a translated page: a page whose translation is out
  // of date (src/content/locales/stale.ts, the homepage included) is an English
  // fallback and correctly points its canonical at English.
  const PROBE = "/work/rpoms";
  const probe = await (await get(`/${locale}${PROBE}`)).text();
  check(`${locale}: canonical is its own`, probe.includes(`<link rel="canonical" href="${SITE}/${locale}${PROBE}"`));
  const english = await (await get("/en")).text();
  const englishProbe = await (await get(`/en${PROBE}`)).text();
  check(`${locale}: the cached English page now lists it`, new RegExp(`hrefLang="${locale}" href="${SITE}/${locale}${PROBE}"`).test(englishProbe));
  check(`${locale}: the cached English page now offers it`, english.includes(`href="/${locale}"`));
  check(`${locale}: the sitemap lists it`, (await (await get("/sitemap.xml")).text()).includes(`<loc>${SITE}/${locale}${PROBE}</loc>`));

  check(`${locale}: switched off`, (await save("PATCH", `languages/${locale}`, { enabled: false })).status === 200);
  const off = await get(`/${locale}/work`);
  check(`${locale}: its pages lead to English`, off.status === 307 && new URL(off.headers.get("location"), BASE).pathname === "/en/work", `status ${off.status}`);
  check(`${locale}: ${country} gets English again`, (await firstVisit(country)) === "/en");
  check(`${locale}: gone from the English page`, !new RegExp(`href="(${SITE})?/${locale}["/]`).test(await (await get("/en")).text()));
  check(`${locale}: gone from the sitemap`, !(await (await get("/sitemap.xml")).text()).includes(`${SITE}/${locale}`));
}

const end = await save("POST", "restore-defaults");
check("defaults restored at the end", end.status === 200 && end.json.config.enabled.join() === "en");
check("the history recorded the changes", end.json.audit.length > 5);
await fetch(`${BASE}/api/admin/logout`, { method: "POST", headers: { Origin: ORIGIN, cookie } });
check("after signing out the session is refused", (await save("POST", "restore-defaults")).status === 401);

console.log(`check-language-settings: ${BASE} (${expected.join(", ")})`);
console.log(`passed: ${passed}, failed: ${failures.length}`);
for (const f of failures) console.log(`  FAIL  ${f}`);
console.log(failures.length ? "check-language-settings: FAILED" : "check-language-settings: OK");
process.exit(failures.length ? 1 : 0);
