// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Bulk-Inserts über PostgreSQLs Limit von 65,535 Bind-Parametern: unnest und Chunks",
  "description": "Ein mehrzeiliges VALUES-Insert mit sechs Parametern pro Zeile scheiterte ab 10,922 Zeilen. Ersatz durch unnest über Array-Parameter in Chunks, und warum der Import keine Transaktion ist.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Bulk-Insert",
    "CSV-Import",
    "Leistung",
  ],
  "seoTitle": "Postgres-Bulk-Insert: das Parameterlimit überwinden",
  "sections": [
    {
      "heading": "Ein als unbegrenzt dokumentierter Import mit fester Obergrenze",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, importiert das Router-Register des Büros aus einer als CSV gespeicherten Tabelle. Wie Zeilen validiert und bereitgestellt werden, bevor irgendetwas geschrieben wird, steht in [Gestufter CSV-Import](/blog/staged-csv-import-for-operational-data). In dieser Notiz geht es um das Datenbankende: das Statement, das die Zeilen schreibt.",
        "Es baute eine einzige mehrzeilige `VALUES`-Liste mit sechs Platzhaltern pro Zeile: Seriennummernschlüssel, Seriennummer, Modell, Person, Datum und Status. Das Wire-Protokoll von PostgreSQL erlaubt höchstens 65,535 Bind-Parameter in einem Statement. Geteilt durch sechs hatte der Import eine feste Obergrenze bei 10,922 Zeilen. Darüber importierte ein großer Import nicht langsam; er scheiterte sofort mit einem Protokollfehler, mit dem ein Operator nichts anfangen konnte. Das Register enthält Zehntausende Seriennummern, und der Import war als unbegrenzt dokumentiert, die Obergrenze war also erreichbar. Ein Code-Audit im September 2026 führte es als DB-04.",
      ],
    },
    {
      "heading": "Sechs Array-Parameter statt sechs pro Zeile",
      "body": [
        "Die Lösung besteht darin, jede Spalte als ein Array zu senden und PostgreSQL die Arrays mit `unnest` wieder in Zeilen verwandeln zu lassen. Sechs Parameter tragen beliebig viele Zeilen:",
        {
          "caption": "Vereinfacht aus dem RPOMS-Register-Store (postgres.js Tagged Template). Jedes ${...} ist ein gebundenes Array.",
        },
        "`unnest` mit mehreren Arrays verknüpft sie nach Position, die Arrays müssen also gleich lang und gleich sortiert sein, was sie sind, wenn alle aus einer Liste von Zeilen abgebildet werden. Die expliziten `::text[]`-Casts sagen dem Server, was er empfängt.",
        "`ON CONFLICT (serial_key) DO NOTHING` bleibt unverändert. Ein erneuter Import derselben Tabelle bleibt idempotent, und eine bereits im Register vorhandene Seriennummer ist ein gemeldetes Ergebnis, gezählt über `RETURNING`, kein Fehler. Zeilen werden vor dem Insert nach Seriennummernschlüssel dedupliziert, sodass dieselbe Seriennummer zweimal in einer Tabelle nicht mit sich selbst kollidieren kann.",
      ],
    },
    {
      "heading": "Trotzdem in Chunks, aus einem anderen Grund",
      "body": [
        "Mit `unnest` gibt es keine Parameter-Obergrenze, warum also überhaupt Chunks? Weil ein einziges Statement für eine riesige Tabelle ein riesiger Request ist: eine Nutzlast, ein langer Roundtrip und nichts vorzuweisen, bis er fertig ist. Das Insert läuft in einer Schleife über Chunks von 2,000 Zeilen (per Umgebungsvariable konfigurierbar), sodass eine sehr große Tabelle in begrenzten Schritten stetig vorankommt. Ein Import von 20,000 Zeilen, der früher scheiterte, sind zehn Statements.",
        {
          "steps": [
            "Tabelle parsen und validieren",
            "Nach Seriennummernschlüssel deduplizieren",
            "In Chunks zu je 2,000 aufteilen",
            "Ein unnest-INSERT pro Chunk",
            "Die RETURNING-Zeilen aufsummieren",
          ],
        },
        "Dieselbe Technik behob den Update-Pfad. Ein erneuter Import einer Tabelle zur Korrektur bestehender Zeilen entpackt den ganzen Batch mit unnest in ein einziges `UPDATE ... FROM` statt in ein Statement pro Zeile.",
      ],
    },
    {
      "heading": "Warum der gesamte Import keine einzelne Transaktion ist",
      "body": [
        "Das Audit verlangte auch einen Import, der sich zurückrollen lässt (IMP-02). Die ganze Datei in eine Transaktion zu packen wurde erwogen und verworfen. Production verbindet sich über einen Pooler im Transaktionsmodus mit einem Client-Pool von zehn, und eine lange Transaktion hält eine dieser Verbindungen für die Dauer der Datei fest. Das tauscht einen seltenen Teilimport gegen einen häufigen Stillstand.",
        "Stattdessen ist die Arbeitseinheit kleiner, und der Operator bekommt die Wahrheit gesagt. Wenn der Import Router Kartons zuordnet, landet jeder Karton vollständig oder gar nicht. Die Tabelle erneut auszuführen ist sicher, weil bereits importierte Seriennummern übersprungen und nur angenommene, nicht verpackte Router verschoben werden. Was gefehlt hatte, war, das auch zu sagen: Ein bloßes 500 ließ Leute eine Datei erneut ausführen, ohne zu wissen, was schon drin war. Die Fehlerantwort nennt jetzt, wie viele Kartons abgeschlossen wurden, und sagt, dass ein erneuter Lauf sicher ist.",
        {
          "items": [
            "Zählen Sie Ihre Parameter pro Zeile und teilen Sie 65,535 dadurch. Das ist Ihre stille Obergrenze.",
            "Binden Sie bei Bulk-Inserts ein Array pro Spalte und wenden Sie `unnest` darauf an.",
            "Teilen Sie trotzdem in Chunks, um Nutzlasten und Roundtrips zu begrenzen, nicht um das Limit zu umgehen.",
            "Machen Sie erneute Läufe mit `ON CONFLICT` sicher, und sagen Sie dem Operator genau, wie weit ein fehlgeschlagener Lauf gekommen ist.",
          ],
        },
        "Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
