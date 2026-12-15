// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der konfigurierte SwiftData-Speicher war nie der, der benutzt wurde",
  "description": "Nach der Umbenennung einer iOS-App öffnete sich eine leere Datenbank. Die konfigurierte Speicher-URL in der App Group hatte nie funktioniert; der Fallback von SwiftData hatte die Arbeit erledigt.",
  "tags": [
    "SwiftData",
    "App Groups",
    "iOS",
    "Share Extension",
    "Debugging",
    "Datensicherheit",
  ],
  "seoTitle": "Stolperfalle: SwiftData-Speicher-URL in einer App Group",
  "sections": [
    {
      "heading": "Eine Umbenennung und eine leere App",
      "body": [
        "[SpenDrop](/work/spendrop) hieß zu Beginn \"SpendDrop\". Die Umbenennung in SpenDrop bedeutete neue Bundle Identifier für die App und ihre Share Extension und im ersten Anlauf auch einen neuen App-Group-Identifier. Auf meinem eigenen iPhone öffnete die umbenannte App einen leeren Speicher, während der alte Build noch 19 echte Transaktionen enthielt, die ich damit erfasst hatte.",
        "Diese Notiz richtet sich an alle, die einen SwiftData-Speicher über eine App Group zwischen einer iOS-App und einer Extension teilen. Sie erklärt, warum die Daten verloren aussahen, was ich bei der Suche danach gefunden habe und welche einzeilige Konfiguration das Problem gelöst hat.",
      ],
    },
    {
      "heading": "Warum ein App-Group-Identifier Teil Ihrer Daten ist",
      "body": [
        "Eine App und ihre Extension laufen als getrennte Prozesse mit getrennten Sandboxen. Damit beide dieselbe Datenbank lesen und schreiben können, muss der Speicher in einem gemeinsamen Container liegen, und unter iOS gehört dieser Container zu einer App Group. Beide Targets erhalten das App-Group-Entitlement, beide öffnen dasselbe Schema, und beide richten SwiftData auf eine Datei im Container der Gruppe.",
        "Der Container wird über den Gruppen-Identifier bestimmt. Ändert man den Identifier, gibt das System einen anderen, neuen, leeren Container zurück. Nichts wird migriert; der alte Container ist noch da und gehört zum alten Identifier, aber die umbenannte App hat keinen Grund, dort nachzusehen. Die erste Erklärung war also einfach: Die neue Gruppe war leer, weil sie neu war.",
      ],
    },
    {
      "heading": "Was tatsächlich im Container lag",
      "body": [
        "Bevor ich etwas änderte, wollte ich die echten Dateien sehen. Ich kopierte den Gruppen-Container der alten App mit dem Xcode-Befehl `devicectl device copy from` vom Telefon und öffnete die Datenbank mit `sqlite3`: 19 Zeilen in `ZEXPENSE` und eine in `ZPAYBOOKCONTACT`. Die Daten waren intakt.",
        "Überraschend war der Dateiname. Meine Konfiguration richtete SwiftData auf eine explizite URL, eine Datei namens `SpenDrop.store` im Gruppen-Container, erstellt mit `ModelConfiguration(schema:url:)`. Diese Datei enthielt die Daten nicht. Der Gruppen-Container enthielt `Library/Application Support/default.store`, und dorthin schreibt SwiftData, wenn es seine Standardkonfiguration für eine App erstellt, die genau einer App Group angehört.",
        "Anders gesagt: Die URL-basierte Konfiguration war auf dem Gerät die ganze Zeit fehlgeschlagen, und ein Fallback im Container-Code, ein schlichtes `ModelContainer(for:)`, hatte stillschweigend die Arbeit übernommen. Jede Ausgabe, die ich gespeichert hatte, aus der App wie aus der Share Extension, war in einem Speicher gelandet, den ich nie explizit konfiguriert hatte. Es funktionierte, also gab es keinen Anlass nachzusehen.",
      ],
    },
    {
      "heading": "Die Lösung: keine Dateien benennen, sondern die Gruppe",
      "body": [
        "SwiftData lässt sich anweisen, einen Gruppen-Container über den Identifier statt über eine URL zu verwenden. Das führt zum selben Ort `default.store`, den der Fallback benutzt hatte, sodass der Speicher geöffnet wird, der bereits auf dem Telefon existiert:",
        {},
        "Der App-Group-Identifier bekam seinen ursprünglichen Wert zurück und wurde zu einer einzigen dokumentierten Konstante, die beide Targets verwenden. Der Belegordner im Container behielt aus demselben Grund seinen ursprünglichen Namen. Damit öffnete die umbenannte App den vorhandenen Speicher auf dem Gerät, ohne dass etwas kopiert werden musste. Bevor ich es auf dem Telefon ausprobierte, habe ich die Konfiguration im Simulator nachgewiesen, indem ich den gesicherten Speicher in den Gruppenpfad legte und prüfte, dass die echten Zeilen im Dashboard erschienen. Beide Targets ließen sich weiterhin bauen, und die 48 In-App-Tests, die es damals gab, bestanden.",
        "Der aktuelle Container-Code hat zudem ein kleines Sicherheitsnetz: Existiert ein Speicher unter dem älteren Gruppen-Identifier und keiner unter dem aktuellen, werden die drei Speicherdateien (`default.store`, `-shm`, `-wal`) vor dem Öffnen hinüberkopiert. Es wird kopiert, nie verschoben, sodass das Original bleibt, wo es war.",
      ],
    },
    {
      "heading": "Was Sie in Ihrer eigenen App prüfen sollten",
      "body": [
        {
          "items": [
            "Finden Sie heraus, welche Datei Ihr Speicher tatsächlich ist. Im Simulator geben Sie nach dem Öffnen des Containers die `url` der Konfiguration aus; auf einem Gerät kopieren Sie den Gruppen-Container mit `devicectl` herunter und sehen nach.",
            "Behandeln Sie einen Fallback, der eine fehlgeschlagene Konfiguration verschluckt, als Bug. Scheitert der erste Versuch, protokollieren Sie das deutlich, denn ein funktionierender Fallback verbirgt den Fehler auf unbestimmte Zeit.",
            "Behandeln Sie App-Group-Identifier, Speichernamen und Ordnernamen als Vertrag mit bestehenden Nutzern. Eine Umbenennung, die sie berührt, braucht eine Migration oder die Entscheidung, sie beizubehalten.",
            "Weisen Sie die Wiederherstellung zuerst an einer Kopie nach. Einen kopierten Speicher in den Gruppen-Container des Simulators einzuspielen geht schnell und riskiert nichts.",
          ],
        },
        "Mit demselben Release wurde der Speicher von SpenDrop auf explizit versionierte Schemas umgestellt, mit einer Kopie vor jedem Upgrade; das beschreibt [SwiftData-Migrationen, die keine Daten verlieren können](/blog/swiftdata-versioned-schema-migration-without-losing-data). Beide Änderungen entsprangen derselben Erkenntnis: Bei einer Local-first-App ist die Speicherschicht das Gedächtnis des Produkts, und sonst bemerkt niemand, wenn dort etwas schiefgeht.",
        {
          "label": "Umfang",
          "text": "Untersuchung und Lösung erfolgten an einem früheren Build, auf dem eigenen iPhone des Entwicklers und im Simulator. Version 1.4.0 ist nur im Simulator verifiziert, und SpenDrop ist nicht im App Store.",
        },
      ],
    },
  ],
};
