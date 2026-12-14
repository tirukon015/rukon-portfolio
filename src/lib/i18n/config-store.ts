import "server-only";
import { getDb, requireDb, type Db } from "@/lib/db/client";
import { DEFAULT_CONFIG, SAFE_CONFIG, countryName, type CountryRule, type I18nConfig } from "./config";
import { SUPPORTED_LOCALES, isValidLocale, type Locale } from "./locales";

/**
 * Where language settings are read and written: the tables of migration 002,
 * through the same database client as everything else.
 *
 * Reading never fails. No database means the defaults; a database that cannot
 * be reached means the last settings read, or English only. Writing always
 * fails loudly instead: an owner must never be told that something was saved
 * when it was not.
 */

/** A change the rules do not allow. The message is for the owner. */
export class I18nSettingsError extends Error {
  constructor(
    readonly status: 400 | 404 | 409,
    message: string
  ) {
    super(message);
    this.name = "I18nSettingsError";
  }
}

export type I18nAuditEntry = { id: string; action: string; target: string; before: unknown; after: unknown; createdAt: string };

async function readConfig(db: Db): Promise<I18nConfig> {
  // One statement, so the three tables are read at one moment.
  const { rows } = await db.query<{ settings: { country_detection: boolean; fallback_locale: string } | null; languages: string[] | null; countries: { code: string; locale: string; automatic: boolean }[] | null }>(
    `SELECT
       (SELECT to_jsonb(s) FROM i18n_settings s WHERE id = 1) AS settings,
       (SELECT jsonb_agg(locale) FROM supported_languages WHERE enabled) AS languages,
       (SELECT jsonb_agg(jsonb_build_object('code', country_code, 'locale', locale, 'automatic', automatic) ORDER BY country_code)
          FROM country_language_mappings) AS countries`
  );
  const row = rows[0];
  const enabled = new Set(row?.languages ?? []);
  const fallback = row?.settings?.fallback_locale;
  return {
    // Unknown codes (a language removed from the code) are ignored.
    enabled: SUPPORTED_LOCALES.filter((l) => l === "en" || enabled.has(l)),
    fallback: fallback && isValidLocale(fallback) ? fallback : "en",
    countryDetection: row?.settings?.country_detection ?? false,
    countries: (row?.countries ?? []).filter((c): c is CountryRule => isValidLocale(c.locale)),
  };
}

/* -------------------------------- Reading -------------------------------- */

const TTL_MS = 30_000;
type Cached = { value?: I18nConfig; readAt: number; pending?: Promise<I18nConfig> };
const globalStore = globalThis as typeof globalThis & { __portfolioI18n?: Cached };
const cached: Cached = (globalStore.__portfolioI18n ??= { readAt: 0 });

/**
 * The settings, for code that runs on every request (the first-visit router
 * and the proxy). Kept in memory for 30 seconds, so a change made on another
 * server instance takes at most that long to arrive here.
 */
export async function getI18nConfig(): Promise<I18nConfig> {
  const db = getDb();
  if (!db) return DEFAULT_CONFIG;
  if (cached.value && Date.now() - cached.readAt < TTL_MS) return cached.value;

  cached.pending ??= readConfig(db)
    .then((value) => (cached.value = value))
    .catch((error) => {
      console.error("[i18n] settings could not be read:", error instanceof Error ? error.name : "error");
      return cached.value ?? SAFE_CONFIG;
    })
    .finally(() => {
      // Set on failure too, so an outage is retried every 30 seconds rather
      // than on every request.
      cached.readAt = Date.now();
      cached.value ??= SAFE_CONFIG;
      cached.pending = undefined;
    });
  return cached.pending;
}

/** The settings straight from the database, for the admin screen and the page cache. Throws. */
export async function readI18nConfig(): Promise<I18nConfig> {
  const db = getDb();
  return db ? readConfig(db) : DEFAULT_CONFIG;
}

export function forgetI18nConfig(): void {
  cached.value = undefined;
  cached.readAt = 0;
}

export async function listI18nAudit(limit = 20): Promise<I18nAuditEntry[]> {
  const { rows } = await requireDb().query<{ id: string; action: string; target: string; before_state: unknown; after_state: unknown; created_at: Date }>(
    "SELECT id::text, action, target, before_state, after_state, created_at FROM i18n_audit_logs ORDER BY i18n_audit_logs.id DESC LIMIT $1",
    [limit]
  );
  return rows.map((r) => ({ id: r.id, action: r.action, target: r.target, before: r.before_state, after: r.after_state, createdAt: new Date(r.created_at).toISOString() }));
}

/* -------------------------------- Writing -------------------------------- */

/**
 * Every change runs in one transaction: lock the settings row (so two changes
 * cannot each pass a check the other has just broken), read, check, write,
 * record. Returns the settings as they now are.
 */
async function change(
  fn: (tx: Db, now: I18nConfig) => Promise<{ action: string; target: string; before: unknown; after: unknown } | null>
): Promise<I18nConfig> {
  const next = await requireDb().transaction(async (tx) => {
    await tx.query("SELECT 1 FROM i18n_settings WHERE id = 1 FOR UPDATE");
    const entry = await fn(tx, await readConfig(tx));
    if (entry) {
      await tx.query("INSERT INTO i18n_audit_logs (action, target, before_state, after_state) VALUES ($1, $2, $3, $4)", [
        entry.action,
        entry.target,
        entry.before === null ? null : JSON.stringify(entry.before),
        entry.after === null ? null : JSON.stringify(entry.after),
      ]);
    }
    return readConfig(tx);
  });
  forgetI18nConfig();
  return next;
}

