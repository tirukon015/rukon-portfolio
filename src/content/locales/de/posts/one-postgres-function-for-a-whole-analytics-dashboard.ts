// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine SQL-Funktion für ein ganzes Analytics-Dashboard",
  "description": "Jede Zahl eines kleinen Analytics-Dashboards, Summen, lückenlose Zeitreihe und Rankings, als ein JSON-Dokument aus einer PostgreSQL-Funktion, in der Zeitzone des Eigentümers.",
  "tags": [
    "PostgreSQL",
    "SQL",
    "Supabase",
    "Analytics",
    "JSONB",
    "Zeitzonen",
  ],
  "seoTitle": "Ein ganzes Dashboard in einer Postgres-Funktion",
  "sections": [
    {
      "heading": "Das Problem: ein Dutzend Zahlen, ein Dutzend Roundtrips",
      "body": [
        "Das Admin-Dashboard von [rukon-link](/work/rukon-link), meiner QR-Linkseite, zeigt Aufrufe, Besuche, eindeutige Besucher, Linkklicks und Kontaktanfragen für einen gewählten Zeitraum, ein Traffic-Diagramm, Zahlen pro Link und Rankings nach Quelle, Gerät, Betriebssystem, Browser, Land und Stadt. Auf dem naheliegenden Weg gebaut, sind das ein Dutzend Abfragen vom Server, jede ein Roundtrip zur Datenbank. Dieser Artikel zeigt die Alternative, die ich verwendet habe: eine PostgreSQL-Funktion, `link_dashboard`, die alles berechnet und als ein einziges `jsonb`-Dokument zurückgibt. Er richtet sich an alle, die ein kleines Dashboard auf Supabase oder reinem PostgreSQL bauen.",
      ],
    },
    {
      "heading": "Die Signatur: lokale Kalenderdaten rein, ein JSON-Dokument raus",
      "body": [
        {},
        "Die Eingaben sind Kalenderdaten, inklusive, so wie die Person, die das Dashboard liest, sie versteht, plus die Zeitzone, in der sie sich befindet. „Heute“ bedeutet heute in Kuala Lumpur, nicht heute in UTC. Der Next.js-Server ermittelt den Zeitraum aus der Zeitzone des Eigentümers (heute, gestern, sieben oder dreißig Tage, dieser Monat oder ein benutzerdefinierter Zeitraum, begrenzt auf ein Jahr, damit ein Tippfehler nicht die ganze Tabelle scannen kann) und ruft die Funktion einmal über den RPC von Supabase auf.",
        "`language sql` und `stable` teilen PostgreSQL mit, dass die Funktion nur liest. `set search_path = public` legt die Namensauflösung fest, was bei jeder Funktion eine sinnvolle Gewohnheit ist, damit sie nicht über den Search Path eines Aufrufers umgeleitet werden kann.",
      ],
    },
    {
      "heading": "Lokale Daten in exakte Zeitpunkte umwandeln",
      "body": [
        "Die erste CTE wandelt die Daten in einen halboffenen Bereich von Zeitstempeln um und wählt eine Bucket-Größe:",
        {},
        "`date::timestamp at time zone p_tz` liest Mitternacht als Ortszeit in dieser Zone und gibt den exakten Zeitpunkt zurück. Das Ende ist der Beginn des Tages nach `p_to`, also lautet der Filter `created_at >= t0 and created_at < t1`, ohne Off-by-one um Mitternacht und ohne `23:59:59`. Ein einzelner Tag wird stündlich dargestellt, alles Längere täglich. Das ist dieselbe Idee, über die ich in [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day) geschrieben habe: Entscheiden Sie, in welchem Kalender eine Frage gestellt wird, bevor Sie die Abfrage schreiben.",
      ],
    },
    {
      "heading": "Eine Zeitreihe ohne fehlende Buckets",
      "body": [
        "Ein Diagramm, das nur aus vorhandenen Zeilen gebaut wird, überspringt die Stunden oder Tage ohne Traffic, und die Balken rücken zusammen, als hätte es die ruhige Phase nie gegeben. `generate_series` erzeugt jeden Bucket im Zeitraum, und die Seitenaufrufe werden per Left Join daran angehängt:",
        {
          "caption": "Aus der rukon-link-Migration. Leere Buckets kommen als null zurück.",
        },
        "Auch das Bucketing geschieht in Ortszeit: `created_at at time zone p_tz` wandelt jeden gespeicherten Zeitpunkt vor dem Abschneiden zurück in eine lokale Uhrzeit, sodass ein Ereignis um 00:30 in Kuala Lumpur auf dem richtigen Tag landet.",
      ],
    },
    {
      "heading": "Personen zählen und das Dokument aufbauen",
      "body": [
        "Ein eindeutiger Besucher ist `count(distinct coalesce(visitor_id, ip_hash))`: die zufällige ID aus dem Browserspeicher des Besuchers, sofern vorhanden, sonst der täglich gesalzene IP-Hash. Besuche sind eindeutige Session-IDs. Beides sind Näherungen, und das Dashboard tut nicht so, als wäre es anders.",
        "Das abschließende `select` setzt mit `jsonb_build_object` ein Objekt zusammen: einen Überblick mit fünf Summen, die Zeitreihe, Klicks und Kontaktanfragen pro Link mit ihren eindeutigen Nutzern und jedes Ranking als `jsonb_agg` aus Bezeichnung und Anzahl, sortiert und begrenzt (die zehn häufigsten Quellen, Länder und Städte, die acht häufigsten Browser und Betriebssysteme). Fehlende Werte werden als „Unknown“ oder „Direct / Unknown“ bezeichnet statt verworfen, und `coalesce(..., '[]'::jsonb)` sorgt dafür, dass ein leerer Zeitraum leere Arrays statt null zurückgibt, sodass das Frontend keine Sonderfälle braucht. Eine Gesamtzahl der Seitenaufrufe seit Beginn addiert die aktuellen Ereignisse zu den Tagessummen, die nach dem Löschen alter Ereignisse aufbewahrt werden.",
      ],
    },
    {
      "heading": "So abgeschottet wie die Tabellen",
      "body": [
        "Der Funktion werden die Rechte für `public`, `anon` und `authenticated` entzogen, und sie wird nur `service_role` gewährt, genau wie die Tabellen, die sie liest; diese haben Row Level Security aktiviert und keine Policies. Nur der Next.js-Server kann sie aufrufen, nachdem er geprüft hat, dass der Aufrufer der angemeldete Admin ist. Der Server gibt das Ergebnis mit `Cache-Control: private, no-store` zurück.",
        "Der Kompromiss ist, dass die Logik in SQL steckt, das vielen weniger vertraut ist als TypeScript und per Migration statt per Deployment geändert wird. Für ein Dashboard, dessen Zahlen alle aus einer Tabelle stammen und zueinander passen müssen, war ein konsistenter Snapshot in einem Roundtrip das wert. Ich habe es nicht gebenchmarkt; beim Traffic dieser Seite wäre jeder Ansatz schnell. Wie die Ereignisse in die Tabelle kommen, steht in [First-Party-Analytics ohne Cookies](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
