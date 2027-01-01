// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Das Gerätemodell anhand der Seriennummer mit Präfixregeln erkennen",
  "description": "Wie RPOMS und seine Print Engine das Router-Modell aus der Seriennummer ableiten: Präfix- und Längenregeln als Daten, längstes Präfix zuerst, Unbekanntes markiert.",
  "tags": [
    "Seriennummern",
    "Barcode-Scanning",
    "TypeScript",
    "Validierung",
    "Betrieb",
  ],
  "seoTitle": "Gerätemodell per Präfixregeln aus der Seriennummer erkennen",
  "sections": [
    {
      "heading": "Das Problem: Ein Scan liefert eine Seriennummer, kein Modell",
      "body": [
        "An einer Aufbereitungslinie scannt ein Mitarbeiter einen Barcode, und das System erhält eine Zeichenkette. Was das System wissen muss, ist das Router-Modell, denn Bestand, Verpackung, Etiketten und Papierkram sind alle nach Modell organisiert. Kein Hersteller veröffentlicht eine API, die man mit einer Seriennummer abfragen könnte, und die Linie kann nicht stillstehen, während jemand das Modell nachschlägt.",
        "Das Team löste das bereits in Excel mit einer Formel, die prüfte, wie eine Seriennummer beginnt und wie lang sie ist. RPOMS, das Betriebsmanagementsystem, das ich für diese Linie gebaut habe, und die RPOMS Print Engine, der daneben gebaute Etikettendrucker, haben diese Formel beide in Regeln überführt. Dieser Artikel zeigt, wie diese Regeln funktionieren und welche Fehler die ersten Versionen machten. Die Präfixe in den Beispielen sind erfunden; die echten werden nicht veröffentlicht.",
      ],
    },
    {
      "heading": "Eine Regel besteht aus Präfix, optionaler Länge und Modell",
      "body": [
        "Eine Regel besagt: Eine Seriennummer, die mit diesem Präfix beginnt und genau diese Länge hat, gehört zu diesem Modell. Die Länge ist wichtig, weil verschiedene Modelle desselben Herstellers sich die ersten ein oder zwei Ziffern teilen und sich nur in der Länge der Seriennummer unterscheiden können.",
        {
          "head": [
            "Präfix",
            "Länge",
            "Modell",
          ],
          "rows": [
            [
              "7QA9",
              "13",
              "Hersteller A, Modell X",
            ],
            [
              "7QA",
              "13",
              "Hersteller A, Modell Y",
            ],
            [
              "7Q",
              "13",
              "Hersteller A, Modell Z",
            ],
            [
              "KX",
              "16",
              "Hersteller B, Modell 1",
            ],
          ],
          "caption": "Beispielhafte Regeln. Eine Länge von 0 bedeutet in RPOMS beliebige Länge.",
        },
        "Die Regeln sind als Daten gespeichert, nicht als Code. In RPOMS liegen sie in einer Tabelle, die ein Super Admin auf dem Regelbildschirm bearbeitet, anfangs befüllt aus der Tabellenformel, die sie ersetzt haben. Ein neues Router-Modell braucht daher eine neue Regel und kein neues Release, was für eine Linie zählt, die jedes Modell annimmt, das gerade ankommt.",
      ],
    },
    {
      "heading": "Längstes Präfix zuerst",
      "body": [
        "Bei Regeln wie `7QA9` und `7QA` passt eine Seriennummer, die mit `7QA9…` beginnt, auf beide. Die spezifischere Regel muss gewinnen. RPOMS sortiert die Regeln nach Präfixlänge, die längste zuerst, und nimmt die erste Regel, bei der Präfix und Länge beide passen:",
        {
          "caption": "src/lib/serials.ts aus RPOMS.",
        },
        "Die Funktion ist rein und hat keine Server-Imports, sodass derselbe Code im Browser läuft, für sofortiges Feedback bei jedem Scan, und auf dem Server, wo er entscheidet, was gespeichert wird. Die Normalisierung entfernt Leerzeichen, die ein Scanner anhängt. Duplikatprüfungen verwenden einen in Großbuchstaben umgewandelten Schlüssel, passend dazu, wie das COUNTIF der Tabelle zwei Seriennummern behandelte, die sich nur in der Groß- und Kleinschreibung unterschieden.",
        "Die Print Engine wurde separat gebaut, und ihre erste Version machte hier einen Fehler. Sie gab die erste aktive Regel in Listenreihenfolge zurück, sodass es davon abhing, welche Regel zufällig zuerst aufgeführt war, ob `7QA9…` als richtiges Modell erkannt wurde. Ihre Startliste enthielt außerdem Beispielregeln, darunter einen regulären Ausdruck, der auf jede 13-stellige Seriennummer passte. Der Fix (Commit `706d0c0`, 25. September 2026) ersetzte die Startdaten durch die echte Regeltabelle und ließ die Erkennung das längste passende Präfix unter den aktiven Profilen wählen, deren Länge passt. Bei Gleichstand entscheidet die Listenreihenfolge, und eine Regel mit regulärem Ausdruck wird nur verwendet, wenn keine Präfixregel passt. Ein Test ordnet die Liste um, kurze Präfixe zuerst, und prüft, dass das längere Präfix trotzdem gewinnt.",
      ],
    },
    {
      "heading": "Eine unbekannte Seriennummer wird behalten und markiert, nicht verworfen",
      "body": [
        "Manche Seriennummern passen auf keine Regel: ein Modell, für das noch niemand eine Regel geschrieben hat, ein falsch gelesener Barcode oder ein Etikett vom falschen Produkt. Sie zu verwerfen würde einen physischen Router aus dem Bestand verlieren. In RPOMS wird eine Seriennummer ohne passende Regel trotzdem gespeichert, mit dem Status `invalid`, und oben in der Registerliste angezeigt, damit sich jemand darum kümmert. Eine bereits im Register vorhandene Seriennummer kommt als `duplicate` zurück und wird nicht doppelt gespeichert.",
        {
          "steps": [
            "Scan",
            "Normalisieren",
            "Duplikat? → duplicate",
            "Längste passende Regel",
            "Treffer → ok + Modell",
            "Kein Treffer → invalid, zur Prüfung markiert",
          ],
          "caption": "Wie RPOMS einen Annahme-Scan einordnet.",
        },
        "Beim Verpacken gilt eine strengere Sicht. Eine Seriennummer, die unbekannt, nicht angenommen oder bereits in einem anderen Karton ist, verhindert das Schließen des Kartons, es sei denn, der Bediener setzt bewusst das Häkchen bei Close with issues.",
        "Die Print Engine hat kein Register als Rückfallebene und druckt bei einer nicht zugeordneten Seriennummer einfach nichts. Die Formulierung war wichtiger, als ich erwartet hatte. Frühere Meldungen sagten, eine Seriennummer sei \"not found\", was nahelegt, dass eine Datenbank geprüft wurde und der Router nicht existiert. Es wird keine Datenbank geprüft; nur Regeln werden ausgewertet. Die Meldung lautet jetzt genau `No matching detection rule.`, und ein Test stellt sicher, dass sie nie \"not found\", \"exist\" oder \"database\" enthält.",
      ],
    },
    {
      "heading": "Seriennummern als Strings behalten",
      "body": [
        "Eine Seriennummer, die nur aus Ziffern besteht, sieht wie eine Zahl aus, und jede Tabellenkalkulation und viele Parser werden versuchen, sie als solche zu behandeln. Das entfernt führende Nullen und kann eine lange Seriennummer in wissenschaftliche Notation verwandeln. Beide Systeme behandeln Seriennummern vom Scan an als Strings. Die Print Engine hat einen Test, der eine Seriennummer mit führenden Nullen und Kleinbuchstaben durch die Erkennung schickt und prüft, dass sie genau so zurückkommt, wie sie gescannt wurde. Dieselbe Sorgfalt gilt für CSV-Importe, behandelt in [Gestufter CSV-Import](/blog/staged-csv-import-for-operational-data).",
      ],
    },
    {
      "heading": "Was schiefgeht, wenn Regeln Daten sind",
      "body": [
        "Regeln als Daten zu speichern verlagert das Risiko vom Code in die Konfiguration. Zwei Regeln mit gleichem Präfix und gleicher Länge, die verschiedene Modelle nennen, stehen im Konflikt, und das Ergebnis hängt von der Sortierung ab. Eine ohne Länge gespeicherte Regel akzeptiert jede Länge und kann Seriennummern beanspruchen, die ihr nicht zustehen. Eine Regel kann ein Modell nennen, das im Bestand anders geschrieben wird. In RPOMS werden diese Fälle jetzt als Konfigurationsprobleme gemeldet, berechnet aus den Regeln selbst, mit der jeweiligen Lösung daneben. Das ist ein eigenes Thema, behandelt im Artikel über die Konfigurationsprüfung.",
        {
          "items": [
            "Regeln als Daten speichern, damit ein neues Modell eine Konfigurationsänderung ist.",
            "Das längste Präfix zuerst abgleichen und das mit absichtlich umsortierter Liste testen.",
            "Die Länge als Teil der Regel behandeln, nicht als Nachgedanken.",
            "Nicht zugeordnete Seriennummern behalten, markieren und klar sagen, dass keine Regel gepasst hat.",
            "Eine Seriennummer nie in eine Zahl umwandeln.",
          ],
        },
        "Das Register ist Teil von [RPOMS](/work/rpoms); es ist fertig, aber hinter der Schreibsperre der Produktion zurückgehalten. Die Etikettenseite ist die [RPOMS Print Engine](/work/rpoms-print-engine), und das Drucken selbst behandelt [Etiketten aus dem Browser über Web Bluetooth drucken](/blog/printing-labels-from-the-browser-over-web-bluetooth).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
    {
      "label": "RPOMS Print Engine",
    },
  ],
};
