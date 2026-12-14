"use client";

import { useState } from "react";
import { History, Plus, RotateCcw, Trash2 } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Container } from "@/components/ui/container";
import type { I18nAdminState } from "@/lib/i18n/admin-api";
import type { CountryRule } from "@/lib/i18n/config";
import { LOCALE_META, SUPPORTED_LOCALES, isValidLocale, type Locale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

const ENGLISH_NAMES: Record<Locale, string> = { en: "English", de: "German", ms: "Malay", bn: "Bangla" };

const fieldClass =
  "h-10 rounded-lg border border-border-strong bg-bg px-3 text-sm text-text disabled:cursor-not-allowed disabled:opacity-50";
const buttonClass =
  "inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-text-muted transition-colors hover:border-border-strong hover:text-text disabled:pointer-events-none disabled:opacity-50";

type Props = {
  initialState: I18nAdminState;
  storage: "ok" | "not-configured" | "unreachable";
  countries: { code: string; name: string }[];
};

/**
 * Language settings. Every control saves at once and then shows what the
 * server says the settings now are, so the screen cannot show a state that
 * was not stored. Rules are checked on the server; the disabled controls
 * here only save the owner a refused click.
 */
export function LanguageSettingsView({ initialState, storage, countries }: Props) {
  const [state, setState] = useState(initialState);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [newCountry, setNewCountry] = useState("");
  const [newLocale, setNewLocale] = useState<Locale>("en");
  const [newAutomatic, setNewAutomatic] = useState(true);

  const { config, translations, audit } = state;
  const locked = busy || storage !== "ok";
  // The server's names: a browser may call a country something else, and the
  // two renders would then differ.
  const names = new Map(countries.map((c) => [c.code, c.name]));
  const nameOf = (code: string) => names.get(code) ?? code;
  const mapped = new Set(config.countries.map((c) => c.code));
  const rules = [...config.countries].sort((a, b) => nameOf(a.code).localeCompare(nameOf(b.code), "en"));

  async function save(method: string, path: string, body: unknown, done: string): Promise<boolean> {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/i18n/${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        setNotice({ tone: "error", text: json?.error ?? "The change was not saved." });
        return false;
      }
      setState({ config: json.config, translations: json.translations, audit: json.audit });
      setNotice({ tone: "ok", text: done });
      return true;
    } catch {
      setNotice({ tone: "error", text: "Network error. The change may not have been saved: reload to check." });
      return false;
    } finally {
      setBusy(false);
    }
  }

  const localeOptions = (selected: Locale) =>
    SUPPORTED_LOCALES.filter((l) => config.enabled.includes(l) || l === selected).map((l) => (
      <option key={l} value={l} disabled={!config.enabled.includes(l)}>
        {ENGLISH_NAMES[l]}
        {config.enabled.includes(l) ? "" : " (disabled)"}
      </option>
    ));

  return (
    <div className="pt-10 pb-24 sm:pb-32">
      <Container>
        <AdminHeader title="Language Settings" />

        {storage !== "ok" && (
          <p role="alert" data-storage-warning className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-text">
            {storage === "not-configured"
              ? "No database is connected (DATABASE_URL is not set), so these are the built-in defaults and cannot be changed. See docs/DATABASE.md."
              : "The database is not reachable right now. The site is using the last settings it read, or English only. Nothing can be changed."}
          </p>
        )}

        <div role="status" aria-live="polite">
          {notice && (
            <p
              className={cn(
                "mt-6 rounded-xl border p-4 text-sm text-text",
                notice.tone === "ok" ? "border-emerald-500/40 bg-emerald-500/10" : "border-red-500/40 bg-red-500/10"
              )}
            >
              {notice.text}
            </p>
          )}
        </div>

        <section aria-labelledby="languages-heading" className="mt-12">
          <h2 id="languages-heading" className="text-xl font-semibold text-text">
            Languages
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-muted">
            A disabled language has no pages, is not in the language menu, the sitemap or hreflang, and no country is sent
            to it. Its translation files stay. A language can be enabled once its translation is complete.
          </p>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {SUPPORTED_LOCALES.map((locale) => {
              const enabled = config.enabled.includes(locale);
              const translation = translations[locale];
              return (
                <li key={locale} data-language={locale} className="flex flex-wrap items-start justify-between gap-4 py-5">
                  <div className="min-w-0 max-w-2xl">
                    <p className="text-sm text-text">
                      <span className="font-medium">{ENGLISH_NAMES[locale]}</span>{" "}
                      <span className="text-text-muted" lang={locale}>
                        {LOCALE_META[locale].nativeName}
                      </span>{" "}
                      <span className="font-mono text-xs text-text-faint">/{locale}</span>
                    </p>
                    <p className="mt-1 text-sm text-text-muted">
                      {locale === "en"
                        ? "Always enabled. Other languages fall back to it."
                        : `Translated: ${translation.projects.done} of ${translation.projects.total} projects, ${translation.posts.done} of ${translation.posts.total} articles.`}
                    </p>
                    {!translation.ready && (
                      <details className="mt-1 text-sm text-text-muted">
                        <summary className="cursor-pointer">
                          {translation.missing.length} required parts are missing
                        </summary>
                        <p className="mt-2 break-words font-mono text-xs">{translation.missing.join(", ")}</p>
                      </details>
                    )}
                  </div>
                  <Switch
                    label={`${ENGLISH_NAMES[locale]} enabled`}
                    checked={enabled}
                    disabled={locked || locale === "en" || (!enabled && !translation.ready)}
                    onChange={(next) =>
                      void save("PATCH", `languages/${locale}`, { enabled: next }, `${ENGLISH_NAMES[locale]} is now ${next ? "enabled" : "disabled"}.`)
                    }
                    text={enabled ? "Enabled" : "Disabled"}
                  />
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="routing-heading" className="mt-14">
          <h2 id="routing-heading" className="text-xl font-semibold text-text">
            First visit
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-muted">
            Applies to www.rukon.dev without a language in the address. A language the visitor picked from the menu always
            comes first, then the country rule, then the fallback.
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-5">
            <label className="flex flex-col gap-2 text-sm text-text-muted">
              Global fallback
              <select
                className={fieldClass}
                value={config.fallback}
                disabled={locked}
                onChange={(e) => {
                  const fallback = e.target.value;
                  if (isValidLocale(fallback)) void save("PUT", "settings", { fallback }, `The fallback is now ${ENGLISH_NAMES[fallback]}.`);
                }}
              >
                {localeOptions(config.fallback)}
              </select>
            </label>
            <Switch
              label="Use country rules"
              checked={config.countryDetection}
              disabled={locked}
              onChange={(countryDetection) =>
                void save("PUT", "settings", { countryDetection }, `Country rules are now ${countryDetection ? "on" : "off"}.`)
              }
              text="Use country rules"
            />
          </div>
        </section>

        <section aria-labelledby="countries-heading" className="mt-14">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 id="countries-heading" className="text-xl font-semibold text-text">
                Countries
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-text-muted">A country that is not listed gets the global fallback.</p>
            </div>
            <button
              type="button"
              className={buttonClass}
              disabled={locked}
              onClick={() => {
                if (window.confirm("Replace all country rules and the fallback with the defaults? Germany gets German, everywhere else English.")) {
                  void save("POST", "restore-defaults", undefined, "Defaults restored. Enabled languages were not changed.");
                }
              }}
            >
              <RotateCcw size={14} /> Restore defaults
            </button>
          </div>

          {/* Scrolls on its own on a narrow screen; focusable so a keyboard can scroll it. */}
          <div className="relative mt-6 overflow-x-auto" role="region" aria-labelledby="countries-heading" tabIndex={0}>
            <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-faint">
                  <th scope="col" className="py-3 pr-4 font-medium">Country</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Code</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Language</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Automatic</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Current status</th>
                  <th scope="col" className="py-3 font-medium"><span className="sr-only">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule.code} data-country={rule.code} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium text-text">{nameOf(rule.code)}</th>
                    <td className="py-3 pr-4 font-mono text-text-muted">{rule.code}</td>
                    <td className="py-3 pr-4">
                      <select
                        aria-label={`Language for ${nameOf(rule.code)}`}
                        className={fieldClass}
                        value={rule.locale}
                        disabled={locked}
                        onChange={(e) =>
                          void save("PATCH", `countries/${rule.code}`, { locale: e.target.value }, `${nameOf(rule.code)} was updated.`)
                        }
                      >
                        {localeOptions(rule.locale)}
                      </select>
                    </td>
                    <td className="py-3 pr-4">
                      <Switch
                        label={`Automatic for ${nameOf(rule.code)}`}
                        checked={rule.automatic}
                        disabled={locked || (!rule.automatic && !config.enabled.includes(rule.locale))}
                        onChange={(automatic) =>
                          void save("PATCH", `countries/${rule.code}`, { automatic }, `${nameOf(rule.code)} was updated.`)
                        }
                        text={rule.automatic ? "On" : "Off"}
                      />
                    </td>
                    <td className="py-3 pr-4 text-text-muted">{statusOf(rule, state)}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        aria-label={`Remove ${nameOf(rule.code)}`}
                        disabled={locked}
                        className="grid h-10 w-10 place-items-center rounded-full text-text-muted transition-colors hover:text-text disabled:opacity-50"
                        onClick={() => {
                          if (window.confirm(`Remove the rule for ${nameOf(rule.code)}?`)) {
                            void save("DELETE", `countries/${rule.code}`, undefined, `${nameOf(rule.code)} was removed.`);
                          }
                        }}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rules.length === 0 && <p className="py-6 text-sm text-text-muted">No country rules. Every first visit gets the fallback.</p>}
          </div>

          <form
            className="mt-6 flex flex-wrap items-end gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newCountry) return;
              const body = { code: newCountry, locale: newLocale, automatic: newAutomatic };
              if (await save("POST", "countries", body, `${nameOf(newCountry)} was added.`)) setNewCountry("");
            }}
          >
            <label className="flex flex-col gap-2 text-sm text-text-muted">
              Add a country
              <select className={cn(fieldClass, "w-64 max-w-full")} value={newCountry} disabled={locked} onChange={(e) => setNewCountry(e.target.value)}>
                <option value="">Choose a country</option>
                {countries.filter((c) => !mapped.has(c.code)).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-text-muted">
              Language
              <select
                className={fieldClass}
                value={newLocale}
                disabled={locked}
                onChange={(e) => {
                  if (isValidLocale(e.target.value)) setNewLocale(e.target.value);
                }}
              >
                {localeOptions(newLocale)}
              </select>
            </label>
            <Switch label="Automatic for the new country" checked={newAutomatic} disabled={locked} onChange={setNewAutomatic} text="Automatic" />
            <button type="submit" className={buttonClass} disabled={locked || !newCountry}>
              <Plus size={14} /> Add
            </button>
          </form>
        </section>

        <section aria-labelledby="history-heading" className="mt-14">
          <h2 id="history-heading" className="inline-flex items-center gap-2 text-xl font-semibold text-text">
            <History size={18} aria-hidden="true" /> Recent changes
          </h2>
          {audit.length === 0 ? (
            <p className="mt-4 text-sm text-text-muted">Nothing has been changed yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
              {audit.map((entry) => (
                <li key={entry.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                  <span className="text-text">
                    {entry.action.replaceAll("_", " ")} <span className="text-text-muted">({entry.target})</span>
                  </span>
                  {/* UTC, so the server and the browser print the same text. */}
                  <time dateTime={entry.createdAt} className="font-mono text-xs text-text-faint">
                    {entry.createdAt.slice(0, 16).replace("T", " ")} UTC
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </div>
  );
}

/** What a first visit from this country gets right now, and why. */
function statusOf(rule: CountryRule, { config }: I18nAdminState): string {
  const fallback = ENGLISH_NAMES[config.enabled.includes(config.fallback) ? config.fallback : "en"];
  if (!config.countryDetection) return `${fallback}: country rules are off`;
  if (!rule.automatic) return `${fallback}: automatic is off`;
  if (!config.enabled.includes(rule.locale)) return `${fallback}: waiting, ${ENGLISH_NAMES[rule.locale]} is disabled`;
  return `${ENGLISH_NAMES[rule.locale]}: active`;
}

function Switch({
  label,
  text,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  text: string;
  checked: boolean;
  disabled: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="inline-flex h-10 items-center gap-3 text-sm text-text-muted disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-6 w-11 items-center rounded-full border px-0.5 transition-colors",
          checked ? "justify-end border-accent bg-accent" : "justify-start border-border-strong bg-bg-elevated-2"
        )}
      >
        <span className={cn("h-4.5 w-4.5 rounded-full", checked ? "bg-accent-contrast" : "bg-text-muted")} />
      </span>
      {text}
    </button>
  );
}
