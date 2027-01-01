// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Optimistische Nebenläufigkeit für einen Postgres-Upsert mit updated_at",
  "description": "Speicherten zwei Admins denselben Tag, ersetzte der zweite still den ersten. Ein abgesichertes INSERT ... ON CONFLICT und ein 409 lösten das, danach folgten zwei Bugs.",
  "tags": [
    "PostgreSQL",
    "Nebenläufigkeit",
    "Optimistic Locking",
    "postgres.js",
    "Next.js",
    "API-Design",
  ],
  "seoTitle": "Optimistic Locking bei einem Postgres-Upsert (HTTP 409)",
  "sections": [
    {
      "heading": "Das verlorene Update, das niemand sah",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, führt einen Daily Production Report pro Datum. Das Speichern war ein Upsert mit dem Datum als Schlüssel, ohne Vorbedingung. Zwei Admins konnten denselben Tag öffnen, jeweils ihre Zahlen aus dem Gelesenen berechnen und jeweils schreiben. Der zweite Schreibvorgang ersetzte den ersten vollständig. Es gab keinen Fehler, keine Warnung und nichts in irgendeinem Log. Der Nachmittag eines Admins war einfach nicht mehr da, und bei einem Super-Admin, der nicht an die Nur-Hinzufügen-Regeln für Personalzeilen gebunden ist, verschwand die ganze Zeile.",
        "Ein rein lesendes Audit der Codebasis im September 2026 führte es als Befund CONC-01. Dieser Artikel richtet sich an alle mit einem Endpunkt der Art „diesen Datensatz speichern“, den zwei Personen gleichzeitig aufrufen können, und einer Datenbank, die bereitwillig beides annimmt.",
      ],
    },
    {
      "heading": "Eine Revision verwenden, die die Zeile schon hat",
      "body": [
        "Die Berichtstabelle hatte bereits eine Spalte `updated_at timestamptz`. Sie wurde bei jedem Speichern geschrieben und nie gelesen. Damit ist sie ein kostenloses Nebenläufigkeits-Token: Wenn das Formular einen Bericht lädt, erhält es auch `updated_at` als Text und schickt diesen Wert beim Speichern als `revision` zurück.",
        "Das Speichern schreibt dann nur, wenn dieser Wert immer noch der in der Zeile ist. Hat zwischenzeitlich jemand anderes gespeichert, hat sich `updated_at` verändert, und der Schreibvorgang tut nichts. Eine fehlende Revision bedeutet „ich habe für diesen Tag keinen Bericht gesehen“, sodass auch zwei Admins, die denselben neuen Tag anlegen, in einen Konflikt laufen, statt um die Wette zu schreiben.",
        {
          "steps": [
            "Den Tag laden, einschließlich updated_at als Revision",
            "Admin bearbeitet",
            "POST mit der Revision",
            "Upsert nur, wenn updated_at noch der Revision entspricht",
            "Zeile zurückgegeben: gespeichert. Keine Zeile: 409, neu laden",
          ],
        },
      ],
    },
    {
      "heading": "Ein Statement: INSERT ... ON CONFLICT DO UPDATE ... WHERE",
      "body": [
        "PostgreSQL erlaubt, dass der Update-Zweig eines Upserts ein eigenes `WHERE` trägt. Ist die Bedingung falsch, bleibt die kollidierende Zeile unangetastet, und `RETURNING` gibt nichts zurück. Das ergibt Vorbedingung und Schreibvorgang in einem einzigen Statement, das ohne explizite Transaktion atomar ist:",
        {
          "caption": "Vereinfacht aus dem RPOMS-Store. Null zurückgegebene Zeilen bedeuten, dass die Vorbedingung nicht erfüllt war.",
        },
        "Beide Hälften zählen. Bei einem ganz neuen Datum gibt es keinen Konflikt, also läuft das `INSERT`, und das `WHERE` wird nie ausgewertet. Bei einem bestehenden Datum läuft das Update nur, wenn die Revision noch übereinstimmt. Der Store meldet `saved`, wenn eine Zeile zurückkam, und `conflict`, wenn keine kam.",
        "Ich habe erwogen, das zusammen mit zwei zugehörigen Schreibvorgängen in den Einstellungen (einem Batch-Baseline-Stamp und einem Zielwert-Override) in eine Transaktion zu packen, und mich dagegen entschieden. Beide vertragen es bereits, für sich allein fehlzuschlagen. Ein Transaktions-Handle durch das Einstellungsmodul zu fädeln würde eine Verbindung aus einem Pool von zehn hinter einem Pooler im Transaktionsmodus über drei Roundtrips festhalten, um einen Zustand zu schützen, den nichts als inkonsistent liest.",
      ],
    },
    {
      "heading": "Mit 409 antworten und sagen, was zu tun ist",
      "body": [
        "Ein Konflikt ist kein Serverfehler, und dieselbe Nutzlast erneut zu senden würde nur dieselbe Arbeit erneut überschreiben. Die Route antwortet mit 409 und einer Meldung, die das Formular unverändert anzeigt:",
        {},
        "Es ist bewusst kein 503. Ein 503 bedeutet „etwas ist kaputt, versuchen Sie es erneut“, und das ist ein separater Pfad: Wenn eine Prüfung, von der das Speichern abhängt, überhaupt nicht gelesen werden konnte, lehnt die Route mit 503 ab, statt zu raten.",
      ],
    },
    {
      "heading": "Bug eins: Ein NULL in updated_at machte einen Tag unspeicherbar",
      "body": [
        "Der Guard ging mit `=` im Prädikat live, und das Speichern im Deployment schlug nach dem ersten Mal bei jedem Versuch mit einem Konflikt fehl. Die Logs zeigten einen Erfolg und dann sechs aufeinanderfolgende Fehlschläge, über ein Logout, ein neues Login und frisch geladene Seiten hinweg, es war also kein veralteter Browser-Tab.",
        "Meine damalige Diagnose war, dass einige Zeilen ein NULL in `updated_at` hatten und `= NULL` nie wahr ist, der Guard also nie greifen konnte. Ich änderte den Vergleich auf `IS NOT DISTINCT FROM`, ließ beide Upserts `updated_at` beim Insert explizit setzen, statt einem Spalten-Default zu vertrauen, und korrigierte einen inneren `catch`, der 409 und 503 zu einem generischen 500 „Could not save the report.“ plattgemacht hatte. Letzteres ist der Grund, warum der Screen nichts Hilfreiches sagte, während das Log die Ursache nannte.",
        "Die Diagnose war falsch. Die Live-Spalte war bereits `NOT NULL DEFAULT now()`, und keine einzige Zeile war null. Die Änderung auf `IS NOT DISTINCT FROM` war es trotzdem wert, behalten zu werden, aber das Speichern schlug weiter fehl, und die eigentliche Ursache war der Cast.",
      ],
    },
    {
      "heading": "Bug zwei: Die Revision verlor ihre Mikrosekunden",
      "body": [
        "Das Revisions-Token ist `updated_at::text`, zum Beispiel `2026-09-06 04:57:54.791364+00`. Als `$1::timestamptz` gebunden, serialisierte der Treiber es über ein JavaScript-`Date`, das Millisekunden hält, sodass die Datenbank mit `.791` statt `.791364` verglich. Rein lesend gegen die Live-Datenbank gemessen, wurde eine frisch gelesene Revision bei 0 von 64 Berichtszeilen akzeptiert. Die Lösung ist der mittlere Cast, `::text::timestamptz`, der die Zeichen unverändert sendet und PostgreSQL sie parsen lässt.",
        "Keiner der Bugs zeigte sich in lokalen Tests, weil der dateibasierte Store der Entwicklung keinen abgesicherten Upsert hat und auf einen einfachen zurückfällt. Der Guard läuft in den Tests jetzt gegen ein echtes PostgreSQL, und es wird geprüft, dass sowohl eine veraltete als auch eine fehlende Revision bei einem bestehenden Tag abgelehnt werden.",
        {
          "label": "Die allgemeine Lehre",
          "text": "Ein Nebenläufigkeits-Guard, der nie auslöst, und einer, der immer auslöst, sehen in einem Unit-Test mit einem Fake-Store gleich aus. Testen Sie das Prädikat gegen die echte Datenbank-Engine und den echten Treiber und prüfen Sie beide Richtungen: Eine frische Revision speichert, eine veraltete wird abgelehnt.",
        },
        "Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben. Die übrigen Befunde desselben Audits und wie die Pool-Größe diese Entscheidung geprägt hat, behandelt [Ein Storage-Interface, drei Backends](/blog/one-storage-interface-three-backends).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
