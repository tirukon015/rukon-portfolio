// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Reporting aus operativen Daten",
  "description": "Was operatives Reporting wirklich nützlich für Entscheidungen macht, statt nur festzuhalten, was passiert ist.",
  "tags": [
    "Daten",
    "Reporting",
    "Betrieb",
  ],
  "sections": [
    {
      "heading": "Was ist Reporting aus operativen Daten?",
      "body": [
        "Operatives Reporting macht aus den Daten, die ein System erfasst (Produktionszahlen, Lagerbestände, Leistung des Personals), etwas, womit jemand tatsächlich eine Entscheidung treffen kann. Der Bericht entsteht aus denselben Datensätzen, mit denen der Betrieb arbeitet, nicht aus einer separaten Tabelle, die nachträglich ausgefüllt wird.",
      ],
    },
    {
      "heading": "Warum Berichte direkt aus den operativen Daten erstellen?",
      "body": [
        "Ein Bericht, der nur ein Datenabzug ist, hilft nicht weiter. Nützliches Reporting beantwortet eine konkrete Frage: Liegen wir vor oder hinter dem Ziel, unterscheidet sich diese Woche von der letzten, ist ein Teil des Prozesses langsamer als der Rest.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "Das Dashboard von RPOMS vergleicht jeden Tag mit dem Vortag, einem 7-Tage-Durchschnitt oder einem frei gewählten Zeitraum und verfolgt den Chargenfortschritt gegenüber dem Ziel, weil genau diese Vergleiche eine Entscheidung in der Produktion tatsächlich stützen, nicht die rohen Tageszahlen für sich allein.",
        "Zwei Releases im November 2026 haben das geschärft. Offene Dashboards aktualisieren sich jetzt per Server-Sent Events, sobald ein Daily Report gespeichert wird, statt zu pollen, und das Dashboard lässt sich als PDF- oder PNG-Momentaufnahme genau dessen herunterladen, was auf dem Bildschirm steht, sodass der geteilte Bericht und die Live-Ansicht nicht voneinander abweichen können.",
      ],
    },
    {
      "heading": "Welche Vergleiche braucht ein Betriebs-Dashboard?",
      "body": [
        "Das RPOMS-Dashboard beantwortet eine Frage, nämlich wie der heutige Tag gelaufen ist, und das mit Vergleichen: die vier Zahlen des Tages gegenüber dem Vortag, einem Sieben-Tage-Durchschnitt, der Vorwoche, diesem Monat oder einem frei gewählten Zeitraum. Ein Vergleich stützt eine Entscheidung, eine rohe Zahl nicht. Warum der Vortag allein eine schwache Basis ist, behandelt [Der Vortag reicht nicht](/blog/comparison-baselines-for-an-operations-dashboard).",
        "Daneben stehen der Chargenfortschritt, die heutige Leistung des Personals gegenüber dem Ziel jeder Person und ein Trend. Jedes davon gibt es, weil jemand in der Produktion diese Frage täglich stellt.",
      ],
    },
    {
      "heading": "Wie wird ein Chargenziel über mehrere Tage fortgeführt?",
      "body": [
        "Die Linie arbeitet in Chargen mit jeweils einem Ziel, und eine Charge dauert länger als einen Tag. Charge und Ziel werden aus dem vorherigen Bericht übernommen, und \"Completed\" ist die bisherige Charge plus die heutige Verpackung. Der Fortschritt ist daher durchgehend, und niemand gibt die Summe vom Vortag erneut ein, damit sich der Balken weiterbewegt.",
      ],
    },
    {
      "heading": "Warum können Bericht und Bestandszahl nicht voneinander abweichen?",
      "body": [
        "Weil sie derselbe Eintrag sind. Die Zahlen des Tages werden einmal erfasst, und das Speichern aktualisiert das Dashboard und bucht im selben Schritt Bestand ab: Router nach angenommenen plus ausgemusterten, Ladegeräte und Kabel nach Verpackung. Der Bestand selbst wird beim Lesen abgeleitet, sodass das Bearbeiten oder Löschen eines Berichts keine veraltete Zahl zurücklassen kann. Siehe [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
        "Kleine Entscheidungen bei der Eingabe sind so wichtig wie das Modell. Ein leeres Feld und eine Null sind unterschiedliche Aussagen über den Tag, und genau darum geht es in [Leer ist nicht null](/blog/blank-is-not-zero-production-report-inputs).",
      ],
    },
    {
      "heading": "Zu welchem Tag gehört ein Bericht?",
      "body": [
        "Der Geschäftstag wird in Asia/Kuala_Lumpur bestimmt, nicht über die Serveruhr. Ein deployter Server läuft auf UTC, wo der Tag erst um acht Uhr morgens Ortszeit wechseln würde, lange genug, damit frühes Verpacken beim Vortag einsortiert wird. Die ausführliche Darstellung steht in [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Was macht einen Bericht nützlich für eine Entscheidung?",
      "body": [
        "Gestalten Sie Berichte rund um die Entscheidungen, die sie stützen sollen, nicht rund um die Felder, die zufällig in der Datenbank stehen.",
        "Vergleiche (mit einem Ziel, einem früheren Zeitraum, einem Durchschnitt) sind meist nützlicher als eine einzelne rohe Zahl.",
        "Halten Sie das Reporting nah an den Daten, die es zusammenfasst, damit sich eine Zahl, die falsch aussieht, bis zu ihrer Quelle zurückverfolgen lässt.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Reporting ist nur so nützlich wie die Entscheidungen, die es ermöglicht. Das ist der Test, an dem sich das Design ausrichten sollte.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
