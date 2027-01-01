// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Als der Supabase Session Pooler voll war: ein EMAXCONNSESSION-Postmortem",
  "description": "Admin-Seiten einer Next.js-App auf Vercel zeigten etwa sechs Minuten lang einen generischen Fehler. Ursache war das 15-Client-Limit des Supabase-Session-Poolers, nicht der Code.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Vercel",
    "Connection Pooling",
    "Incident Response",
    "Next.js",
  ],
  "seoTitle": "Supabase EMAXCONNSESSION auf Vercel: ein Postmortem",
  "sections": [
    {
      "heading": "Das Symptom: eine generische Fehlerseite, obwohl nichts deployt wurde",
      "body": [
        "Am 26. September 2026 zeigten die Admin-Seiten von RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern entwickle und betreibe, statt ihres Inhalts die Error Boundary der App an: \"Something went wrong. An error occurred while loading this page.\" Die erste fehlgeschlagene Anfrage in den Vercel-Runtime-Logs stammt von 11:39:11 Uhr malaysischer Zeit, die letzte von 11:44:45 Uhr. Etwa sechs Minuten lang ließ sich der Daily Production Report weder öffnen noch einreichen.",
        "Dieser Text richtet sich an alle, die eine Next.js-App auf Vercel mit Supabase betreiben, diesen Fehler sehen und sich auf Fehlersuche im Code machen. Es gab keinen Fehler im Code. An diesem Tag war nichts deployt worden, und weder Schema noch Daten hatten sich geändert. Jedes Datum schlug fehl, auch ein Datum ganz ohne Bericht. Der Fehler hing davon ab, wie viele Verbindungen offen waren, nicht davon, welche Abfrage oder welche Zeile betroffen war.",
        "Auch die Seiten, die luden, waren nicht in Ordnung. Lesezugriffe, die bewusst degradieren statt eine Exception zu werfen (Materialverbrauch, Kartonzahlen, Einstellungen), lieferten im selben Zeitraum stillschweigend leere Werte. In mancher Hinsicht war das die gefährlichere Hälfte des Symptoms.",
      ],
    },
    {
      "heading": "Der Fehler stand nur im Server-Log",
      "body": [
        "In Produktion entfernt Next.js Server-Fehlermeldungen aus dem, was an den Browser geht. Der Client erhält einen Digest, also eine Zahl, und die Error Boundary kann nicht \"Datenbank ausgelastet\" melden, weil sie das nie erfährt. Die eigentliche Meldung stand in den Vercel-Runtime-Logs, identisch in Produktion und auf einem Preview-Alias:",
        {},
        "Zwei Tests grenzten das Problem ein. `/admin` schlug für jedes Datum fehl. `/admin?new=1`, das nur das Lesen des Berichts überspringt, wurde sauber gerendert, und andere Abfragen in derselben Anfrage gelangen. Der Pooler lehnte neue Verbindungen schon beim Verbindungsaufbau ab, bevor irgendeine Anweisung lief; es wurde also nichts geschrieben, verloren oder beschädigt. Die Anmeldung funktionierte weiter, weil das Session-Cookie im Speicher geprüft wird und keine Datenbank braucht.",
      ],
    },
    {
      "heading": "Session Mode gegenüber Transaction Mode",
      "body": [
        "Der Pooler von Supabase, Supavisor, bietet zwei Modi. Der Code und jedes Deployment-Dokument gingen vom Transaction Pooler auf Port 6543 aus, bei dem ein Client eine Serververbindung nur für die Dauer einer Transaktion hält, sodass sich viele Clients wenige Serververbindungen teilen. Laut Fehlertext wurde die Verbindung jedoch im Session Mode bedient, in dem jede Client-Verbindung eine Serververbindung für ihre gesamte Lebensdauer belegt, ob untätig oder beschäftigt.",
        {
          "head": [
            "",
            "Session Mode",
            "Transaction Mode",
          ],
          "rows": [
            [
              "Port",
              "5432",
              "6543",
            ],
            [
              "Eine Client-Verbindung belegt",
              "einen Server-Slot für ihre gesamte Lebensdauer",
              "einen Server-Slot für eine Transaktion",
            ],
            [
              "Was Sie begrenzt",
              "die Pool-Größe (hier 15)",
              "das Client-Limit (hier 200) und die Pool-Größe",
            ],
            [
              "Prepared Statements, Session-SET",
              "funktionieren",
              "darauf darf man sich nicht verlassen",
            ],
          ],
        },
        "Der Postgres-Client der App erlaubt bis zu 10 Verbindungen pro Serverinstanz. Im Session Mode kann eine warme Instanz daher 10 der 15 Slots belegen, und zwei warme Instanzen können das Limit überschreiten. Die Einstellungsseite des Projekts bestätigte eine Pool-Größe von 15 und ein Client-Limit von 200.",
      ],
    },
    {
      "heading": "Warum eine Preview die Produktion mit sich riss",
      "body": [
        "Die Produktion war nicht allein in diesem Pool. Ein Preview-Alias, den Operatoren nutzten, lief mit einem anderen Build (die Stack Traces verwiesen auf andere Server-Chunks), und doch trafen beide in derselben Minute auf denselben Pool mit 15 Slots. Zu diesem Zeitpunkt nutzte jedes Vercel-Deployment von RPOMS denselben Datenbank-Connection-String, sodass Previews aus dem Verbindungsbudget der Produktion schöpften. Die Preview fiel zuerst aus, um 11:39:11, die Produktion folgte um 11:39:34.",
        "Ich konnte nicht genau nachweisen, welche Clients die 15 Slots belegten. Dafür bräuchte man `pg_stat_activity` oder die Metriken des Poolers auf der Produktionsdatenbank, und ich habe die Produktion während des Vorfalls nicht abgefragt. Infrage kamen warme Produktions- und Preview-Instanzen mit jeweils bis zu 10 Verbindungen sowie jedes Skript oder jede SQL-Editor-Sitzung, die gegen dasselbe Projekt offen war. Eine ehrliche Dokumentation sagt genau das, statt einen Schuldigen zu benennen.",
        "Deshalb gehört dieser Vorfall auch neben die Schutzmaßnahme aus [Eine Storage-Schnittstelle, drei Backends](/blog/one-storage-interface-three-backends): Eine Preview, die die Produktionsdatenbank öffnen kann, kann mehr als nur ihr Schema verändern. Sie kann sie erschöpfen.",
      ],
    },
    {
      "heading": "Warum die Seite einen Fehler warf, statt ein leeres Formular zu zeigen",
      "body": [
        "Es ist verlockend, das Lesen des Berichts bei einem Fehler `null` zurückgeben zu lassen und die Seite trotzdem zu rendern. Genau dieses Verhalten hatte ich bereits entfernt. Ein fehlgeschlagener Lesezugriff, der wie \"kein Bericht für diesen Tag\" aussieht, öffnet ein leeres Formular über einem Tag, der bereits existiert, und beim Speichern werden echte Zahlen überschrieben. Deshalb werfen die Berichts-Lesezugriffe einen eigenen Fehler \"Bericht nicht verfügbar\", das `Promise.all` der Seite wird abgelehnt, und Next.js rendert die nächstgelegene Error Boundary.",
        "Während des Vorfalls war diese Entscheidung richtig. Ein hässlicher Fehlerbildschirm für sechs Minuten kostete nichts. Ein stilles Überschreiben eines Produktionstages hätte eine Korrektur gekostet, deren Notwendigkeit womöglich niemand bemerkt hätte. Als Reaktion wurde kein Anwendungscode geändert.",
      ],
    },
    {
      "heading": "Die Lösung war Konfiguration, plus eine Möglichkeit, sie zu sehen",
      "body": [
        "Der Ausfall behob sich von selbst, als Verbindungen freigegeben wurden, und das hieß, dass er wiederkommen konnte. Die dauerhafte Lösung bestand darin, `DATABASE_URL` auf den Transaction Pooler zu richten und neu zu deployen, denn eine Vercel-Variable wird beim Build fest in ein Deployment übernommen. Die Variable war als Sensitive markiert, sodass niemand zurücklesen konnte, welchen Port sie enthielt; der Modus wurde allein aus dem Fehlertext erschlossen.",
        "Diese Blindheit war der Teil, den ich im Code beheben konnte. Ein kleines Modul ermittelt den Pooler-Modus aus Host und Port des Connection-Strings und gibt sonst nichts zurück: keinen Host, keinen Benutzer, kein Passwort, keine Projektreferenz.",
        {
          "caption": "Aus dem RPOMS-Quellcode. hostAndPort nimmt alles nach dem letzten @, statt new URL() zu verwenden.",
        },
        "Es verwendet bewusst nicht `new URL()`. Ein Passwort mit einem nicht maskierten `#`, `/` oder `?` lässt den Konstruktor nicht scheitern; es lässt ihn den falschen Host zurückgeben. Auf einem Vercel-Deployment protokolliert der Postgres-Client beim Start eine Warnung, wenn der Modus Session oder Direct ist. Der öffentliche Health-Endpunkt und das Skript zur Umgebungsprüfung melden ihn beide. Der Verbindungsaufbau bleibt in beiden Fällen unverändert.",
        "Heute meldet der Health-Endpunkt der Produktion `\"pooler\":\"transaction\"`; die Umstellung ist also erledigt und von außen sichtbar, und genau darum ging es.",
      ],
    },
    {
      "heading": "Was ich beim nächsten Mal zuerst prüfen würde",
      "body": [
        {
          "items": [
            "Zuerst das Server-Log lesen, dann den Code. Der Browser bekommt immer nur einen Digest.",
            "Den Pooler-Modus mit dem Port abgleichen, den Sie zu konfigurieren glauben. `EMAXCONNSESSION` bedeutet Session Mode, egal was Ihre Dokumentation sagt.",
            "Die Pool-Größe des Clients multipliziert mit der erwarteten Zahl warmer Instanzen unter dem Limit des Modus halten, in dem Sie tatsächlich laufen.",
            "Jeder Umgebung eine eigene Datenbank geben, damit eine Preview nicht das Verbindungsbudget der Produktion aufbrauchen kann.",
            "Bei `EMAXCONNSESSION` oder `XX000` in den Logs alarmieren, damit das nächste Auftreten bemerkt wird, bevor jemand einen Screenshot schickt.",
          ],
        },
        "Das System, aus dem dieser Vorfall stammt, ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben. Auf der Produktionsseite waren damals nur das Dashboard und der Daily Production Report live, die übrigen Module lagen hinter einer Schreibsperre. Deshalb bestand die Hauptauswirkung darin, dass ein Formular sechs Minuten lang nicht eingereicht werden konnte.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
