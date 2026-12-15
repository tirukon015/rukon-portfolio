// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Xcode-Projektdatei per Skript erzeugen, mit stabilen IDs",
  "description": "Meine beiden iOS-Apps schreiben project.pbxproj per Skript. Wie die Objekt-IDs entstehen, warum das Hashen von Namen einen Zähler schlägt und was es kostet.",
  "tags": [
    "Xcode",
    "pbxproj",
    "Python",
    "Node.js",
    "iOS",
    "Build-Tooling",
  ],
  "seoTitle": "Xcode-project.pbxproj per Skript erzeugen",
  "sections": [
    {
      "heading": "Die Datei, die niemand mergen will",
      "body": [
        "Ein Xcode-Projekt steckt in `project.pbxproj`, einer großen Property-List-Datei, in der jede Dateireferenz, jede Build-Datei, jede Gruppe, jede Build-Phase und jedes Target ein Objekt mit einer 24-stelligen hexadezimalen ID als Schlüssel ist. Xcode erzeugt diese IDs zufällig und schreibt die Datei neu, sobald man eine Datei hinzufügt. Das Ergebnis ist eine Datei, die schwer zu reviewen, mühsam zu mergen und von Hand leicht zu beschädigen ist.",
        "Für [SpenDrop](/work/spendrop) und [DriveKeep](/work/drivekeep) habe ich sie überhaupt nicht in Xcode bearbeitet. Jedes Repository hat ein Skript, das die gesamte Datei aus einer Liste von Quelldateien schreibt: `scripts/generate_xcodeproj.py` in SpenDrop und `scripts/generate-pbxproj.js` in DriveKeep. Diese Notiz behandelt, wie sie IDs erzeugen, warum ein Ansatz besser ist als der andere, und was es kostet. Sie richtet sich an iOS-Entwickler, die eine reviewbare Projektdatei wollen, ohne ein vollwertiges Tool zur Projektgenerierung einzuführen.",
      ],
    },
    {
      "heading": "IDs aus einem Hash des Objektnamens",
      "body": [
        "Der Generator von SpenDrop leitet jede ID aus einem SHA-1-Hash eines beschreibenden Namens für das Objekt ab:",
        {
          "caption": "Aus scripts/generate_xcodeproj.py von SpenDrop (die letzte Zeile ist aus einer Schleife verdichtet).",
        },
        "Da eine ID nur vom Namen ihres Objekts abhängt, ändert das Neugenerieren des Projekts nach dem Hinzufügen einer Datei nur die Zeilen, die diese Datei betreffen. Alles andere ist Byte für Byte identisch, sodass der Diff in einem Pull Request zeigt, was sich tatsächlich geändert hat.",
      ],
    },
    {
      "heading": "IDs aus einem Zähler: deterministisch, aber fragil",
      "body": [
        "Der Generator von DriveKeep nutzt einen Zähler mit kurzem Präfix:",
        {
          "caption": "Aus scripts/generate-pbxproj.js von DriveKeep.",
        },
        "Das ist deterministisch, da dieselbe Dateiliste immer dieselben IDs ergibt, aber nicht stabil. Fügt man früh in der Liste eine Datei ein, verschiebt sich jede ID danach, und die neu erzeugte Datei unterscheidet sich fast überall. Das Hashen eines Namens vermeidet das; würde ich die beiden zusammenführen, flöge der Zähler raus.",
      ],
    },
    {
      "heading": "Target-Zugehörigkeit wird explizit, und das hat zwei Seiten",
      "body": [
        "SpenDrop hat drei Targets: die App, die Share Extension und die UI-Tests. Die Extension teilt kein Framework mit der App; stattdessen sind die Modell-, Daten- und OCR-Quellen, die sie braucht, explizit in `share_source_paths` des Generators aufgeführt und werden in beide Targets kompiliert. Das macht die Zugehörigkeit reviewbar: Die Liste ist ein schlichtes Array in einem Skript, keine Sammlung von Checkboxen im Inspector von Xcode.",
        "Es macht die Zugehörigkeit aber auch zu einer Liste, die jemand pflegen muss. Ein Commit in der Historie von SpenDrop existiert nur, um eine Beispieldatendatei zu ergänzen, die im Extension-Target fehlte, und in DriveKeep fügt ein Commit neue Service- und Einstellungsquellen zur Liste des Generators hinzu. Eine Quelldatei, die im Ordner, aber nicht im Skript ergänzt wird, wird schlicht nicht kompiliert.",
      ],
    },
    {
      "heading": "Abweichungen durch Xcode",
      "body": [
        "Das Skript ist die dokumentierte Quelle der Wahrheit für die Target-Zugehörigkeit, aber Xcode weiß das nicht. Die Dokumentation von SpenDrop hält fest, dass Xcode 27 die Projektdatei später neu gespeichert und dabei eine nicht committete Änderung hinterlassen hat, sodass das eingecheckte Projekt und die Ausgabe des Skripts auseinanderlaufen können; sie vermerkt außerdem, dass die committeten Schemes auf eine ältere Target-ID verweisen, obwohl die Builds weiterhin funktionieren. Das Projekt in Xcode zu öffnen ist in Ordnung; Einstellungen dort statt im Skript zu ändern, spaltet die beiden stillschweigend auf.",
        {
          "label": "Verifikation",
          "text": "App, Share Extension und UI-Test-Target von SpenDrop bauen alle aus diesem Projekt im iOS-27-Simulator (29. September 2026). Die iOS-App von DriveKeep wurde für das Audit des Projekts, das unter Windows lief, nicht gebaut; ihre Commit-Messages verzeichnen erfolgreiche Builds zum Zeitpunkt dieser Commits.",
        },
        "Die Share Extension, die von dieser gemeinsamen Quellenliste abhängt, wird beschrieben in [Eine iOS Share Extension bauen, die einen Screenshot liest](/blog/ios-share-extension-ocr-shared-swiftdata-store).",
      ],
    },
  ],
};
