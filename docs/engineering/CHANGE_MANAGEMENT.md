# How changes are made

| Kind | Examples | Needs |
| --- | --- | --- |
| Content | new project, article, figure, role | checklist |
| Small fix | typo, broken link | checklist, `check:design` may be skipped |
| Design | layout, colour, a new component | the owner's explicit request, pictures before and after |
| Structure | addresses, languages, metadata code, dependencies | reason in the pull request, full `check:browser`, docs updated |
| Baseline | `BASELINE_METRICS.json`, `performance-budget.json` | reason in `docs/CHANGELOG.md` |

- One branch and one pull request per subject. Names: `content/…`, `fix/…`,
  `seo/…`, `docs/…`.
- The pull request says what changed, which pages, and the commit to go back to.
- `main` accepts a merge only when the "build" check passes; force-pushing and
  deleting `main` are off. The owner, as administrator, can override this in an
  emergency.
- Dependencies: free, maintained, and only if the same cannot be done with what
  is there. Look at `check:performance` before and after.
- Same pull request: `docs/CHANGELOG.md`, and `docs/FEATURES.md` or
  `docs/COMPONENT_MAP.md` if a feature or component changed.
