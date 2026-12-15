// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine nur anhängende Cloud-Sicherung für eine Local-first-iOS-App",
  "description": "Die optionale Cloud-Sicherung von SpenDrop überschreibt nie: Storage-Ordner pro Nutzer, keine UPDATE-Policies, ein Inhalts-Hash und eine Wiederherstellung, die zuerst die lokalen Daten kopiert.",
  "tags": [
    "Supabase",
    "Supabase Storage",
    "Row Level Security",
    "Backups",
    "iOS",
    "Local-first",
    "PostgreSQL",
  ],
  "seoTitle": "Nur anhängende Backups mit Supabase Storage und RLS",
  "sections": [
    {
      "heading": "Eine Sicherung, die das Geschützte nicht zerstören kann",
      "body": [
        "[SpenDrop](/work/spendrop) ist local-first: Jede Ausgabe, jede Person und jedes Konto liegt in einem SwiftData-Speicher auf dem iPhone, und die App funktioniert ohne Konto. Version 1.4.0 ergänzte eine optionale Anmeldung und eine Cloud-Sicherung in Supabase, für den Fall, den jede Local-first-App irgendwann erlebt: ein verlorenes oder ersetztes Telefon.",
        "Das Designziel war, dass die Sicherung die Lage nie verschlimmern kann. Eine Synchronisierung, die die Cloud-Kopie überschreibt, kann eine gute Sicherung mit einem beschädigten lokalen Speicher überschreiben; eine Wiederherstellung, die den lokalen Speicher ersetzt, kann Datensätze löschen, die seit der Sicherung entstanden sind. Deshalb ist die Cloud-Seite nur anhängend (neue Dateien, nie Änderungen), die Wiederherstellung führt zusammen, statt zu ersetzen, und jede Serverregel wird von Postgres durchgesetzt, nicht von der App. Dieser Leitfaden geht die Bausteine durch, für alle, die Backups für eine mobile oder Local-first-App auf Supabase bauen.",
        {
          "label": "Verifizierungsstand",
          "text": "Die Sicherung ist implementiert und durch 13 Cloud-Backup-Prüfungen im Testrunner der App abgedeckt, die gegen eine In-Memory-Attrappe der Supabase-HTTP-API laufen. Das untenstehende SQL wurde noch nicht auf einem echten Supabase-Projekt ausgeführt, die Row-Level-Security-Policies sind also geschrieben, aber noch nicht gegen den echten Server nachgewiesen. SpenDrop ist nur im iOS-Simulator verifiziert und nicht im App Store.",
        },
      ],
    },
    {
      "heading": "Dateien in Storage, Metadaten in einer Tabelle",
      "body": [
        "Jede Sicherung ist eine JSON-Datei im selben Format wie der lokale Export der App, hochgeladen in einen privaten Storage-Bucket namens `backups` unter `<user id>/<device id>/<backup id>.json`. Eine Zeile in einer Tabelle `public.backups` hält fest, was die Datei enthält: Geräte-ID und -Name, App-, Schema- und Backup-Format-Versionen, Erstellungszeit, Objektpfad, Anzahl der Ausgaben, Personen, Konten und Geldbewegungen sowie die Größe. Die Liste der Sicherungen in der App stammt aus dieser Tabelle, sodass der Nutzer vor der Wiederherstellung sehen kann, was eine Sicherung enthält.",
        "Die Tabelle verknüpft beides über einen Constraint: Der erste Ordner des Objektpfads muss die eigene Nutzer-ID der Zeile sein. Eine Zeile kann nicht auf die Datei eines anderen zeigen, selbst wenn ein Bug in der App es versuchte.",
        {
          "caption": "Aus supabase/migrations/20260929000000_spendrop_cloud_backup.sql, gekürzt.",
        },
      ],
    },
    {
      "heading": "Nur anhängend wird durch das durchgesetzt, was fehlt",
      "body": [
        "Es gibt keine UPDATE-Policy auf der Tabelle und keine auf dem Bucket. Bei aktivierter Row Level Security wird eine Operation ohne erlaubende Policy verweigert, sodass weder eine Zeile noch eine Datei je verändert werden kann, weder von der App noch von jemandem, der das Token eines Nutzers besitzt. Die Bucket-Policies verwenden dieselbe Eigentumsregel wie die Tabelle: Lesen, Hochladen und Löschen nur, wo `(storage.foldername(name))[1]` dem `auth.uid()` des Aufrufers entspricht.",
        "Der Client verlangt dasselbe ausdrücklich. Uploads werden mit `x-upsert: false` gesendet, sodass ein Upload auf einen bereits existierenden Pfad fehlschlagen würde, statt ihn zu ersetzen. Da jede Sicherung eine neue UUID erhält, sollte das nie passieren, und falls doch, ist ein Fehlschlag das richtige Ergebnis.",
        "Nur anhängend heißt nicht unbegrenzt. Nach einem erfolgreichen Upload behält die App die zehn neuesten Sicherungen des aktuellen Geräts und löscht ältere, zuerst die Dateien, dann ihre Zeilen. Löschen erlaubt die Policy; Bearbeiten nicht.",
      ],
    },
    {
      "heading": "Nur hochladen, wenn sich etwas geändert hat",
      "body": [
        "Sicherungen laufen nach lokalen Speichervorgängen (mit 20 Sekunden Debounce, damit eine Reihe von Änderungen zu einem Upload wird), wenn die App in den Hintergrund geht, wenn die Verbindung zurückkommt und auf Wunsch über \"Backup Now\". Damit sich der Bucket nicht mit identischen Kopien füllt, berechnet die App einen SHA-256-Hash des gesicherten Inhalts, mit jeder Sammlung nach ID sortiert und ohne den Export-Zeitstempel, und überspringt den Upload, wenn er mit dem letzten erfolgreichen übereinstimmt.",
        "Ein Upload besteht aus zwei Requests: der Datei, dann der Metadatenzeile. Schlägt das Einfügen der Zeile fehl, nachdem die Datei gespeichert wurde, löscht die App die gerade hochgeladene Datei, sodass der Bucket nie Dateien enthält, die die Tabelle nicht kennt. Fehler blockieren nie die lokale Nutzung; sie ändern nur den Status, den der Kontobildschirm zeigt: Warten auf Internet, Sicherung fehlgeschlagen mit Retry oder abgemeldet, wenn die Sitzung abgelaufen ist.",
      ],
    },
    {
      "heading": "Wiederherstellen durch Zusammenführen, nach einer lokalen Sicherheitskopie",
      "body": [
        "Die Wiederherstellung lädt die gewählte Datei herunter, dekodiert sie und lehnt sie ab, wenn ihr Backup-Format neuer ist, als diese App versteht. Dann schreibt sie, bevor sie irgendetwas anfasst, eine lokale Sicherheitskopie der aktuellen Daten. Nur wenn das gelingt, führt sie die Sicherung anhand stabiler IDs in den Speicher zusammen, mit demselben Importer wie beim lokalen JSON-Import: Datensätze werden über die ID zugeordnet, Personen werden nie über den Namen zusammengeführt, mögliche Duplikate werden gemeldet statt übersprungen, und Datensätze, die auf dem Gerät jünger bearbeitet wurden, bleiben erhalten. Schlägt ein Schritt vor dem Zusammenführen fehl, wird nichts angewendet.",
        "Die Wiederherstellung verweigert sich auch, solange die App im abgesicherten Modus ist, dem Zustand, in den sie wechselt, wenn der lokale Speicher nicht geöffnet werden konnte. Diesen Modus und die Kopien vor dem Upgrade dahinter beschreibt [SwiftData-Migrationen, die keine Daten verlieren können](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
    {
      "heading": "Ein Konto löschen, und die Grenzen",
      "body": [
        "\"Delete Cloud Account\" entfernt die Sicherungsdateien des Nutzers über die Storage-API und ruft dann eine Datenbankfunktion auf, die nur den Aufrufer löscht:",
        {},
        "`security definer` erlaubt der Funktion, aus `auth.users` zu löschen, worauf die Rolle des Nutzers direkt keinen Zugriff hat, deshalb ist sie abgesichert: ein leerer `search_path`, kein Argument, das einen anderen Nutzer benennen könnte, und Ausführungsrecht nur für angemeldete Nutzer. Die Metadatenzeilen verschwinden über `on delete cascade` mit dem Nutzer. Abmelden oder das Löschen des Cloud-Kontos berührt nie lokale Daten.",
        "Die Grenzen sind bewusst gewählt und in der App angegeben. Sicherungen sind durch HTTPS, Anmeldung und Row Level Security geschützt, mit der Verschlüsselung ruhender Daten durch den Anbieter, aber nicht Ende-zu-Ende-verschlüsselt: Ein Schlüssel, den nur der Nutzer besitzt, würde aus einem vergessenen Schlüssel eine unwiederbringliche Sicherung machen. Belegbilder sind nicht enthalten. Kostenlose Supabase-Projekte pausieren nach Inaktivität, was die Sicherung betrifft, aber nie die lokale Nutzung. Und bis das SQL auf einem echten Projekt läuft, sind die Policies ein Entwurf, der Tests gegen eine Attrappe bestanden hat, kein nachgewiesenes Deployment; wie weit man solchen Attrappen trauen kann, behandelt [Testen ohne kostenpflichtige APIs oder Hardware](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie). Die Anmeldung selbst behandelt [Google-Anmeldung unter iOS über Supabase](/blog/supabase-google-sign-in-ios-pkce-without-google-sdk).",
      ],
    },
  ],
};
