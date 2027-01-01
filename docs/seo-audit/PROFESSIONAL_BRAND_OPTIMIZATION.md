# Professional identity

## Consistency check

| Fact | Site | Result |
| --- | --- | --- |
| Name | Touhidul Islam Rukon | same in titles, schema, footer, share cards |
| Job title | IT Systems & Operations Lead | same in schema, hero, experience, footer |
| Place | Cyberjaya, Selangor, Malaysia | same |
| Profiles | LinkedIn, GitHub, X | `sameAs`; all links now on canonical hosts |
| Employer | not named | by design. Keep it so in any new text |

## Changed
- LinkedIn address: `https://www.linkedin.com/in/tirukon015` everywhere.
- Author card: the same introduction wherever a reader arrives.
- `WebSite.alternateName`.

Nothing was added about qualifications, employment or results.

## Not added, and why
- `alumniOf`: the current degree is in progress, so it would be untrue.
- `hasCredential`: the certificate is shown on `/cv` only; markup should
  describe what a page shows.

## For the owner, on LinkedIn (not done: outside the permission given)
1. Name: "Touhidul Islam Rukon", as on the site.
2. Headline that matches the site, for example: "IT Systems & Operations Lead |
   Full-Stack Developer (Next.js, PostgreSQL) | Cyberjaya".
3. Website field: the `profile_link` address in LINKEDIN_TRAFFIC_TRACKING.
4. Featured section: RPOMS, one article, the home page.
5. The same name, photo and link on GitHub and X. The repeated link between
   profiles is what lets search engines join them.
