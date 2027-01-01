// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wenn zwei Tage einen Karton füllen: geteiltes Material einmal zählen",
  "description": "Ein über zwei Tage gefüllter Versandkarton darf nur einmal zählen. Wie RPOMS den Tagesverbrauch aus einer laufenden Summe ableitet und wie die Regel entstand.",
  "tags": [
    "Lagerbestand",
    "Geschäftsregeln",
    "TypeScript",
    "Betrieb",
    "Datenmodellierung",
  ],
  "seoTitle": "Geteiltes Verbrauchsmaterial ohne Doppelzählung erfassen",
  "sections": [
    {
      "heading": "Das Problem: ein Karton, zwei Tage",
      "body": [
        "Manches Verbrauchsmaterial lässt sich eins zu eins auf die Arbeit abbilden. In RPOMS, dem Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe, verbraucht jeder verpackte Router ein Ladegerät, ein LAN-Kabel und einen kleinen Karton; ein Tag mit 150 verpackten Routern verbraucht also je 150 davon. Beim großen Versandkarton, der mit der Lieferung hinausgeht, ist das anders. Er fasst mehrere Router, und ein Karton, der am Montagnachmittag begonnen wurde, wird vielleicht erst am Dienstagmorgen voll.",
        "Berechnet man den Verbrauch jedes Tages nur aus der Zahl dieses Tages, wird der geteilte Karton je nach Rundung entweder doppelt oder gar nicht gezählt. Über Wochen driftet der Bestandswert vom Regal weg. Dieser Artikel handelt davon, für ein Verbrauchsmaterial, das sich über mehrere Tage verteilt, einen Wert pro Tag abzuleiten. Er richtet sich an alle, deren Bestand dieselbe Form hat: Paletten, Kartons, Rollen oder Fässer, die über mehrere Schichten gefüllt werden.",
      ],
    },
    {
      "heading": "Die Regel: einer pro zehn, plus einer ab sieben Rest",
      "body": [
        "Ein großer Karton fasst zehn Router. Ein fast voller Karton wurde geöffnet, gefüllt und verschickt, egal was die Zählung sagt. Ein Karton mit nur einem oder zwei Routern wird mit der Arbeit des nächsten Tages voll, und ihn jetzt zu berechnen hieße, denselben Karton an jenem Tag noch einmal zu berechnen. Die Regel lautet daher: ein Karton pro vollständigen zehn, plus ein weiterer, wenn der Rest sieben erreicht hat.",
        {
          "caption": "src/lib/big-box.ts. 14 und 15 ergeben einen Karton; 17 ergibt zwei.",
        },
        "Es ist bewusst nicht `Math.ceil`, das schon bei einem Rest von eins einen Karton nehmen würde, und auch nicht kaufmännisches Runden, das ab fünf einen nähme. Der Schwellenwert ist eine Einschätzung, ab wann ein teilweise gefüllter Karton das Regal tatsächlich verlassen hat. Er steht in einer benannten Konstante mit einem erklärenden Kommentar, damit die nächste Person, die ihn ändert, weiß, was sie ändert.",
      ],
    },
    {
      "heading": "Die Regel auf die laufende Summe anwenden und dann die Differenz bilden",
      "body": [
        "Entscheidend ist, wo die Regel angewendet wird. Nie auf einen einzelnen Tag für sich. Sie wird auf die kumulierte Summe angewendet, und der Verbrauch eines Tages ist, um wie viel dieser Tag die Summe verändert hat:",
        {},
        "Nehmen Sie zwei Tage mit 6 und 8. Für sich genommen ergibt 6 keinen Karton und 8 einen. Kumuliert ergibt 6 keinen und 14 einen, also wird dem Montag 0 und dem Dienstag 1 berechnet. Der Karton, den beide Tage gefüllt haben, wird einmal gezählt, von dem Tag, der ihn vollgemacht hat. Die Summe der Tageswerte entspricht immer der auf die Gesamtsumme angewendeten Regel, und genau diese Eigenschaft verhindert die Drift.",
        "`wholeUnits` rundet die Eingabe ab und behandelt alles Negative, Fehlende oder Nichtnumerische als null. Der Bestand wird aus allem gelesen, was vorliegt, einschließlich Tagen, die gespeichert wurden, bevor es eine Validierung gab, und einer Zahl, die der Admin gerade noch ins Formular tippt. Ohne diese Absicherung könnte die Differenz zweier Summen einen Tag ergeben, der Kartons ins Regal zurücklegt.",
      ],
    },
    {
      "heading": "Eine Kopie der Berechnung, auf beiden Seiten",
      "body": [
        "Bevor der Bericht eines Tages veröffentlicht wird, zeigt ein Bestätigungsdialog dem Admin, welchen Bestand der Tag verbrauchen wird, einschließlich großer Kartons, selbst wenn die Antwort null ist. Das Dashboard zeigt nach dem Speichern denselben Wert. Hätten Dialog und Dashboard jeweils eine eigene Kopie der Berechnung, würden sie irgendwann über denselben Tag uneins sein. Deshalb steht die Regel in einem Modul, das bewusst nicht nur serverseitig ist, und sowohl das Berichtsformular als auch die serverseitige Bestandsberechnung rufen es auf.",
      ],
    },
    {
      "heading": "Wie die Regel entstanden ist",
      "body": [
        "Die Regel durchlief zwischen dem 28. Juli und dem 31. August 2026 drei Versionen, und jede frühere scheiterte auf eine Weise, die lehrreich ist.",
        {
          "head": [
            "Version",
            "Methode",
            "Was schiefging",
          ],
          "rows": [
            [
              "28 Jul 2026 (erste)",
              "Verpackte Router geteilt durch einen Wert pro Karton aus den Einstellungen",
              "Ein zweiter Ort für eine Zahl, die der Pack-Bildschirm bereits verwaltete. Acht Kartons mit je sechs Routern sind acht Kartons, aber 48 ÷ 8 ergibt sechs.",
            ],
            [
              "28 Jul 2026 (am selben Tag)",
              "Die auf dem Pack-Bildschirm tatsächlich geschlossenen Kartons zählen",
              "Richtig, solange dieser Bildschirm genutzt wird. Wird er nicht genutzt, wird nichts abgebucht, und der Wert steht still, während Kartons das Gebäude verlassen.",
            ],
            [
              "31 Aug 2026",
              "Ein Super Admin wählt: geschlossene Kartons oder aus der Verpackung abgeleitet (Standard)",
              "Die abgeleitete Regel brauchte ein Stichtagsdatum, und die erste Fassung las „noch kein Stichtag“ als „nichts ableiten“, sodass auch heute null Kartons verbraucht wurden.",
            ],
          ],
        },
        "Beide Lesarten werden beim Lesen aus bereits vorhandenen Datensätzen abgeleitet: dem Packdatum jedes Kartons und dem Verpackungswert jedes Berichts. Ein Methodenwechsel schreibt keine Historie um, und ein Zurückwechseln stellt den vorherigen Wert exakt wieder her. Es läuft immer genau eine Methode: Ein einziges if/else setzt den Wert, denn beide zu addieren würde jeden Versandkarton doppelt zählen.",
        "Den Stichtag gibt es, weil der Kartonbestand mitten im laufenden Betrieb mit einer Anfangszählung begann. Verpackungen vor dem Stichtag behalten den Verbrauch, der für sie tatsächlich erfasst wurde. Diese Tage nach der neuen Regel neu zu berechnen hätte ein Defizit erzeugt, das in der Halle niemand gesehen hat. Der letzte Fix lässt einen fehlenden Stichtag als aktuellen Tag gelten, der auf dem Server gelesen und nie vom Browser übernommen wird, und schreibt ihn beim ersten abgelegten Bericht dauerhaft fest. Danach wird der heutige Tag normal abgeleitet, und das Bearbeiten eines Tages ersetzt seinen Wert, statt etwas hinzuzufügen: 200 verpackt und dann auf 110 korrigiert ergibt 11 Kartons, nicht 31.",
      ],
    },
    {
      "heading": "Das allgemeine Muster",
      "body": [
        {
          "items": [
            "Bei Verbrauchsmaterial, das sich über Zeiträume verteilt, die Regel auf die laufende Summe anwenden und jedem Zeitraum die Differenz berechnen.",
            "Die Rundungsregel bewusst wählen. Den Schwellenwert benennen und aufschreiben, warum.",
            "Fehlerhafte Eingaben abfangen, bevor Summen subtrahiert werden.",
            "Die Berechnung in ein Modul legen, das sowohl die Vorschau als auch der gespeicherte Wert aufrufen.",
            "Wenn sich mitten im Betrieb ändert, wie etwas gezählt wird, die erfasste Historie bis zu einem Stichtag behalten und die neue Regel erst danach anwenden.",
          ],
        },
        "Das baut auf dem abgeleiteten Bestandsmodell auf, das in [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) beschrieben ist, und ist Teil von [RPOMS](/work/rpoms). Der Tagesbericht und seine Bestandsabbuchung sind live in Produktion; der Pack-Bildschirm, der geschlossene Kartons erfasst, ist fertig, liegt aber hinter der Schreibsperre der Produktion. Als die abgeleitete Methode zum Standard wurde, war der Pack-Bildschirm nicht in Gebrauch, und ein etwas grob abgeleiteter Wert ist besser als einer, der sich stillschweigend nicht mehr bewegt.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
