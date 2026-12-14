import "server-only";
import { NextResponse } from "next/server";
import { readCookie } from "@/lib/access/request-cookies";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/access/service";
import { StorageUnavailableError, isDatabaseConfigured } from "@/lib/db/client";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";
import { SAFE_CONFIG, type I18nConfig } from "./config";
import { I18nSettingsError, listI18nAudit, readI18nConfig, type I18nAuditEntry } from "./config-store";
import { SUPPORTED_LOCALES, isValidLocale, type Locale } from "./locales";
import { refreshPages } from "./page-config";
import { translationStatus, type TranslationStatus } from "./translation-status";

/** What the settings screen shows, and what every change answers with. */
export type I18nAdminState = {
  config: I18nConfig;
  translations: Record<Locale, TranslationStatus>;
  audit: I18nAuditEntry[];
};

function translations(): I18nAdminState["translations"] {
  return Object.fromEntries(SUPPORTED_LOCALES.map((l) => [l, translationStatus(l)])) as I18nAdminState["translations"];
}

/** For the screen when the database cannot be read: what the site itself falls back to. */
export function unreadableState(): I18nAdminState {
  return { config: SAFE_CONFIG, translations: translations(), audit: [] };
}

export async function i18nAdminState(config?: I18nConfig): Promise<I18nAdminState> {
  return {
    config: config ?? (await readI18nConfig()),
    translations: translations(),
    audit: isDatabaseConfigured() ? await listI18nAudit() : [],
  };
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, private" } });
}

function refused(error: unknown) {
  if (error instanceof I18nSettingsError) return json({ error: error.message }, error.status);
  if (error instanceof StorageUnavailableError) {
    return json({ error: "No database is configured, so settings cannot be saved." }, 503);
  }
  console.error("Language settings failed:", error instanceof Error ? error.name : "error");
  return json({ error: "The settings could not be saved. Nothing was changed." }, 500);
}

const isAdmin = (request: Request) => verifyAdminSession(readCookie(request, ADMIN_COOKIE_NAME));

export async function readSettings(request: Request) {
  try {
    if (!(await isAdmin(request))) return json({ error: "Unauthorized. Admin session required." }, 401);
    return json({ ok: true, ...(await i18nAdminState()) });
  } catch (error) {
    console.error("Language settings could not be read:", error instanceof Error ? error.name : "error");
    return json({ error: "Storage is not reachable." }, 503);
  }
}

/**
 * Every change goes through here, so none can forget a check: same origin,
 * admin session, then the change, then the pages that depend on it.
 */
export async function changeSettings(
  request: Request,
  change: (body: Record<string, unknown>) => Promise<I18nConfig>
) {
  if (!isSameOrigin(request, "strict")) return crossOriginRefused();
  try {
    if (!(await isAdmin(request))) return json({ error: "Unauthorized. Admin session required." }, 401);

    let body: unknown = {};
    const text = await request.text();
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        return json({ error: "Invalid request body." }, 400);
      }
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) return json({ error: "Invalid request body." }, 400);

    const config = await change(body as Record<string, unknown>);
    refreshPages();
    return json({ ok: true, ...(await i18nAdminState(config)) });
  } catch (error) {
    return refused(error);
  }
}

/* Field readers. A wrong type is refused, never coerced. */

export function localeField(value: unknown): Locale {
  if (typeof value !== "string" || !isValidLocale(value)) throw new I18nSettingsError(400, "That is not a supported language.");
  return value;
}

export function booleanField(value: unknown, name: string): boolean {
  if (typeof value !== "boolean") throw new I18nSettingsError(400, `"${name}" must be true or false.`);
  return value;
}

export function countryField(value: unknown): string {
  const code = typeof value === "string" ? value.trim().toUpperCase() : "";
  if (!/^[A-Z]{2}$/.test(code)) throw new I18nSettingsError(400, "A country code is two letters, such as DE.");
  return code;
}

export function requireSomething(patch: object) {
  if (Object.keys(patch).length === 0) throw new I18nSettingsError(400, "Nothing to change.");
}
