// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Benutzerhandbuch direkt in die Tabelle schreiben",
  "description": "Das Handbuch in einem Bestands-Tracker: eine Farblegende für Formel-, Dropdown- und Freitextspalten, eine Übersicht pro Blatt und wie es von den Formeln abdriftete.",
  "tags": [
    "Excel",
    "Dokumentation",
    "Interne Tools",
    "Benutzerhandbuch",
    "Datenqualität",
  ],
  "seoTitle": "Einen Excel-Tracker für nicht-technische Nutzer dokumentieren",
  "sections": [
    {
      "heading": "Das Problem: Ein formellastiges Blatt sieht aus wie jedes andere",
      "body": [
        "Für Nutzer sehen eine Zelle mit Formel und eine Zelle zum Eintippen gleich aus. In einer betrieblichen Arbeitsmappe ist das gefährlich. Wer in einer Zeile eine Formel überschreibt, zerstört die Barcode-SKU dieses Geräts, und nichts warnt davor. Die Leute, die den internen Stock Tracker nutzten, waren Mitarbeitende in der Warenannahme, Techniker, das E-Commerce-Team und das Management, keine Tabellenbauer. Der Tracker musste ihnen in der Datei selbst sagen, welche Zellen ihre waren.",
        "Ich habe an dem Tracker gearbeitet und ihn gepflegt (Projektseite: [/work/itms](/work/itms)). Sein Änderungsprotokoll verzeichnet, dass am 3. September 2025 ein „User Guide“ und eine Anleitung „How to add drop down“ hinzugefügt wurden, zwei Monate nachdem der Tracker am 1. Juli live gegangen war. Dieser Artikel beschreibt, was das Handbuch gut gemacht hat, und eine Sache, die es nicht überstanden hat: spätere Änderungen an der Arbeitsmappe.",
      ],
    },
    {
      "heading": "Eine Farblegende für Spaltentypen",
      "body": [
        "Der nützlichste Teil des Handbuchs ist eine vierzeilige Legende. Jede Spaltenüberschrift auf den Arbeitsblättern ist mit einer von vier Farben hinterlegt, und das Handbuch sagt, was jede Farbe bedeutet und was der Nutzer tun soll:",
        {
          "head": [
            "Überschriftentyp",
            "Was der Nutzer tun soll",
          ],
          "rows": [
            [
              "Formel",
              "Nichts überschreiben oder ändern; die Formel läuft von selbst.",
            ],
            [
              "Dropdown",
              "Aus der Liste wählen. Fehlt ein Wert, dem Blatt „How to add drop down“ folgen und, falls das scheitert, den Betreuer fragen.",
            ],
            [
              "Freitext",
              "Eintragen, was nötig ist.",
            ],
            [
              "Information",
              "Eine Hinweiszelle mit Formel. Wird sie rot, ist die Barcode-SKU zu lang, um als Barcode gedruckt zu werden: die Freitextzelle mit der Modellnummer kürzen.",
            ],
          ],
          "caption": "Sinngemäß aus dem Blatt User Guide des Trackers.",
        },
        "Das funktioniert, weil es durch etwas durchgesetzt wird, das der Nutzer auf jedem Bildschirm sieht, die Farbe der Überschrift, statt durch etwas, das er sich merken muss. Außerdem wird aus einer Regel eine Handlung. „Formelspalten nicht anfassen“ ist ein Rat. „Jede Spalte mit dieser Überschriftenfarbe in Ruhe lassen“ ist eine Anweisung. Der Typ Information ist der clevere: eine Formel, deren einzige Aufgabe es ist, vor einem Problem zu warnen, das eine andere Formel später am Etikettendrucker verursachen wird.",
      ],
    },
    {
      "heading": "Sagen, für wen jedes Blatt ist",
      "body": [
        "Der Rest des Handbuchs geht Blatt für Blatt vor, und jeder Abschnitt beginnt damit, für wen das Blatt gedacht ist. Receiving ist der Ort, an dem jedes neue Gerät beginnt. Die E-Commerce-Übersicht ist „for E-Comm summary view only“. Die Verkaufsliste und das tägliche Update sind „meant for management view“. Der Button Sold ist „meant to be used by the Front Office (E-Comm)“. Diese eine Zeile pro Blatt beantwortet die Frage, die ein neuer Nutzer tatsächlich hat, „Muss ich hier sein?“, bevor er irgendetwas anderes liest.",
        "Wo es einen Mechanismus erklärt, tut es das in der Sprache der Nutzer, mit einem Beispiel statt einer Formel. Die Verweildauer in einer Stufe wird so beschrieben: Ist der Status Hardware und wird er zehn Minuten später als Software markiert, werden diese zehn Minuten bei Hardware verbucht. Dieser Satz erklärt das Logging-Makro aus [Jede Statusänderung in Excel mit VBA protokollieren](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) besser als das Makro selbst.",
        "Ein Teil der wichtigsten Dokumentation steht gar nicht im Handbuch-Blatt. Neben dem Scanfeld im Update-Blatt steht ein Hinweis in Großbuchstaben: Vor dem Scannen immer sicherstellen, dass der Cursor in der Scanzelle steht. Ein Barcode-Scanner ist eine Tastatur, und er tippt in die Zelle, die gerade ausgewählt ist. Diese Warnung gehört genau dorthin, wo der Fehler passiert.",
      ],
    },
    {
      "heading": "Auch die Pflegeaufgaben erklären",
      "body": [
        "Die zweite Anleitung ist eine schrittweise, auf Screenshots gestützte Anleitung zum Hinzufügen von Werten zu Dropdown-Listen, mit einer neuen Marke und einem Platzhaltermodell als durchgespieltem Beispiel. Es gibt sie, weil die Referenzlisten von Nutzern erweitert werden sollten, nicht nur vom Betreuer, und weil der Mechanismus dahinter, abhängige Listen aus benannten Bereichen, nichts ist, was Nutzer allein entdecken würden. Warum dieser Mechanismus zwei verschiedene Abläufe brauchte, behandelt [Abhängige Dropdowns mit INDIRECT und benannten Bereichen](/blog/dependent-drop-down-lists-excel-indirect-named-ranges).",
        "Ein durchgespieltes Beispiel mit einem offensichtlich ausgedachten Wert ist eine gute Gewohnheit. Nutzer können mitmachen, ohne echte Daten zu bearbeiten, und es ist klar, welche Teile des Screenshots das Beispiel sind.",
      ],
    },
    {
      "heading": "Wo das Handbuch von der Arbeitsmappe abdriftete",
      "body": [
        "Liest man die Kopie vom April 2026 gegen ihr eigenes Handbuch, finden sich drei Stellen, an denen der Text nicht mehr zur Logik passt:",
        {
          "items": [
            "Das Handbuch sagt, die Barcode-SKU nehme die ersten drei Buchstaben des Modells und die ersten vier Zeichen der Modellnummer. Die Formel nimmt die ersten vier Buchstaben des Modells und die ganze Modellnummer.",
            "Das Handbuch sagt, der Prüfstatus werde erzeugt, wenn eine Qualitätsspalte Pending oder Ready ist. Die Formel setzt ihn, wenn alle sieben Spezifikationszellen der Zeile ausgefüllt sind.",
            "Das Handbuch nennt bestimmte Scan- und Suchzellen. Der Ablauf zum Scannen und Aktualisieren wurde später auf ein eigenes Blatt verlegt (die Überarbeitung vom Januar 2026 im Änderungsprotokoll), und die Zellen, die die Formeln jetzt lesen, sind andere.",
          ],
        },
        "Nichts davon ist überraschend. Das Handbuch wurde einmal geschrieben, als Version 1.6, und die Arbeitsmappe änderte sich weiter über die Versionen 1.7 und 1.8. Niemand liest ein Handbuch-Blatt, wenn er eine Formel ändert, also wurde das Handbuch nie aktualisiert.",
      ],
    },
    {
      "heading": "Was ich anders machen würde",
      "body": [
        "Drei Gewohnheiten hätten das Handbuch ehrlich gehalten, und sie gelten für jedes interne Tool, nicht nur für Tabellen:",
        {
          "items": [
            "Regeln beschreiben, keine Implementierungen. „Die SKU ist die Seriennummer, gefolgt von einem kurzen Modellcode, Modellnummer, CPU und Generation“ übersteht eine Änderung von drei auf vier Buchstaben. „Die ersten drei Buchstaben“ nicht.",
            "Auf Überschriften verweisen, die Menschen sehen können, nie auf Zelladressen. Zelladressen verschieben sich, und dieselbe Lehre gilt für Makros ([Warum mein VBA Spalten über den Überschriftennamen zuordnet](/blog/vba-map-columns-by-header-name-not-column-number)).",
            "Die Aktualisierung des Handbuchs zum Teil jeder Version im Änderungsprotokoll machen. Wenn der Eintrag einer Version die berührten Handbuchabschnitte auflistet, fällt ein fehlender Eintrag auf.",
          ],
        },
        "Die Farblegende brauchte keine dieser Korrekturen. Sie beschreibt, welche Art von Spalte etwas ist, nicht wie es berechnet wird, und deshalb blieb sie richtig, während sich die Formeln darunter änderten.",
      ],
    },
  ],
};
