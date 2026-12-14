# Translating rukon.dev: instructions

For the agent that writes the German, Malay or Bangla text. Read this file,
[TRANSLATION_HANDOVER.md](TRANSLATION_HANDOVER.md) §2 and §5, and the English
source you are translating. You do not need the rest of the repository.

## What you deliver

Text files under `src/content/locales/<code>/` (`de`, `ms` or `bn`). Nothing
else: no change to English, code, routes, settings or tests.

`src/content/locales/<code>/index.ts` collects them. Its type, `LocaleContent`
in `src/content/locales/index.ts`, lists every part. Split large parts into
their own files and import them.

```ts
import type { LocaleContent } from "..";
import { ui } from "./ui";
import { site } from "./site";
import { rpoms } from "./projects/rpoms";

export const de: LocaleContent = {
  ui,
  site,
  projects: { rpoms },
  posts: {},
};
```

Keep the export name (`de`, `ms`, `bn`). Import nothing from `src/content/`
except types.

## Two kinds of file

**`ui`: the complete interface dictionary.** Same keys as
`src/content/locales/en/ui.ts`, every value translated. TypeScript rejects a
missing key.
- Keep every `{placeholder}` exactly. Move it where the language needs it.
- Keep `**bold**` markers around the matching words.
- Plurals are `{ one, other }`. If the language has no separate form, write
  the same text twice.

**Everything else: an overlay.** The same shape as the English object, with
only the text. Leave out identifiers: slugs, links, dates, images, code,
`category`, `state`. They come from English, and the checker refuses them.

```ts
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const rpoms: TextOverlay<Project> = {
  tagline: "…",
  hrOverview: { valueProposition: "…", keyHighlights: ["…", "…"] },
};
```

- A list must have as many items as the English list, in the same order. In a
  list of objects, write `{}` for an item with nothing to translate.
- Article text: keep `[label](/address)` with the same address and translate
  the label; keep `` `code` `` as it is. Write links without a language.

## Order of work

1. The launch set in handover §5.1. A language can be enabled only when all of
   it is present.
2. The remaining projects, then the articles, newest first.

## Rules

- Translate the **public** text: the live page or `/llms-full.txt`. The source
  files contain confidential names that the site removes from English at
  render time. It cannot remove them from your text. Read handover §5.3 first.
- Keep the meaning, the figures and the caution. "Not connected" must not become
  "in progress". Add no claim.
- Keep personal, product, project and technology names.
- Page titles near 60 characters, descriptions near 160.
- Use one form of address throughout, and tell the owner which you chose.
- Do not leave English or placeholder text in a delivered part. Leave the part
  out instead: the site then shows English and says so.

## Check, then hand over

```
npm run check:translations -- de
npm run typecheck && npm run lint && npm test && npm run build
```

Then start the build and run `check:site`, `check:functions` and
`check:browser` (handover §5.6). German is longer than English: look at the
header, buttons and cards at 360 px.

Work on a branch. Update your row in handover §2 with the files, the commit and
the checks. Do not enable the language yourself: after the merge, the owner
reviews it and switches it on at `/admin/language-settings`.
