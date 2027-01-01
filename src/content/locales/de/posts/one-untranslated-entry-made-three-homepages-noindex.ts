// Translated with Claude (Anthropic) at the owner's request, January 2027.
// Edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein unübersetzter Eintrag setzte drei Startseiten auf noindex, und die CI war grün",
  "description": "Ein Postmortem dieser Website: Eine zu strenge Fallback-Regel nahm die deutsche Startseite aus Google, während der Build 235 von 940 Seiten testete. Ursachen und Absicherung.",
  "tags": [
    "Technisches SEO",
    "Internationalisierung",
    "Next.js",
    "CI",
    "Google Search Console",
    "Postmortem",
  ],
  "seoTitle": "Wie eine fehlende Übersetzung Startseiten auf noindex setzte",
  "sections": [
    {
      "heading": "Was ist passiert?",
      "body": [
        "Diese Website gibt es auf Englisch, Deutsch, Malaiisch und Bengalisch. Am 21. Dezember 2026 habe ich den englischen Text mehrerer Projekte geändert, und die neuen Übersetzungen sollten folgen. Bis sie am 24. Dezember da waren, sagten die deutsche, die malaiische und die bengalische Startseite den Suchmaschinen, sie sollten sie nicht indexieren.",
        "Google las die deutsche Startseite am 22. Dezember und nahm sie aus dem Index. Die malaiische und die bengalische Startseite waren vorher nicht indexiert, sie hatten also nichts zu verlieren. Nirgendwo erschien ein Fehler. Gefunden habe ich es am 1. Januar 2027 in der Search Console.",
        {
          "label": "Die kurze Antwort",
          "text": "Eine Seite mit fehlenden Übersetzungen wurde wie eine englische Seite behandelt. Für einen Artikel ist das richtig, für eine Startseite, die viele Projekte auflistet, ist es falsch. Die automatischen Prüfungen übersahen es aus zwei Gründen: Sie vertrauten der Sitemap, und in der CI sahen sie nur die englische Website.",
        },
      ],
    },
    {
      "heading": "Warum führt eine fehlende Übersetzung zu noindex?",
      "body": [
        "Hat ein Artikel keine deutsche Fassung, zeigt die deutsche Adresse den englischen Text. Würde man sie indexieren, stünde derselbe englische Artikel zweimal in Google. Deshalb wird eine solche Seite mit noindex markiert, nennt die englische Seite als Canonical und fehlt in der Sitemap und in den hreflang-Tags. Für einen einzelnen Artikel ist das richtig, und so funktioniert es auch weiterhin.",
        "Dieselbe Funktion beurteilte aber auch Seiten, die andere Dinge auflisten. Die Startseite und die Projektliste galten nur dann als übersetzt, wenn jedes Projekt darauf übersetzt war. Solange ein Projekt noch wartete, lautete die Antwort nein, und die ganze Seite wurde wie eine englische Kopie behandelt.",
        {
          "caption": "Die heutige Regel für Listenseiten. Die Startseite prüft ihren eigenen Text und die wichtigsten Projekte.",
        },
        "Ein Eintrag, der auf einer deutschen Seite auf Englisch erscheint, ist ein kleiner Makel. Eine Startseite, die in der Suche fehlt, ist kein kleiner.",
      ],
    },
    {
      "heading": "Warum haben die Tests es nicht bemerkt?",
      "body": [
        "Die Website-Prüfung öffnet jede Adresse aus der Sitemap eines Produktions-Builds und vergleicht Canonical, hreflang und Robots-Tags. Zwei Dinge hielten sie still.",
        {
          "items": [
            "Sie vertraute der Sitemap. Dieselbe Regel, die die drei Startseiten auf noindex setzte, hatte sie auch aus der Sitemap entfernt. Beides stimmte also überein, und die Prüfung bestand.",
            "In der CI sah sie die anderen Sprachen nie. Die Datenbanktests laufen zuerst, und am Ende sind Deutsch, Malaiisch und Bengalisch abgeschaltet. Der anschließende Build las diese Einstellung und erzeugte nur die englische Website: 235 von 940 Seiten.",
          ],
        },
        "Der zweite Fehler blieb hinter seinem eigenen Erfolg verborgen. Im Protokoll stand, dass alle Seiten bestanden hatten, aber nicht, wie viele es hätten sein müssen. Er kam ans Licht, als ich eine Mindestzahl von Seiten pro Sprache einführte und der nächste CI-Lauf fehlschlug.",
      ],
    },
    {
      "heading": "Was hat sich geändert?",
      "body": [
        {
          "head": [
            "Fehler",
            "Absicherung",
          ],
          "rows": [
            [
              "Ein verspäteter Eintrag verändert eine ganze Seite",
              "Listenseiten richten sich nach der Mehrheit ihrer Einträge",
            ],
            [
              "Sitemap und Seite sind auf dieselbe Weise falsch",
              "Die Startseite jeder Sprache muss indexierbar sein, egal was die Sitemap sagt",
            ],
            [
              "Es werden weniger Seiten getestet, als es gibt",
              "Eine festgehaltene Mindestzahl pro Sprache; darunter schlägt der Build fehl",
            ],
            [
              "Tests hinterlassen ihre Einstellungen",
              "Die CI beginnt den Build mit einer frischen Datenbank, in der jede Sprache eingeschaltet ist",
            ],
            [
              "Die Live-Website weicht vom getesteten Build ab",
              "Dieselbe Prüfung läuft nach jedem Release gegen die Produktion",
            ],
          ],
          "caption": "Jede Absicherung antwortet auf einen der Fehler.",
        },
        "Nach der Korrektur habe ich Google gebeten, die deutsche Startseite wieder zu indexieren. Das ist eine Anfrage, kein Ergebnis: Zurück ist eine Seite erst, wenn die Search Console es sagt.",
      ],
    },
    {
      "heading": "Was können Sie auf Ihrer eigenen Website prüfen?",
      "body": [
        {
          "items": [
            "Schreiben Sie die Adressen auf, die immer indexierbar sein müssen, und testen Sie sie namentlich. Eine Regel, die die Sitemap liest, kann nicht bemerken, was der Sitemap verloren gegangen ist.",
            "Lassen Sie die Prüfung ausgeben, wie viele Seiten sie getestet hat, und fehlschlagen, wenn die Zahl sinkt.",
            "Fragen Sie sich, in welchem Zustand Ihre Datenbank ist, wenn der Build beginnt. Testsuiten lassen etwas zurück.",
            "Öffnen Sie den Quelltext der Startseite jeder Sprache und suchen Sie nach noindex. Das dauert eine Minute, und auf der Seite selbst weist nichts darauf hin.",
          ],
        },
        "Wie die Prüfungen selbst funktionieren, beschreibt [Ein Portfolio testen wie eine Produktionsanwendung](/blog/testing-a-portfolio-like-a-production-application).",
      ],
    },
  ],
  "related": [
    {
      "label": "Alle Projekte",
    },
  ],
};
