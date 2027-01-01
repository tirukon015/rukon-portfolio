# Google Analytics 4 audit, 2027-01-01

**Status: reports not accessible** (same cause as
[Search Console](GOOGLE_SEARCH_CONSOLE_AUDIT.md)). No audience figure is given
here, and nothing is claimed about the two visitors from Germany beyond what
the owner reported. **Tracking itself was tested and works.**

## 1. Is tracking correct?

- Question: is every page view counted, once, with its campaign tags?
- Method: production pages opened in Chrome; the hits to Google were captured
  and stopped, so the test added nothing to the property.

| Check | Result |
| --- | --- |
| Tag loaded | once, `G-QVREJM3Q1C` |
| Landing with UTM tags through `/` | one `page_view`, address still carries all three tags |
| Home → blog → article | 3 pages, 3 `page_view` hits, right address and title each |
| Article → project | 2 pages, 2 hits |
| Console or page errors | none |

A hit for a page reached by a click can arrive about 5 to 10 seconds later:
GA4 batches. A Realtime check shorter than that looks like a missing page view.

- Change made: none. The configuration is right.
- Signed-in sessions and `/admin` never load the tag, by design, so the
  owner's own admin visits are not counted. Ordinary owner visits are.

## 2. Two visitors from Germany

Two is not a trend. Before drawing anything from it, rule out:

1. **The owner or a contact** on a VPN or travelling.
2. **Automated visits.** Many crawlers and monitoring tools run in Frankfurt
   data centres, and those that run JavaScript are counted. Signs: city
   Frankfurt or Falkenstein, 0 to 1 s engagement, one page, desktop Linux.
3. **Real readers.** Signs: engagement over 10 s, two or more pages, a German
   home ISP city, source `google / organic` or `linkedin`.

Where to look: Explore > Free form. Rows: Country, City, Session source /
medium, Landing page + query string. Columns: none. Values: Sessions, Engaged
sessions, Average engagement time. Filter Country = Germany, last 90 days.
GA4 does not show search queries; those come from Search Console filtered to
Germany.

German visitors already get a German site: `/` sends them to `/de`, and every
page exists in German. What is missing is a native speaker's review
(INTERNATIONAL_SEO_REPORT) and a consent step (next section).

## 3. Consent: a decision for the owner

- Problem: GA4 sets cookies for every visitor without asking. For visitors in
  Germany and the rest of the EEA, prior consent is generally required.
- Evidence: the tag loads for a first-time visitor with no prompt and no
  consent state is sent with the hit. The repository's own plan is
  [PRIVACY_AND_CONSENT_PLAN](../multilingual-audit/PRIVACY_AND_CONSENT_PLAN.md).
- Not changed: adding consent reduces what is measured in exactly the country
  of interest and adds a visible banner. That is the owner's call. This is an
  engineering note, not legal advice.
- Side benefit: the tag is the largest performance cost on the site
  (PERFORMANCE_OPTIMIZATION_REPORT).

## 4. Settings to check in the property

1. Admin > Data streams > Enhanced measurement: page changes based on browser
   history events (verified working), outbound clicks (gives LinkedIn and GitHub
   clicks without code).
2. Admin > Data retention: 14 months instead of the default 2.
3. Admin > Product links: link Search Console, which adds organic queries.
4. Admin > Internal traffic: define the owner's IP address.
