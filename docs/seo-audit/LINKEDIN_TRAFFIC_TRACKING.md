# LinkedIn traffic tracking

## 1. The convention

Lower case, underscores, no spaces. Add to every rukon.dev link you post:

```
?utm_source=linkedin&utm_medium=social&utm_campaign=<campaign>
```

| Campaign | Use for |
| --- | --- |
| `engineering_showcase` | posts about a project |
| `technical_article` | posts that share an article |
| `career_update` | role, study and milestone posts |
| `profile_link` | the website field and Featured section of the profile |
| `share_button` | set by the site's own share links (source `linkedin`, `facebook`, `x` or `whatsapp`); do not use by hand |

Optional: `&utm_content=2027_01_07` (the post's date) to tell posts apart.

Ready to paste:

```
https://www.rukon.dev/en?utm_source=linkedin&utm_medium=social&utm_campaign=profile_link
https://www.rukon.dev/en/work/rpoms?utm_source=linkedin&utm_medium=social&utm_campaign=engineering_showcase
```

- Use `www.` and `/en/`: each saves a redirect before the page loads.
  `https://rukon.dev` also works and keeps the tags.
- `utm_medium=social` puts the visit in GA4's Organic Social channel. Keep
  `paid_social` for advertising.
- Never tag a link **inside** the site. It starts a new session and overwrites
  the real source. The code comment in `src/lib/campaign.ts` says the same.

## 2. Why tag at all

- Problem: without tags LinkedIn visits are split or lost.
- Evidence and cause: LinkedIn wraps links in `lnkd.in`, so visits appear as
  `linkedin.com / referral` and `lnkd.in / referral`, and visits from the phone
  app often carry no referrer and count as Direct.
- Solution: the convention above; the share link applies it automatically.

## 3. Verification

| Check, on production | Result |
| --- | --- |
| Tags survive `rukon.dev` → `www` → `/en` (2 redirects), old `/work/rpoms`, `/projects/rpoms`, `http://` | all kept |
| Canonical on a tagged address | the clean address, so tags create no duplicate pages |
| GA4 `page_view` on a tagged landing | carries all three tags |

## 4. Reading it in GA4

1. Reports > Acquisition > Traffic acquisition. Dimension: Session source /
   medium. Filter: `linkedin` or `lnkd`.
2. Add Session campaign as the second dimension to compare posts.
3. For the full picture, Explore > Free form with Session source matches regex
   `linkedin|lnkd`. Rows: Landing page, then Country. Values: Sessions, Engaged
   sessions, Returning users, Views.
4. Optional channel: Admin > Channel groups > copy the default, add "LinkedIn"
   with source matches `.*(linkedin|lnkd).*`, above Organic Social.

With one or two posts a week, compare months, not days.

## 5. Limits

Past LinkedIn referrals were not analysed: the GA4 reports were not accessible
(GOOGLE_ANALYTICS_AUDIT). Visits made before tagging cannot be relabelled.
