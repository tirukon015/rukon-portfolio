# Social sharing audit

## 1. Required tags
LinkedIn reads `og:title`, `og:description`, `og:image`, `og:url` and recommends
an image of 1200 x 627
([help page](https://www.linkedin.com/help/linkedin/answer/46687)).

| On all 940 pages | Before | After |
| --- | --- | --- |
| The four tags, canonical, Twitter card | present | present |
| Share image loads at its declared size | 743 of 743 | see the verification report |
| Projects and case studies with a picture of their own | 10 of 36 per language | 36 of 36 |
| Articles with their own card | 184 of 184 per language | same |
| Article and project `og:title` | ended in " \| Touhidul Islam Rukon" | the page's own title |

The broken article images known from December are fixed and stay fixed: the
check downloads every one.

## 2. Project cards
Category, name, one-line description, author. Projects with artwork (RPOMS,
ITMS, ResearchForge, DriveKeep, SpenDrop) keep it. ResearchForge's picture is
1440 x 900, so LinkedIn trims a little at top and bottom.

## 3. Known limits
- **Bangla**: the image renderer misplaces Bengali vowel signs. New project
  cards avoid Bengali text; article cards still show it
  (INTERNATIONAL_SEO_REPORT §5). Share the English address until decided.
- **Old previews**: LinkedIn keeps a preview for about a week. To refresh a
  project link you have posted before, paste it into
  <https://www.linkedin.com/post-inspector/> and press Inspect. Posts already
  published keep their old picture.
- Post Inspector needs a LinkedIn sign-in, so it was not run. Pages and images
  were fetched with LinkedIn's crawler name instead.
