// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Express-5-API mit Postgres, aber ohne Datenbankserver: PGlite, JWT und Sicherheitstests",
  "description": "Das Backend von DriveKeep betreibt PostgreSQL im Prozess mit PGlite, signiert HS256-Tokens und hat 17 Sicherheitschecks. Was es gut macht und was sich zuerst ändern muss.",
  "tags": [
    "Express 5",
    "PGlite",
    "PostgreSQL",
    "JWT",
    "API-Sicherheit",
    "Node.js",
    "Testen",
  ],
  "seoTitle": "Express-5- und PGlite-API mit JWT und Sicherheitstests",
  "sections": [
    {
      "heading": "Ein Backend, das keinen Datenbankserver braucht",
      "body": [
        "[DriveKeep](/work/drivekeep), mein Tank- und Wartungsprotokoll, ist ein Repository mit drei Teilen: einer iOS-App, einer Next.js-Web-App und einer eigenständigen Backend-API. Das Backend ist der Teil, den noch keine der beiden Apps nutzt. Es wurde gebaut, um die gemeinsame API beider Clients zu werden, und es ist für sich vollständig und getestet. Das macht es zu einem guten Kandidaten für eine ehrliche Beschreibung: wie eine Express-5-API auf PGlite aussieht, was ihre Sicherheitstests abdecken und was sich laut sorgfältiger Lektüre des Codes ändern muss, bevor sie auch nur in die Nähe eines Clients kommt.",
        "Dieser Artikel richtet sich an Node.js-Entwickler, die echtes PostgreSQL-Verhalten in einer kleinen API oder ihren Tests wollen, ohne einen Datenbankserver zu betreiben.",
      ],
    },
    {
      "heading": "PGlite: PostgreSQL im selben Prozess",
      "body": [
        "PGlite ist nach WebAssembly kompiliertes PostgreSQL, das innerhalb des Node.js-Prozesses läuft. Gibt man ihm einen Ordner, persistiert es dort; legt man es ohne Ordner an, liegt es im Arbeitsspeicher. Das Backend kapselt es in einem winzigen Client mit den zwei Methoden, die die Routen brauchen:",
        {
          "caption": "Vereinfacht aus backend/src/db/client.ts.",
        },
        "Weil es echtes PostgreSQL ist, nutzt das Schema echte Features: UUID-Schlüssel, `timestamptz`, Constraints, eine `users`-Tabelle, der jeder Datensatz gehört, ein Audit-Log und Tombstones für Löschungen beim Sync. Für einen späteren Umzug auf ein gehostetes PostgreSQL muss nichts umgeschrieben werden; nur der Client ändert sich. Ein verwandter Artikel zeigt dieselbe Idee für Tests in einem anderen Projekt: [Postgres in Vitest mit PGlite testen](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Migrationen mit einem Prüfsummen-Ledger",
      "body": [
        "Schemaänderungen sind schlichte SQL-Dateien, `001_initial_schema`, `002_receipt_attachments` und `003_audit_and_sync_tombstones`, die ein kleiner Runner der Reihe nach anwendet. Er hält jede angewendete Datei in einer Tabelle `_schema_migrations` fest, zusammen mit einer SHA-256-Prüfsumme ihres Inhalts, wendet jede neue Datei zusammen mit ihrer Ledger-Zeile in einer Transaktion an und rollt bei einem Fehler zurück. Wurde eine bereits angewendete Datei nachträglich bearbeitet, weichen die Prüfsummen ab, und der Runner warnt.",
        "Skripte für Backup, Wiederherstellung und Backup-Verifikation liegen daneben, mit einem Runbook in der Backend-Dokumentation. Sie gehen über den Rahmen dieses Artikels hinaus.",
      ],
    },
    {
      "heading": "HS256-JWTs in rund achtzig Zeilen",
      "body": [
        "Die Authentifizierung ist ein handgeschriebenes HS256-JWT-Modul auf Basis von Nodes `crypto`. Beim Signieren werden Header und Payload aufgebaut, `iat` und `exp` ergänzt und mit HMAC-SHA256 signiert. Die Verifikation berechnet die Signatur über den empfangenen Header und Payload neu und vergleicht sie in konstanter Zeit:",
        {
          "caption": "Aus backend/src/auth/jwt.ts.",
        },
        "Eine Eigenschaft verdient Erwähnung. Der Verifier liest den Header des Tokens nie und vertraut daher nie dessen `alg`. Die klassischen JWT-Angriffe, `alg: none` oder ein Algorithmuswechsel, haben keinen Ansatzpunkt: Jedes Token wird mit HMAC-SHA256 und dem Secret des Servers geprüft, egal was es behauptet. Die Middleware verlangt `Authorization: Bearer <token>`, gibt andernfalls ein strukturiertes 401 mit dem Code `UNAUTHORIZED` zurück und hängt das `sub` des Tokens als Nutzer-ID an den Request. Jede Abfrage ist dann auf diese ID beschränkt.",
      ],
    },
    {
      "heading": "Was die Sicherheitssuite prüft",
      "body": [
        "Die API wird getestet, indem die echte Express-App auf einem kurzlebigen HTTP-Server gestartet wird und echte Requests erhält. Die Sicherheitssuite hat 17 Checks in acht Szenarien:",
        {
          "head": [
            "Szenario",
            "Erwartetes Ergebnis",
          ],
          "rows": [
            [
              "Kein Authorization-Header",
              "401, Code UNAUTHORIZED",
            ],
            [
              "Token mit gefälschter Signatur",
              "401, \"Invalid signature\"",
            ],
            [
              "Token, das vor 100 Sekunden abgelaufen ist",
              "401, eine Ablaufmeldung",
            ],
            [
              "Nutzer B liest, ändert oder löscht das Fahrzeug von Nutzer A",
              "jedes Mal 404",
            ],
            [
              "SQL-Injection in einem Pfadparameter",
              "400 vom UUID-Validator",
            ],
            [
              "SQL-Injection in einem JSON-Body",
              "201, als wörtlicher Name gespeichert; die Tabelle existiert noch",
            ],
            [
              "Fehlerhafter JSON-Body",
              "ein Fehler-Envelope, kein Absturz",
            ],
            [
              "Bezeichner, der keine UUID ist",
              "400 mit Erklärung des UUID-Formats",
            ],
          ],
        },
        "Zugriff über Nutzergrenzen hinweg liefert 404, nicht 403, sodass ein Aufrufer nicht einmal erfährt, dass der Datensatz eines anderen Nutzers existiert. Der vollständige Lauf umfasst 12 Datenbank-Checks, 35 API-Checks und diese 17: 64 von 64 auf dem neuesten Commit. Dieselbe Disziplin, angewendet auf jede Route einer Next.js-App, zeigt [Testen, dass jede Next.js-API-Route ohne Session ablehnt](/blog/testing-every-nextjs-api-route-refuses-without-session).",
      ],
    },
    {
      "heading": "Was sich ändern muss, bevor ein Client es nutzt",
      "body": [
        "Eine genaue Lektüre des Codes fördert Dinge zutage, die die Tests nicht abdecken, und sie sind der Grund, warum das Backend als gebaut, nicht als bereit beschrieben wird:",
        {
          "items": [
            "Ein Entwicklungs-Endpoint, `POST /api/v1/auth/dev-token`, stellt für jede Nutzer-ID im Request-Body ein 30-Tage-Token aus, ohne Authentifizierung und ohne Prüfung, ob der Server im Entwicklungsmodus läuft. Auf einem erreichbaren Server könnte damit jeder als jeder handeln. Er muss entfernt oder an die Umgebung gekoppelt werden.",
            "Das JWT-Secret fällt auf einen eingebauten Entwicklungswert zurück, wenn `JWT_SECRET` nicht gesetzt ist. In Produktion sollte der Start stattdessen verweigert werden.",
            "Der Verifier lehnt ein abgelaufenes Token nur ab, wenn es einen `exp`-Claim hat. Tokens, die dieser Server signiert, haben immer einen, aber ein fehlendes `exp` sollte zur Ablehnung führen.",
            "Der Test für fehlerhaftes JSON akzeptiert entweder 400 oder 500. Ein Body, der sich nicht parsen lässt, ist ein Client-Fehler und sollte auf 400 festgelegt werden.",
            "Die API- und Sicherheitssuiten erwarten eine bereits migrierte und mit Seed-Daten befüllte Datenbank. Auf einem frischen Checkout besteht `npm test` die Datenbanksuite und schlägt dann mit `relation \"users\" does not exist` fehl; 64 von 64 besteht es erst nach `npm run migrate` und `npm run seed`. Die Lösung ist, dass die Suite ihre eigene In-Memory-Datenbank anlegt, was PGlite einfach macht.",
          ],
        },
        "Unabhängig davon meldet ESLint über das gesamte Repository 30 Fehler in den CommonJS-Skripten des Backends, weil die Root-Konfiguration sie nicht ausschließt; der Web-Quellcode ist frei von Lint-Fehlern.",
        {
          "label": "Status",
          "text": "Das Backend ist mit keiner der beiden Apps verbunden und nicht deployt. Die iOS-App synchronisiert mit Supabase, die Web-App (live auf Vercel, ohne Anmeldung) nutzt ihre eigene Datenbank, und beide auf ein gemeinsames Backend umzustellen steht auf der Roadmap. Wie Löschungen beim Sync im Backend funktionieren, behandelt der Artikel über Tombstones.",
        },
      ],
    },
  ],
};
