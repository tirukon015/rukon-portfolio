// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Strukturierte Daten für einen lokalen Recyclingbetrieb: Organization, RecyclingCenter und eine FAQPage, die zur Seite passt",
  "description": "Schema-Anforderungen eines Kunden als JSON-LD für einen malaysischen E-Waste-Dienst: Organization plus RecyclingCenter und eine FAQPage, die die sichtbaren FAQ spiegelt.",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "Lokales SEO",
    "FAQPage",
    "RecyclingCenter",
    "Malaysia",
  ],
  "seoTitle": "JSON-LD für ein lokales Unternehmen: RecyclingCenter + FAQPage",
  "location": "Cyberjaya, Malaysia",
  "sections": [
    {
      "heading": "Der Ausgangspunkt: eine Seite ohne strukturierte Daten",
      "body": [
        "Malaysia's No. 1 E-Waste Recycling Company ist ein Sammel- und Recyclingdienst für Elektroschrott in Malaysia, mit einer Abgabestelle in Cyberjaya und Abholung an der Haustür in mehreren Gebieten. Ich habe die Produktions-Startseite nach einem Design gebaut, das der Kunde als final freigegeben hatte. Zu Beginn des Builds hatte die Seite keine kanonische URL, keine Social-Metadaten und überhaupt keine strukturierten Daten.",
        "Das Anforderungsdokument des Kunden legte fest, was die Suchebene aussagen sollte: den Title-Tag, die Meta-Description, einen Website-Namen und einen alternativen Namen, Beschreibung, Logo, URL, E-Mail, Telefon und Adresse der Organisation, das Adressformat, \"Use Multiple Locations: No\" und den Unternehmenstyp `RecyclingCenter`. Die Strategie stammte vom Kunden. Meine Aufgabe war, diese Felder in korrektes Schema.org-Markup zu überführen, das zur Seite passt, und dafür zu sorgen, dass es korrekt bleibt.",
        "Dieser Artikel richtet sich an Entwickler, die dasselbe für ein kleines lokales Unternehmen tun: ein einziger Standort, ein Einzugsgebiet, das größer ist als die Adresse, und FAQ, die Kunden tatsächlich lesen.",
      ],
    },
    {
      "heading": "Ein Knoten, zwei Typen: Organization und RecyclingCenter",
      "body": [
        "`RecyclingCenter` ist ein Schema.org-Typ unterhalb von `LocalBusiness` und passt zur Abgabestelle. Das Unternehmen ist aber auch eine Organisation mit Markennamen, alternativem Namen und juristischem Namen, und die meisten Kunden betreten die Räumlichkeiten nie. Statt sich zu entscheiden, trägt der Knoten beide Typen:",
        {
          "caption": "Form des ausgelieferten Knotens, ohne Kontaktfelder. Die Live-Seite enthält Beschreibung, E-Mail, Telefon, die vollständige Straßenadresse und die Postleitzahl.",
        },
        "Zwei Anforderungsfelder haben das Markup stärker geprägt, als es scheint. \"Use Multiple Locations: No\" bedeutet eine `PostalAddress` für die Räumlichkeiten in Cyberjaya, keine Liste von Filialen. Die Gebiete, in denen der Dienst abholt, sind ein anderer Sachverhalt und gehören daher als Ortsnamen in `areaServed`. Beides zu vermischen, indem man Adressen für bediente Gebiete erfindet, hätte Filialen beschrieben, die es nicht gibt.",
        "Die Adresse folgt Feld für Feld dem Format aus den Anforderungen: Straßenadresse, Ort, Postleitzahl, Region und Land als ISO-Code `MY`. Die Seite deklariert außerdem `lang=\"en-MY\"` und eine `og:locale` von `en_MY`, sodass das Sprachsignal auf jeder Ebene zur Zielgruppe passt.",
      ],
    },
    {
      "heading": "Eine FAQPage, die die sichtbaren FAQ spiegelt",
      "body": [
        "Der zweite Block ist eine `FAQPage` mit sechzehn `Question`-Knoten, jeder mit einer `acceptedAnswer`. Die Regel lautet: Jede Frage im Markup muss eine Frage sein, die ein Leser auf der Seite sehen kann, mit derselben Antwort; die Richtlinien der Suchmaschinen für strukturierte Daten verlangen dasselbe. FAQ-Markup, das mehr oder etwas anderes sagt als die Seite, beschreibt eine Seite, die es nicht gibt.",
        "Um das zu prüfen statt es anzunehmen, habe ich das ausgelieferte HTML mit dem Markup verglichen: Alle sechzehn Fragen im JSON-LD erscheinen im sichtbaren Seiteninhalt. Die FAQ selbst wuchsen während der Arbeit an der Anforderungskonformität von den elf Fragen im Quelldokument auf sechzehn, ergänzt um Fragen zu angenommener Elektronik, nicht aufgeführten Geräten, Buchung, Abholung bei Unternehmen und dem, was nach der Abholung passiert. Sie wurden als sichtbare Fragen und Antworten hinzugefügt, und das Markup beschreibt sie; es enthält nie eine Frage, die die Seite nicht enthält.",
        {
          "label": "Eine Einschränkung, die ins Markup übergeht",
          "text": "Eine Teilnahmeregel, nämlich was für eine kostenlose Abholung infrage kommt, wird im vom Kunden freigegebenen Text auf zwei Arten formuliert. Das wurde beim Kunden angesprochen, statt es als Entwickler selbst aufzulösen, und es ist weiterhin offen. Weil die FAQPage die Seite spiegelt, enthält das Markup die Antwort der Seite genau so, wie sie geliefert wurde; es kann nicht stimmiger sein als der Text, den es beschreibt.",
        },
      ],
    },
    {
      "heading": "Ein WebSite-Knoten für den Website-Namen",
      "body": [
        "Die ersten beiden Blöcke stammten aus der freigegebenen Designdatei. Der dritte, ein `WebSite`-Knoten, kam hinzu, weil die Anforderungen einen Website-Namen und einen alternativen Website-Namen nannten, und `WebSite` ist der Ort, an den diese gehören. Er gibt `name`, `alternateName`, `url` und `inLanguage: \"en-MY\"` an.",
        "Im Rückblick, mit dem Ansatz, den ich später für dieses Portfolio verwendet habe, würde ich eines ändern. Die drei Blöcke sind getrennte Script-Tags, und der `publisher` des WebSite-Knotens ist eine kleine Inline-Organization statt eines Verweises auf den Hauptknoten per `@id`. Parser können sie trotzdem über Name und URL zusammenführen, aber eine gemeinsame `@id`, wie in [Eine Person, überall referenziert](/blog/one-json-ld-graph-person-referenced-by-id) beschrieben, würde die Beziehung ausdrücklich angeben, statt sie der Schlussfolgerung zu überlassen.",
      ],
    },
    {
      "heading": "Canonical und Inhalte, die ein Crawler ohne JavaScript lesen kann",
      "body": [
        "Die kanonische URL, `og:url`, `robots.txt` und `sitemap.xml` nennen alle die eigene Domain des Kunden, wie in den Anforderungen festgelegt. Sie sind bewusst unabhängig von der Vercel-Deployment-URL, sodass sie bereits stimmen, wenn die eigene Domain verbunden wird. Die Überlegung ist dieselbe wie in [Canonicals, die auf eine Weiterleitung zeigten](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs): Ein Canonical nennt die URL, die indexiert werden soll, nicht die, auf der der Build lief.",
        "Alle Seiteninhalte, einschließlich der FAQ-Antworten, stehen im statischen HTML. Nichts hängt von JavaScript ab, um crawlbar zu sein, was besonders für die FAQ zählt: Jede Frage ist ein `h3`, gefolgt von ihrer Antwort als Absatz, im HTML, das der Server sendet, nicht als Text, der bei Bedarf geladen oder gerendert wird.",
      ],
    },
    {
      "heading": "Nach dem Launch korrekt bleiben",
      "body": [
        "Strukturierte Daten werden nur von Maschinen gelesen, ein kaputter Block bleibt also für jeden menschlichen Prüfer unsichtbar. Das Post-Build-Skript im Repository parst jeden JSON-LD-Block und lässt den Build fehlschlagen, wenn einer nicht parsbar ist; der Rest dieses Skripts ist in [Eine von Hand gebaute statische Website verifizieren](/blog/verifying-a-static-site-you-built-by-hand) beschrieben. Was eine Parse-Prüfung nicht kann: feststellen, ob das FAQ-Markup noch zu den FAQ auf der Seite passt. Diesen Vergleich würde ich als Nächstes ergänzen, denn die FAQ sind der Teil der Seite, der am ehesten bearbeitet wird.",
        "Für ein lokales Unternehmen fällt die Checkliste kurz aus: eine Adresse für einen Standort, Einzugsgebiete als `areaServed`, ein zu den Räumlichkeiten passender Typ neben Organization, eine FAQPage, die aus den sichtbaren FAQ erzeugt oder gegen sie geprüft wird, und ein Canonical auf der eigenen Domain des Unternehmens. Der Rest des Builds steht in der [Fallstudie zur National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
  ],
};
