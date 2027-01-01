# Release checklist

## 1. Before changing anything
- [ ] `git fetch origin && git switch -c content/<short-name> origin/main`
- [ ] Say in one sentence what changes, and which pages it touches.
- [ ] Open those pages on https://www.rukon.dev and look at them.

## 2. Check
```
npm run typecheck
npm run lint
npm test
npm run check:translations
npm run audit:articles
npm run build
npx next start -p 3100
```
In a second window:
```
npm run check:site
npm run check:design -- --changed /en,/en/work/<project>
npm run check:functions
npm run check:browser -- --quick
npm run check:performance
```
- [ ] `check:design`: every page you did not mean to change says "same". For the
      others, look at the pictures in `.design-diff/`.
- [ ] `git diff --stat origin/main` lists only files of this update.
- [ ] `docs/CHANGELOG.md` has an entry. English text changed: also
      `docs/translation/TRANSLATION_HANDOVER.md`.

## 3. Release
- [ ] Push, open a pull request, look at the Vercel preview on a phone.
- [ ] "build" is green (about 8 minutes). GitHub refuses the merge before that.
- [ ] Merge. Vercel publishes in 1 to 2 minutes.

## 4. After
- [ ] GitHub > Actions > **Verify production** is green. It starts by itself,
      checks the live site and tells Bing about changed pages.
- [ ] Open the changed page in a private window.
- [ ] New or much changed page: Search Console > URL inspection > Request
      indexing. Once.

## If production is wrong
1. Vercel > Deployments > last good Production deployment > ⋯ > Instant
   Rollback. Seconds, and nothing is lost.
2. Check: `npm run check:site -- --base https://www.rukon.dev`.
3. Repair on a branch: either a fix, or `git revert -m 1 <merge commit>`.
4. Release as above, then in Vercel choose "Undo Rollback": until then new
   releases are not published.

Never: force-push, `git reset --hard` on `main`, deleting a deployment or data.
Database migrations only go forward; a code rollback does not need one.
