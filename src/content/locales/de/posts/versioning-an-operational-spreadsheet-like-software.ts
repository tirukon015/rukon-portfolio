// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine operative Tabelle versionieren wie Software",
  "description": "Das Change-History-Blatt eines Lager-Trackers als Release-Log: acht Iterationen vor dem Go-live, eine 1.x-Reihe danach, Nutzerwünsche und was ein Changelog in der Datei nicht leistet.",
  "tags": [
    "Excel",
    "Change Management",
    "Versionierung",
    "Interne Tools",
    "Betrieb",
  ],
  "seoTitle": "Eine Excel-Arbeitsmappe mit Änderungsprotokoll versionieren",
  "sections": [
    {
      "heading": "Das Problem: Eine Arbeitsmappe im täglichen Einsatz hat keine Release-Historie",
      "body": [
        "Die meisten operativen Tabellen ändern sich so, wie sich ein geteiltes Dokument ändert: Jemand bearbeitet es, und das alte Verhalten ist weg. Für eine Liste ist das in Ordnung. Für eine Arbeitsmappe mit Formeln, die Barcode-SKUs erzeugen, und Makros, die ein Audit-Log schreiben, nicht. Wenn eine Zahl falsch aussieht, lautet die erste Frage \"Was hat sich wann geändert?\", und eine Tabelle hat darauf keine Antwort, es sei denn, jemand hat sie festgehalten.",
        "Der interne Stock Tracker, an dem ich gearbeitet und den ich gepflegt habe (Projektseite: [/work/itms](/work/itms)), hielt sie fest: ein Change-History-Blatt mit Version, Änderungen, Status und Datum für jedes Release. Dieser Artikel liest dieses Blatt als Release-Log. Er behandelt, was das Log möglich machte und was ein Log innerhalb der Datei selbst nicht leisten kann.",
      ],
    },
    {
      "heading": "Die Historie, wie sie festgehalten wurde",
      "body": [
        {
          "head": [
            "Version",
            "Datum",
            "Änderung (zusammengefasst)",
          ],
          "rows": [
            [
              "1",
              "11. Juni 2025",
              "Inventar-Tracker für Techniker",
            ],
            [
              "2",
              "12. Juni 2025",
              "Formelbasierte Zeitstempel nach Abteilung",
            ],
            [
              "3",
              "16. Juni 2025",
              "Aufteilung in Blätter für Wareneingang, Techniker und E-Comm; Barcode-SKU",
            ],
            [
              "4",
              "17. Juni 2025",
              "Gruppen-SKU für E-Commerce; Erledigt-Häkchen nach Abteilung; Einkaufs- und Verkaufspreis",
            ],
            [
              "5",
              "25. Juni 2025",
              "Bedingte Formatierung nach Status; Gerät durch Scannen seines Barcodes nachschlagen",
            ],
            [
              "6",
              "27. Juni 2025",
              "Blätter für Verkaufsliste, tägliche Zählungen pro Abteilung, Bearbeitungsdauer und Verkaufsanalyse",
            ],
            [
              "7",
              "28. Juni 2025",
              "Makro mit Eingabefeld für Verkäufe; aufgewendete Zeit aus Statusänderungen; Verkaufsdatum und Garantiedatum",
            ],
            [
              "8",
              "30. Juni 2025",
              "Benötigte Zeit per Makro aus dem Status-Log berechnet statt per Formel",
            ],
            [
              "1.1",
              "1. Juli 2025",
              "Go-live des Trackers",
            ],
            [
              "1.2",
              "31. Juli 2025",
              "Einführung in Microsoft 365",
            ],
            [
              "1.3",
              "1. Aug. 2025",
              "SKU-Schema für mehr als 99 Geräte pro Marke (DE99, DEA0, DEB0)",
            ],
            [
              "1.4",
              "4. Aug. 2025",
              "Nutzerwünsche: die tatsächliche Zelle des gescannten Artikels anzeigen; QR-Code für lange SKUs; gescannten Artikel in die Technikeransicht kopieren",
            ],
            [
              "1.5",
              "6. Aug. 2025",
              "Nutzerwunsch: Makro-Button zum Aktualisieren von RAM und SSD",
            ],
            [
              "1.6",
              "3. Sep. 2025",
              "Benutzerhandbuch und Anleitung \"How to add drop down\"",
            ],
            [
              "1.7",
              "28. Okt. 2025",
              "Makro hält fest, wer jede Statusänderung vorgenommen hat",
            ],
            [
              "1.8",
              "7. Jan. 2026",
              "Überarbeitung zur Minimierung menschlicher Fehler; Aktualisierungen in ein separates Blatt verschoben",
            ],
          ],
          "caption": "Aus dem Change-History-Blatt des Trackers.",
        },
      ],
    },
    {
      "heading": "Was das Log darüber zeigt, wie das Werkzeug entstand",
      "body": [
        "Acht Versionen in weniger als drei Wochen vor dem Go-live sind das Bild eines Prototyps, der an einen echten Prozess angepasst wird. Jede Version fügt eine Fähigkeit hinzu, die der Betrieb tatsächlich brauchte: separate Blätter pro Abteilung, dann Kennungen, dann Preise, dann Scannen, dann Management-Ansichten. Version 8 ist interessant, weil sie den Ansatz von Version 7 für dasselbe Problem, die Zeit pro Phase, ersetzt und ihn von Formeln in ein Makro verlagert. Das Log hält eine Designentscheidung fest, nicht nur ein Feature.",
        "Die Neunummerierung beim Go-live ist die softwareähnlichste Entscheidung im ganzen Blatt. Die Versionen 1 bis 8 waren Entwicklung. Version 1.1 am 1. Juli 2025 ist das erste Release, auf das sich Menschen verließen, und alles danach ist eine Änderung an einem System im Einsatz. Diese Linie ist später nützlich. Eine Frage zu Daten aus dem Mai 2025 ist eine Frage zu einem Werkzeug, das es noch nicht gab, kein Bug.",
        "Nach dem Go-live ändern die Einträge ihren Charakter. Zwei der nächsten fünf nennen einen Nutzerwunsch. Einer ist durch Wachstum erzwungen: Das Seriennummernschema brauchte eine neue Form, sobald eine Marke 99 Geräte überschritt; beschrieben in [Barcode- und Gruppen-SKUs in Excel erzeugen](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin). Einer, Version 1.6, ist Dokumentation, behandelt wie jedes andere Release. Das ist genau richtig, und [Ein Benutzerhandbuch direkt in die Tabelle schreiben](/blog/documenting-an-excel-tracker-for-non-technical-users) beschreibt, was das Handbuch enthielt. Der letzte, Version 1.8, ist eine strukturelle Änderung, die Fehler verhindern soll, statt Features hinzuzufügen. Das ist meist ein Zeichen, dass ein Werkzeug an die Grenzen seiner Form gestoßen ist.",
      ],
    },
    {
      "heading": "Kleine Mechanismen, die zählen",
      "body": [
        "Das Blatt selbst hat ein paar Ecken und Kanten, und jede ist eine günstige Lektion:",
        {
          "items": [
            "Versionsnummern wurden als Zahlen eingegeben. Excel speichert Version 1.1 als Gleitkommawert, in der Datei 1.1000000000000001, und würde eine Version \"1.10\" als 1.1 anzeigen. Formatieren Sie die Versionsspalte als Text.",
            "Daten wurden als Text eingegeben, etwa \"11th June 2025\". Das liest sich gut, lässt sich aber nicht sortieren, filtern oder vergleichen. Verwenden Sie echte Datumswerte und ein Anzeigeformat.",
            "Die Statusspalte ist verwildert. Die meisten Zeilen sagen Completed. In einer steht das Datum in der Statuszelle, und die letzte hat gar keinen Status. Eine Statusspalte ist nur nützlich, wenn jede Zeile dieselbe kleine Menge an Werten verwendet.",
          ],
        },
      ],
    },
    {
      "heading": "Was ein Changelog in der Datei nicht leisten kann",
      "body": [
        "Ein Change-History-Blatt hält die Absicht fest. Die Änderung selbst hält es nicht fest. Es gibt keinen Diff, also sagt eine Log-Zeile wie \"separating update into a different sheet\" nicht, welche Spalten gewandert sind. Genau dieses Detail wird später für ein Makro mit fest codierten Spaltennummern wichtig, wie in [Warum mein VBA Spalten über den Kopfzeilennamen zuordnet](/blog/vba-map-columns-by-header-name-not-column-number) beschrieben. Ein Rollback gibt es auch nicht. Die vorherige Version existiert nur, wenn jemand eine Kopie aufbewahrt hat.",
        "Das Log reist außerdem in der Datei mit, die es beschreibt. Der Tracker wurde als wöchentliche Abgabe geteilt, und jede Wochenkopie trägt ihre eigene Kopie der Historie. Die Kopie, die ich gelesen habe, ist nach einer Woche im April 2026 benannt, und ihr letzter Eintrag stammt aus dem Januar. Ob sich zwischen Januar und April etwas geändert hat, kann das Log nicht sagen. Es ist nur so aktuell wie die Kopie, die man gerade geöffnet hat.",
        "Für eine Tabelle, die eine Tabelle bleiben muss, sind die günstigen Verbesserungen: jedes Release als datierte Datei an einem Ort speichern und diese Dateien als Rollback behandeln, und in jeden Log-Eintrag die geänderten Blätter und Spalten schreiben. Für eine Tabelle, deren Änderungsprotokoll sich wie das obige liest, ist die stärkere Schlussfolgerung die, zu der ein etabliertes malaysisches Technologieunternehmen 2026 gelangte: den Workflow in eine Anwendung mit echter Versionskontrolle überführen. Diese Anwendung, das Web-ITMS, wurde von einem anderen Entwickler im Unternehmen gebaut; ich betreibe Fehlersuche und Wartung gemeinsam mit ihm.",
      ],
    },
  ],
};
