// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Echtes PostgreSQL-SQL in Vitest testen, mit PGlite und dem echten Treiber",
  "description": "Kein Postgres-Server, kein Docker, Produktion tabu. PGlite hinter einem Loopback-Socket ließ den echten postgres.js-Treiber echtes SQL in Vitest und in CI ausführen.",
  "tags": [
    "PGlite",
    "Vitest",
    "PostgreSQL",
    "postgres.js",
    "Testing",
    "CI",
  ],
  "seoTitle": "Echtes Postgres-SQL in Vitest mit PGlite testen",
  "sections": [
    {
      "heading": "Der Fehler, den ein Mock nicht hätte finden können",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, läuft in Produktion auf PostgreSQL, aber lange Zeit berührten seine Tests PostgreSQL nie. Die lokale Entwicklung nutzte einen dateibasierten Store, und die Tests liefen dagegen. Dann lehnte eine Revisionsprüfung beim Speichern des Berichts in Produktion jeden Versuch ab, während alle lokalen Tests bestanden, weil der Datei-Store die abgesicherte Anweisung schlicht nicht implementierte. Die Ursache lag, wie sich herausstellte, darin, [wie postgres.js einen timestamptz-Parameter bindet](/blog/postgres-js-timestamptz-microseconds-lost-in-binding).",
        "Ein Mock hätte nichts bewiesen: Der Fehler lag darin, wie der Treiber einen gebundenen Parameter typisiert und wie der Server ihn parst. Ich brauchte eine echte Engine und den echten Treiber. Auf dem Rechner gab es kein PostgreSQL und kein Docker, und gegen die Produktion zu testen kam nicht infrage. Dieser Artikel richtet sich an alle in derselben Lage, die Integrationstests mit echtem SQL wollen, ohne einen Datenbankserver zu betreiben.",
      ],
    },
    {
      "heading": "PGlite hinter einem Loopback-Socket",
      "body": [
        "PGlite ist PostgreSQL, kompiliert zu WebAssembly, das im Prozess und im Arbeitsspeicher läuft. Für sich genommen hat es eine eigene Query-API, was bedeuten würde, einen anderen Client zu testen als den in Produktion. Das Begleitpaket `@electric-sql/pglite-socket` stellt eine PGlite-Instanz über das PostgreSQL-Wire-Protokoll auf einem lokalen Port bereit, sodass sich der echte postgres.js-Client genau so damit verbindet wie mit Supabase.",
        {
          "caption": "Vereinfacht aus dem RPOMS-Test-Setup. Kein Passwort, kein TLS, keine Route außer Loopback.",
        },
        "Die einzige Option, die von der Produktion abweicht, ist `ssl`, weggelassen, weil der Loopback-Socket keines hat. `prepare: false` bleibt, weil die Produktion über einen Pooler im Transaction Mode verbindet und ich wollte, dass die Tests dieselben Treibereinstellungen verwenden.",
      ],
    },
    {
      "heading": "Die Testdatenbank an den Anwendungscode übergeben",
      "body": [
        "Die Anwendung bekommt ihren Client aus einem einzigen Modul. Im Test wird dieses Modul durch eines ersetzt, das den PGlite-gestützten Client zurückgibt, sodass die echten Store-Funktionen unverändert laufen:",
        {},
        "`vi.hoisted` ist wichtig, weil `vi.mock` über die Imports gehoben wird. Der Halter existiert, bevor die Mock-Factory läuft, und `beforeAll` befüllt ihn, sobald der Socket-Server läuft. Der eigene Cold-Start-Schema-Code der Anwendung legt dann seine Tabellen in der Testdatenbank genauso an wie bei einem frischen Deployment.",
      ],
    },
    {
      "heading": "Isolation wird geprüft, nicht angenommen",
      "body": [
        "Ein Test-Harness, das sich durch eine verirrte Umgebungsvariable auf die Produktion richten ließe, ist schlimmer als keines. Deshalb prüft das Setup die URL, die es gebaut hat: Sie muss `127.0.0.1` enthalten und darf keine Wörter wie `supabase` oder `pooler` enthalten. Außerdem gibt es ein eigenständiges Skript mit einer zweiten Implementierung der Save-Guard-Prüfungen, das nicht startet, wenn `DATABASE_URL` gesetzt ist, und jeden Host ablehnt, der kein Loopback ist.",
        "Die andere Gewohnheit, die sich zu übernehmen lohnt, ist, den Test an den ausgelieferten Code zu binden. Der Save-Guard-Test liest die Quelldatei des Stores, schneidet den Funktionskörper heraus und prüft, dass er das korrigierte Prädikat enthält und nicht das fehlerhafte. Der Test kann nicht bestehen, solange die Anwendung etwas anderes sagt, und genau dieser Fehler hatte den ursprünglichen Bug durchgelassen.",
      ],
    },
    {
      "heading": "Was dadurch testbar wurde",
      "body": [
        "Im gesamten Projekt führen jetzt 17 Testdateien echtes SQL gegen PGlite aus, bei insgesamt 958 Tests. Sie decken Verhaltensweisen ab, die ein Fake-Store nicht abbilden kann:",
        {
          "items": [
            "das Upsert mit optimistischer Nebenläufigkeit: Speichern mit aktueller Revision gelingt, veraltete Revision und Null-Revision an einem bestehenden Tag werden abgelehnt",
            "Transaktionen, die nichts zurücklassen dürfen, einschließlich eines erzwungenen Ledger-Fehlers, der den Lagerbestand unberührt lässt",
            "ein Löschen von Lieferungen, das als eine Transaktion läuft",
            "Einstellungen, die innerhalb einer einzigen Anweisung mit jsonb `||` zusammengeführt werden",
            "Regeln für Anfragenummerierung und Wiederverwendung, aus einer einzigen Falltabelle gegen beide Stores ausgeführt",
            "Abfrageänderungen für mehr Geschwindigkeit, die nachweislich genau das zurückgeben, was sie vorher zurückgaben",
            "ein Erhaltungstest für die gesamte Datenbank bei einer Schemaänderung",
          ],
        },
        "Der letzte baut eine Datenbank in Produktionsform auf, füllt jede Tabelle, wendet eine Änderung sowohl über die manuell ausgeführte Migration als auch über den eigenen Cold Start der Anwendung an und prüft, dass danach jeder bestehende Wert identisch ist.",
      ],
    },
    {
      "heading": "In CI ohne Datenbank ausführen",
      "body": [
        "Da PGlite eine npm-Dependency ist, braucht der GitHub-Actions-Workflow keinen Service-Container. Er führt bei jedem Push `npm ci`, Typecheck, Lint, die Tests, einen Produktions-Build und `npm audit --audit-level=high` aus, und sein Header sagt es klar: Es wird keine Datenbank benötigt; die Postgres-gestützten Tests laufen auf PGlite, im Prozess.",
        "Die PostgreSQL-Tests werden übersprungen statt fehlzuschlagen, wenn PGlite nicht importiert werden kann. Das begann als praktische Entscheidung (PGlite war zunächst installiert worden, ohne in `package.json` gespeichert zu werden), und es bedeutet weiterhin, dass ein Rechner ohne PGlite den Rest der Suite ausführt. Inzwischen ist es eine deklarierte Dev-Dependency, sodass CI sie immer ausführt.",
        {
          "label": "Grenzen",
          "text": "PGlite ist PostgreSQL mit einer einzigen Verbindung in WebAssembly. Es ist die echte Engine und echtes SQL, aber nicht Supavisor. Pooler-Verhalten, Verbindungslimits und Startparameter wie statement_timeout müssen daher weiterhin auf einem echten Deployment geprüft werden.",
        },
        "Das Projekt ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben. Die Nebenläufigkeitssicherung, die diese Tests schützen, erklärt [Optimistische Nebenläufigkeit für ein Postgres-Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
