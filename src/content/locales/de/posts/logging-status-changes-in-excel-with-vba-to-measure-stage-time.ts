// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Jede Statusänderung in Excel mit VBA protokollieren, um die Zeit pro Abteilung zu messen",
  "description": "Per Formel geänderte Status lösen kein Worksheet_Change aus. Wie ein Bestandstracker sie mit Worksheet_Calculate protokollierte und per SUMIFS und LOOKUP(2,1/…) auswertete.",
  "tags": [
    "Excel",
    "VBA",
    "Audit-Trail",
    "SUMIFS",
    "Betrieb",
    "Bestand",
  ],
  "seoTitle": "Statusänderungen in Excel mit VBA protokollieren (Zeit pro Stufe)",
  "sections": [
    {
      "heading": "Die Frage: Wie lange hält jede Abteilung ein Gerät?",
      "body": [
        "In einem Aufbereitungsbetrieb durchläuft jeder Laptop dieselben Stufen: Wareneingang, Hardwareprüfung, Softwareprüfung, QC, E-Commerce, zum Verkauf eingestellt, verkauft. Die Geschäftsleitung wollte wissen, wie lange jede Stufe dauerte, pro Gerät und pro Tag, ohne Techniker Start- und Endzeiten eintippen zu lassen.",
        "Der interne Stock Tracker, eine Excel-Arbeitsmappe, an der ich gearbeitet und die ich gepflegt habe (siehe [/work/itms](/work/itms)), beantwortete das mit einem Append-only-Protokoll. Jede Statusänderung schreibt eine Zeile mit Zeitpunkt, neuem Status, der Barcode-SKU des Geräts und dem Windows-Benutzer. Die im vorherigen Status verbrachte Zeit wird in der vorherigen Zeile dieses Geräts nachgetragen. Formeln lesen das Protokoll dann wieder in Kennzahlen pro Gerät und pro Tag aus. Dieser Artikel behandelt das Makro, die Formeln, die das Protokoll auslesen, und die Grenzen dieses Ansatzes in Excel.",
      ],
    },
    {
      "heading": "Warum Worksheet_Change nicht reicht",
      "body": [
        "Im Tracker tippt niemand einen Status ein. Jede Abteilung hakt ihre eigene Abschlussspalte ab, und die Statusspalte ist ein verschachteltes IF, das die Häkchen in eine Stufe übersetzt. Das ist gut für die Datenqualität, bedeutet aber, dass die Statuszelle nie eine Benutzereingabe erhält. Geräte werden über die Barcode-SKU identifiziert, die in [Barcode- und Gruppen-SKUs in Excel erzeugen](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin) beschrieben ist, und diese SKU ist der Schlüssel des Protokolls.",
        "`Worksheet_Change` wird ausgelöst, wenn ein Benutzer oder ein Makro den Inhalt einer Zelle ändert. Es wird nicht ausgelöst, wenn sich das Ergebnis einer Formel ändert. Das Ereignis, das dann ausgelöst wird, ist `Worksheet_Calculate`, aber es hat kein `Target`: Es sagt Ihnen, dass etwas neu berechnet wurde, nicht was. Deshalb führt das Makro ein eigenes Gedächtnis. Eine zusätzliche Spalte in jeder Zeile hält den zuletzt protokollierten Status, und bei jeder Neuberechnung geht das Makro die Zeilen durch und vergleicht.",
        {
          "steps": [
            "Eine Abteilung hakt ihre Spalte ab",
            "Die Statusformel wird neu berechnet",
            "Worksheet_Calculate wird ausgelöst",
            "Für jede Zeile: Weicht der Status vom zwischengespeicherten letzten Status ab?",
            "Die Dauer in der vorherigen Protokollzeile dieser SKU nachtragen",
            "Eine neue Protokollzeile anhängen",
            "Den Zwischenspeicher aktualisieren",
          ],
          "caption": "Erst die Cache-Spalte macht aus einem Calculate-Ereignis eine Änderungserkennung pro Zeile.",
        },
      ],
    },
    {
      "heading": "Das Protokollierungsmakro",
      "body": [
        "Der Kern des Makros, vereinfacht. Die echte Version schreibt außerdem eine erste Zeile, wenn ein Gerät als Wareneingang erscheint, und stellt sicher, dass die Kopfzeilen des Protokolls existieren:",
        {
          "caption": "Vereinfacht aus dem Tracker. Konstanten stehen für die echten Spaltenpositionen.",
        },
        "Drei Details sind wichtig. Erstens werden Ereignisse abgeschaltet, während das Makro schreibt, weil das Schreiben ins Blatt selbst eine weitere Neuberechnung auslösen und den Handler erneut betreten kann. Der Fehlerpfad läuft über `CleanExit`, sodass ein Fehler die Ereignisse nicht für den Rest der Sitzung deaktiviert lassen kann, was stillschweigend jede Protokollierung stoppen würde. Zweitens wird die Dauer in die vorherige Zeile geschrieben, nicht in die neue. Die Minuten einer Zeile sind die Zeit im Status dieser Zeile, und der Wert ist erst bekannt, wenn das Gerät den Status verlässt. Drittens ist der Autor `Environ$(\"USERNAME\")`, der Windows-Anmeldename. Das Änderungsprotokoll des Trackers ergänzt das am 28 October 2025 als \"Update macro to reflect who made the status change\".",
        "Das Protokoll durchlief dieselbe Entwicklung wie der Rest der Arbeitsmappe. Das Änderungsprotokoll zeigt am 12 June 2025 einen formelbasierten Zeitstempel pro Abteilung, am 28 June \"formulated time spent based on status changes\" und am 30 June einen Wechsel zu \"macro integration on time taken instead of Excel formula based on status log changes\". Eine ältere Version des Makros ist noch in der Datei. Sie hängte Zeilen an eine Tabelle an und ließ eine Tabellenformel eine Zeichenfolge im Stil \"0d 6h 44m\" wieder in Minuten zerlegen. Die neuere Version schreibt die Minuten direkt.",
      ],
    },
    {
      "heading": "Das Protokoll auslesen: SUMIFS pro Stufe",
      "body": [
        "Mit einer Zeile pro Besuch einer Stufe ist die Zeit pro Stufe für ein Gerät ein SUMIFS über das Protokoll. LET benennt die SKU einmal und ergänzt einen `exists`-Schutz, sodass ein Gerät ohne Protokollzeilen leer angezeigt wird statt mit null. Null würde sich lesen wie \"hat keine Zeit gebraucht\":",
        {},
        "Die Hardwarespalte summiert zwei Status, Wareneingang und Hardwareprüfung, weil ein Gerät, das auf seine erste Prüfung wartet, faktisch in der Hardware-Warteschlange steht. Summieren statt nur eine Zeile zu nehmen, deckt auch ein Gerät ab, das zweimal in eine Stufe zurückkehrt.",
      ],
    },
    {
      "heading": "Die letzte passende Zeile: LOOKUP(2,1/…) gegen MAXIFS",
      "body": [
        "Zwei Kennzahlen brauchen statt einer Summe den jüngsten Protokolleintrag eines Status für eine SKU: das Datum, an dem ein Gerät zum Verkauf eingestellt wurde, und wie lange es danach bis zum Verkauf stand. Sie verwenden zwei verschiedene Techniken.",
        "Für das Datum ist `MAXIFS(Log[Change Timestamp], Log[Status], \"Posted\", Log[Barcode SKU], sku)` die saubere Antwort. Der jüngste Zeitstempel ist der größte, und MAXIFS nimmt mehrere Kriterien direkt an. Das Alter ist dann `TODAY()` minus dieses Datum, solange das Gerät noch eingestellt ist.",
        "Für die Tage bis zum Verkauf wird nicht der größte Wert gebraucht, sondern der aus der letzten passenden Zeile: die Minuten in der Zeile \"Posted\", also die Zeit vom Einstellen bis zur nächsten Änderung, dem Verkauf. Dafür dient das alte LOOKUP-Idiom:",
        {
          "caption": "Geteilt durch 1,440 Minuten, um Tage zu erhalten.",
        },
        "Die Division erzeugt ein Array, das dort 1 ist, wo beide Bedingungen erfüllt sind, und überall sonst einen #DIV/0!-Fehler enthält. LOOKUP sucht nach 2 in einem Array, das nie über 1 hinausgeht, landet deshalb beim letzten numerischen Eintrag und ignoriert Fehler, liefert also den Wert aus der letzten passenden Zeile. XLOOKUP mit dem Suchmodus -1 erledigt dasselbe lesbarer, wo es verfügbar ist. Die LOOKUP-Form funktioniert in jeder Version und braucht keine Array-Eingabe.",
      ],
    },
    {
      "heading": "Eine Tagesansicht und eine Zählfalle",
      "body": [
        "Ein Management-Blatt macht aus dem Protokoll eine Zeile pro Tag. `UNIQUE(INT(Log[Change Timestamp]))` listet die verschiedenen Daten auf, weil INT die Uhrzeit abschneidet. COUNTIFS mit `\">=\"&day` und `\"<\"&day+1` zählt die Einträge für jeden Status in diesem Fenster, und AVERAGEIFS mittelt ihre Minuten.",
        "Die Zählungen behandeln den Eintritt in die nächste Stufe als Abschluss der vorherigen: \"Hardware erledigt\" ist die Anzahl der Geräte, die an diesem Tag in die Softwareprüfung gewechselt sind. Das ist eine solide Art, Abschlüsse zu zählen. Für die Durchschnitte entsteht daraus allerdings eine Falle. Die Minuten einer Zeile gehören zum Status dieser Zeile, der Durchschnitt der Minuten aus Zeilen der Softwareprüfung ergibt also die Zeit in der Softwareprüfung, nicht in der Hardware. Wenn Sie Übergänge als Abschlüsse zählen, prüfen Sie, dass jeder Durchschnitt die Minuten der abgeschlossenen Stufe liest, nicht die der betretenen. Man liegt hier leicht um eine Spalte daneben, und das Ergebnis sieht völlig plausibel aus.",
      ],
    },
    {
      "heading": "Was dieser Ansatz nicht leisten kann",
      "body": [
        "Die Grenzen sollte man klar benennen, denn sie sind der Grund, warum ein solches Protokoll irgendwann eine Datenbank braucht.",
        {
          "items": [
            "Das Makro durchsucht bei jeder Neuberechnung jede Zeile. In einer Arbeitsmappe mit Tausenden häufig neu berechneter Formeln ist das ein ständiger Mehraufwand, und er wächst mit der Bestandsliste.",
            "Änderungen werden nur protokolliert, während Makros laufen. Eine mit deaktivierten Makros geöffnete Kopie oder eine Bearbeitung in Excel für das Web, wo VBA nicht läuft, ändert den Status, ohne eine Protokollzeile zu schreiben. Der Tracker wechselte am 31 July 2025 zu Microsoft 365, das ist also eine Einschränkung, die man kennen sollte. Ich halte nicht fest, dass sie eine bestimmte Lücke verursacht hat.",
            "`Environ(\"USERNAME\")` erfasst eine Windows-Anmeldung, keine verifizierte Identität. Eine gemeinsam genutzte Anmeldung auf einem Rechner erscheint als ein Benutzer.",
            "Die Zeit in der aktuellen Stufe wird erst erfasst, wenn das Gerät sie verlässt, laufende Arbeit ist in den Summen also unsichtbar.",
            "Die Cache-Spalte wird über eine fest codierte Spaltennummer gefunden. Werden Spalten eingefügt, schreibt das Makro seinen Cache über das, was an diese Position gerückt ist. Spalten über ihren Kopfzeilentext zuzuordnen, vermeidet diesen Fehler.",
          ],
        },
        "Das web-basierte ITMS, das den Tracker ersetzte, wurde von einem anderen Entwickler im Unternehmen gebaut. Es führt in seiner Datenbank ein Audit-Protokoll der Feldänderungen mit altem Wert, neuem Wert, Zeitpunkt und dem angemeldeten Benutzer, der die Änderung vorgenommen hat. Das beseitigt die Abhängigkeit von Makros und von einer Windows-Anmeldung.",
      ],
    },
  ],
};
