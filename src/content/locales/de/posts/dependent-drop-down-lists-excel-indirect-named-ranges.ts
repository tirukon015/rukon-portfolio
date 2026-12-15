// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Abhängige Dropdowns mit INDIRECT und benannten Bereichen und ihr Wartungsaufwand",
  "description": "Ein Dropdown Marke → Modell mit INDIRECT und einem benannten Bereich pro Marke funktioniert sofort. Später kosten zwei Pflegeabläufe, verwaiste #REF!-Namen und feste Bereiche.",
  "tags": [
    "Excel",
    "Datenüberprüfung",
    "INDIRECT",
    "Benannte Bereiche",
    "Stammdaten",
    "Wartung",
  ],
  "seoTitle": "Abhängige Excel-Dropdowns mit INDIRECT: der Wartungsaufwand",
  "sections": [
    {
      "heading": "Das Problem: Die Modellliste soll von der Marke abhängen",
      "body": [
        "Wenn Mitarbeitende einen Laptop annehmen, wählen sie zuerst die Marke, dann das Modell. Eine einzige Modellliste mit den Modellen aller Marken ist lang und erlaubt es, für einen Dell ein Lenovo-Modell zu wählen. Diese falsche Kombination landet dann in der Barcode-SKU, die auf das Etikett gedruckt wird. Die übliche Excel-Lösung ist ein abhängiges Dropdown: Die zweite Liste ändert sich mit der ersten.",
        "Der interne Stock Tracker, die Excel-Arbeitsmappe, an der ich für den Laptop-Bestand des Technologieunternehmens gearbeitet und die ich gepflegt habe (Projektseite: [/work/itms](/work/itms)), nutzte die klassische Variante dieses Musters mit INDIRECT und benannten Bereichen. Dieser Artikel zeigt, wie sie funktioniert, und widmet sich dann größtenteils dem, was ihr Betrieb gekostet hat, denn dieser Teil schafft es selten in Tutorials.",
      ],
    },
    {
      "heading": "Wie INDIRECT und benannte Bereiche eine Liste von einer anderen Zelle abhängig machen",
      "body": [
        "Alle Referenzlisten liegen auf einem Blatt, Ref, dessen oberste Zeile „DO NOT TOUCH“ sagt. Es enthält Spalten für Marke, CPU, Generation, RAM, SSD, Herkunft und Status sowie eine Modellspalte pro Marke. Jede Modellspalte hat einen Namen auf Arbeitsmappenebene, der genau der Marke in Großbuchstaben entspricht: Ein Name DELL verweist auf die Zellen mit Dell-Modellen, ein Name HP auf die HP-Modelle und so weiter.",
        "Die Datenüberprüfung der Markenspalte ist eine gewöhnliche Liste, die auf die Markenspalte in Ref zeigt. Die Datenüberprüfung der Modellspalte ist eine einzige Formel:",
        {
          "caption": "D ist die Spalte Marke. In einer Zeile mit der Marke „Dell“ wird die Quelle zum Bereich namens DELL.",
        },
        "INDIRECT macht aus Text einen Bezug. Die Markenzelle enthält Text, UPPER gleicht ihn an die Schreibweise des Namens an, und INDIRECT löst diesen Text als Namen auf. Da der Bezug auf Spalte D zeilenrelativ ist, bekommt durch eine einzige, auf die ganze Spalte angewendete Regel jede Zeile ihre eigene abhängige Liste.",
        "Für einen kleinen, stabilen Katalog ist das ein gutes Muster. Es braucht keine Hilfsspalten und keine Makros, und nicht-technische Nutzer sehen genau das Verhalten, das sie erwarten.",
      ],
    },
    {
      "heading": "Zwei verschiedene Wege, einen Eintrag hinzuzufügen",
      "body": [
        "Der Aufwand zeigt sich, sobald sich der Katalog zum ersten Mal ändert. Das trackereigene Blatt „How to add drop down“, im September 2025 zusammen mit dem Benutzerhandbuch hinzugefügt, muss zwei getrennte Abläufe erklären, weil die beiden Arten von Listen unterschiedlich verdrahtet sind.",
        {
          "head": [
            "Hinzufügen von …",
            "Schritte laut Anleitung",
          ],
          "rows": [
            [
              "einer Marke, CPU, Generation, RAM, SSD oder Herkunft",
              "Ref einblenden, den Wert zur Liste hinzufügen, eine beliebige Zelle dieser Spalte im Blatt Receiving markieren, Data Validation öffnen, den längeren Quellbereich neu auswählen, „Apply these changes to all other cells with the same settings“ anhaken.",
            ],
            [
              "einem Modell für eine bestehende Marke",
              "Es in Ref unter der Spalte dieser Marke eintragen, Formulas → Name Manager öffnen, den Namen der Marke bearbeiten und „Refers to“ auf die neue Zelle erweitern.",
            ],
            [
              "einem Modell für eine neue Marke",
              "In Ref eine neue Spalte anlegen, dann im Name Manager einen neuen Namen anlegen, der genau wie die Marke geschrieben ist, und ihn nur auf die Modellzellen zeigen lassen, nicht auf die Überschrift.",
            ],
          ],
          "caption": "Sinngemäß aus der Anleitung in der Arbeitsmappe des Trackers.",
        },
        "Jeder Ablauf ist für sich vernünftig. Zusammen verlangen sie von einem Nutzer aus dem Betrieb zu wissen, dass Markenlisten und Modelllisten an verschiedenen Stellen in Excel leben, ein absichtlich ausgeblendetes Blatt zu finden und den Name Manager zu benutzen, einen Dialog, den die meisten Tabellennutzer nie öffnen. Die Anleitung endet mit der ehrlichsten Zeile der ganzen Arbeitsmappe: Wenn die Anleitung nicht funktioniert, wenden Sie sich an den Betreuer.",
      ],
    },
    {
      "heading": "Was mit der Zeit schiefgeht",
      "body": [
        "Ein Blick auf die definierten Namen in der Kopie der Arbeitsmappe vom April 2026 zeigt, welchen Verschleiß dieses Muster ansammelt. Nichts davon ist dramatisch, aber jeder Punkt ist eine kleine Falle für die nächste Person.",
        {
          "items": [
            "Verwaiste Namen. Drei Namen, geschrieben wie Modelle statt wie Marken, lösen inzwischen zu #REF! auf. Sie blieben übrig, als die Zellen, auf die sie zeigten, gelöscht wurden. Der Name Manager behält einen Namen, auch wenn seine Zellen weg sind, und nichts warnt Sie.",
            "Bereiche fester Größe. Der Name jeder Marke verweist auf einen festen Zellblock. Ein Modell, das eine Zeile unter dem Block eingetragen wird, existiert in Ref, erscheint aber nie im Dropdown, bis jemand den Namen von Hand erweitert, und genau diesen Schritt muss die Anleitung erklären.",
            "Zersplitterte Regeln. „Apply to all other cells with the same settings“ erreicht nur Zellen, deren Regel noch identisch ist. In der Kopie vom April 2026 ist die Datenüberprüfung der Markenspalte aufgeteilt: Die meisten Zeilen zeigen auf eine Markenliste mit zehn Einträgen, ein späterer Zeilenblock auf eine mit elf. Die Generationsspalte hat für die meisten Zeilen einen Quellbereich und für zwei einzelne Zellen längere. Jedes Fragment ist eine Zeile, in der ein neuer Wert angeboten wird oder nicht, je nachdem, welche Regel sie geerbt hat.",
            "Willkürliche Platzierung. Die meisten Marken haben eine eigene Spalte, aber zwei teilen sich eine Spalte auf unterschiedlicher Höhe. Das funktioniert, aber das Blatt Ref verrät nicht mehr, wo die nächste Liste hingehört.",
            "Ein Vertrag über Zeichenketten. Die Verbindung zwischen einer Marke und ihrer Modellliste besteht nur darin, dass der Markentext in Großbuchstaben einem Namen entspricht. Eine Marke mit Leerzeichen oder Bindestrich im Namen kann so geschrieben kein definierter Name sein, und eine in der Markenliste anders geschriebene Marke erzeugt einfach ein leeres Modell-Dropdown.",
          ],
        },
        "INDIRECT ist außerdem eine volatile Funktion, was zählt, wenn sie in Zellformeln über große Blätter verwendet wird. Innerhalb der Datenüberprüfung wird sie nur ausgewertet, wenn die Liste benutzt wird, das ist hier also nicht das Problem. Die Probleme oben betreffen die Wartung, nicht die Geschwindigkeit.",
      ],
    },
    {
      "heading": "Günstigere Varianten, wenn Sie bei Excel bleiben",
      "body": [
        "Der Tracker hat diese Varianten nicht verwendet; betrachten Sie sie also als Optionen, nicht als an dieser Arbeitsmappe erprobte Empfehlung. Zwei Änderungen beseitigen den Großteil der Pflege. Erstens: Führen Sie jede Liste in einer Excel-Tabelle und lassen Sie den Namen auf die Tabellenspalte zeigen (zum Beispiel `=tblDell[Model]`). Tabellen wachsen, wenn Sie direkt darunter tippen, sodass der Schritt „Refers to erweitern“ wegfällt. Zweitens, und besser: Ersetzen Sie das Layout mit einer Spalte pro Marke durch eine einzige zweispaltige Tabelle mit Paaren aus Marke und Modell. Ein Modell hinzuzufügen heißt dann, eine Zeile hinzuzufügen, sonst ändert sich nichts. Die abhängige Liste lässt sich dann mit einem FILTER in einem Hilfsbereich erzeugen, `=FILTER(Models[Model], Models[Brand]=selectedBrand)`, auf den eine Datenüberprüfungsregel als Überlaufbereich verweisen kann. Das funktioniert sauber für eine einzelne Eingabezelle, etwa ein Scan-und-Bearbeiten-Panel. Für jede Zeile einer langen Tabelle ist es weniger praktisch, weil jede Zeile ihre eigene gefilterte Liste braucht.",
      ],
    },
    {
      "heading": "Was daraus in einer Datenbank wird",
      "body": [
        "Als der Ablauf in das webbasierte ITMS umzog, das ein anderer Entwickler im Unternehmen gebaut hat, wurde dieser ganze Mechanismus zu schlichten relationalen Daten. Es gibt Referenztabellen für Marken, Modelle, CPUs, Generationen, RAM, Speicher und Herkünfte. Jede Zeile hat eine ID, einen Anzeigenamen und einen Kurzcode, und eine Modellzeile trägt die ID ihrer Marke. Die abhängige Liste ist ein Filter auf diesen Fremdschlüssel, ein neues Modell ist eine neue Zeile, und eine falsch geschriebene Marke kann nichts verwaisen lassen, weil nichts über Text abgeglichen wird.",
        "Die Code-Spalte ist ein beachtenswertes Detail. In der Tabelle schnitten SKU-Formeln Codes mit LEFT aus Anzeigenamen heraus, wie in [Barcode- und Gruppen-SKUs in Excel erzeugen](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin) beschrieben. Mit einem eigenen Code in jeder Referenzzeile hängt der Etikettencode nicht mehr davon ab, wie ein Name zufällig geschrieben ist.",
      ],
    },
  ],
};
