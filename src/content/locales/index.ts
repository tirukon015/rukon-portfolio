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

export function localeContent(locale: Locale): LocaleContent {
  if (locale === "en") return {};
  return override?.[locale] ?? registered[locale];
}

/** Tests only: stands in for a translation that does not exist yet. */
export function setLocaleContentForTests(content: typeof override): void {
  override = content;
}
