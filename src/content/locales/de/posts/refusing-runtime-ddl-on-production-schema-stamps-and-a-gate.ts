// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kein Runtime-DDL in Produktion: Schema-Stempel, ein Gate und reine Schema-Migrationen",
  "description": "RPOMS legte seine Tabellen früher beim Cold Start selbst an. Jetzt verweigert die Anwendung Schemaänderungen in Produktion, und ein Release kommt als geordnete Migrationsdateien mit Rollback.",
  "tags": [
    "PostgreSQL",
    "Migrationen",
    "Supabase",
    "Next.js",
    "Release Engineering",
    "Betrieb",
  ],
  "seoTitle": "Kein Runtime-DDL in Produktion: Schema-Stempel und ein Gate",
  "sections": [
    {
      "heading": "Eine Bequemlichkeit, die zur Gefahr wurde",
      "body": [
        "[RPOMS](/work/rpoms) hat ein Storage-Interface mit drei Backends, und jeder Store kennt sein eigenes Schema: Bei der ersten Verwendung legt er seine Tabellen und Indizes an und schreibt einen Marker in eine kleine Tabelle mit Schema-Stempeln. Für ein lokales Postgres, für die In-Process-Testdatenbank und für eine frische Staging-Umgebung ist das genau richtig; die Anwendung bringt ihre eigene Struktur mit, und die Tests beweisen sie.",
        "In Produktion ist das der falsche Standard. Ein früherer Vorfall zeigte zwei Deployments mit einer gemeinsamen Datenbank, die beim Cold Start um den Schema-Aufbau konkurrierten und dabei eine exklusive Sperre hielten. Allgemeiner gesagt ist ein Web-Request der falsche Ort für ALTER TABLE: Wer deployt, hat keine Gelegenheit zu lesen, was sich ändern wird, vorher wird kein Backup gemacht, und ein Fehler mittendrin hinterlässt eine Struktur, die niemand aufgeschrieben hat.",
      ],
    },
    {
      "heading": "Stempel, die der Datenbank voraus sind, werden abgelehnt",
      "body": [
        "Jeder Store trägt einen Stempel, einen kurzen String wie die Version der Reinigungsverknüpfung im Register, und die Datenbank hält den Stempel, auf den sie zuletzt gebaut wurde. Die neue Regel vergleicht beide nur auf der Produktionsdatenbank. Ist der Stempel des Codes der Datenbank voraus, verweigert der Store mit einer Meldung, die ihn benennt, und die Seite oder Route, die ihn brauchte, schlägt sichtbar fehl, statt die Produktion zu verändern. Staging, lokales Postgres und die Testsuite bauen wie bisher, weil das Gate an das Produktionsprojekt gebunden ist, und eine einzige explizite Umgebungsvariable dient als bewusste Übersteuerung.",
        "Die Verweigerung ist der Sinn der Sache. Eine Produktionsseite, deren Store hinter seinem Marker liegt, schlägt mit einer Meldung fehl, die den Store benennt, und sagt dem Betreiber damit genau, welche Migrationsdatei noch nicht ausgeführt wurde. Die Alternative, stillschweigend anzulegen, was fehlt, ist der Weg, auf dem eine Datenbank zu einer Struktur kommt, die keine Datei im Repository beschreibt.",
        {
          "label": "Produktion, rein lesend, 20. Oktober 2026",
          "text": "Postgres 17.6; 25 öffentliche Tabellen, alle mit aktivierter Row Level Security und null Policies, sodass RLS das Einzige ist, was die REST-API draußen hält; 17 Schema-Marker vorhanden; das Register mit 2.928 Routern plus einem historischen Archiv mit 8.332 Zeilen. Die Release Notes halten das fest, damit der Migrationsplan gegen das geprüft wird, was tatsächlich vorhanden ist.",
        },
      ],
    },
    {
      "heading": "Was ein Release stattdessen ausliefert",
      "body": [
        "Mit dem Gate muss ein Release sein Schema als Dateien mitbringen, und das Übergabepaket vom 20. Oktober listet fünf davon in der Reihenfolge, in der die Produktion sie braucht. Jede Datei enthält nur Schema: ALTER TABLE ADD COLUMN mit konstanten Defaults, CREATE TABLE IF NOT EXISTS, CREATE INDEX IF NOT EXISTS, ENABLE ROW LEVEL SECURITY und ein INSERT für den Marker des Stores. Keine Datei aktualisiert, löscht, leert oder entfernt eine Geschäftszeile. Jede hat am Ende einen Rollback-Block, und das Runbook schreibt vor, sie mit ON_ERROR_STOP auszuführen, damit ein Fehler die Abfolge anhält.",
        {
          "items": [
            "Sieben Reinigungsspalten im Router-Register mit Leerstring-Defaults und ein partieller Index, der leer beginnt: ein ALTER, eine ACCESS-EXCLUSIVE-Sperre für Millisekunden unter einem Lock-Timeout von fünf Sekunden.",
            "Refining-Sessions und Scans: neue Tabellen, vier Indizes, RLS auf beiden.",
            "Druckversuche: vier Spalten in einer leeren Tabelle und eine neue Tabelle.",
            "Eine Kategoriespalte pro Scan, nur Metadaten.",
            "Konten, Kontodienste und Diensteinstellungen: neue Tabellen für die Google-Anmeldung und den Zugriff pro Dienst, und optional, weil Passwort-Logins ohne sie weiter funktionieren.",
          ],
        },
        "Das Paket ist genauso deutlich darin, was nicht ausgeführt werden darf. Eine datenumschreibende Normalisierung alter Lieferzeilen ist als nicht erforderlich aufgeführt, weil die Anwendung beide Formen liest. Die Skripte für das historische Archiv sind als bereits angewendet und niemals neu anzulegen aufgeführt, weil das Archiv Live-Daten enthält. Und das RLS-Backfill, das nur für Staging gedacht ist, ist für Produktion als harmlos, aber unnötig markiert, denn dort kommen die Policies aus den Dateien, die die Tabellen anlegen.",
      ],
    },
    {
      "heading": "Nichts geändert ohne separate Freigabe",
      "body": [
        "Die Release Notes beginnen mit den Worten: nur Staging. Die Produktion wurde für die obigen Schema-Fakten zweimal rein lesend abgefragt und in keiner Weise verändert; jeder Produktionsschritt wird separat freigegeben. Die Reihenfolge des Deployments folgt aus dem Gate: erst die Migrationen, dann der Build, denn ein Build, der Traffic bedient, bevor seine Dateien ausgeführt wurden, lässt die Seiten für Refining und Drucken mit dem Namen des Stores fehlschlagen, bis sie es sind.",
        "Das ist eine andere Art von Sicherheit als ein Feature Flag. Der Code verbirgt keine Fähigkeit; er lehnt es ab, eine Handlung vorzunehmen, die einem Menschen mit Backup und Terminal zusteht. 1.637 automatisierte Tests laufen auf dem Release-Branch durch, und auch keiner davon kann DDL gegen die Produktion ausführen, denn die Testdatenbank ist ein nach WebAssembly kompiliertes PostgreSQL, das im Prozess läuft.",
      ],
    },
  ],
};
