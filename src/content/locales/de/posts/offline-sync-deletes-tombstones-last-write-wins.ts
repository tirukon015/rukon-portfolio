// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Löschungen, die nicht zurückkommen: Tombstones und Last-Write-Wins im Offline-Sync",
  "description": "Beim Offline-Sync kehrt ein gelöschter Datensatz zurück, wenn eine andere Kopie gepusht wird. Soft Deletes, Tombstone-Liste und Zeitstempel-Merge bei DriveKeep, samt Uhrproblem.",
  "tags": [
    "Offline-Sync",
    "Tombstones",
    "PostgreSQL",
    "Supabase",
    "Swift",
    "Konfliktauflösung",
  ],
  "seoTitle": "Löschungen im Offline-Sync mit Tombstones in PostgreSQL",
  "sections": [
    {
      "heading": "Der Datensatz, der zurückkam",
      "body": [
        "Offline-first-Sync hat einen klassischen Fehler. Sie löschen offline auf Ihrem Telefon einen Tankvorgang. Bevor sich das Telefon wieder verbindet, holt ein Sync die Serverkopie Ihrer Daten, die diesen Tankvorgang noch enthält, und der Merge fügt ihn wieder hinzu, weil es sich aus seiner Sicht um einen Datensatz handelt, den das Telefon einfach noch nicht hat. Oder ein anderes Gerät, das die Zeile noch hat, pusht sie erneut hoch. So oder so wird die Löschung rückgängig gemacht, der Nutzer löscht dasselbe zweimal und verliert das Vertrauen in die App.",
        "Ein einfaches `DELETE` kann das nicht lösen, weil Abwesenheit keine Information trägt: „Ich habe diese Zeile nicht“ sieht gleich aus, ob sie gelöscht wurde oder nie angekommen ist. Die Lösung besteht darin, eine Löschung zu einem Datum zu machen, das wie jedes andere synchronisiert wird. Diese Aufzeichnung einer Löschung heißt Tombstone. Dieser Artikel zeigt, wie [DriveKeep](/work/drivekeep), mein Tank- und Wartungsprotokoll, das an zwei Stellen umsetzt und wo seine Konfliktregel schwächer ist, als sie aussieht. Er richtet sich an alle, die einen Sync zwischen einer mobilen App und PostgreSQL schreiben.",
      ],
    },
    {
      "heading": "Auf dem Telefon: eine Tombstone-Liste, die einen Neustart übersteht",
      "body": [
        "In der iOS-App bewirkt das Löschen eines Datensatzes zweierlei: Es entfernt den Datensatz aus dem lokalen Speicher und fügt einen Tombstone hinzu, also ID und Tabelle des Datensatzes und den Zeitpunkt, markiert als ausstehend. Das Löschen eines Fahrzeugs erzeugt Tombstones für das Fahrzeug und alles, was daran hängt: seine Tankvorgänge, Wartungseinträge, Ausgaben und Kilometerstandsprüfungen. Tombstones werden in eine eigene Datei neben den Daten geschrieben, weil eine ausstehende Löschung, die bei einem Neustart verloren geht, einen Datensatz bedeutet, der zurückkommt.",
        "Ein Sync läuft dann in einer festen Reihenfolge, und auf die Reihenfolge kommt es an:",
        {
          "steps": [
            "Ausstehende Datensätze hochladen (die Offline-Queue)",
            "Ausstehende Anhänge hochladen",
            "Tombstones pushen: deleted_at auf den Serverzeilen setzen",
            "Entfernte Zeilen herunterladen und zusammenführen",
          ],
          "caption": "Aus SyncManager.swift. Löschungen gehen hoch, bevor irgendetwas herunterkommt.",
        },
        "Tombstones vor dem Herunterladen zu pushen bedeutet, dass der Server die Löschung bereits kennt, wenn das Telefon nach Daten fragt. Bei Supabase ist eine Löschung ein Update, das `deleted_at` setzt, kein SQL-`DELETE`, sodass jedes andere Gerät die Zeile als gelöscht sieht, statt sie verschwinden zu sehen. Ein Kommentar im Schema sagt genau das, und das Schema ergänzt partielle Indexe auf `deleted_at IS NULL`, damit Abfragen auf aktive Zeilen günstig bleiben.",
      ],
    },
    {
      "heading": "Der Merge: überspringen, entfernen oder Zeitstempel vergleichen",
      "body": [
        "Jede entfernte Zeile durchläuft eine einzige generische Merge-Funktion. Die Regeln passen in wenige Zeilen:",
        {
          "caption": "Aus DataStore.swift.",
        },
        "Eine Zeile, für die dieses Gerät einen Tombstone hat, wird ignoriert, auch wenn der Server sie noch als aktiv führt; das deckt einen fehlgeschlagenen Tombstone-Push ab. Eine anderswo gelöschte Zeile wird lokal entfernt. Andernfalls gewinnt das neuere `updatedAt`. Entfernte Zeilen werden zusammengeführt, nie pauschal übernommen: Eine frühere Version ersetzte die lokalen Arrays durch die aus der Cloud, wodurch jeder noch nicht hochgeladene Datensatz stillschweigend verloren ging.",
      ],
    },
    {
      "heading": "Im eigenständigen Backend: eine Tombstone-Tabelle",
      "body": [
        "Das Express-Backend von DriveKeep, das gebaut und getestet, aber noch mit keiner der beiden Apps verbunden ist, verfolgt denselben Ansatz mit einer expliziten Tabelle. Sein Sync-Endpunkt nimmt einen Batch aus Datensätzen und Tombstones an. Datensätze werden mit einer Absicherung per Upsert geschrieben, damit eine ältere Kopie keine neuere überschreiben kann:",
        {
          "caption": "Aus backend/docs/SYNC_PROTOCOL.md.",
        },
        "Jeder Tombstone setzt `deleted_at` auf der Zeile, beschränkt auf die User-ID des Aufrufers, und wird in einer Tabelle `sync_tombstones` erfasst, sodass ein Client später alle Löschungen seit seinem letzten Sync abfragen kann. Tabellennamen kommen vom Client, daher werden sie gegen eine Allowlist geprüft, bevor sie ins SQL eingesetzt werden. Der Entwurf steckt in der Migration `003_audit_and_sync_tombstones`; wie der Rest dieser API abgesichert ist, steht in [Eine Postgres-basierte Express-5-API ohne Datenbankserver](/blog/express-5-pglite-api-jwt-security-tests).",
      ],
    },
    {
      "heading": "Die Schwachstelle: Wessen Uhr ist updated_at?",
      "body": [
        "Last-Write-Wins ist nur so gut wie die Zeitstempel, die es vergleicht, und hier stammen sie von zwei verschiedenen Uhren. Sowohl das Supabase-Schema als auch die Backend-Migration installieren einen Trigger, der bei jedem Update `updated_at = now()` setzt. Das hält Zeitstempel für Änderungen auf dem Server ehrlich, überschreibt aber auch den Zeitstempel, den ein Gerät sendet. Ein gespeichertes `updated_at` ist also die Serverzeit des Schreibvorgangs, während der eingehende Wert in der Upsert-Absicherung und der lokale im Merge des Telefons Gerätezeiten sind. Ein Telefon, dessen Uhr vor- oder nachgeht, kann Konflikte gewinnen oder verlieren, bei denen das nicht passieren sollte.",
        "Die robusten Lösungen sind bekannt: eine vom Server vergebene Versionsnummer statt Zeiten vergleichen (der Ansatz aus [Optimistische Nebenläufigkeit mit einem Postgres-Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409)) oder den Trigger Zeilen überspringen lassen, deren Zeitstempel von einem Sync geliefert wurde. Ein kleinerer Punkt: Das Tombstone-Insert des Backends verwendet `ON CONFLICT DO NOTHING`, aber die Tabelle hat keinen Unique-Constraint auf Tabelle und Datensatz, sodass wiederholte Pushes Duplikate speichern können; harmlos für Lesezugriffe, unordentlich für den Speicher.",
        {
          "label": "Status",
          "text": "Nichts von diesem Sync-Code wurde gegen ein laufendes Supabase-Projekt verifiziert. Die iOS-App wurde für das Audit des Projekts weder gebaut noch ausgeführt, und der Cloud-Sync ist standardmäßig ausgeschaltet. Die Tests des Backends bestehen nach Migration und Seeding 64 von 64, aber es ist mit keiner der beiden Apps verbunden.",
        },
      ],
    },
  ],
};
