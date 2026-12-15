// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Analysedaten 90 Tage aufbewahren: zusammenfassen, dann löschen, mit pg_cron",
  "description": "Detaillierte Analyse-Events werden eine Zeit lang aufbewahrt, dann von einer geplanten PostgreSQL-Funktion zu Tagessummen verdichtet und gelöscht. Einstellung, Job und Zeitzonen-Abwägungen.",
  "tags": [
    "PostgreSQL",
    "pg_cron",
    "Datenaufbewahrung",
    "Supabase",
    "Datenschutz",
    "Analytics",
  ],
  "seoTitle": "Aufbewahrung von Analysedaten mit pg_cron-Rollups",
  "sections": [
    {
      "heading": "Das Problem: Analysedaten, die man ewig behält, werden zum Risiko",
      "body": [
        "[rukon-link](/work/rukon-link), meine QR-Linkseite, erfasst Seitenaufrufe und Link-Klicks mit Gerät, Referrer, ungefährem Standort und einer gehashten Netzwerkadresse. Diese Details sind ein paar Wochen lang nützlich und danach vor allem ein Risiko: mehr Daten, die geschützt werden müssen, und nichts, was man davon hat. Die Datenschutzseite verspricht, dass detaillierte Analysedaten nach etwa 90 Tagen gelöscht und nur Tagessummen behalten werden. Dieser Artikel zeigt, wie dieses Versprechen innerhalb von PostgreSQL eingehalten wird, für alle, die eine Aufbewahrungsrichtlinie wollen, die läuft, ohne dass ein Anwendungsserver wach sein muss.",
      ],
    },
    {
      "heading": "Aufbewahrung als Daten, im Admin-Bereich bearbeitbar",
      "body": [
        "Aufbewahrungsfristen liegen als `jsonb` in einer kleinen Key/Value-Einstellungstabelle, befüllt von der Migration mit `on conflict do nothing`, sodass ein erneuter Lauf nie einen geänderten Wert überschreibt:",
        {
          "head": [
            "Einstellung",
            "Standard",
            "Im Admin-Formular erlaubt",
            "Bedeutung",
          ],
          "rows": [
            [
              "analytics_retention_days",
              "90",
              "7 bis 730",
              "Wie lange detaillierte Events aufbewahrt werden",
            ],
            [
              "contact_retention_days",
              "0",
              "0 bis 3,650",
              "Wie lange Kontaktanfragen aufbewahrt werden; 0 bedeutet, bis sie von Hand gelöscht werden",
            ],
          ],
        },
        "Die Einstellungsseite im Admin-Bereich ist eine Server Action, die den angemeldeten Admin prüft und die Zahlen vor dem Speichern validiert. Die Seite hat außerdem einen Button, der die Bereinigung sofort ausführt und meldet, wie viele Events und Anfragen entfernt wurden.",
      ],
    },
    {
      "heading": "Die Bereinigung: erst zusammenfassen, dann löschen",
      "body": [
        "Eine einzige PL/pgSQL-Funktion, `link_purge()`, erledigt die Arbeit. Sie liest die beiden Einstellungen, berechnet einen Stichtag zu Tagesbeginn und fasst alles, was älter ist, in einer Tagestabelle zusammen, bevor sie es löscht:",
        {
          "caption": "Aus link_purge() in der rukon-link-Migration.",
        },
        "Weil Insert und Delete innerhalb eines Funktionsaufrufs laufen, teilen sie sich eine Transaktion: Entweder geschieht beides oder nichts, sodass Events nie gelöscht werden, ohne gezählt worden zu sein. `link_key` wird per coalesce zu einem leeren String, weil es Teil des Primärschlüssels ist und nicht null sein darf. Ist eine Aufbewahrungsfrist für Kontakte gesetzt, werden alte Kontaktanfragen ebenfalls gelöscht. Die Funktion gibt zurück, wie viele Zeilen sie entfernt hat.",
        "Was übrig bleibt, ist bewusst grob: pro Tag, pro Event-Typ und pro Link eine Anzahl von Events und eine Anzahl unterschiedlicher Besucher. Kein Hash, kein User Agent, kein Referrer und kein Standort werden behalten.",
      ],
    },
    {
      "heading": "Planung mit pg_cron, und Weiterlaufen ohne",
      "body": [
        "Supabase enthält die Erweiterung `pg_cron`, sodass der Job nach Zeitplan innerhalb der Datenbank läuft, ohne externen Cron-Dienst und ohne eine Funktion, die erst geweckt werden muss. Die Migration plant ihn ein und ist so geschrieben, dass sie sich zurückstuft, statt fehlzuschlagen:",
        {
          "caption": "Vereinfacht aus der Migration.",
        },
        "Weil ein vorhandener Job mit demselben Namen zuerst ausgeplant wird, lässt sich die Migration gefahrlos erneut ausführen. Ist `pg_cron` nicht verfügbar, gelingt die Migration trotzdem mit einem Hinweis, und der manuelle Button im Admin-Bereich schließt die Lücke. Der Job läuft täglich um 03:15 UTC, also 11:15 in Malaysia, und wie die Dashboard-Funktion ist er nur der Service-Rolle des Servers freigegeben.",
      ],
    },
    {
      "heading": "Abwägungen bei Zeitzonen und Zählung, offen benannt",
      "body": [
        "Das Dashboard arbeitet in der Zeitzone des Eigentümers, Asia/Kuala_Lumpur. Die Bereinigung nicht. `created_at::date` und `date_trunc('day', now())` verwenden beide die Zeitzone der Datenbanksitzung, und die ist bei Supabase UTC, sofern sie nicht geändert wurde. Ein zusammengefasster \"Tag\" ist also ein UTC-Tag, acht Stunden versetzt zu den lokalen Tagen des Dashboards. Ich habe vor dem Schreiben geprüft, wo das eine Rolle spielt, und derzeit kaum: Das Dashboard liest für jeden Zeitraum detaillierte Events, und die Tagestabelle dient nur dazu, eine Gesamtzahl der Seitenaufrufe seit Beginn zu ergänzen, bei der es keine Rolle spielt, unter welchem Tag ein Event abgelegt ist.",
        "Zwei Folgen sollte man trotzdem kennen. Ein Dashboard-Zeitraum, der weiter zurückreicht als die Aufbewahrungsfrist, zeigt für die bereinigten Tage nichts an, weil die Diagramme nur detaillierte Events lesen; die Summen wurden behalten, aber noch nichts zeigt sie nach Tagen an. Und die Spalte `visitors` zählt eindeutig pro UTC-Tag. Tage zusammenzurechnen, oder der seltene Fall, dass der Upsert zu einer bestehenden Zeile addiert, ergibt summierte Besuche pro Tag, nicht unterschiedliche Personen über mehrere Tage. Sollten die Rollups je in ein Diagramm einfließen, sollte die Bereinigung nach derselben lokalen Zeitzone gruppieren wie das Dashboard, und das Diagramm sollte sagen, was eine summierte Besucherzahl bedeutet.",
        "Zusammenfassen und Löschen ist einfach, und es macht ein Datenschutzversprechen durch die Datenbank durchsetzbar statt dadurch, dass jemand daran denkt. Wie die detaillierten Zahlen berechnet werden, steht in [Eine SQL-Funktion für ein ganzes Analytics-Dashboard](/blog/one-postgres-function-for-a-whole-analytics-dashboard), und die Frage, in welchem Kalender eine geschäftliche Frage gestellt wird, in [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
