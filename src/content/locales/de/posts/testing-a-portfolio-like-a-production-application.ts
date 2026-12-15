// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Portfolio testen wie eine Produktionsanwendung",
  "description": "Diese Website prüft bei jedem Push einen gestarteten Produktions-Build zweifach: per HTTP-Crawl und per echtem Browser. Was der erste Lauf fand.",
  "tags": [
    "Testing",
    "Next.js",
    "Playwright",
    "Barrierefreiheit",
    "CI",
  ],
  "sections": [
    {
      "heading": "Warum überhaupt ein Portfolio testen?",
      "body": [
        "Ein Portfolio lesen die Menschen, die entscheiden, ob sie Sie einstellen oder mit Ihnen arbeiten. Eine Projektkarte, die beim Klicken nichts tut, eine Seite, die auf dem Telefon seitlich scrollt, oder ein vertraulicher Name in einem Skript kosten dort mehr als fast überall sonst. Typecheck, Lint und ein erfolgreicher Build sagen, dass der Code kompiliert; sie sagen nichts darüber, was ein Besucher zu sehen bekommt.",
      ],
    },
    {
      "heading": "Was deckt die HTTP-Prüfung ab?",
      "body": [
        "`npm run check:site` startet bei der Sitemap eines laufenden Produktions-Builds und schlägt bei allem fehl, worauf ein Besucher oder ein Crawler stoßen würde:",
        {
          "items": [
            "jede Sitemap-URL antwortet mit 200, ohne Duplikate und ohne private Routen",
            "jeder interne Link und jedes Bild auf jeder Seite wird aufgelöst, Redirect-Schleifen und -Ketten werden gemeldet",
            "jede Seite hat einen eindeutigen Titel, eine Beschreibung, eine kanonische URL, die auf sich selbst verweist, Open-Graph- und Twitter-Tags sowie genau eine h1",
            "jeder JSON-LD-Block lässt sich parsen, der RSS-Feed ist wohlgeformt, und jeder Eintrag verlinkt auf eine Seite in der Sitemap",
            "robots.txt nennt die Sitemap und schließt die privaten Routen aus; unbekannte URLs antworten mit 404",
            "kein geschützter Begriff erscheint auf einer Seite, im Feed, in der Sitemap, in einem Redirect-Ziel oder in einem JavaScript-Chunk des Browsers",
          ],
        },
        "Die geschützten Begriffe werden zur Laufzeit aus dem Vertraulichkeitsregister der Website gelesen, sodass die Prüfung dem öffentlichen Repository keine neue Kopie davon hinzufügt.",
      ],
    },
    {
      "heading": "Was deckt die Browser-Prüfung ab?",
      "body": [
        "`npm run check:browser` steuert ein installiertes Chrome oder Edge über `playwright-core`, sodass CI keinen Browser herunterlädt. Sie lädt Seiten in Desktop- und Telefongröße und erfasst Konsolenfehler, nicht abgefangene Exceptions, Hydration-Warnungen, fehlgeschlagene Anfragen, defekte Bilder und horizontalen Überlauf. Sie durchläuft eine Viewport-Matrix mit zehn Breiten von 320 bis 1920 Pixeln, klickt jeden Projektlink auf der Startseite und der Projektseite an und prüft die Zielseite, testet das mobile Menü (Navigation, Escape, Tippen außerhalb, Zurück und Vorwärts im Browser), die Projektfilter und das Neuladen, führt axe-core für WCAG 2 A und AA aus und misst Layout Shift und JavaScript-Umfang.",
      ],
    },
    {
      "heading": "Was hat der erste Lauf gefunden?",
      "body": [
        {
          "head": [
            "Befund",
            "Ursache",
            "Lösung",
          ],
          "rows": [
            [
              "/work brauchte 2.3 bis 3.2 Sekunden pro Anfrage",
              "Die Artikelzählung führte für jedes Projekt erneut eine Textprojektion über alle Artikel aus",
              "Ein Durchlauf pro Tag, gecacht ([Details](/blog/a-listing-page-from-2-5-seconds-to-20-ms-without-a-cache-layer))",
            ],
            [
              "Hohe Abschnitte konnten unsichtbar bleiben",
              "Der Scroll-Reveal wartete, bis 15 % eines Elements sichtbar waren, was ein Abschnitt höher als etwa sechs Bildschirme nie erreicht",
              "Einblenden beim ersten sichtbaren Pixel; Inhalte erscheinen auch ohne JavaScript",
            ],
            [
              "Mobiles Menü blieb nach Zurück im Browser offen",
              "Es schloss sich nur über den Klick-Handler eines Links",
              "Schließen bei jedem Routenwechsel und beim Tippen außerhalb, Fokus bei Escape zurückgeben",
            ],
            [
              "Geringer Kontrast bei kleinem Text",
              "Zwei Farb-Tokens lagen knapp unter 4.5:1, auf getönten Flächen noch darunter",
              "Tokens in beiden Themes auf mindestens 4.5:1 angepasst",
            ],
            [
              "Eine Sitemap-URL leitete weiter",
              "Ein Alias-Redirect zeigte in die falsche Richtung",
              "Redirects führen jetzt nur zu öffentlichen URLs",
            ],
            [
              "Langer Inline-Code lief auf Telefonen über",
              "Nicht umbrechbare Tokens im Fließtext",
              "Inline-Code darf an beliebiger Stelle umbrechen",
            ],
          ],
          "caption": "Befunde aus den ersten Läufen, jeweils an der Ursache behoben.",
        },
      ],
    },
    {
      "heading": "Wo lagen die Prüfungen falsch?",
      "body": [
        "Mehrere der ersten Fehlschläge lagen an den Tests, nicht an der Website, und jeder wurde im Test behoben, statt den Test aufzuweichen. Ein kommagetrennter Selektor mit angehängtem Attributfilter filterte nur seinen letzten Teil, sodass jeder Klick das erste Projekt traf. Ein Abgleich ohne Groß- und Kleinschreibung für ein kurzes Akronym schlug innerhalb des Wortes \"afterthought\" an. Der Kontrast wurde gemessen, während noch eine Einblendanimation lief, deshalb läuft axe jetzt mit reduzierter Bewegung. Ein Browser, der eine Seite aus seinem Back-Forward-Cache wiederherstellt, schließt die Zurück-Aktion ab, bevor sich die URL aktualisiert, deshalb wartet der Test jetzt auf die URL.",
      ],
    },
    {
      "heading": "Wo laufen die Prüfungen?",
      "body": [
        "In CI bei jedem Push und Pull Request, nach Typecheck, Lint, der Vertraulichkeits-Suite und dem Build, gegen die gebaute und auf dem Runner gestartete Website. Nach einem Merge laufen sie erneut gegen die Live-Domain. Die Website ist auf der [Projektseite](/work) neben den Systemen aufgeführt, die sie beschreibt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Alle Projekte",
    },
  ],
};
