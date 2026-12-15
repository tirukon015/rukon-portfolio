// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Person, überall referenziert: ein JSON-LD-@graph für eine persönliche Website",
  "description": "Wie diese Website ihre Person- und WebSite-Knoten einmal deklariert, jeden Artikel, jede Projektseite und die Startseite per @id darauf verweisen lässt und was dafür wegfiel.",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "Strukturierte Daten",
    "Next.js",
    "Technisches SEO",
  ],
  "seoTitle": "JSON-LD-@graph mit @id-Referenzen in Next.js",
  "sections": [
    {
      "heading": "Das Problem: drei Kopien derselben Person",
      "body": [
        "Eine persönliche Website hat einen Autor, und dieser Autor taucht in den strukturierten Daten immer wieder auf: als Autor jedes Artikels, als Herausgeber der Website, als Gegenstand der Startseite, als Urheber jeder Projektseite. Am einfachsten schreibt man das, indem man ein vollständiges Person-Objekt in das JSON-LD jeder Seite kopiert. Das Ergebnis sind ein Dutzend ähnlich aussehende Person-Knoten, die ein Parser aus keinem Grund als dieselbe Entität behandeln würde, und jeder davon ist eine Stelle, an der eine Berufsbezeichnung oder ein Profillink veralten kann.",
        "Diese Notiz richtet sich an alle, die einer Next.js-Website mit mehr als einem Seitentyp Schema.org-Markup hinzufügen. Sie beschreibt, wie dieses Portfolio es macht: ein Person- und ein WebSite-Knoten, einmal deklariert, und jeder andere Knoten verweist per `@id` darauf.",
      ],
    },
    {
      "heading": "Entitäten einmal deklarieren und ihnen stabile IDs geben",
      "body": [
        "In `src/lib/seo.ts` sind zwei IDs definiert, beide aus dem kanonischen Host gebaut statt aus dem Host, über den ein Request gerade hereinkam:",
        {
          "caption": "Aus src/lib/seo.ts. BASE_URL ist https:// plus der kanonische Host.",
        },
        "Das Root-Layout gibt beide Knoten auf jeder Seite aus, von einem kleinen `graph()`-Helper in ein einziges `@graph`-Dokument verpackt. Der Person-Knoten enthält Name, Berufsbezeichnung, Arbeitgeber, Cyberjaya als Ort der Postanschrift, eine `knowsAbout`-Liste und `sameAs`-Links zu den Profilen auf GitHub, LinkedIn und X. Der WebSite-Knoten enthält den Namen der Website, `inLanguage: \"en-MY\"` und `publisher: { \"@id\": PERSON_ID }`.",
        "Die Fragment-IDs (`#person`, `#website`) sind keine Anker auf der Seite. Sie sind Bezeichner. Entscheidend ist, dass sie absolut sind, überall identisch und aus dem Host gebaut, der tatsächlich mit 200 antwortet, auf dieser Website also dem www-Host. Die Gründe für den letzten Punkt stehen in einem separaten Artikel über kanonische URLs.",
      ],
    },
    {
      "heading": "Jeder Seitentyp verweist auf denselben Knoten",
      "body": [
        "Jede Route fügt dann einen eigenen Knoten hinzu und verweist auf die gemeinsamen Entitäten, statt sie zu wiederholen:",
        {
          "head": [
            "Route",
            "Knotentyp",
            "Verweise",
          ],
          "rows": [
            [
              "/",
              "ProfilePage",
              "mainEntity → #person, isPartOf → #website (Person und Website)",
            ],
            [
              "/blog/[slug]",
              "BlogPosting und BreadcrumbList",
              "author und publisher → #person, isPartOf → #website",
            ],
            [
              "/work/[slug]",
              "CreativeWork und BreadcrumbList",
              "author und creator → #person",
            ],
            [
              "/work/[slug]/case-study",
              "TechArticle und BreadcrumbList",
              "author und creator → #person",
            ],
          ],
          "caption": "Person und WebSite werden im Layout deklariert; Routen verweisen nur darauf.",
        },
        "Der BlogPosting-Knoten ist der reichhaltigste. Seine `@id` ist die eigene kanonische URL des Artikels, und er enthält die Überschrift, die Beschreibung, das generierte Share-Bild, `datePublished` und `dateModified` in malaysischer Zeit, die Kategorie als `articleSection`, die Tags als `keywords`, eine aus den Textblöcken berechnete Wortzahl und eine `about`-Liste mit den Projekten, auf denen der Artikel beruht, jeweils mit Projekt-URL. Über dieses letzte Feld sagt ein Artikel über einen Etikettendrucker in maschinenlesbarer Form, um welches System es geht.",
        {
          "caption": "Die drei Zeilen, die in jedem Artikel ein hineinkopiertes Person-Objekt ersetzen.",
        },
      ],
    },
    {
      "heading": "Was ich wegen des gemeinsamen Knotens weglassen musste",
      "body": [
        "Die Person nur einmal zu deklarieren hat eine Folge, die man leicht übersieht: Alles, was hineinkommt, wird auf jeder Seite veröffentlicht. Dazu gehört die Lebenslauf-Seite, die Kontaktdaten erst nach einem Anfrageformular herausgibt. Eine E-Mail-Adresse im Person-Knoten hätte die Adresse in den Quelltext genau der Seite gesetzt, die sie schützen soll.",
        "Deshalb fehlt `email` absichtlich. Schema.org verlangt es nicht, und die Website bietet Kontakt weiterhin über das Formular und den Link im Footer an. Der Kommentar in `personSchema()` hält den Grund fest, damit niemand es wieder hinzufügt, nur um einen Validator zufriedenzustellen. Der Mechanismus hinter dieser Sperre wird in [Einen Lebenslauf-Download hinter einer serversignierten Freigabe sichern](/blog/gating-a-cv-download-behind-a-server-signed-grant) beschrieben.",
        "Die allgemeine Regel lautet: Ein Knoten, der aus einem Layout ausgegeben wird, erbt die Datenschutzanforderungen der sensibelsten Seite unter diesem Layout.",
      ],
    },
    {
      "heading": "Strukturierte Daten müssen die sichtbare Seite widerspiegeln",
      "body": [
        "Die Startseite hatte früher neben der ProfilePage einen FAQPage-Knoten. Als der FAQ-Abschnitt von der Startseite entfernt wurde, wurde der Knoten mit entfernt. Ein Kommentar in `src/app/page.tsx` erklärt, warum: Strukturierte Daten müssen beschreiben, was ein Leser sehen kann, und die Fragen standen nicht mehr auf der Seite.",
        "Es wäre leicht gewesen, den Knoten stehen zu lassen. Nichts geht kaputt, kein Build schlägt fehl, und ein Validator meldet weiterhin eine wohlgeformte FAQPage. Genau deshalb musste es bewusst entschieden werden: Markup, das Inhalte beschreibt, die nicht auf der Seite stehen, ist die Art von Drift, die nichts auffängt. Dasselbe Prinzip lag der FAQPage mit sechzehn Fragen auf der Startseite der E-Waste-Plattform zugrunde, wo jede Frage im Markup auch eine Frage auf der Seite ist, behandelt in der [Fallstudie zur National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
    {
      "heading": "So rendern, dass ein Crawler es erhält",
      "body": [
        "Die JSON-LD-Komponente ist eine Server Component, die ein `<script type=\"application/ld+json\">`-Tag ins HTML schreibt, sodass das Markup in dem Dokument steht, das ein Crawler herunterlädt, statt erst nach der Hydration zu erscheinen. Ein Detail lohnt sich zu übernehmen: Jedes `<` im serialisierten JSON wird durch `\\u003c` ersetzt. Ein String in den Daten, der zufällig `</script>` enthält, würde das Tag sonst vorzeitig schließen und den Rest der Nutzdaten zu Seiteninhalt machen.",
        {
          "caption": "Aus src/components/seo/json-ld.tsx.",
        },
        "Wenn Sie einer mehrseitigen Website strukturierte Daten hinzufügen, würde ich diese Reihenfolge vorschlagen: den kanonischen Host festlegen, die gemeinsamen Entitäten mit absoluten IDs definieren, jeden Seitenknoten darauf verweisen lassen und dann den Person-Knoten lesen, als wäre man die datenschutzsensibelste Seite der Website. Für eine statische Seite ergänzen Sie einen Build-Schritt, der jeden JSON-LD-Block parst, wie in [Eine von Hand gebaute statische Website verifizieren](/blog/verifying-a-static-site-you-built-by-hand) beschrieben.",
      ],
    },
  ],
};
