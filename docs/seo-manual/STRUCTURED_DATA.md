# Structured data

A hidden description of each page (JSON-LD) that tells search engines what it
is. It is generated from the same content as the page; you never write it.

| Page | Described as |
| --- | --- |
| Every page | `Person` (you) and `WebSite` |
| Home | `ProfilePage` about you |
| Article | `BlogPosting` by you, with dates; `FAQPage` where it has question headings |
| Project | `CreativeWork`; its case study `TechArticle` |
| `/work`, `/github`, blog categories | `CollectionPage` |
| Blog | `Blog` |
| Inner pages | `BreadcrumbList` |

Code: `src/lib/seo.ts`. Your facts: `src/content/site.ts`.

## Check it
1. <https://search.google.com/test/rich-results>, paste an article's address.
   Expect Article and Breadcrumbs, no errors.
2. <https://validator.schema.org> for everything else.

Warnings about optional fields are fine. Google stopped showing FAQ results in
May 2026, so seeing none is normal.

Never add ratings, reviews, awards or degrees you do not have.
