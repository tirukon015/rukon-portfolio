// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Zwei Arten, wie ich Supabase Row Level Security nutze: Deny-All hinter einem Server oder Policies pro Eigentümer",
  "description": "In fünf Projekten erfüllt RLS eine von zwei Aufgaben: die Data API schließen, während ein vertrauenswürdiger Server arbeitet, oder Postgres die Zeilen-Eigentümerschaft durchsetzen lassen.",
  "tags": [
    "Supabase",
    "Row Level Security",
    "PostgreSQL",
    "Sicherheit",
    "Next.js",
    "FastAPI",
  ],
  "seoTitle": "Supabase RLS: Deny-All oder Policies pro Nutzer",
  "sections": [
    {
      "heading": "Warum RLS wichtig ist, auch wenn kein Browser mit Ihrer Datenbank spricht",
      "body": [
        "Supabase veröffentlicht das Schema `public` über seine Data API. Eine Tabelle dort ohne Row Level Security kann jeder lesen und beschreiben, der den öffentlichen Anon-Key des Projekts hat, und dieser Key ist dafür gedacht, öffentlich zu sein. Deshalb braucht jede Tabelle aktiviertes RLS, ob Ihre App die Data API jemals nutzt oder nicht. Was sich unterscheidet, ist, wofür RLS da ist.",
        "In den Projekten, die ich auf Supabase gebaut habe, erfüllt es eine von zwei Aufgaben. Entweder schließt es die Data API vollständig, und ein vertrauenswürdiger Server übernimmt alles Lesen und Schreiben, oder es ist der Mechanismus, der entscheidet, welche Zeilen welchem angemeldeten Nutzer gehören. Dieser Artikel vergleicht beide anhand der tatsächlichen Migrationen, für Entwickler, die entscheiden, welche Variante ihre App braucht.",
      ],
    },
    {
      "heading": "Muster A: RLS an, keine Policies, ein Server macht alles",
      "body": [
        "rukon-link, meine Link-Seite mit Kontaktanfragen und einem Admin-Dashboard, ist das deutlichste Beispiel. Seine Migration nennt das Modell gleich oben: RLS auf jeder Tabelle aktiviert, ohne Policies, und alle Privilegien für `anon` und `authenticated` entzogen. Browser können diese Tabellen überhaupt nicht lesen oder beschreiben. Der Next.js-Server validiert jede Anfrage und verwendet dann den Service-Role-Key.",
        {
          "caption": "Aus der rukon-link-Migration, gekürzt.",
        },
        "Zusätzlich zum Aktivieren von RLS die Privilegien zu entziehen ist doppelte Absicherung: Selbst eine später versehentlich hinzugefügte Policy fände kein Tabellenprivileg, auf das sie wirken könnte. Die Datenbankfunktionen werden genauso behandelt und sind nur für `service_role` aufrufbar. Auf Anwendungsseite liegt der Service-Role-Client in einem Modul, das `server-only` importiert, sodass ein Build fehlschlägt, falls eine Client-Komponente es jemals importiert.",
        "RPOMS AI macht dasselbe auf andere Weise. Die App verbindet sich über einen Connection-String direkt als Tabelleneigentümer mit Postgres, was RLS nicht einschränkt. Die Data API nutzt sie nie. Deshalb durchläuft eine Migration jede Tabelle in `public` und aktiviert RLS ohne Policies, womit der API-Weg geschlossen wird, ohne die Anwendung zu beeinträchtigen. Ihr Kommentar sagt genau das: Eine Tabelle ohne RLS ist für jeden mit dem Anon-Key lesbar und beschreibbar, und diese App nutzt diese API nie.",
        "Muster A passt, wenn keine nutzerbezogenen Daten in den Händen des Browsers liegen: eine öffentliche Seite mit Admin-Bereich, ein internes Tool, dessen Server die Personen selbst authentifiziert, oder alles, bei dem der Server der einzige Client ist. Seine Schwäche: Die Isolation zwischen Nutzern, falls es Nutzer gibt, liegt vollständig im Anwendungscode.",
      ],
    },
    {
      "heading": "Muster B: Policies pro Eigentümer, mit dem eigenen Token des Nutzers",
      "body": [
        "ResearchForge, ein KI-Assistent für Forschungsarbeiten mit privaten Bibliotheken, brauchte das Gegenteil. Jedes Paper, jede Analyse und jedes Review gehört genau einem Konto, und \"daran denken, nach Eigentümer zu filtern\" ist keine Garantie. Deshalb wanderte die Regel in die Datenbank:",
        {
          "caption": "Aus den Migrationen von ResearchForge. Dieselbe Policy-Form gilt für Analysen und Literaturreviews.",
        },
        "`USING` entscheidet, welche Zeilen eine Abfrage sehen kann; `WITH CHECK` verhindert, dass jemand eine Zeile schreibt, die ihm nicht gehören würde. Entscheidend dafür, dass es funktioniert, ist, welche Anmeldedaten das Backend verwendet. Das FastAPI-Backend ruft PostgREST mit zwei Headern auf: `apikey` trägt den öffentlichen Key, der die Anfrage nur an das Projekt leitet, und `Authorization` trägt das eigene Access Token dieses Nutzers. Postgres wertet `auth.uid()` dann als diese Person aus, und ein vergessener Filter liefert nichts statt alles. Die Repository-Klasse verlangt das Token als Konstruktorargument ohne Standardwert, denn ein optionales Token würde \"kein Token\" zu einem stillen, gültigen Zustand machen.",
        "Die nativen Apps nutzen dasselbe Muster. Die iOS-Synchronisierung von DriveKeep schreibt in Tabellen, deren Policies jede Zeile auf ihren Eigentümer beschränken; sie existiert, ist aber standardmäßig ausgeschaltet. Das optionale Cloud-Backup von SpenDrop nutzt Supabase Auth, Storage und Postgres mit RLS-Policies. Bei SpenDrop möchte ich genau sein: Seine Policies wurden gegen einen simulierten Server getestet, aber noch nicht auf einem Live-Supabase-Projekt ausgeführt.",
      ],
    },
    {
      "heading": "ResearchForge nutzte beide, nacheinander",
      "body": [
        "ResearchForge ist lehrreich, weil es als Muster A begann. Seine erste Migration aktivierte RLS ohne Policy und ließ das Backend den Service-Role-Key verwenden, der RLS umgeht. So funktionierte die API, während die Datenbank für den Browser geschlossen blieb. Die Policies pro Nutzer wurden früh geschrieben, bereit für die Authentifizierung, mit einem Kommentar, warum sie in diesem Stadium harmlos waren: `auth.uid()` ist für den Service-Role-Key null, und `user_id = NULL` ist nie wahr.",
        "Beim Übergang ging es schief. Die Policies waren korrekt, aber solange das Backend noch einen Key hielt, der RLS umgeht, setzten sie nichts durch, und jeder automatisierte Test bestand, weil die Tests RLS mit einem Stub nachbildeten. Dieser Fehler und wie er gefunden wurde, steht in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert). Die Lehre für diesen Vergleich: Der Wechsel von Muster A zu Muster B ist nicht abgeschlossen, wenn die Policies existieren. Er ist abgeschlossen, wenn der Server für Nutzeranfragen nicht mehr den Key hält, der sie umgeht.",
      ],
    },
    {
      "heading": "Die Wahl zwischen beiden",
      "body": [
        {
          "head": [
            "",
            "A: Deny-All + vertrauenswürdiger Server",
            "B: Policies pro Eigentümer",
          ],
          "rows": [
            [
              "Wer mit Postgres spricht",
              "Nur der Server, als service_role oder Tabelleneigentümer",
              "Der Server (oder die App) als angemeldeter Nutzer",
            ],
            [
              "Wo die Nutzerisolation liegt",
              "Im Anwendungscode",
              "In der Datenbank",
            ],
            [
              "Policies",
              "Keine; Privilegien entzogen",
              "USING und WITH CHECK auf der Eigentümerspalte",
            ],
            [
              "Ein vergessener Filter",
              "Liefert Zeilen anderer Nutzer, falls es Nutzer gibt",
              "Liefert nichts",
            ],
            [
              "Passt für",
              "Öffentliche Seiten mit Admin-Bereich, interne Apps mit Verbindung als Eigentümer",
              "Private Daten pro Nutzer: Bibliotheken, Logs, Backups",
            ],
            [
              "Verwendet in",
              "rukon-link, RPOMS AI",
              "ResearchForge, DriveKeep-iOS-Sync, SpenDrop-Backup",
            ],
          ],
        },
        "Zwei praktische Hinweise aus dem Betrieb. Erstens: Egal welches Muster Sie wählen, aktivieren Sie RLS auf jeder Tabelle in `public`; eine Schleife über `pg_tables` in einer Migration, wie bei RPOMS AI, macht es schwer, das zu vergessen. Zweitens: Wenn sich zwei Apps ein Supabase-Projekt teilen, wie rukon-link das von DriveKeep, geben Sie jeder Tabelle und Funktion ein Präfix (dort `link_`), damit die Grenze zwischen ihnen in jeder Abfrage und jeder Policy-Liste sichtbar ist.",
        "Die Projektseiten zu [rukon-link](/work/rukon-link), [ResearchForge](/work/researchforge) und [RPOMS AI](/work/rpoms-ai) beschreiben die Systeme, zu denen diese Migrationen gehören.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu LinkNest",
    },
  ],
};