function requireEnabled(config: I18nConfig, locale: Locale) {
  if (!config.enabled.includes(locale)) {
    throw new I18nSettingsError(409, "That language is disabled. Enable it first.");
  }
}

export function updateSettings(patch: { fallback?: Locale; countryDetection?: boolean }): Promise<I18nConfig> {
  return change(async (tx, now) => {
    if (patch.fallback) requireEnabled(now, patch.fallback);
    const before = { fallback: now.fallback, countryDetection: now.countryDetection };
    const after = { ...before, ...patch };
    if (before.fallback === after.fallback && before.countryDetection === after.countryDetection) return null;
    await tx.query("UPDATE i18n_settings SET fallback_locale = $1, country_detection = $2, updated_at = now() WHERE id = 1", [
      after.fallback,
      after.countryDetection,
    ]);
    return { action: "settings_updated", target: "global", before, after };
  });
}

/** Whether the language has a finished translation is the caller's check (`translationStatus`). */
export function setLanguageEnabled(locale: Locale, enabled: boolean): Promise<I18nConfig> {
  return change(async (tx, now) => {
    if (locale === "en" && !enabled) throw new I18nSettingsError(409, "English is always enabled.");
    if (!enabled && now.fallback === locale) {
      throw new I18nSettingsError(409, "This language is the global fallback. Choose another fallback first.");
    }
    if (now.enabled.includes(locale) === enabled) return null;
    await tx.query(
      `INSERT INTO supported_languages (locale, enabled) VALUES ($1, $2)
       ON CONFLICT (locale) DO UPDATE SET enabled = $2, updated_at = now()`,
      [locale, enabled]
    );
    return { action: "language_updated", target: locale, before: { enabled: !enabled }, after: { enabled } };
  });
}

export function addCountry(rule: CountryRule): Promise<I18nConfig> {
  return change(async (tx, now) => {
    if (!countryName(rule.code)) throw new I18nSettingsError(400, "That is not a country code.");
    requireEnabled(now, rule.locale);
    const { rowCount } = await tx.query(
      "INSERT INTO country_language_mappings (country_code, locale, automatic) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING",
      [rule.code, rule.locale, rule.automatic]
    );
    if (rowCount === 0) throw new I18nSettingsError(409, "That country already has a rule. Change the existing one.");
    return { action: "country_created", target: rule.code, before: null, after: { locale: rule.locale, automatic: rule.automatic } };
  });
}

export function updateCountry(code: string, patch: { locale?: Locale; automatic?: boolean }): Promise<I18nConfig> {
  return change(async (tx, now) => {
    const current = now.countries.find((c) => c.code === code);
    if (!current) throw new I18nSettingsError(404, "That country has no rule.");
    const before = { locale: current.locale, automatic: current.automatic };
    const after = { ...before, ...patch };
    if (before.locale === after.locale && before.automatic === after.automatic) return null;
    // Switching a rule off is always possible; pointing one at a disabled
    // language, or switching on one that does, is not.
    if (after.locale !== before.locale || (after.automatic && !before.automatic)) requireEnabled(now, after.locale);
    await tx.query("UPDATE country_language_mappings SET locale = $2, automatic = $3, updated_at = now() WHERE country_code = $1", [
      code,
      after.locale,
      after.automatic,
    ]);
    return { action: "country_updated", target: code, before, after };
  });
}

export function removeCountry(code: string): Promise<I18nConfig> {
  return change(async (tx, now) => {
    const current = now.countries.find((c) => c.code === code);
    if (!current) throw new I18nSettingsError(404, "That country has no rule.");
    await tx.query("DELETE FROM country_language_mappings WHERE country_code = $1", [code]);
    return { action: "country_deleted", target: code, before: { locale: current.locale, automatic: current.automatic }, after: null };
  });
}

/**
 * Puts the routing back to the default: Germany gets German, everywhere else
 * English. Which languages are switched on is left alone, because that says
 * what has been translated and is not a preference.
 */
export function restoreDefaults(): Promise<I18nConfig> {
  return change(async (tx, now) => {
    await tx.query("UPDATE i18n_settings SET fallback_locale = $1, country_detection = $2, updated_at = now() WHERE id = 1", [
      DEFAULT_CONFIG.fallback,
      DEFAULT_CONFIG.countryDetection,
    ]);
    await tx.query("DELETE FROM country_language_mappings");
    for (const c of DEFAULT_CONFIG.countries) {
      await tx.query("INSERT INTO country_language_mappings (country_code, locale, automatic) VALUES ($1, $2, $3)", [c.code, c.locale, c.automatic]);
    }
    const state = (c: I18nConfig) => ({ fallback: c.fallback, countryDetection: c.countryDetection, countries: c.countries });
    return { action: "defaults_restored", target: "global", before: state(now), after: state(DEFAULT_CONFIG) };
  });
}
