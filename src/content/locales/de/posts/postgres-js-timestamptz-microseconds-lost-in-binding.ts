// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js verlor die Mikrosekunden meines timestamptz-Parameters",
  "description": "Eine Revisionsprüfung lehnte jedes Speichern ab, weil ein gebundener timestamptz-Wert durch ein JavaScript-Date lief und seine Mikrosekunden verlor. Ein zusätzlicher ::text-Cast löste es.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "timestamptz",
    "Node.js",
    "Debugging",
  ],
  "seoTitle": "postgres.js kürzt die Mikrosekunden von timestamptz",
  "sections": [
    {
      "heading": "Jedes Speichern abgelehnt mit \"jemand anderes hat diesen Tag gespeichert\"",
      "body": [
        "In RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, ist das Speichern eines Tagesberichts durch eine Revision abgesichert: das eigene `updated_at` der Zeile, beim Laden des Formulars als Text gelesen und beim Speichern verglichen. Wie dieser Schutz funktioniert, steht in [Optimistic Concurrency für einen Postgres-Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409). In dieser Notiz geht es darum, warum er nach dem Deployment jeden Versuch ablehnte, sogar von einem einzelnen Admin direkt nach einem Neuladen.",
        "Wenn Sie einen Zeitstempel-String mit Mikrosekundengenauigkeit an postgres.js übergeben und ihn in der Abfrage nach `timestamptz` casten, betrifft Sie das.",
      ],
    },
    {
      "heading": "Der Vergleich, der nie wahr sein konnte",
      "body": [
        "Das Prädikat lautete:",
        {
          "caption": "Tagged-Template-Syntax von postgres.js; der Wert ist ein gebundener Parameter, kein interpolierter Text.",
        },
        "Das Token war `updated_at::text`, ein String mit 29 Zeichen wie `2026-09-06 04:57:54.791364+00`. Weil der Parameter nach `timestamptz` gecastet wurde, erhielt der Treiber die Anweisung, einen Zeitstempel zu senden, und serialisierte den Wert dafür über ein JavaScript-`Date`. `Date` speichert Millisekunden. Die Mikrosekunden waren weg, bevor PostgreSQL den Wert sah. Gemessen, rein lesend, gegen die Live-Datenbank:",
        {
          "head": [
            "Parameter als",
            "Was der Server erhielt",
          ],
          "rows": [
            [
              "`$1::text`",
              "`2026-09-06 04:57:54.791364+00` (29 Zeichen)",
            ],
            [
              "`$1::timestamptz::text`",
              "`2026-09-06 04:57:54.791+00` (26 Zeichen)",
            ],
          ],
        },
        "`.791364` ist nicht `.791`, also war das Prädikat falsch, der Update-Zweig des Upserts wurde übersprungen, `RETURNING` lieferte nichts, und das Speichern wurde als Konflikt gemeldet. Es war nicht ein einzelner Pechtag: Eine frisch gelesene Revision wurde bei 0 von 64 Berichtszeilen akzeptiert. Mit eingeschalteten Prepared Statements schlug es genauso fehl, es lag also am Cast und nicht am Connection-Pooler.",
      ],
    },
    {
      "heading": "Der Fix: ::text::timestamptz",
      "body": [
        {},
        "Der mittlere Cast typisiert den Parameter als Text, sodass der Treiber die Zeichen unverändert sendet und PostgreSQL sie selbst parst, einschließlich der Mikrosekunden. Danach wurden alle 64 Zeilen akzeptiert, und eine veraltete Revision sowie eine Null-Revision für einen bestehenden Tag wurden weiterhin abgelehnt, beides gemessen. Der Schutz vor gleichzeitigen Änderungen wurde nicht geschwächt; eine Zeile änderte sich, und es war keine Migration nötig.",
        "`updated_at::text` mit dem Parameter zu vergleichen funktioniert auch, vergleicht aber gerenderten Text, und das Rendering hängt von der `TimeZone` der Session ab. Ein Cast nach `timestamptz` vergleicht Zeitpunkte, und das Token trägt seinen eigenen Offset, sodass es unabhängig davon gilt, wie eine der beiden Seiten gerendert wird.",
      ],
    },
    {
      "heading": "Warum die Tests und meine erste Diagnose es beide übersahen",
      "body": [
        "Die lokale Entwicklung nutzte den dateibasierten Store, der den abgesicherten Upsert nicht implementiert und auf einen einfachen zurückfällt. Jeder Test \"denselben Tag zweimal speichern\" lief durch, ohne dass diese Anweisung je ausgeführt wurde.",
        "Bevor ich den Cast fand, gab ich einem NULL-`updated_at` die Schuld und lieferte dafür einen Fix aus. Die Live-Spalte war aber `NOT NULL DEFAULT now()` ohne eine einzige Null-Zeile, die Diagnose war also schlicht falsch, und der Kommentar im Quellcode sagt das jetzt auch. Die echte Ursache fanden zwei kleine, rein lesende Skripte gegen die Live-Datenbank: eines, das den Vergleich beim Speichern nachstellte, und eines, das ausgab, wie ein gebundener Parameter unter jedem Cast ankommt. Keines enthält ein `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` oder `ALTER`.",
        "Zwei Tests halten das jetzt fest. Einer prüft die Form des Prädikats und schlägt bei der alten Form fehl. Der andere führt die echte Speicherfunktion gegen ein In-Process-PostgreSQL über den echten postgres.js-Treiber aus, weil der Defekt darin liegt, wie der Treiber einen gebundenen Parameter typisiert, und ein Mock nichts beweisen würde. Das Befüllen dieses Tests brachte dieselbe Lektion noch einmal: `${SEED}::timestamptz` speichert beim Schreiben genauso bereitwillig `.791`, und genau deshalb konnte der erste Entwurf des Tests den Bug nicht reproduzieren.",
        {
          "label": "Faustregel",
          "text": "Wenn ein Wert auf die Mikrosekunde genau erhalten bleiben muss, senden Sie ihn als Text und casten Sie in SQL. Alles, was durch ein JavaScript-Date läuft, hat bestenfalls Millisekunden.",
        },
        "Das zugehörige Projekt ist die [RPOMS-Fallstudie](/work/rpoms). Wie sich ein Datenbankproblem, das nur in Produktion auftritt, auf andere Weise hinter einer freundlichen Fehlerseite verstecken kann, zeigt [das EMAXCONNSESSION-Postmortem](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
