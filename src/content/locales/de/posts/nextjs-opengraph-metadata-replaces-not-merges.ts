// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Open-Graph-Metadaten in Next.js ersetzen, sie verschmelzen nicht",
  "description": "Eine Kind-Route mit eigenem openGraph-Objekt verwirft still og:image und og:locale des Layouts. Warum Next.js das tut und mit welchem Helper diese Website es verhindert.",
  "tags": [
    "Next.js",
    "Open Graph",
    "Metadata API",
    "Technisches SEO",
    "TypeScript",
  ],
  "seoTitle": "Next.js: openGraph-Overrides verlieren og:image und Locale",
  "sections": [
    {
      "heading": "Das Symptom: Share-Cards, die ihr Bild verlieren",
      "body": [
        "Sie setzen im `openGraph` des Root-Layouts ein Standard-Share-Bild und `og:locale`. Eine Seite setzt dann ihr eigenes `openGraph`, um sich einen passenden Titel zu geben. In einer Messaging-App oder einem sozialen Netzwerk geteilt, hat diese Seite nun kein Bild mehr, und das Locale-Tag ist aus ihrem Head verschwunden. Es gibt keinen Fehler. Diese Notiz richtet sich an alle, die die Metadata API des Next.js App Router verwenden und darauf gestoßen sind oder gleich darauf stoßen werden.",
      ],
    },
    {
      "heading": "Warum: Metadaten werden flach zusammengeführt",
      "body": [
        "Next.js wertet Metadaten vom Root-Layout bis hinunter zur Seite aus und führt die Objekte flach zusammen. Die eigene Dokumentation zu `generateMetadata` sagt, dass verschachtelte Felder wie `openGraph` und `robots`, die in einem früheren Segment definiert wurden, vom letzten Segment überschrieben werden, das sie definiert. `openGraph` ist also ein einziger Schlüssel. Definiert die Seite ihn überhaupt, ersetzt das Objekt der Seite das gesamte Objekt des Layouts, und jedes Feld, das die Seite nicht wiederholt, `images`, `locale`, `siteName`, `type`, ist weg.",
        "Schlüssel auf oberster Ebene wie `title` und `description` verhalten sich wie erwartet, und genau deshalb tappt man in diese Falle: Der Titel der Seite erscheint korrekt im Tab und in den Suchergebnissen, und nur die Share-Vorschau ist falsch.",
      ],
    },
    {
      "heading": "Die Lösung auf dieser Website: ein Helper, der die Defaults wieder anwendet",
      "body": [
        "Statt sich auf jeder Seite an die Defaults zu erinnern, baut jede Route ihre `openGraph`- und `twitter`-Blöcke über zwei Helper in `src/lib/seo.ts`. Der Kommentar zum Standardbild nennt den Grund:",
        {
          "caption": "Aus src/lib/seo.ts, Alt-Text ausgelassen.",
        },
        "`openGraphFor()` nimmt Titel, Beschreibung, URL und Typ der Seite entgegen und gibt ein vollständiges Objekt zurück: den Titel mit dem Websitenamen als Suffix, `siteName`, `locale` (hier `en_MY`) und `images`, gesetzt entweder auf das eigene Bild der Seite oder auf das Standardbild. Für `type: \"article\"` ergänzt es außerdem `authors`, `publishedTime`, `modifiedTime`, `section` und `tags`, sofern angegeben. `twitterFor()` macht dasselbe für die Twitter-Card, standardmäßig mit `summary_large_image` und demselben Bild.",
        {
          "caption": "Vereinfacht aus generateMetadata der Fallstudienseite: Ein Projekt mit eigenem Share-Bild übergibt es; die anderen fallen auf das Standardbild zurück.",
        },
      ],
    },
    {
      "heading": "Bilder pro Artikel mit der Dateikonvention",
      "body": [
        "Artikel bekommen ihre eigene Card. `src/app/blog/[slug]/opengraph-image.tsx` verwendet `ImageResponse`, um Artikeltitel, Kategorie und Wortmarke der Website in 1200 mal 630 zu zeichnen, wobei `generateStaticParams` die veröffentlichten Artikel auflistet. Es verwendet keine Remote-Fonts, rendert also überall gleich, und verkleinert die Schriftgröße der Überschrift bei Titeln mit mehr als 60 Zeichen.",
        "Die Artikelseite nennt dieses Bild außerdem ausdrücklich in ihren eigenen `openGraph`- und `twitter`-Blöcken, mit Breite, Höhe und dem Titel als Alt-Text, statt sich nur auf die Dateikonvention zu verlassen. Dateibasierte Metadaten haben zwar Vorrang vor dem Metadatenobjekt, aber durch die ausdrückliche Nennung werden das JSON-LD-Feld `image`, das Open-Graph-Tag und das Twitter-Tag sichtbar an einer Stelle aus derselben URL gebaut. Die Seite der strukturierten Daten wird in [Eine Person, überall referenziert](/blog/one-json-ld-graph-person-referenced-by-id) beschrieben.",
      ],
    },
    {
      "heading": "So prüfen Sie Ihre eigene Website",
      "body": [
        "Sehen Sie sich den Quelltext einer tiefer liegenden Seite an, nicht der Startseite, und suchen Sie nach `og:image` und `og:locale`. Fehlt eines davon auf einer Seite, die `openGraph` setzt, ist das die Ursache. Die Lösung braucht keine Bibliothek: eine Funktion, die ein vollständiges Objekt zurückgibt, verwendet von jeder Route. Das verwandte Problem mit kanonischen URLs, bei dem `og:url` eine URL nannte, die weiterleitet, wird in [Canonicals, die auf eine Weiterleitung zeigten](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs) beschrieben.",
      ],
    },
  ],
};
