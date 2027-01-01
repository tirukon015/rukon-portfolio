# Google Analytics

Open: <https://analytics.google.com/analytics/web/#/a419235863p568141451/reports/intelligenthome>

It answers "who came, from where, and what did they read". It does not show
what people typed into Google; Search Console does.

## Words
- **User**: a browser. One person on phone and laptop is two users.
- **Session**: one visit.
- **Engaged session**: lasted over 10 seconds, or had two or more pages.
- **Engagement rate**: engaged sessions as a share of all.
- **Source / medium**: where from, and how. `google / organic` is unpaid search.

## Five questions

| Question | Where |
| --- | --- |
| Is it working now? | Reports > Realtime. Open the site in a private window; you appear within about 30 seconds |
| Where do visitors come from? | Reports > Acquisition > Traffic acquisition |
| Which pages do they read? | Reports > Engagement > Pages and screens |
| Where do they land first? | Reports > Engagement > Landing page |
| Which countries? | Reports > User attributes > Demographic details |

Report names move now and then; the search box at the top finds them.

## Germany, or any country
1. Explore > Blank.
2. Dimensions: Country, City, Session source / medium, Landing page.
   Metrics: Sessions, Engaged sessions, Average engagement time per session.
3. Filter: Country exactly matches Germany. Dates: last 90 days.
4. Over 10 seconds and two pages: a reader. Zero seconds from Frankfurt or
   Falkenstein: probably a machine in a data centre.

Fewer than about 30 visits is too little to conclude anything.

## Set once
- Admin > Data retention > 14 months.
- Admin > Product links > Search Console links > Link.
- Admin > Data streams > Configure tag settings > Define internal traffic: add
  your own IP address.

## Good to know
- Page views are counted automatically, once each (tested 2027-01-01). Never
  add a second Analytics script or a manual `page_view`.
- It is not loaded while you are signed in to the admin area.
- Visitors with ad blockers are not counted. Real numbers are higher.
