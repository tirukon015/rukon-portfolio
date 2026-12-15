// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum mein VBA Spalten über den Kopfzeilennamen zuordnet, nicht über die Spaltennummer",
  "description": "Eine Arbeitsmappe enthielt beides: Event-Makros mit festen Spaltennummern, die beim Einfügen verrutschten, und ein Update-Makro, das Spalten per Überschrift findet. Der Unterschied.",
  "tags": [
    "VBA",
    "Excel",
    "Wartung",
    "Scripting.Dictionary",
    "Barcode",
    "Datenqualität",
  ],
  "seoTitle": "VBA: Spalten per Überschrift zuordnen, nicht per Index",
  "sections": [
    {
      "heading": "Das Problem: Die Spalten einer Tabelle wandern, und VBA merkt es nicht",
      "body": [
        "Eine operative Arbeitsmappe verändert ihre Form, während Menschen sie benutzen. Ein Team wünscht sich eine neue Spalte, eine Gruppe von Zeitspalten kommt hinzu, ein Abschnitt wird ausgelagert. Formeln mit strukturierten Verweisen folgen ihren Spalten. VBA, das `Cells(r, 32)` schreibt, tut das nicht. Es schreibt weiter in Spalte 32, was auch immer aus Spalte 32 geworden ist.",
        "Dies ist eine Wartungsnotiz aus dem internen Stock Tracker, der makrofähigen Excel-Arbeitsmappe, an der ich gearbeitet und die ich gepflegt habe (Projektseite: [/work/itms](/work/itms)). Die Kopie, die ich gelesen habe, datiert April 2026, enthält zufällig beide Stile nebeneinander, was den Unterschied ungewöhnlich gut sichtbar macht. Es geht nicht darum, wer was geschrieben hat. Die Arbeitsmappe hat viele Versionen durchlaufen, und die Verschiebung ist von der Art, die jeder fest codierte Index mit der Zeit ansammelt.",
      ],
    },
    {
      "heading": "Wie die Verschiebung in der Praxis aussieht",
      "body": [
        "Die Event-Makros der Arbeitsmappe identifizieren Spalten über ihre Nummer, mit dem Buchstaben im Kommentar. Der Status-Logger, beschrieben in [Jede Statusänderung in Excel mit VBA protokollieren](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time), hält pro Zeile einen Cache des zuletzt protokollierten Status. Ein kleiner Handler setzt das heutige Datum, wenn der Verkauft-Status eines Geräts angehakt wird:",
        {
          "caption": "Die Konstanten und ihre Kommentare stimmen miteinander überein. Beide stimmen nicht mit dem Blatt überein.",
        },
        "Im Layout vom April 2026 sind die Spalten AF bis AI die vier Spalten für die Zeit pro Phase (Minuten für Hardware, Software, QC und E-Commerce), und Verkauft-Status und Verkaufsdatum liegen weiter rechts. Die Spalten waren gewandert, die Nummern nicht. Das Ergebnis ist eher leise als dramatisch. Der Handler für das Verkaufsdatum lauscht auf eine Spalte, die jetzt Hardware-Minuten enthält. Die Spalte für E-Commerce-Minuten, die ihre Position mit dem Status-Cache teilt, hat ihre Formel nur in einem Bruchteil ihrer Zeilen, während ihre drei Schwesterspalten in jeder Zeile eine haben, und ihre erste Datenzeile enthält ein Statuswort statt einer Zahl. Genau dieses Muster wäre zu erwarten, wenn der Logger seinen Cache über die Formeln geschrieben hat. Ich beschreibe es als vereinbar mit der Verschiebung, nicht als bestätigten Ablauf.",
        "Nichts hat einen Fehler gemeldet. Das ist das eigentliche Problem mit Positionsindizes: Eine falsche Spalte ist immer noch eine gültige Spalte, also erledigt das Makro erfolgreich das Falsche.",
      ],
    },
    {
      "heading": "Das andere Makro: Spalten über ihren Kopfzeilentext finden",
      "body": [
        "Dieselbe Arbeitsmappe hat einen Update-Button, der im August 2025 auf Wunsch hinzugefügt wurde, damit Mitarbeiter ein Gerät scannen und seinen RAM und seine SSD bearbeiten konnten. Im Januar 2026 wurde er zu einem separaten Update-Blatt umgebaut, \"um menschliche Fehler zu minimieren\". Dieses Makro verwendet für Daten nie eine Spaltennummer. Es liest die Kopfzeile beider Blätter in Dictionaries ein und ordnet Spalten über den Namen zu:",
        {
          "caption": "Vereinfacht aus dem Update-Modul des Trackers.",
        },
        "Das Update durchläuft dann die Überschriften des Eingabeblatts und schreibt jeden Wert in die gleichnamige Spalte des Master-Blatts. Eine Spalte, die nur auf einer Seite existiert, wird übersprungen. Spalten im Master-Blatt einzufügen, zu entfernen oder umzuordnen ändert nichts, solange der Kopfzeilentext gleich bleibt. Auch die Schlüsselspalte ist abgesichert: Fehlt im Master-Blatt die Überschrift \"Barcode SKU\", stoppt das Makro mit einer Meldung, statt zu raten.",
      ],
    },
    {
      "heading": "Drei Regeln, die das Update sicher machten",
      "body": [
        "Die Zuordnung über den Namen beseitigt die Verschiebung. Drei weitere Regeln im selben Makro verhindern, dass eine Routineänderung Daten zerstört, und es lohnt sich, sie mit zu übernehmen:",
        {
          "items": [
            "Den Schlüssel nie überschreiben. Die Schleife überspringt die Barcode-SKU-Spalte, obwohl sie in beiden Blättern vorkommt, sodass eine Änderung die Eigenschaften eines Geräts ändern kann, aber nicht, um welches Gerät es sich handelt.",
            "Leer bedeutet \"keine Änderung\", nicht \"löschen\". Ein Konfigurations-Flag, `OVERWRITE_BLANKS = False`, sorgt dafür, dass eine leere Eingabezelle den Master-Wert unangetastet lässt. Ohne es würde die Bearbeitung eines Feldes jedes Feld löschen, das der Nutzer nicht ausgefüllt hat.",
            "Nie in Formelzeilen schreiben. Das Update-Blatt hat eine formelgesteuerte Zeile mit \"aktuellen Werten\", die die gescannte SKU nachschlägt, und eine separate Eingabezeile. Das Makro liest nur die Eingabezeile und schreibt nur in das Master-Blatt. Ein Kommentar kennzeichnet die Formelzeile als tabu.",
          ],
        },
        {
          "steps": [
            "SKU in die Scan-Zelle scannen",
            "Aktuelle Zeile wird per Nachschlagen neu berechnet",
            "Eingabezeile wird aus dem Master vorausgefüllt",
            "Nutzer bearbeitet die Eingabezeile",
            "Update-Button: Überschriften zuordnen, Schlüssel überspringen, Leeres überspringen",
            "Eingabezeile wird aus dem Master neu geladen",
          ],
          "caption": "Das Neuladen nach dem Schreiben zeigt dem Nutzer, was tatsächlich gespeichert wurde.",
        },
        "Ein kleines Blatt-Event vervollständigt den Ablauf. Ändert sich die Scan-Zelle, erzwingt es eine Neuberechnung, damit die Nachschlagezeile aktuell ist, und kopiert sie dann in die Eingabezeile. Der Nutzer beginnt mit den echten Werten statt mit einem leeren Formular.",
      ],
    },
    {
      "heading": "Wenn Sie Positionen verwenden müssen, leiten Sie sie ab",
      "body": [
        "Manchmal ist eine Position unvermeidbar, zum Beispiel in einem knappen Event-Handler. Auch dann kann sie abgeleitet statt eingetippt werden. Sind die Daten eine Excel-Tabelle, liefert `ListObject.ListColumns(\"Sold Status\").Index` die aktuelle Position einer benannten Spalte. Ist es ein einfacher Bereich, leistet `Application.Match(\"Sold Status\", headerRow, 0)` dasselbe. Schlagen Sie sie einmal zu Beginn der Prozedur nach und scheitern Sie laut, wenn die Überschrift fehlt, so wie es das Update-Makro für seinen Schlüssel tut.",
        "Der Preis ist ein Nachschlagen pro Lauf. Der Nutzen ist, dass das Umbenennen einer Überschrift, was seltener vorkommt als das Einfügen von Spalten, zur einzigen Änderung wird, die das Makro kaputt machen kann, und dann bricht es mit einer Meldung ab, statt an die falsche Stelle zu schreiben.",
      ],
    },
    {
      "heading": "Was ich daraus mitnehme",
      "body": [
        "Die Lehre ist nicht, dass die positionsbasierten Makros nachlässig waren. Sie waren korrekt, als sie geschrieben wurden, und die Arbeitsmappe veränderte sich unter ihnen weiter, wie es ein lebendiges operatives Werkzeug eben tut. Die Lehre ist, dass der Vertrag eines Tabellenmakros mit den Überschriften bestehen sollte, die Menschen sehen können, nicht mit den Spaltenbuchstaben, die sie nicht sehen. Als der Workflow des Trackers später in eine Webanwendung wanderte, die ein anderer Entwickler im Unternehmen gebaut hat, wurden Felder zu benannten Datenbankspalten, und diese ganze Klasse von Problemen verschwand. Bis dahin waren Kopfzeilen-Maps der günstigste Weg, dieselbe Eigenschaft in VBA zu bekommen.",
      ],
    },
  ],
};
