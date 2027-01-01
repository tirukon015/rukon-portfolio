// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Promise.race-Timeouts brechen keine Abfragen ab, und das leerte meinen Connection-Pool",
  "description": "Eine Lese-Deadline auf Basis von Promise.race lässt eine Abfrage weiterlaufen, die ihre Pool-Verbindung behält. Wie sich das auf Vercel selbst verstärkte und welche Grenzen es lösten.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Connection Pooling",
    "Vercel",
    "Timeouts",
    "Node.js",
  ],
  "seoTitle": "Warum Promise.race-Timeouts Postgres-Verbindungen leaken",
  "sections": [
    {
      "heading": "Acht Sekunden pro Request, bei einer schnellen Datenbank",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, läuft auf Vercel gegen Supabase PostgreSQL über postgres.js. Jeder Lesezugriff hat eine Deadline von acht Sekunden; die Begründung steht in [Ein Storage-Interface, drei Backends](/blog/one-storage-interface-three-backends). Ende August 2026 habe ich die Live-Site gemessen und festgestellt, dass `/admin` bei sechzehn aufeinanderfolgenden Requests in 8,2 Sekunden antwortete und jeder Lesezugriff darin an der Deadline aufgab. Gleichzeitig antwortete `/api/settings`, das genau dieselbe Einstellungsabfrage in einer anderen Funktion und damit in einem anderen Pool ausführte, in etwa einer Fünftelsekunde.",
        "Die Datenbank war nie langsam. Ein Pool hatte sich mit Verbindungen gefüllt, die nicht antworten konnten. Das richtet sich an alle, die Datenbankaufrufe in ein `Promise.race`-Timeout verpackt und angenommen haben, das Timeout würde etwas freigeben.",
      ],
    },
    {
      "heading": "Was Promise.race tatsächlich tut",
      "body": [
        "Der Deadline-Helfer lässt die Abfrage gegen einen Timer laufen und gibt einen Fallback zurück, wenn der Timer gewinnt:",
        {
          "caption": "Die Form der ursprünglichen Deadline, vereinfacht.",
        },
        "Nichts davon bricht die Abfrage ab. Die Seite macht mit ihrem Fallback weiter, aber die Abfrage läuft noch, und ihre Verbindung ist weiterhin aus dem Pool ausgeliehen. Ein Code-Audit fasste die Folge in einem Satz zusammen: Zehn davon leeren einen Pool mit zehn Verbindungen, alles dahinter wartet und läuft in ein Timeout, und jedes davon leakt einen eigenen Slot. Der Fehler nährt sich selbst.",
      ],
    },
    {
      "heading": "Woher die hängenden Abfragen kamen",
      "body": [
        "Die langsamen Abfragen waren keine langsamen Abfragen. Vercels Fluid Compute friert eine Instanz zwischen Requests ein und mit ihr ihre Timer, sodass der Timer, der eine Idle-Verbindung beendet hätte, nicht feuert. Währenddessen kappt der Pooler Verbindungen, die er für idle hält. Die Instanz taut auf und hält Sockets, die sie für offen hält, die es aber nicht sind. Eine Abfrage, die über einen davon gesendet wird, wartet auf eine Antwort, die nie kommt, und TCP-Keep-alive braucht viel länger, um das zu bemerken, als die Funktion leben darf.",
        {
          "steps": [
            "Instanz friert mit Idle-Verbindungen ein",
            "Pooler schließt sie",
            "Instanz taut auf; Client vertraut den Sockets weiterhin",
            "Abfrage über einen toten Socket kehrt nie zurück",
            "Deadline feuert; Verbindung bleibt ausgeliehen",
            "Pool läuft voll; gesunde Abfragen stauen sich und laufen ebenfalls in Timeouts",
          ],
        },
      ],
    },
    {
      "heading": "Vier Grenzen, jede schließt eine Lücke",
      "body": [
        "Keine einzelne Einstellung behebt das, weil ein Timeout auf Anwendungsebene nicht in den Treiber oder den Server hineinreicht. Der Pool ist jetzt auf jeder Ebene begrenzt:",
        {
          "head": [
            "Einstellung",
            "Vorher",
            "Jetzt",
            "Warum",
          ],
          "rows": [
            [
              "`max_lifetime`",
              "10 Minuten",
              "60 s",
              "ein Pool, der tote Sockets sammelt, erholt sich nach einer Minute, nicht erst nach dem Großteil seiner Lebensdauer",
            ],
            [
              "`idle_timeout`",
              "—",
              "5 s",
              "eine Instanz hält beim Einfrieren nur selten eine Verbindung",
            ],
            [
              "`connect_timeout`",
              "10 s",
              "5 s",
              "ein fehlgeschlagener Verbindungsaufbau löst innerhalb der 8-s-Deadline einen Fehler aus statt danach",
            ],
            [
              "`statement_timeout`",
              "keins",
              "7 s",
              "der Server beendet eine zu lange laufende Abfrage, unterhalb der App-Deadline",
            ],
            [
              "`idle_in_transaction_session_timeout`",
              "keins",
              "10 s",
              "eine geöffnete und dann hängende Transaktion kann ihren Slot nicht blockieren",
            ],
          ],
        },
        "Das Detail mit dem Connect-Timeout übersieht man leicht. Bei zehn Sekunden feuerte es nie zuerst: Der Lesezugriff gab nach acht auf, ließ sein Promise fallen und die Verbindung ausgeliehen, sodass ein Hänger jedes Mal einen Pool-Slot kostete, statt einen Fehler auszulösen, nach dem der Pool den Slot zurückholen konnte. Bei fünf landet es innerhalb der Deadline.",
        "Das Statement-Timeout liegt bewusst unter der Anwendungs-Deadline, damit die Datenbank das Rennen gewinnt. Bricht der Server eine Abfrage ab, wird das Promise des Treibers abgelehnt, die Verbindung geht direkt zurück in den Pool, und der Aufrufer bekommt einen echten Fehler zum Loggen statt eines Fallbacks, der wie ein leeres Ergebnis aussieht.",
        {
          "caption": "Aus dem Postgres-Client von RPOMS, ohne Kommentare. Jeder Wert lässt sich per Umgebungsvariable überschreiben.",
        },
      ],
    },
    {
      "heading": "Der Teil, der vom Pooler abhängt",
      "body": [
        "Die beiden serverseitigen Timeouts werden als Startup-Parameter gesendet. Ein Pooler, der sie weiterreicht, wendet sie pro Verbindung an. Ob der Pooler von Supabase sie im Transaction Mode akzeptiert, habe ich nicht verifiziert, und die Vorfallsnotizen vom September vermerken es als ungetestet. Lehnt er sie ab, bleibt die Anwendungs-Deadline als Absicherung bestehen, wie sie es immer war, also ist nichts schlechter als vorher, aber der Fix für das Leak ist dann nur so gut wie die Grenzen für Lebensdauer und Verbindungsaufbau.",
        "Die Prüfung ist eine einzige Anweisung auf dem Deployment: `SHOW statement_timeout;`. Sie gehört in jede Release-Checkliste, die diese Einstellungen ändert.",
        {
          "items": [
            "Ein JavaScript-Timeout lässt ein Promise fallen; es gibt keine Verbindung frei.",
            "Setzen Sie ein serverseitiges `statement_timeout` unter die Anwendungs-Deadline und prüfen Sie, ob der Pooler es weiterreicht.",
            "Halten Sie `connect_timeout` innerhalb der Lese-Deadline, damit ein fehlgeschlagener Verbindungsaufbau zu einem Fehler wird statt zu einem geleakten Slot.",
            "Begrenzen Sie auf Plattformen, die Instanzen einfrieren, Lebensdauer und Idle-Zeit von Verbindungen konsequent; eine neue Verbindung zu einer nahen Datenbank kostet Millisekunden.",
          ],
        },
        "Pool-Größe und Pooler-Modus sind genauso wichtig; der Tag, an dem sie nicht zusammenpassten, steht in [dem EMAXCONNSESSION-Postmortem](/blog/supabase-session-pooler-emaxconnsession-postmortem). Das System ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
