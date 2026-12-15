// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Testen ohne kostenpflichtige APIs oder Hardware, und wo Fakes logen",
  "description": "Fake-LLM-Provider, ein simulierter Etikettendrucker und ein In-Process-Postgres halten meine Testsuites kostenlos und offline. Was jeder bewies und wo drei Fakes versagten.",
  "tags": [
    "Testing",
    "Test Doubles",
    "PGlite",
    "LLM",
    "Web Bluetooth",
    "Supabase",
  ],
  "seoTitle": "Fakes für LLMs, Drucker und Datenbanken: ihre Grenzen",
  "sections": [
    {
      "heading": "Die Einschränkung: keine API-Rechnung, keine Hardware auf dem Schreibtisch",
      "body": [
        "Mehrere meiner Projekte hängen von Dingen ab, die eine Testsuite nicht anfassen sollte. ResearchForge ruft zwei kostenpflichtige LLM-Provider auf. Die RPOMS Print Engine steuert einen NIIMBOT-Etikettendrucker über Bluetooth. RPOMS AI speichert alles in PostgreSQL. SpenDrop sichert in Supabase. Bei jedem Testlauf das Echte zu verwenden würde Geld kosten, einen Drucker in Bluetooth-Reichweite erfordern oder eine Live-Datenbank, die ich beschädigen könnte.",
        "Deshalb hat jedes Projekt Fakes. Dieser Artikel richtet sich an Entwickler, die dieselbe Art von Test Double bauen. Er beschreibt, was jedes davon ist, was es tatsächlich bewiesen hat und, nützlicher, an welchen konkreten Stellen ich trotz grüner Suite falsch lag.",
      ],
    },
    {
      "heading": "Fake-LLM-Provider, die auf Kommando scheitern",
      "body": [
        "ResearchForge läuft mit zwei LLM-Providern. Der Eigentümer wählt einen als primär, der andere wird zum Fallback. Die Regeln, die das sicher machen, lassen sich leicht subtil falsch umsetzen: nur bei wiederholbaren Fehlern auf den Fallback wechseln, höchstens einmal pro Analyse wechseln und danach dabei bleiben, und den Provider speichern, der das Ergebnis tatsächlich erzeugt hat, nicht den konfigurierten. Die letzte Regel ist eine Frage akademischer Redlichkeit: Eine gespeicherte Analyse, die einem Modell zugeschrieben wird, obwohl ein anderes sie geschrieben hat, ist ein gefälschter Herkunftsnachweis.",
        "Die Router-Tests verwenden kein Netzwerk und keine API-Keys. Beide Provider sind Fakes:",
        {
          "caption": "Aus tests/test_router.py von ResearchForge, Type Hints entfernt.",
        },
        "Weil der Fake genau die Fehlerklasse, die der Router einordnen muss (ein Rate Limit, ein Fehler bei den Anmeldedaten, eine fehlerhafte Antwort), beliebig oft werfen kann, ist jeder Zweig der Fallback-Logik auf Abruf erreichbar. Bei einem echten Provider ließen sich die meisten dieser Zweige gar nicht gezielt auslösen. Diese Art von Fake funktioniert gut: Getestet wird meine Routing-Logik, und der Fake muss nur eine getreue Quelle der Eingaben sein, die diese Logik sieht.",
      ],
    },
    {
      "heading": "Ein simulierter Drucker, der jede Seite nachbaut",
      "body": [
        "Der simulierte Drucker der Print Engine geht viel weiter. `FakeB1Pro` implementiert dieselbe Bluetooth-Transport-Schnittstelle wie die echte Verbindung und spricht das Druckerprotokoll so, wie das Projekt es dokumentiert. Er parst jeden Frame, den die Engine sendet, und baut jede Seite zu einer Bitmap nach, sodass ein Test vergleichen kann, was gedruckt und was gerendert wurde. Über Optionen kann ein Test ihn gezielt fehlerhaft verhalten lassen: direkt nach dem Ende einer Seite einen Fehler melden, seinen Zähler gedruckter Seiten nie erhöhen oder nach einer Seite die Verbindung abbrechen.",
        "Damit prüft die Suite Identifikation, Ablehnung des falschen Modells, exakte Bytes, Fehlercodes, Ausschalten und Wiederverbinden, jeweils eine Transaktion zur Zeit, Wiederverwendung der Verbindung über fünf Etiketten mit einem Verbindungsaufbau, mehrseitige Jobs und Retry-Flags. Eine Fake-Uhr testet den Mindestabstand zwischen Schreibvorgängen, ohne auf echte Zeit zu warten. Die Integrationstests des Backends verwenden im selben Sinne einen In-Memory-Store und einen Fake-Google-Identity-Provider.",
        "Die eigenen Testnotizen des Projekts nennen die Grenze in einer Zeile: Der simulierte Drucker beweist, dass unsere Seite konsistent ist; nur echte Hardware beweist, dass der Drucker zustimmt. Das ist die erste Stelle, an der ein Fake nicht helfen kann. Die Engine wurde einmal am echten Drucker verifiziert: Verbindung, Identifikation und ein Router-Etikett mit jeder Bestätigung. Läufe mit 10, 25, 50 und 100 Etiketten laufen vollständig gegen den Simulator; am physischen Drucker sind sie der nächste Validierungsschritt, kein Ergebnis. Die [Print-Engine-Fallstudie](/work/rpoms-print-engine/case-study) hält es genau so fest.",
      ],
    },
    {
      "heading": "Eine echte Postgres-Engine statt einer Fake-Datenbank",
      "body": [
        "Bei der Datenbank war es besser, mit dem Faken aufzuhören. Die Integrationstests von RPOMS AI starten PGlite, eine PostgreSQL-Engine, die so kompiliert ist, dass sie im Prozess läuft, stellen sie auf einem lokalen Socket bereit und richten die normale `DATABASE_URL` der Anwendung darauf. Die Tests laufen dann über denselben postgres.js-Treiber und dieselben Migrationen wie die Produktion.",
        {
          "caption": "Vereinfacht aus src/lib/db/db.test.ts von RPOMS AI.",
        },
        "Das fängt ab, was ein In-Memory-Mock nicht kann: eine Migration, die sich nicht anwenden lässt, einen Constraint, der eine Zeile ablehnt, SQL, das ein echter Parser zurückweist, und Typverhalten an der Treibergrenze. Eine vollständige Anleitung zur Technik steht in [Postgres in Vitest mit PGlite und postgres.js testen](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Wo die Fakes logen",
      "body": [
        "Die zweite Stelle, an der mich ein Fake im Stich ließ, beschäftigt mich am meisten. Die Ownership-Tests von ResearchForge bildeten Row Level Security mit einem Stub nach. Jeder Test bestand. In Produktion verband sich das Backend mit einem privilegierten Key, der RLS umgeht, sodass jede Policy korrekt war und keine durchgesetzt wurde. Der Stub bildete ab, was ich über die Datenbank glaubte, und genau das war falsch. Erst Live-Skripte, ausgeführt als zwei verschiedene Personen gegen das deployte System, zeigten es. Die vollständige Darstellung steht in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert), und wie ein HTTP-Mock das Verhalten von PostgREST verbirgt, in [PostgREST aus Python aufrufen: was Mocks übersehen](/blog/calling-postgrest-from-python-what-mocks-miss).",
        "Die dritte ist das optionale Cloud-Backup von SpenDrop. Seine Anmeldung, sein Upload und seine Row-Level-Security-Policies wurden gegen einen simulierten Server getestet. Gegen ein Live-Supabase-Projekt liefen sie noch nicht, und der Projektstatus sagt das genau so. Bis das geschieht, lautet die ehrliche Aussage, dass sich der Client gegenüber meinem Modell des Servers korrekt verhält.",
        {
          "head": [
            "Fake",
            "Beweist",
            "Beweist nicht",
          ],
          "rows": [
            [
              "Fake-LLM-Provider",
              "Routing-, Fallback- und Herkunftslogik",
              "Dass echte Provider die Fehler liefern, die die Fakes nachahmen",
            ],
            [
              "Simulierter B1 Pro",
              "Die Protokollbehandlung der Engine ist konsistent",
              "Dass der physische Drucker zustimmt, auch bei hohen Stückzahlen",
            ],
            [
              "PGlite",
              "Migrationen, SQL und Treiberverhalten auf einer echten Engine",
              "Verhalten der gehosteten Plattform wie Rollen, Keys und RLS-Kontext",
            ],
            [
              "RLS-Stub",
              "Nichts über die Datenbank",
              "Irgendetwas über Isolation in Produktion",
            ],
            [
              "Simulierter Backup-Server",
              "Ablauf der Client-Anfragen",
              "Live-Supabase-Policies",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Regeln, die ich jetzt anwende",
      "body": [
        "Ein Fake ist sicher, wenn er Eingaben für Logik ersetzt, die mir gehört, wie die LLM-Fakes. Er ist riskant, wenn er eine Sicherheits- oder Korrektheitsgarantie ersetzt, die jemand anderem gehört, wie der RLS-Stub. Für die riskante Art bevorzuge ich die echte Engine im Prozess, wo es sie gibt, wie bei PGlite. Andernfalls schreibe ich auf, welche Aussagen der Fake stützen kann und welche nicht, und halte diese Grenze in der Statustabelle des Projekts fest statt in meinem Kopf.",
        "Die zweite Regel betrifft die Formulierung. \"Getestet\" ohne Zusatz verleitet den Leser, echte Bedingungen anzunehmen. \"Gegen den simulierten Drucker getestet\" oder \"gegen einen simulierten Server getestet\" kostet drei Wörter und hält die Aussage wahr.",
      ],
    },
  ],
};
