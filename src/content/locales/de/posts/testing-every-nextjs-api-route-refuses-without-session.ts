// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der Test, der jede Next.js-API-Route ohne Session aufruft",
  "description": "Fünf API-Lesezugriffe in RPOMS bestanden Typecheck und Lint und waren für jeden offen. Gefunden durch Proben am gebauten App; jetzt prüft ein Test jede route.ts auf Ablehnung.",
  "tags": [
    "Next.js",
    "Autorisierung",
    "Vitest",
    "API-Sicherheit",
    "Route Handlers",
    "Testing",
  ],
  "seoTitle": "Testen, dass jede Next.js-API-Route Auth verlangt",
  "sections": [
    {
      "heading": "Die Seite war geschützt, die Daten dahinter nicht",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, rendert die meisten Seiten auf dem Server und liest die Datenbank direkt. Die Seiten prüfen die Rolle. Daneben gibt es API-Route-Handler, und im September 2026 habe ich die gebaute App gestartet und jeden Endpunkt ohne Anmeldung aufgerufen. Fünf GET-Handler antworteten.",
        {
          "head": [
            "Endpunkt",
            "Was er zurückgab",
            "Erfordert jetzt",
          ],
          "rows": [
            [
              "`GET /api/report`",
              "den neuesten Tagesbericht, einschließlich der Leistung jeder namentlich genannten Person",
              "eine beliebige angemeldete Session",
            ],
            [
              "`GET /api/routers/box/building` (Kartons)",
              "die Historie der Kartonbewegungen: wer welchen Karton wann bewegt hat",
              "Admin",
            ],
            [
              "`GET /api/employees`",
              "die Mitarbeiterliste",
              "Admin",
            ],
            [
              "`GET /api/inventory`",
              "Lagerbewegungen",
              "Admin",
            ],
            [
              "`GET /api/settings`",
              "die Geschäftskonfiguration",
              "eine beliebige angemeldete Session",
            ],
          ],
        },
        "Laut dem Kommentar im Dashboard selbst werden keine Produktionsdaten abgerufen oder angezeigt, bis sich der Besucher anmeldet, und für alle ohne Rolle wurde eine Vertraulichkeitssperre angezeigt. Die Sperre lag auf der Seite, nicht auf den Daten. Einer der fünf stammte von mir selbst, zwei Commits zuvor: Sein Doc-Kommentar lautete \"Readable by any admin\", und der Code prüfte nichts.",
        "Dieser Text richtet sich an alle mit Next.js-Route-Handlern, die in der App nichts mehr aufruft, weil die Seiten die Datenbank direkt lesen. Genau diese Endpunkte schaut sich niemand an.",
      ],
    },
    {
      "heading": "Warum statische Prüfungen das nie sehen",
      "body": [
        "Alle fünf kompilierten, bestanden den Typecheck und das Linting tadellos. Ein fehlendes `if (!isAdmin())` ist kein Typfehler. Mein eigenes erstes grep über die Handler markierte außerdem eine Route, die tatsächlich geschützt war, über einen Helper, den mein Muster nicht erfasste; eine Live-Anfrage mit einer nicht existierenden ID lieferte 401, es wurde also geprüft statt behauptet. Grep ist ein Hinweis, kein Urteil. Den Handler aufzurufen ist eines.",
        "Auch die Schreibsperre in der Produktion half nicht. Sie blockiert bewusst nur Schreibzugriffe, nie Lesezugriffe. Das ist der Unterschied zwischen einer Sperre, die entscheidet, was sich ändern darf, und der Zugriffskontrolle, die entscheidet, wer etwas sehen darf.",
      ],
    },
    {
      "heading": "Ein Test für jede Route, heute und künftig",
      "body": [
        "Die Lösung für die fünf war jeweils eine Zeile. Die Lösung für die ganze Fehlerklasse ist ein Test, der jede `route.ts` unter `src/app/api` importiert, jede exportierte Methode mit einer leeren Anfrage und ohne Cookie aufruft und 401 oder 403 erwartet, nie 200 und nie 500:",
        {
          "caption": "Gekürzt aus dem RPOMS-Test. Dynamische Segmente wie [id] werden mit einem Platzhalter gefüllt.",
        },
        "`import.meta.glob` macht ihn dauerhaft: Eine Route, die morgen hinzukommt, ist abgedeckt, sobald die Datei existiert, ohne dass jemand daran denken muss, einen Test hinzuzufügen. Eine Plausibilitätsprüfung stellt sicher, dass das Glob mehr als dreißig Routen gefunden hat, damit ein kaputtes Muster nicht bestehen kann, indem es nichts testet. Jede Route muss mindestens einen Handler exportieren, und ein Response-Body mit `ok: true` lässt den Test scheitern, selbst wenn der Status richtig aussieht.",
      ],
    },
    {
      "heading": "Auch die Ausnahmen werden geprüft",
      "body": [
        "Drei Routen sind absichtlich offen, und jede bekommt einen eigenen Test nach ihren eigenen Regeln statt eines stillen Überspringens:",
        {
          "items": [
            "Die Anmeldung lehnt leere Anmeldedaten mit 401 ab und setzt kein Cookie.",
            "Die Abmeldung ist offen, weil sie nur das Cookie im Browser löscht; der Test prüft, dass das Cookie gelöscht wird.",
            "Der Health-Endpunkt ist offen und gibt genau sechs Schlüssel zurück, alle Strings oder Booleans, und nichts, was einem Connection-String, einem Host oder einem `@` ähnelt.",
          ],
        },
        "Ein praktisches Detail: Der erste Import einer Route, die eine Tabellen- oder Dokumentbibliothek nachlädt, kann bei kaltem Cache Dutzende Sekunden dauern, während der Handler selbst in Millisekunden antwortet. Jeder Fall bekommt für diesen ersten Import ein großzügiges Timeout.",
      ],
    },
    {
      "heading": "Es braucht trotzdem einen Menschen mit Browser",
      "body": [
        "Die Matrix beweist, dass keine Route eine anonyme Anfrage beantwortet. Sie beweist nicht, dass jede Route die richtige Rolle anwendet oder dass eine Seite nicht über ihr eigenes Server-Rendering Daten preisgibt. Das Release-Review für die Arbeit an der Modellkonfiguration fand genau das: Die Admin-Seite las den Tagesbericht und die Modellnamen und sendete sie an abgemeldete, Ecommerce- und Viewer-Sessions. Jetzt liest die Seite für sie nichts mehr, und die Release-Prüfung verzeichnete 32 von 32 abgelehnten unautorisierten Schreibzugriffen.",
        "Die Routine besteht deshalb aus beidem: einem automatisierten Test, der konstruktionsbedingt jede Route abdeckt, und einer Probe der gebauten App, abgemeldet und mit jeder Rolle, vor einem Release. Die Sessions selbst sind in [Vom konstanten Cookie pro Rolle zu HMAC-signierten, ablaufenden Sessions](/blog/hmac-signed-session-cookies-without-a-library) beschrieben, das System in der [RPOMS-Fallstudie](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
