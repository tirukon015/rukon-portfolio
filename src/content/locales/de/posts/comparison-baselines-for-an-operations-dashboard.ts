// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Gestern reicht nicht: Vergleichsbasen für ein Betriebs-Dashboard",
  "description": "Die fünf Vergleichsbasen des RPOMS-Dashboards, wie jede berechnet wird, warum ein steigender Wert rot ist und warum fehlende Daten N/A anzeigen.",
  "tags": [
    "Dashboard",
    "KPIs",
    "Datenvisualisierung",
    "React",
    "Betrieb",
  ],
  "seoTitle": "Vergleichsbasen für ein Produktions-Dashboard",
  "sections": [
    {
      "heading": "Das Problem: eine Zahl ohne Vergleich",
      "body": [
        "„Wir haben heute 180 Router verpackt“ sagt einer Schichtleitung nicht, ob der Tag gut lief. Gegenüber gestern ist es vielleicht mehr; gegenüber der letzten Woche vielleicht der schlechteste Tag in Folge. Eine reine Stückzahl trägt keine Entscheidung. Ein Vergleich schon, aber nur, wenn es der richtige Vergleich ist und er ehrlich sagt, womit verglichen wird.",
        "Das RPOMS-Dashboard ist die live laufende, schreibgeschützte Ansicht, die zeigt, wie die Router-Refurbishment-Linie läuft. Neben den vier Tageszahlen (angenommen, ausgesondert, gereinigt und verpackt) hat es eine Karte „Produktionsvergleich“, auf der man die Vergleichsbasis wählt. Dieser Artikel erklärt die fünf Vergleichsbasen, wie jede berechnet wird, und die kleinen Entscheidungen, die den Vergleich ehrlich halten. Er richtet sich an alle, die KPI-Vergleiche auf täglichen Betriebsdaten bauen.",
      ],
    },
    {
      "heading": "Was „heute“ bedeutet",
      "body": [
        "Auf dieser Karte ist „heute“ der jüngste vorliegende Bericht, nicht das Kalenderdatum. Berichte werden am Ende des Arbeitstages abgelegt, morgens ist der jüngste Bericht also der von gestern, und ein Vergleich des leeren Kalendertages mit irgendetwas würde einen Einbruch zeigen, den es nicht gab. Jede Vergleichsbasis ist relativ zum Datum dieses jüngsten Berichts definiert. Dieses Datum ist der malaysische Geschäftstag, nicht der des Servers.",
      ],
    },
    {
      "heading": "Fünf Vergleichsbasen und ihre Berechnung",
      "body": [
        {
          "head": [
            "Vergleichsbasis",
            "Verglichen mit",
            "Beantwortet",
          ],
          "rows": [
            [
              "Gestern",
              "Dem Bericht einen Tag vor dem jüngsten",
              "Lief heute besser als der Tag davor?",
            ],
            [
              "7-Tage-Durchschnitt",
              "Mittelwert der Berichte in den 7 Tagen vor dem jüngsten, ohne diesen",
              "Ist heute für diese Woche normal?",
            ],
            [
              "Letzte Woche",
              "Mittelwert der Berichte 7 bis 13 Tage vor dem jüngsten",
              "Unterscheidet sich das Niveau dieser Woche von dem der letzten?",
            ],
            [
              "Dieser Monat",
              "Mittelwert der Berichte dieses Monats, ohne den jüngsten",
              "Wo steht heute im Vergleich zum bisherigen Monat?",
            ],
            [
              "Benutzerdefiniert",
              "Mittelwert der Berichte in einem gewählten Zeitraum",
              "Alles andere, zum Beispiel vor und nach einer Prozessänderung",
            ],
          ],
        },
        {
          "caption": "Ein Zweig des Vergleichs, aus production-comparison.tsx.",
        },
        "Die Durchschnitts-Vergleichsbasen lassen den heutigen Tag bewusst weg. Nimmt man den zu bewertenden Tag in seine eigene Vergleichsbasis auf, zieht er den Durchschnitt zu sich hin und verkleinert jede Differenz. Angezeigt wird heute minus die gerundete Vergleichsbasis, mit explizitem Vorzeichen.",
        "Eine Einschränkung sollte man nennen. Die Durchschnitte laufen über Tage, für die es einen Bericht gibt. Ein Tag ohne Bericht, etwa ein Tag, an dem die Linie stand, wird ausgelassen statt als null gezählt. Für die Bewertung von Arbeitstagen ist das richtig, bedeutet aber, dass „7-Tage-Durchschnitt“ der Durchschnitt von bis zu sieben Arbeitstagen ist und nicht eine Wochensumme geteilt durch sieben.",
      ],
    },
    {
      "heading": "Mehr ist nicht immer gut",
      "body": [
        "Jede Kennzahl trägt ein Flag, das angibt, welche Richtung gut ist. Bei angenommen, gereinigt und verpackt ist mehr besser. Bei ausgesondert, also Routern, die aus dem Programm genommen werden, ist ein Anstieg schlecht. Die Farbe ergibt sich aus Richtung und Flag zusammen, nicht aus dem Vorzeichen allein:",
        {
          "caption": "src/lib/overview.ts. Die Definition liegt bei der Kennzahl, nicht bei der Karte.",
        },
        "Weil `positiveIsGood` in der Definition der Kennzahl steht, liest jede Karte, die eine Veränderung einfärbt, dasselbe Flag, und eine neue Kennzahl muss ihre Richtung angeben, wenn sie hinzugefügt wird.",
      ],
    },
    {
      "heading": "Eine fehlende Vergleichsbasis ist N/A, nicht null",
      "body": [
        "Gibt es keinen Bericht für gestern oder keine Berichte im gewählten Zeitraum, gibt die Vergleichsfunktion `null` zurück, und die Karte zeigt N/A. Sie vergleicht nicht mit null. Ein Vergleich mit null würde heute als große, grün eingefärbte Verbesserung zeigen, genau die Art glaubwürdiger falscher Zahl, nach der Leute handeln. Dasselbe Prinzip zieht sich durch ganz RPOMS: Ein Bestandswert, der nicht gelesen werden konnte, wird als nicht verfügbar angezeigt, nie als null, wie in [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) beschrieben.",
      ],
    },
    {
      "heading": "Das Dashboard aktuell halten, ohne hineinzuschreiben",
      "body": [
        "Das Dashboard aktualisiert sich alle zwei Minuten selbst und noch einmal, wenn jemand zum Tab zurückkehrt, sodass ein in der Halle offen gelassener Bildschirm aktuell bleibt. Es schreibt nie etwas. Die Notizkarte zeigt die Notizen des Tages und, für Admins, Zeilen zu den Ecommerce-Anfragen und Umbuchungen des Tages. Diese Aktivitätszeilen werden beim Rendern der Seite abgeleitet und nicht an die Notizen des Berichts angehängt, weil diese Spalte vom Berichtsformular als Ganzes gespeichert wird und eine angehängte Zeile beim nächsten Speichern des Tages stillschweigend verloren ginge.",
        "Die Karte ist außerdem übersetzt: Das Dashboard erscheint auf Englisch und Arabisch, mit übersetzten Vergleichsbezeichnungen und Zahlen in lateinischen Ziffern, wie in [Arabisch (RTL) in einem Next.js-Dashboard](/blog/rtl-arabic-dashboard-in-nextjs-with-typed-i18n) beschrieben.",
      ],
    },
    {
      "heading": "Vergleichsbasen für Ihr eigenes Dashboard wählen",
      "body": [
        {
          "items": [
            "Bieten Sie mehr als eine Vergleichsbasis an. Gestern ist verrauscht; ein Durchschnitt ist stabil; ein Vergleich mit demselben Zeitraum der Vorwoche erkennt schleichende Veränderungen.",
            "Definieren Sie „heute“ als den jüngsten vollständigen Datensatz, nicht als das Kalenderdatum.",
            "Nehmen Sie den zu bewertenden Tag aus seiner eigenen Vergleichsbasis heraus.",
            "Speichern Sie die gute Richtung bei jeder Kennzahl, damit jede Ansicht Veränderungen einheitlich einfärbt.",
            "Zeigen Sie N/A, wenn es nichts zu vergleichen gibt. Setzen Sie nie null ein.",
            "Sagen Sie, worüber ein Durchschnitt gebildet wird, besonders wenn an manchen Tagen Daten fehlen.",
          ],
        },
        "Das Dashboard ist der live laufende Teil von [RPOMS](/work/rpoms) und liest aus dem Tagesbericht, der ebenfalls live in Produktion ist. Zum allgemeinen Ansatz für Berichte aus Betriebsdaten siehe [Berichte aus Betriebsdaten](/blog/reporting-from-operational-data).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
