# Everyday SEO

## A new article
1. **One problem you really solved.** An exact error message or product name in
   the title is how a small site gets found.
2. **Title**: up to 60 characters, the important words first.
   Good: "postgres.js Pipelining Hangs Behind Supabase's Transaction Pooler".
3. **Description**: one or two full sentences, up to 160 characters.
4. **First paragraph**: the answer, then the story.
5. **Headings** that say something; a question where people ask one.
6. **Links**: one to a related article, one to the project. And add one from an
   older article to this one.
7. Only real figures. No employer's name: the checks stop it.

Files: `src/content/posts/articles/<address>.ts`, listed in
`src/content/posts/index.ts`. Claude Code can do this from your notes.

Title, canonical address, sitemap entry, share image and structured data are
then made automatically.

## Updating
Real change: set `updated` to today. Do not change dates to look fresh; search
engines notice.

## Changing an address
Avoid it. If you must, add a permanent redirect in `next.config.ts`, or the
page loses what it earned.

## What to ignore
Keyword density, the keywords tag, paid link offers, "submit to 500
directories", and anyone promising a position.

## Checks that run on every pull request
Broken links and images, missing or duplicate titles, wrong canonical or
language tags, share images, confidential names, speed budgets, accessibility.
