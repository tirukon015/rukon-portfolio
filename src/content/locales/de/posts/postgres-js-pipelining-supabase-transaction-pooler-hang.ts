// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Seiten, die 300 Sekunden hingen: postgres.js-Pipelining hinter dem Transaction Pooler von Supabase",
  "description": "Postmortem aus dem Router-Retest- & Distributionssystem: warum Next.js-Seiten auf Vercel hingen, wie postgres.js-Pipelining über Supabases Transaction Pooler das auslöste und welche drei Grenzen jetzt greifen.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Supabase",
    "Supavisor",
    "Vercel",
    "Next.js",
    "Incident-Postmortem",
  ],
  "seoTitle": "postgres.js-Pipelining hängt hinter Supabases Transaction Pooler",
  "sections": [
    {
      "heading": "Was ist passiert?",
      "body": [
        "Das [Router-Retest- & Distributionssystem](/work/router-retest-distribution) ist eine Next.js-Anwendung auf Vercel, die über postgres.js mit ihrer eigenen PostgreSQL-Datenbank bei Supabase spricht. Wenige Minuten nach dem ersten Login in Produktion zeigte das Dashboard seine Lade-Skeletons und wurde nie fertig.",
        "Das Request-Log der folgenden zwei Minuten enthielt sieben Requests, die mit \"Task timed out after 300 seconds\" endeten: drei Dashboard-Aufrufe, zwei Distributionsseiten, die Kontoseite und zwei Requests an die Login-Seite selbst. In derselben Minute antworteten andere Requests an dieselben Seiten in deutlich unter einer Sekunde mit 200, und der Health-Endpoint, der eine echte Abfrage ausführt, antwortete weiterhin in 4 ms.",
        {
          "label": "Die kurze Antwort",
          "text": "postgres.js schickt Abfragen standardmäßig per Pipelining über eine belegte Verbindung, und der Transaction-Mode-Pooler von Supabase unterstützt kein Pipelining. Eine Verbindung mit Pipelining konnte auf eine Nachricht warten, die nie kam; postgres.js hat kein Query-Timeout, also wartete jeder Request, der diese Verbindung bekam, bis Vercel die Funktion nach 300 Sekunden beendete.",
        },
      ],
    },
    {
      "heading": "Was wurde zuerst ausgeschlossen?",
      "body": [
        "Jede naheliegende Erklärung wurde anhand von Belegen geprüft, bevor sie verworfen wurde:",
        {
          "head": [
            "Hypothese",
            "Belege dagegen",
          ],
          "rows": [
            [
              "Langsame oder nicht indizierte Abfragen",
              "Die Datenbank enthielt einen Benutzer und keine operativen Zeilen; dieselben Seiten antworteten in derselben Minute in unter einer Sekunde.",
            ],
            [
              "Fehlende Datenbankberechtigungen",
              "Nirgends ein Berechtigungsfehler; die Anwendungsrolle lieferte jede Seite aus.",
            ],
            [
              "Eine Transaktion, die sich eine zweite Pool-Verbindung leiht",
              "Jeder Transaktions-Callback nutzte sein eigenes Transaktions-Handle; 24 gleichzeitige authentifizierte Seitenaufrufe gegen einen Pool mit 5 Verbindungen auf einfachem lokalem PostgreSQL lieferten alle 200.",
            ],
            [
              "Abweichende Region oder Umgebung",
              "Jede Funktion lief in der Region der Datenbank mit demselben Connection-String.",
            ],
            [
              "Eine Schleife oder ein Fehler im Client",
              "Keine Konsolenfehler; der serverseitig gerenderte Stream wurde einfach nie fertig.",
            ],
          ],
          "caption": "Hypothesen, die vor dem Finden der Ursache ausgeschlossen wurden.",
        },
      ],
    },
    {
      "heading": "Warum scheitert Pipelining hinter einem Transaction Pooler?",
      "body": [
        "Das Dashboard setzt sechs Abfragen parallel ab, seine Übersicht neun weitere und das Layout zwei. Bei einem Pool von fünf Verbindungen landete der Überschuss in der Warteschlange von postgres.js, und postgres.js schickt wartende Abfragen per Pipelining über Verbindungen, die noch belegt sind, standardmäßig bis zu 100 pro Verbindung. Eine Instanz renderte während des Prefetch nach dem Login 24 Seiten in einer einzigen Sekunde, alle über einen Pool mit fünf Verbindungen.",
        "Der Transaction-Mode-Pooler von Supabase (Supavisor, Port 6543) überlässt einem Client eine Serververbindung nur für die Dauer einer Transaktion, und Supabases eigene Dokumentation zu postgres.js warnt, dass Pipelining zusammen mit dem Transaction Mode Abfragen hängen lassen oder falsch zugeordnete Zeilen liefern kann. Sie weist auch darauf hin, dass es keinen funktionierenden Schalter gibt, um Pipelining abzuschalten: `max_pipeline: 0` macht Transaktionen kaputt.",
        "Das Datenbank-Log bestätigte den festgefahrenen Zustand. Genau 300 Sekunden nach Beginn eines hängenden Seiten-Requests protokollierte PostgreSQL ein unerwartetes Dateiende auf einer Client-Verbindung mit offener Transaktion: der Moment, in dem Vercel die Funktion beendete und ihr Socket geschlossen wurde.",
        {
          "steps": [
            "Prefetch-Burst: viele parallele Abfragen auf einer Instanz",
            "postgres.js schickt wartende Abfragen per Pipelining über belegte Verbindungen",
            "Der Transaction Pooler bringt die Pipeline-Nachrichten durcheinander",
            "Ein Backend wartet auf eine Nachricht, die nie kommt",
            "Kein Query-Timeout: Jeder Request auf dieser Verbindung wartet 300 s",
          ],
          "caption": "Wie aus einer festgefahrenen Verbindung sieben abgelaufene Requests wurden.",
        },
      ],
    },
    {
      "heading": "Wie wurde die Ursache bestätigt statt nur angenommen?",
      "body": [
        "Ein kontrollierter Test in Produktion nach dem Aufwärmen einer Instanz: 30 gleichzeitige Health-Requests, jeder ein einzelnes `select 1`. Achtundzwanzig antworteten in unter einer halben Sekunde, einer brauchte 3,9 Sekunden und einer 14,1 Sekunden, auf der Instanz, die drei Requests gleichzeitig bediente. Eine triviale Abfrage blieb nur hängen, wenn sich Abfragen im gemeinsamen Pool stauten, also auf dem Pipelining-Pfad. Sequenzielle Requests, Requests nach zehn Minuten Leerlauf (sechs Proben, 0,16 bis 0,44 Sekunden) und dieselbe Last gegen einfaches lokales PostgreSQL blieben nie hängen.",
      ],
    },
    {
      "heading": "Was war der Fix?",
      "body": [
        "Zuerst kam die Konfigurationsänderung: Die Anwendung verbindet sich jetzt über den Session-Mode-Pooler von Supabase, bei dem jeder Client eine Serververbindung für die gesamte Lebensdauer der Verbindung besitzt, sodass Pipelining und Prepared Statements funktionieren. Der Session Mode begrenzt gleichzeitige Clients auf die Pool-Größe der Compute-Stufe der Datenbank, hier 15, daher wurde der Pool pro Instanz auf drei reduziert. Das lässt Platz für fünf Instanzen, mehr als die etwa drei, die bei 30 gleichzeitigen Requests beobachtet wurden.",
        "Die Codeänderung stellt sicher, dass kein künftiger Fehler dieser Art bis zum Plattformlimit warten kann:",
        {
          "items": [
            "Ein Watchdog lässt jede abgewartete Abfrage gegen ein Timeout laufen (standardmäßig 15 Sekunden, 30 für eine Transaktion). Bei einem Timeout schlägt der Request mit einem klaren `DB_TIMEOUT`-Fehler und einer Seite \"Bitte versuchen Sie es erneut\" fehl, statt eines endlosen Skeletons.",
            "Dasselbe Timeout erneuert den Pool: Der gemeinsame Pool wird verworfen, im Hintergrund geschlossen, und der nächste Request öffnet frische Verbindungen, sodass eine tote Verbindung nie wieder ausgegeben wird. Es wird kein Cancel-Request gesendet, weil postgres.js das Abbrechen als unzuverlässig dokumentiert und der Pool ohnehin ersetzt wird.",
            "Verbindungslebenszyklus auf Vercel: ein Idle-Timeout von 10 Sekunden und eine maximale Lebensdauer von 10 Minuten, und nachdem eine Abfrage abgeschlossen ist, wird die Instanz mit `after()` von Next.js am Leben gehalten, bis die Idle-Verbindungen geschlossen sind. Ein Pool-Socket, der offen bleibt, während eine Fluid-Compute-Instanz pausiert ist, ist beim Fortsetzen tot; das erledigt Vercels `attachDatabasePool` für `pg`, das postgres.js nicht unterstützt.",
            "Ein Plattform-Backstop: `maxDuration = 60` auf jeder Seite und jedem Route Handler, sodass nichts 300 Sekunden laufen kann, selbst wenn der Watchdog einen Fall übersieht.",
          ],
        },
        "Es waren keine Änderungen an Schema, Berechtigungen, Row Level Security oder Daten nötig.",
      ],
    },
    {
      "heading": "Wie ist der Watchdog in postgres.js umgesetzt?",
      "body": [
        "Abfragen in postgres.js sind lazy: Nichts läuft, bevor die Abfrage abgewartet wird, und Abfragefragmente werden nie für sich abgewartet. Der Watchdog umhüllt die `sql`-Funktion mit einem `Proxy`, ersetzt `then` bei jeder zurückgegebenen Abfrage und startet den Timer erst, wenn die Abfrage tatsächlich abgewartet wird. So laufen Fragmente und Helfer wie `sql.json` unverändert durch, und echte Datenbankfehler kommen unverändert an.",
        {
          "caption": "Der Kern des Watchdogs: ein Timer, der immer aufgeräumt wird, und eine Pool-Erneuerung bei Ablauf.",
        },
        "Den Timer in `finally` aufzuräumen ist wichtig: Ein Timeout, das nie aufgeräumt wird, hält die Event Loop beschäftigt, nachdem die Abfrage längst geantwortet hat. Ein eigener Artikel behandelt, [was ein `Promise.race`-Timeout nicht leistet](/blog/promise-race-timeout-leaks-postgres-connections): Es beendet das Warten, nicht die Abfrage. Deshalb wird der Pool erneuert statt weiterverwendet.",
      ],
    },
    {
      "heading": "Wie wurde der Fix verifiziert?",
      "body": [
        "Ein neuer Integrationstest läuft gegen ein echtes eingebettetes PostgreSQL: Schnelle Abfragen, Fragmente und Helfer verhalten sich wie zuvor, `pg_sleep(2)` mit kurzem Timeout schlägt in unter 1,5 Sekunden mit `DB_TIMEOUT` fehl, Transaktionen sind begrenzt, und echte Fehler kommen unverändert durch. Die vollständige Suite mit 163 Tests lief zusammen mit Lint, Typecheck und einem Production-Build erfolgreich durch.",
        "In Produktion nach dem Deployment waren zehn gleichzeitige Health-Requests alle erfolgreich, mit einer Datenbanklatenz zwischen 88 und 134 ms, geschützte Seiten leiteten sofort auf die Login-Seite um, und kein Request auf irgendeiner Route erreichte das 300-Sekunden-Timeout.",
      ],
    },
    {
      "heading": "Was sollten Sie prüfen, wenn Sie postgres.js mit Supabase nutzen?",
      "body": [
        {
          "items": [
            "Welchen Pooler-Modus der Connection-String verwendet. Transaction Mode (Port 6543) und postgres.js-Pipelining vertragen sich nicht; Session Mode (Port 5432) oder eine direkte Verbindung schon.",
            "Ob jedes Warten auf die Datenbank begrenzt ist. postgres.js hat `connect_timeout`, aber kein Query-Timeout, sodass eine hängende Abfrage so lange wartet, wie der Host es zulässt.",
            "Ob eine Verbindung nach einem Timeout wieder ausgegeben werden kann. Das Warten zu beenden reicht nicht, wenn derselbe Socket im Pool bleibt.",
            "Wo das Maximum der Plattform liegt und ob ein niedrigeres `maxDuration` aus einem unsichtbaren fünfminütigen Hänger einen sichtbaren Fehler nach einer Minute machen würde.",
          ],
        },
        "Der verwandte RPOMS-Vorfall, bei dem demselben Pooler während eines Schichtwechsels die Verbindungen ausgingen, ist in [Connection-Pool-Erschöpfung bei Serverless-Last](/blog/supabase-connection-pool-exhaustion-supavisor-production) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt Router-Retest & Distribution",
    },
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
