// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Listenseite von 2,5 Sekunden auf 20 ms ohne Cache-Schicht",
  "description": "Die Projektseite brauchte 2,3 bis 3,2 Sekunden pro Request, weil sie dieselbe Artikelprojektion vierzehnmal berechnete. Ein Zähldurchlauf, eine Tagesliste und Server-Rendering: rund 20 ms.",
  "tags": [
    "Next.js",
    "Leistung",
    "React Server Components",
    "TypeScript",
  ],
  "sections": [
    {
      "heading": "Wo ging die Zeit hin?",
      "body": [
        "Jede Projektkarte auf `/work` zeigt, wie viele Artikel sich auf dieses Projekt beziehen. Die Seite berechnete die Zahlen in einer Schleife: für jedes Projekt die Artikel dieses Projekts abfragen. Die Artikel eines Projekts abzufragen hieß, jeden veröffentlichten Artikel in seiner öffentlichen Form abzufragen, und die öffentliche Form zu erzeugen bedeutet, eine Reihe von Textersetzungen über jedes Feld jedes Artikels laufen zu lassen. Bei vierzehn Projekten und 173 Artikeln lief diese Projektion bei jedem Request etwa vierzehnmal über die gesamte Bibliothek.",
        "Die Seite wird bei jedem Request gerendert, also zahlte jeder Besucher diese Kosten: 2,3 bis 3,2 Sekunden bis zum ersten Byte, gemessen am lokal laufenden Production-Build.",
      ],
    },
    {
      "heading": "Warum nicht einfach einen Cache davorsetzen?",
      "body": [
        "Ein Cache vor langsamem Code verdeckt ihn nur, bis der Cache kalt ist, invalidiert oder umgangen wird, und hier war der langsame Teil keine teure Arbeit, die sich aufzuheben lohnt, sondern dieselbe Arbeit, wiederholt. Die Wiederholung zu entfernen ist einfacher und behebt das Problem zugleich für jeden anderen Aufrufer derselben Funktion.",
      ],
    },
    {
      "heading": "Was hat sich geändert?",
      "body": [
        {
          "items": [
            "In einem Durchlauf zählen. Eine neue Funktion `getPostCountsByProject(slugs)` holt die veröffentlichte Liste einmal und zählt daraus für jedes Projekt.",
            "Die veröffentlichte Liste einmal pro Tag berechnen. Welche Artikel veröffentlicht sind, ändert sich nur mit dem Datum, weil Artikel nach einem Zeitplan erscheinen. Die öffentliche Liste wird beim ersten Aufruf eines malaysischen Kalendertags berechnet und bis zum nächsten wiederverwendet; Aufrufer erhalten eine Kopie, sodass nichts die gemeinsame Liste verändern kann.",
            "Die Karten auf dem Server rendern. Der clientseitige Filter erhält jetzt für jede Karte Slug, Kategorien und fertiges Markup, statt vollständiger Projektobjekte, die er dann selbst gerendert hat.",
          ],
        },
        {
          "caption": "Die veröffentlichte Liste, einmal pro Tag und Serverinstanz berechnet.",
        },
      ],
    },
    {
      "heading": "Was kam dabei heraus?",
      "body": [
        {
          "head": [
            "Messgröße",
            "Vorher",
            "Nachher",
          ],
          "rows": [
            [
              "/work: Zeit bis zum ersten Byte (lokaler Production-Build)",
              "2.3–3.2 s",
              "etwa 20 ms",
            ],
            [
              "/work: HTML-Dokument (unkomprimiert)",
              "416 KB",
              "294 KB",
            ],
            [
              "Artikelseite: Zeit bis zum ersten Byte",
              "etwa 200 ms",
              "etwa 18 ms",
            ],
          ],
          "caption": "Wiederholte Requests gegen denselben lokalen Production-Build.",
        },
        "Dieselbe Änderung hat die Website auf eine größere Bibliothek vorbereitet: Die Blog-Übersicht ist jetzt mit 40 Artikeln pro Seite paginiert, sodass ihre Größe konstant bleibt, wenn Artikel hinzukommen, und Listenseiten leisten keine Arbeit mehr, die proportional zu Projekten mal Artikeln wächst.",
      ],
    },
    {
      "heading": "Wie fällt eine Regression beim nächsten Mal auf?",
      "body": [
        "Der Browser-Check in der CI erfasst für die wichtigsten Seiten Time to First Byte, Largest Contentful Paint, Layout Shift und JavaScript-Umfang; wie das funktioniert, beschreibt der [Artikel zum Testen](/blog/testing-a-portfolio-like-a-production-application). Die Seite selbst ist die [Projektübersicht](/work).",
      ],
    },
  ],
  "related": [
    {
      "label": "Alle Projekte",
    },
  ],
};
