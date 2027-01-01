import "server-only";
import type { about } from "@/content/about";
import type { CategoryMeta } from "@/content/categories";
import type { cv } from "@/content/cv";
import type { ExperienceEntry } from "@/content/experience";
import type { BlogPost } from "@/content/posts";
import type { ProjectCategoryInfo } from "@/content/project-categories";
import type { Project, WorkListItem } from "@/content/projects";
import type { footer, site } from "@/content/site";
import type { Capability, StackCategory } from "@/content/skills";
import type { Locale } from "@/lib/i18n/locales";
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { UiDictionary } from "./en/ui";
import { bn } from "./bn";
import { de } from "./de";
import { ms } from "./ms";
import { STALE_PAGES, STALE_TRANSLATIONS } from "./stale";

/**
 * Everything a language can translate, each part optional and laid over the
 * English original by `lib/i18n/content.ts`. Contract, file layout and checks:
 * docs/translation/ANTIGRAVITY_INSTRUCTIONS.md.
 *
 * `projects` and `posts` are keyed by PUBLIC slug. Translate from the public
 * text only: the confidentiality projector cleans English, not translations.
 */
export type LocaleContent = {
  /** The whole interface dictionary. TypeScript rejects one with a key missing. */
  ui?: UiDictionary;
  site?: TextOverlay<typeof site>;
  footer?: TextOverlay<typeof footer>;
  about?: TextOverlay<typeof about>;
  capabilities?: TextOverlay<Capability[]>;
  stack?: TextOverlay<StackCategory[]>;
  experience?: TextOverlay<ExperienceEntry[]>;
  cv?: TextOverlay<typeof cv>;
  projectCategories?: TextOverlay<ProjectCategoryInfo[]>;
  blogCategories?: TextOverlay<CategoryMeta[]>;
  experiments?: TextOverlay<WorkListItem[]>;
  projects?: Readonly<Record<string, TextOverlay<Project>>>;
  posts?: Readonly<Record<string, TextOverlay<BlogPost>>>;
};

export type TranslatedLocale = Exclude<Locale, "en">;

const registered: Record<TranslatedLocale, LocaleContent> = { de, ms, bn };
let override: Partial<Record<TranslatedLocale, LocaleContent>> | undefined;
let overrideFiles: typeof override;

const current = new Map<TranslatedLocale, LocaleContent>();

export function localeContent(locale: Locale): LocaleContent {
  if (locale === "en") return {};
  const given = override?.[locale];
  if (given) return given;
  let content = current.get(locale);
  if (!content) {
    content = withoutStale(registered[locale], STALE_TRANSLATIONS.map((s) => s.path));
    current.set(locale, content);
  }
  return content;
}

/**
 * A copy of `content` without the translations listed in `stale.ts`. Only the
 * objects and lists on each path are copied; a list keeps its length, with
 * the stale item left empty so the English one is shown in its place.
 */
export function withoutStale(content: LocaleContent, paths: readonly string[]): LocaleContent {
  let result: unknown = content;
  for (const path of paths) result = omit(result, path.split("."));
  return result as LocaleContent;
}

function omit(value: unknown, keys: readonly string[]): unknown {
  if (!value || typeof value !== "object" || keys.length === 0) return value;
  const [key, ...rest] = keys;
  if (Array.isArray(value)) {
    const i = Number(key);
    if (!Number.isInteger(i) || i < 0 || i >= value.length) return value;
    const copy = [...value];
    copy[i] = rest.length ? omit(copy[i], rest) : undefined;
    return copy;
  }
  const record = value as Record<string, unknown>;
  if (!(key in record)) return value;
  const copy = { ...record };
  if (rest.length) copy[key] = omit(record[key], rest);
  else delete copy[key];
  return copy;
}

/**
 * The translation files as they are, stale parts included. Only for deciding
 * whether a language is finished: an out-of-date page is still translated, it
 * is just not shown until it is translated again, and must not take the whole
 * language offline.
 */
export function registeredLocaleContent(locale: Locale): LocaleContent {
  if (locale === "en") return {};
  return overrideFiles?.[locale] ?? override?.[locale] ?? registered[locale];
}

/** Pages served as an English fallback because their translation is out of date (`stale.ts`). */
export function stalePages(locale: Locale): readonly string[] {
  if (locale === "en" || override?.[locale]) return [];
  return STALE_PAGES.map((s) => s.path);
}

/** Tests only: a stand-in translation, and the same with its out-of-date parts still in. */
export function setLocaleContentForTests(content: typeof override, files?: typeof override): void {
  override = content;
  overrideFiles = files;
}
