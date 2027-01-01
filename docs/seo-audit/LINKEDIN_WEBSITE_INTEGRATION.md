# LinkedIn visitors: the path through the site

Post → article or project → who is this? → contact

| Step | Problem | Evidence | Solution |
| --- | --- | --- | --- |
| Post | 13 projects previewed as the same generic card | share tags of 104 URLs | own card each |
| Landing | redirects when the short address is posted | `rukon.dev` takes 2 hops, 0.35 s | post the `www…/en/…` form; both work |
| Who is this? | an article ended without saying who wrote it or what else they do | article view | author card: role, place, About, GitHub |
| Contact | the only contact route was the header or footer | article and project views | "Contact" and "LinkedIn" in the card |
| Pass it on | no way to share | none existed | "Share on LinkedIn", a plain link, tagged `share_button`. No LinkedIn script or cookie |

- Component: `src/components/ui/author-card.tsx`, on all articles, project
  overviews and case studies, in all languages (share link: English only until
  its text is translated).
- Design: existing card style, tokens and translated text. The homepage design
  was not touched: it was restored at the owner's request on 21 December, and
  already has LinkedIn in its contact section and footer.
- Verified: 375 px and 1280 px, light and dark, English and German.

Nothing was posted, sent or read on LinkedIn.
