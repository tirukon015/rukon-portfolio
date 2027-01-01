# Publishing and undoing

- Code: <https://github.com/tirukon015/rukon-portfolio>, branch `main`.
- Hosting: <https://vercel.com/rpoms/rukon-portfolio>.
- Whatever reaches `main` is published in about a minute or two.

## Publish
1. Make the change on a branch and open a pull request. Vercel adds a preview
   link; look at it.
2. Wait for the green tick on "build" (about 8 minutes). Red: do not merge.
3. Merge. In Vercel > Deployments the newest Production entry turns "Ready".
4. Open the site in a private window and check the changed page.

Full check of the live site, in the project folder (2 minutes):
```
npm run check:site -- --base https://www.rukon.dev
npm run check:functions -- --base https://www.rukon.dev
```

## Undo
Fastest, no code:
1. Vercel > Deployments.
2. The last good Production deployment > ⋯ > **Instant Rollback**.
3. The site is back within seconds. Vercel then stops publishing new pushes
   automatically until you choose "Undo Rollback" or promote a deployment.

In the code: on GitHub open the merged pull request > **Revert** > merge that.

The state before the January 2027 SEO work is the tag
`seo-mission-rollback-point`.

## Never
Put passwords or keys in the code. They live in Vercel > Settings >
Environment Variables. Never force-push `main`.
