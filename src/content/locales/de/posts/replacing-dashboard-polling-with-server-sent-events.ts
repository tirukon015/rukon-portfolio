// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Dashboard-Polling durch Server-Sent Events ersetzen",
  "description": "Wie das RPOMS-Dashboard das Polling aufgab: Speichern meldet sich per Server-Sent Events, andere Instanzen lesen günstig eine Version, Polling bleibt Fallback. Messwerte, auch das Unverifizierte.",
  "tags": [
    "Server-Sent Events",
    "Next.js",
    "PostgreSQL",
    "Vercel",
    "Echtzeit",
  ],
  "sections": [
    {
      "heading": "Welches Problem hatte das Dashboard?",
      "body": [
        "Das RPOMS-Dashboard ist der Bildschirm, den die Produktion und das Büro tagsüber im Blick haben: die heutigen Zahlen für angenommene, gereinigte und gepackte Geräte, der Chargenfortschritt und die Personaleinteilung. Wenn jemand den Daily Report speicherte, erfuhren andere offene Dashboards davon, indem sie einen Versions-Endpoint pollten, sechsmal pro Minute und Bildschirm. Das bedeutete bis zu zehn Sekunden veraltete Zahlen nach einem Speichern und einen stetigen Strom von Requests von jedem untätigen Bildschirm, selbst wenn sich nichts geändert hatte.",
      ],
    },
    {
      "heading": "Was hat das Polling ersetzt?",
      "body": [
        "Eine Server-Sent-Events-Route, `GET /api/dashboard/stream`, am 21. November 2026 in Produktion veröffentlicht. Ein Bildschirm öffnet eine langlebige Verbindung. Wird ein Daily Report gespeichert oder gelöscht, benachrichtigt der Server, der den Schreibvorgang bearbeitet hat, sofort jedes mit ihm verbundene Dashboard, und jedes aktualisiert sich.",
        "Ein Speichern auf einer anderen Serverinstanz ist der schwierigere Fall, weil die Listener dieser Instanz nicht die Listener der eigenen Instanz sind. Jede Instanz liest daher alle 1,5 Sekunden die Version des Dashboards, aber nur, solange mindestens ein Bildschirm mit ihr verbunden ist, und pusht ein Update, wenn sich die Version ändert. Polling aus dem Browser bleibt nur als Fallback, falls der Stream nicht geöffnet werden kann.",
        {
          "steps": [
            "Daily Report gespeichert",
            "Dieselbe Instanz: verbundene Bildschirme sofort benachrichtigen",
            "Andere Instanzen: Version alle 1,5 s lesen, solange Bildschirme verbunden sind",
            "Jeder Bildschirm aktualisiert sich einmal",
          ],
          "caption": "Wie ein Speichern jedes offene Dashboard erreicht.",
        },
      ],
    },
    {
      "heading": "Warum Server-Sent Events statt WebSockets?",
      "body": [
        "Der Datenverkehr geht in eine Richtung: Der Server meldet, dass sich etwas geändert hat, und der Browser holt die neuen Zahlen über die Routen, die er ohnehin nutzt. Server-Sent Events sind einfaches HTTP, verbinden sich automatisch neu, laufen durch die bestehende Authentifizierung der Route und brauchen auf keiner Seite ein zusätzliches Protokoll oder eine Bibliothek. Nichts hier erforderte, dass der Browser über dieselbe Verbindung Nachrichten zurückschickt.",
      ],
    },
    {
      "heading": "Wie wurde es verifiziert?",
      "body": [
        "Auf dem Server-Staging, mit zwei angemeldeten Sessions und Staging-Daten:",
        {
          "head": [
            "Prüfung",
            "Ergebnis",
          ],
          "rows": [
            [
              "Speichern über das Formular, zweiter Bildschirm schaut zu",
              "Speichern 82–121 ms; der andere Bildschirm begann seine Aktualisierung 8–75 ms nach der Antwort auf das Speichern; genau eine Aktualisierung, null Polls",
            ],
            [
              "Dashboard 60 Sekunden lang offen gelassen",
              "vorher 6 Versions-Polls pro Minute; danach 0 Requests",
            ],
            [
              "Fünf zusätzliche Stream-Clients plus der Browser",
              "Jeder erhielt genau ein Update pro Speichern; Heartbeats alle 20 s",
            ],
          ],
          "caption": "Staging-Messungen, die mit dem Release festgehalten wurden.",
        },
        "Die Kosten auf Datenbankseite sind die Versionsabfrage: etwa 4 ms auf Staging, überwiegend Planung. Eine Instanz mit verbundenen Bildschirmen führt sie 40-mal pro Minute aus, während vorher jeder Bildschirm sie sechsmal pro Minute ausführte. Bei dieser Größe fällt das nicht ins Gewicht und bringt eine instanzübergreifende Aktualität von höchstens 1,5 Sekunden.",
      ],
    },
    {
      "heading": "Was ändert Serverless-Hosting?",
      "body": [
        "Auf Vercel hält ein offener Stream eine untätige Funktionsverbindung. Der Server beendet jeden Stream nach 240 Sekunden, innerhalb des Maximums der Route von 300 Sekunden, und der Browser verbindet sich neu. So bleibt jede Verbindung innerhalb der Grenzen der Plattform, statt sich darauf zu verlassen, dass sie nie gekappt wird.",
      ],
    },
    {
      "heading": "Was wurde in Produktion nicht verifiziert?",
      "body": [
        "Nach dem Deployment beantwortete die Stream-Route in Produktion nicht authentifizierte Requests mit 401, was zeigt, dass die Route live und geschützt ist. Ob sich ein Dashboard nach einem echten Speichern in Produktion aktualisiert, erfordert eine angemeldete Person mit Produktionsdaten, und diese Prüfung wurde als ausstehend festgehalten, statt sie vorauszusetzen.",
        "Das zugrunde liegende System ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
