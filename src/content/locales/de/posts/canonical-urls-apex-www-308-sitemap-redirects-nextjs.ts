// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Canonicals, die auf eine Weiterleitung zeigten: www oder Apex, Sitemaps und permanente Weiterleitungen in Next.js",
  "description": "Jedes Canonical, jede og:url und jeder Sitemap-Eintrag dieser Website nannte eine URL mit 308-Weiterleitung. Die Korrektur und die Entscheidungen zu Sitemap, Feed und Weiterleitungen in Next.js.",
  "tags": [
    "Technisches SEO",
    "Canonical URL",
    "Next.js",
    "Sitemap",
    "Weiterleitungen",
    "RSS",
  ],
  "seoTitle": "Canonical URL zeigt auf eine 308-Weiterleitung: die Lösung",
  "sections": [
    {
      "heading": "Der Fehler: Canonicals, die mit einer Weiterleitung antworteten",
      "body": [
        "Diese Website wird von `www.rukon.dev` ausgeliefert. Ein Request an die Apex-Domain, `rukon.dev`, erhält ein `308 Permanent Redirect` auf den www-Host. Das ist ein normales Setup. Das Problem war, dass die Website ihre absoluten URLs aus der Apex-Domain baute, sodass jeder Canonical-Link, jede `og:url` und jeder Sitemap-Eintrag eine URL nannte, die nicht mit 200 antwortete. Sie antwortete mit einer Weiterleitung auf die echte.",
        "Nichts sah kaputt aus. Seiten wurden gerendert, Links funktionierten, ein Browser folgte der Weiterleitung, ohne dass es jemand bemerkte. Aufgefallen ist es bei einem Content-Audit im September 2026, was typisch für diese Art von Fehler ist: Er zeigt sich erst, wenn jemand den Head einer Seite liest und dann die URL anfragt, die dort steht.",
        "Dieser Artikel richtet sich an alle, deren Next.js-Website unter zwei Hostnamen antwortet. Er behandelt die Korrektur und die zugehörigen URL-Entscheidungen zu Sitemap, Feed und permanenten Weiterleitungen.",
      ],
    },
    {
      "heading": "Eine Konstante für den Host, der mit 200 antwortet",
      "body": [
        "Ein Canonical-Tag ist eine Aussage darüber, welche URL die echte ist. Eine URL zu nennen, die weiterleitet, verlangt von einem Crawler, einen Umweg zu gehen, um die Seite zu finden, die man ihm gerade als kanonisch genannt hat. Die Korrektur bestand darin, den Host nicht mehr aus dem Domainnamen abzuleiten, sondern den ausliefernden Host explizit zu benennen:",
        {
          "caption": "Aus src/content/site.ts, Kommentar gekürzt.",
        },
        "Alles Absolute wird daraus gebaut. `BASE_URL` in `src/lib/seo.ts` ist `https://` plus dieser Host, `metadataBase` im Root-Layout ist `new URL(BASE_URL)`, und ein Helfer `absoluteUrl()` macht seitenrelative Pfade für JSON-LD, das absolute URLs erwartet, zu absoluten. Routen deklarieren Canonicals dann als relative Pfade, zum Beispiel `alternates: { canonical: \"/\" }`, und Next.js löst sie gegen `metadataBase` auf.",
        "Die angezeigte Domain blieb getrennt. `site.domain` ist weiterhin `rukon.dev` und wird nur als Text im Vorschaubild verwendet. \"Was wir drucken\" und \"worauf wir verlinken\" in zwei Feldern zu halten, verhindert, dass die nächste Änderung den Bug wieder einführt.",
      ],
    },
    {
      "heading": "Canonical ist nicht die Deployment-URL",
      "body": [
        "Die Startseite der E-Schrott-Plattform zeigt die andere Seite derselben Idee. Sie ist auf Vercel deployt, aber ihre Canonical URL, `og:url`, `robots.txt` und `sitemap.xml` zeigen alle auf die eigene Domain des Kunden, wie es das freigegebene Design und die Anforderungen festlegen. Diese Werte sind bewusst unabhängig von der URL, die das Deployment gerade hat, und sind daher bereits korrekt, sobald die eigene Domain verbunden wird. Mehr zum Markup dieser Seite steht in der [Fallstudie National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
        "In beiden Fällen gilt dieselbe Regel: Das Canonical nennt die URL, die indexiert werden soll und dort mit 200 antwortet, nicht die URL, auf der der Build zufällig lief.",
      ],
    },
    {
      "heading": "Eine Sitemap, deren Datumsangaben etwas bedeuten",
      "body": [
        "Die Sitemap wird von `src/app/sitemap.ts` aus denselben Daten erzeugt, die jede Seite liest: der Projektliste, den tatsächlich verwendeten Kategorien und den veröffentlichten Artikeln. Zwei Entscheidungen lohnen sich zur Nachahmung.",
        "Erstens ist `lastModified` nie die Build-Zeit. Ein Build-Zeitstempel ändert sich bei jedem Deploy und sagt einem Crawler nichts. Startseite, /work, /blog und /cv verwenden das Datum des neuesten Artikels. Kategorieseiten verwenden den neuesten Artikel ihrer Kategorie. Jeder Artikel verwendet sein eigenes Datum `updated` und sonst sein Veröffentlichungsdatum.",
        "Zweitens listet die Sitemap nur veröffentlichte Artikel. Artikel tragen ein Veröffentlichungsdatum und können vorab geschrieben werden. Eine Funktion `publishedPosts()` vergleicht jedes Datum mit dem heutigen Datum in Malaysia und filtert alles Spätere heraus. Die Blog-Routen, der Feed und die Sitemap lesen alle diese Funktion und setzen `export const revalidate = 3600`, sodass ein Artikel innerhalb der Stunde, in der sein Datum erreicht ist, in Listen, Feed und Sitemap erscheint, und nicht früher.",
        "Die Seite /cv steht in der Sitemap, weil sie eine öffentliche, indexierbare Seite ist. Das CV-Dokument dahinter nicht, und die Route, die es ausliefert, sendet einen eigenen Header `X-Robots-Tag: noindex, nofollow`, statt sich darauf zu verlassen, in der Sitemap zu fehlen.",
      ],
    },
    {
      "heading": "Ein RSS-Feed aus derselben Liste",
      "body": [
        "Der RSS-2.0-Feed unter `/feed.xml` ist ein Route Handler, gebaut aus derselben sortierten Artikelliste. Jeder Eintrag verwendet die kanonische Artikel-URL sowohl als `link` als auch als Permalink-`guid` und den Artikelauszug als Beschreibung, nicht den Text. Veröffentlichungsdaten werden aus `publishedAt()` geschrieben, das ein Artikeldatum auf Mitternacht malaysischer Zeit (`+08:00`) festlegt, bevor es in die RFC-822-Form umgewandelt wird, die RSS erwartet. Der Grund, den Offset festzulegen, statt der Serveruhr zu vertrauen, ist derselbe wie in [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Alte URLs mit permanenten Weiterleitungen am Leben halten",
      "body": [
        "Am 24. September 2026 wurden die sechs Kategorien des Blogs in sechs neue Cluster überführt, und ein Artikel wurde mit dem Artikel zusammengelegt, den er doppelte. Jede URL, die es vorher gab, antwortet weiterhin, mit einer permanenten Weiterleitung dorthin, wo der Inhalt jetzt liegt. Sie sind als Daten in `next.config.ts` deklariert und auf Next.js-Weiterleitungen abgebildet:",
        {
          "caption": "Vereinfacht aus next.config.ts: insgesamt sieben Einträge.",
        },
        "`permanent: true` lässt Next.js mit einem 308 antworten. Der zusammengelegte Artikel leitet auf den verbleibenden weiter statt auf die Blog-Übersicht, denn eine Weiterleitung auf eine allgemeine Seite ist nur ein langsameres 404.",
        "Die Checkliste, die daraus entstand: den Host wählen, der mit 200 antwortet, und jede absolute URL daraus bauen; Sitemap-Daten aus dem Inhalt ableiten; unveröffentlichte Seiten aus Sitemap und Feed heraushalten; jeder ausgemusterten URL eine permanente Weiterleitung auf ihren nächsten Ersatz geben. Die Seite der strukturierten Daten derselben Website beschreibt [Eine Person, überall referenziert](/blog/one-json-ld-graph-person-referenced-by-id).",
      ],
    },
  ],
};
