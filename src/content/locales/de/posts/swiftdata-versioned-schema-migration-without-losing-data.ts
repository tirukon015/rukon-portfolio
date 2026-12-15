// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "SwiftData-Migrationen ohne Datenverlust: VersionedSchema, Kopien vor dem Upgrade und ein Safe Mode",
  "description": "Die automatische Migration von SwiftData löschte stillschweigend eine Tabelle. Wie SpenDrop auf VersionedSchemas, Kopien vor dem Upgrade und einen Safe Mode ohne Löschen umstieg.",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Datenmigration",
    "Backups",
    "Datensicherheit",
  ],
  "seoTitle": "Sichere SwiftData-Migrationen: VersionedSchema und Backups",
  "sections": [
    {
      "heading": "Beim Upgrade verliert eine Local-First-App ihre Daten",
      "body": [
        "[SpenDrop](/work/spendrop) speichert alles auf dem Telefon in einem SwiftData-Store. Eine Kopie auf einem Server gibt es nur, wenn sich der Nutzer anmeldet und das Backup einschaltet. Beschädigt ein App-Update den Store, sind die Daten also einfach weg. Version 1.4.0 brachte Konten, geteilte Rechnungen, Ein- und Auszahlungen sowie gelernte Kategorien, also neue Tabellen und neue Felder in bestehenden. Bevor ich eines dieser Features schrieb, verbrachte ich die erste Phase dieses Releases mit einer Frage: Was passiert mit der Datenbank eines echten Nutzers, wenn sich das Modell ändert?",
        "Die Antworten waren schlimmer als erwartet, und zwar in zweierlei Hinsicht. Dieser Artikel richtet sich an iOS-Entwickler, die SwiftData nutzen und kurz davor stehen, ein bereits ausgeliefertes Modell zu ändern. Er behandelt beide Probleme und das, was sie ersetzt hat.",
      ],
    },
    {
      "heading": "Problem eins: Ein fehlgeschlagenes Öffnen löschte die Datenbank",
      "body": [
        "Der ursprüngliche Container-Code hatte einen Wiederherstellungspfad. Ließ sich der Store nicht öffnen, löschte er die `default.store`-Dateien und baute alles aus dem automatischen JSON-Backup der App neu auf. Das klingt vernünftig, bis man prüft, wann das Backup geschrieben wurde: nur nach einer Wiederherstellung oder einem Import. Auf dem Telefon eines normalen Nutzers konnte es Tage alt sein, und eine fehlgeschlagene Migration hätte seine Daten stillschweigend durch eine alte Kopie ersetzt.",
        "Der Ersatz, `openStoreSafely`, hat eine Regel: Er löscht nie. Lässt sich der Store nicht öffnen, startet die App im Safe Mode mit einem temporären In-Memory-Store, lässt die Dateien genau dort, wo sie sind, und teilt dem Nutzer mit, dass nichts gelöscht wurde. Die einzige Aktion, die destruktiv aussieht, \"Move Aside & Use Backup\", verschiebt die Dateien in einen datierten Ordner `SpenDropSafety/failed-open-…`, und das nur, wenn der Nutzer es verlangt.",
        {
          "caption": "Aus ExpenseDataContainer.swift, Logging entfernt.",
        },
        "Andere Teile der App prüfen `isPersistentStoreHealthy`, bevor sie schreiben. Die Shortcuts-Aktion, die Apple-Pay-Käufe erfasst, verweigert zum Beispiel im Safe Mode die Ausführung und bittet den Nutzer, stattdessen die App zu öffnen.",
      ],
    },
    {
      "heading": "Problem zwei: SwiftData kann Daten ohne Fehlermeldung verwerfen",
      "body": [
        "Die zweite Erkenntnis kam aus einem Test. Ich öffnete einen Store, der mit einem anderen Modell erstellt worden war, und erwartete einen Fehler. Das Öffnen gelang. Die abgeleitete (automatische) Migration von SwiftData hatte die Entität, die sie nicht erkannte, samt allen Zeilen entfernt und nichts gemeldet.",
        "Das verändert, wogegen eine Migrationsstrategie schützen muss. Fehler abzufangen reicht nicht, wenn der gefährliche Fall gar keinen erzeugt. Zwei Dinge ersetzten das implizite Verhalten.",
        "Erstens wurde das Schema explizit. Das Modell, wie es vor 1.4.0 ausgeliefert wurde, ist als `SpenDropSchemaV1` eingefroren, mit verschachtelten Kopien der alten Modellklassen und einem Kommentar, sie niemals zu bearbeiten, denn jede Änderung macht bestehende Stores unkenntlich. V2 fügt die neuen Tabellen und Felder hinzu, alle optional oder mit Standardwert. V3 fügt eine eigenständige Tabelle für gelernte Kategorieregeln hinzu.",
        {
          "caption": "V1 zu V2 braucht eine eigene Stage, weil dabei Daten erzeugt werden; V2 zu V3 fügt nur eine Tabelle hinzu.",
        },
        "V2 listet die aktuellen Modelltypen statt eingefrorener Kopien auf, deshalb prüft ein Test den Fingerprint von V2 gegen das ausgelieferte Modell. An dem Tag, an dem sich einer dieser Typen ändert, muss V2 zuerst eingefroren werden, genauso wie V1.",
        "Zweitens, und wichtiger: Der Store wird kopiert, bevor er mit einem geänderten Schema geöffnet wird. Diese Kopie ist der einzige Schutz gegen stilles Verwerfen: Verschwindet etwas, enthält die Kopie vor dem Upgrade es noch.",
      ],
    },
    {
      "heading": "Erkennen, wann sich das Schema geändert hat",
      "body": [
        "Eine Kopie vor dem Upgrade nützt nur, wenn sie im richtigen Moment entsteht. Die erste Version speicherte nach jedem erfolgreichen Öffnen einen Fingerprint des Schemas (jede Entität, jedes Attribut und jede Beziehung, sortiert zu einem String) in den gemeinsamen UserDefaults und erstellte eine Kopie, sobald der aktuelle Fingerprint abwich.",
        "Dann tauschte ein Test die Store-Datei aus, genau das, was eine Wiederherstellung tut, und es wurde keine Kopie erstellt. Die UserDefaults enthielten noch den Fingerprint des Modells, das zuletzt einen Store geöffnet hatte, nicht den des Stores, der jetzt auf dem Speicher lag. Laut Einstellungen hatte sich nichts geändert.",
        "Die Lösung fragt zusätzlich den Store selbst. Core Data kann die Metadaten eines Stores lesen, ohne ihn zu öffnen, und ein Managed Object Model kann sagen, ob es mit diesen Metadaten kompatibel ist. Eine Kopie wird erstellt, wenn eine der beiden Prüfungen eine Modelländerung meldet.",
        {},
        "Die Kopie umfasst die `-shm`- und `-wal`-Dateien neben dem Store, landet in `SpenDropSafety/pre-upgrade-<timestamp>/`, und nur die neuesten drei werden behalten.",
      ],
    },
    {
      "heading": "Backups, die eine Historie behalten",
      "body": [
        "Parallel dazu wurde das automatische JSON-Backup neu geschrieben. Es wird jetzt nach dem Speichern (mit Debounce) aktualisiert, wenn die App in den Hintergrund geht und wenn sie zurückkehrt. Die vorherige Datei wird sieben Tage lang einmal pro Tag aufbewahrt, und zusätzlich immer dann, wenn ein neues Backup weniger Datensätze enthalten würde als das letzte; davon die letzten fünf. Diese zweite Regel gibt es, weil das Backup, das man braucht, das von vor dem Verschwinden ist.",
        "Importe ordnen Datensätze über die ID zu, führen Personen nie anhand des Namens zusammen, melden mögliche Duplikate, statt sie zu überspringen, und lehnen ein Backup ab, das von einer neueren App-Version geschrieben wurde.",
      ],
    },
    {
      "heading": "Proben mit Kopien echter Daten",
      "body": [
        "Unit-Tests mit erfundenen Stores beweisen den Mechanismus; sie beweisen nicht, dass meine eigenen Daten überleben. Deshalb wurde jede Migration im Simulator mit Kopien echter Stores geprobt, und die Ergebnisse sind in der Projektdokumentation festgehalten:",
        {
          "head": [
            "Probe",
            "Ergebnis",
          ],
          "rows": [
            [
              "V1 (der ursprüngliche Store ohne Schutzmechanismen) zu V3",
              "23 Ausgaben (insgesamt RM 1,500.11), 10 Personen und 16 Zahlungsmethoden erhalten; 5 Konten angelegt und 22 Ausgaben verknüpft, 1 \"Unknown\" blieb unverknüpft; Kopie vor dem Upgrade erstellt",
            ],
            [
              "V2 (mit Geldbewegungen) zu V3",
              "IDs, Beträge, Finanzierungstext, Kontoverknüpfungen und Bewegungen byte-identisch; Regeltabelle hinzugefügt; Kopie vor dem Upgrade erstellt",
            ],
            [
              "Rollback",
              "die App vor 1.4 öffnete eine Kopie vor dem Upgrade mit allen Daten",
            ],
            [
              "Safe Mode",
              "ein absichtlich beschädigter Store blieb unangetastet, und ein gutes Backup wurde nicht überschrieben",
            ],
          ],
        },
        "Die Datensicherheits-Suite im app-eigenen Test-Runner deckt dasselbe in 18 Prüfungen ab, darunter \"Failed migration leaves database untouched\", \"Pre-upgrade copy keeps data an automatic migration drops\" und \"Pre-upgrade copy taken when settings are out of sync with the store\". Alle 274 In-App-Prüfungen liefen am 29. September 2026 im iOS-27-Simulator erfolgreich durch.",
        {
          "label": "Noch nicht verifiziert",
          "text": "Version 1.4.0 wurde nur im Simulator verifiziert, nicht auf einem physischen iPhone, und SpenDrop ist nicht im App Store. Die Proben nutzten Kopien von Stores, kein In-place-Upgrade auf einem Gerät.",
        },
      ],
    },
    {
      "heading": "Was ich jemandem raten würde, der mit SwiftData anfängt",
      "body": [
        "Frieren Sie Ihr erstes ausgeliefertes Modell als `VersionedSchema` ein, bevor Sie irgendetwas ändern, auch wenn die Änderung rein additiv aussieht. Erstellen Sie eine Dateikopie des Stores, bevor Sie ihn mit einem neuen Schema öffnen, und entscheiden Sie das anhand der Metadaten des Stores selbst, nicht nur anhand eines zwischengespeicherten Werts. Löschen Sie nie einen Store, der sich nicht öffnen ließ; anbieten, ihn beiseitezulegen, können Sie später immer noch. Und testen Sie den Fall, in dem die Migration gelingt, denn genau der hat Daten verloren.",
        "Der Speicherort war genauso wichtig: Der Store von SpenDrop liegt in einem App-Group-Container, den es mit seiner Share Extension teilt, und später stellte ich fest, dass die Konfiguration, die ich dafür geschrieben hatte, nie die tatsächlich verwendete war. Das ist eine eigene Geschichte. Die [SpenDrop-Projektseite](/work/spendrop) beschreibt den Rest der App. Warum diese Sorgfalt nach dem Release weitergeht, lesen Sie in [Warum Systemwartung nach dem Deployment wichtig ist](/blog/why-system-maintenance-matters-after-deployment).",
      ],
    },
  ],
};
