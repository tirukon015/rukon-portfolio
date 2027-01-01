# Production guardrails

Binding for every change, by a person or an AI agent. The owner updates the
site often with new work, and has lost days to agents that changed the design or
broke pages while adding text. These rules exist so that cannot happen again.

## 1. What an update is
The owner's notes about finished work are a **content update**. Put them in the
existing structure with the smallest correct change.

| The notes describe | It goes in |
| --- | --- |
| progress on a project already on the site | that project, `src/content/projects.ts`; same address |
| something with its own purpose and users | a new project, same file |
| one problem solved, useful to others | an article, `src/content/posts/articles/` |
| a new duty or role | `src/content/experience.ts` and `src/content/cv.ts` |
| a technology used in real work | `src/content/skills.ts`, and the project that shows it |

Not every update is a new project. Unsure between two: take the smaller.

## 2. Protected unless the owner names the change
Homepage layout and hero, navigation, header, footer, typography, colours,
spacing, buttons, cards, project and article layouts, animations, responsive
behaviour, mobile menu, language switcher, contact form, analytics.

- No new component where `src/components/ui/` or an existing template serves.
- A truly needed component follows `docs/DESIGN_SYSTEM.md`.
- No second design system, no new styling library.

## 3. Addresses and search
- Keep every address. If one must change: permanent redirect in
  `next.config.ts`, one hop, and update the links.
- Do not delete an established page because its text is refreshed.
- Metadata only through `pageMetadata()` (`src/lib/i18n/page-metadata.ts`) and
  the helpers in `src/lib/seo.ts`. Never by hand in a page.
- No `noindex` on a public page, except through that function.
- Do not weaken or skip a check so that a change passes. Fix the cause.
- `BASELINE_METRICS.json` and `performance-budget.json` change only for an
  intended reason, written in `docs/CHANGELOG.md` in the same pull request.

## 4. Languages
An out-of-date translation is listed in `src/content/locales/stale.ts` by its
**smallest part** (`projects.rpoms.facts.0.value`), not as a whole project or
page. A whole project or article there is served in English with `noindex` in
three languages until translated. The main pages may never be listed.

## 5. Content
- Only facts from the owner or the repositories. No invented figure, client,
  result, review or qualification.
- Employers and partners stay confidential (`src/lib/confidentiality/`). The
  repository is public: this covers docs, commits and pull requests too.
- No secrets in code, docs or logs.
- No filler text for search engines.

## 6. Before the merge
1. Own branch from `origin/main`. Never commit to `main` directly.
2. `git diff --stat origin/main`: every file must belong to the request. Undo
   the others.
3. The checks in `RELEASE_CHECKLIST.md`, including `npm run check:design`.
4. Red or unexplained: do not merge, do not deploy.

## 7. Scope of work with AI agents
Inspect only what the request touches. No full audit for an ordinary update.
Leave other people's branches, worktrees and uncommitted changes alone.
