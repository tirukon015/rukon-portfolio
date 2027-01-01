// Translated with Claude (Anthropic) at the owner's request, January 2027.
// Edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Keine Daten heißt nicht gesund: die Status-Engine einer Serverüberwachung",
  "description": "Wie das Infrastructure Operations Center entscheidet, dass ein Server ausgefallen ist: ein Zustand für fehlende Daten, bestätigte Fehler, langsamere Erholung und gebündelte Vorfälle.",
  "tags": [
    "Monitoring",
    "Prometheus",
    "PostgreSQL",
    "Node.js",
    "Incident-Management",
    "Serveradministration",
  ],
  "seoTitle": "Status-Engine im Monitoring: keine Daten, nicht gesund",
  "sections": [
    {
      "heading": "Was muss eine Status-Engine entscheiden?",
      "body": [
        "Das [Infrastructure Operations Center](/work/infrastructure-operations-center) überwacht die Server, die ich für meinen Arbeitgeber betreue. Prometheus sammelt die Messwerte, und der Blackbox Exporter prüft Websites und Ports. Keines von beiden beantwortet die Frage auf dem Wandbildschirm: Ist dieser Server in Ordnung?",
        "Diese Antwort kommt von einem kleinen Node.js-Prozess. Alle 15 Sekunden liest er die aktuellen Messwerte, bestimmt für jede Prüfung einen Zustand, fasst die Prüfungen zu einem Zustand pro Server zusammen und eröffnet oder aktualisiert Vorfälle in PostgreSQL. Der größte Teil des Designs dient dazu, sich seltener zu irren, und zwar in beide Richtungen.",
        {
          "label": "Die kurze Antwort",
          "text": "Behandeln Sie fehlende Daten als eigenen Zustand, niemals als gesund. Verlangen Sie mehr als eine fehlgeschlagene Messung, bevor etwas als ausgefallen gilt, und noch mehr erfolgreiche, bevor es als wiederhergestellt gilt. Bündeln Sie Fehler, die voneinander abhängen, und lassen Sie einen Menschen den Vorfall schließen, nicht die Software.",
        },
      ],
    },
    {
      "heading": "Warum sind fehlende Daten ein eigener Zustand?",
      "body": [
        "Eine Monitoring-Seite, die grün ist, weil nichts mehr meldet, ist schlimmer als gar keine Seite, denn man vertraut ihr. Deshalb liefert jede Prüfung eines von drei Ergebnissen: in Ordnung, fehlgeschlagen oder keine Daten. Fehlen Daten, lautet der Zustand „unbekannt“, und er nennt immer einen Grund, mit dem jemand etwas anfangen kann:",
        {
          "head": [
            "Situation",
            "Was die Seite sagt",
          ],
          "rows": [
            [
              "Prometheus selbst ist nicht erreichbar",
              "Unbekannt: Prometheus hat nicht geantwortet",
            ],
            [
              "Die letzte Messung ist zu alt",
              "Unbekannt: Das Ergebnis ist veraltet, mit Angabe des Alters",
            ],
            [
              "Das Ziel wurde noch nie abgefragt",
              "Unbekannt: noch kein Abfrageergebnis",
            ],
            [
              "Ein Backup-Job hat sich noch nie gemeldet",
              "Unbekannt: Es ist noch nie ein Backup-Bericht eingegangen",
            ],
            [
              "Für den Server ist keine Prüfung registriert",
              "Wartet auf Verbindung",
            ],
          ],
          "caption": "Jede Art von Stille hat ihre eigene Erklärung.",
        },
        "„Zu alt“ ist genau definiert: das Dreifache des Intervalls der jeweiligen Prüfung, mindestens aber 90 Sekunden. Ohne diese Regel würde die letzte gute Messung eines toten Servers ihn grün halten.",
      ],
    },
    {
      "heading": "Wie viele Fehlschläge ergeben einen Ausfall?",
      "body": [
        "Eine einzelne verlorene Messung ist in jedem Netzwerk normal. In der Voreinstellung muss eine Prüfung zweimal hintereinander fehlschlagen, bevor sie als kritisch gilt, und dreimal hintereinander bestehen, bevor sie als wiederhergestellt gilt. Die Erholung ist absichtlich langsamer: Ein Dienst, der in einer Schleife neu startet, besteht die Prüfung zwischendurch immer wieder.",
        "Leicht zu übersehen ist, was als zweiter Fehlschlag zählt. Die Engine läuft alle 15 Sekunden, gemessen wird aber nur alle 30, also wird dieselbe Messung mehr als einmal gelesen. Würde man die Auswertungen zählen, bestätigte schon eine einzige fehlgeschlagene Messung einen Ausfall. Nur eine Messung, die neuer ist als die letzte, bewegt die Zähler:",
        {
          "caption": "Die Zähler ändern sich bei neuen Messungen, nicht bei jeder Auswertung.",
        },
        "Dazwischen ist die Seite ehrlich: „Schlägt fehl, noch nicht bestätigt (1/2)“ auf dem Weg nach unten und „Besteht wieder, 1/3 Erholungsprüfungen bestanden“ auf dem Weg nach oben. Im Abnahmelauf machte ein simulierter HTTP-500-Fehler sein Ziel innerhalb von 28 Sekunden kritisch.",
      ],
    },
    {
      "heading": "Wie werden mehrere Prüfungen zu einem Zustand?",
      "body": [
        "Ein Server hat erforderliche und optionale Prüfungen. Die schlechteste erforderliche Prüfung bestimmt den Zustand. Eine optionale Prüfung kann einen gesunden Server auf „Warnung“ herabstufen, aber nicht weiter. Eine langsame Zusatzprüfung meldet einen funktionierenden Server also nie als ausgefallen.",
        "Zwei Zustände haben Vorrang vor den Prüfungen. Ein Server in einem geplanten Wartungsfenster zeigt „Wartung“, und einer, den noch niemand für die Überwachung freigegeben hat, zeigt „wartet“. Keiner von beiden eröffnet einen Vorfall.",
      ],
    },
    {
      "heading": "Wie vermeidet man zehn Vorfälle für einen Fehler?",
      "body": [
        "Wenn ein Datenbankserver stehen bleibt, fallen auch die Anwendungen darauf aus. Server und Dienste sind in einer Tabelle über die Beziehungen „hängt ab von“ und „läuft auf“ verknüpft, und eine rekursive Abfrage geht bis zu zwei Schritte in beide Richtungen, bevor ein neuer Vorfall eröffnet wird.",
        {
          "items": [
            "Gibt es für etwas, wovon dieser Server abhängt, bereits einen offenen Vorfall, wird der Server diesem Vorfall als betroffen zugeordnet.",
            "Ist in den letzten zehn Minuten etwas ausgefallen, das von diesem Server abhängt, wird der Server jenem Vorfall als möglicher Ursprung zugeordnet. Oft wird der Ausfall der Anwendung ein paar Sekunden früher bestätigt als der der Datenbank, die sie braucht.",
            "Fällt derselbe Server erneut aus, während sein Vorfall offen ist, wird der Vorfall mit einer Notiz wieder geöffnet. Ein zweiter entsteht nicht.",
          ],
        },
        "Die Notiz, die jedes Mal geschrieben wird, endet mit demselben Satz: Dies ist eine Korrelation, keine bestätigte Ursache. Dass zwei Dinge gleichzeitig ausfallen, ist ein Hinweis, und die Software sollte daraus keine Schlussfolgerung machen.",
      ],
    },
    {
      "heading": "Wer entscheidet, dass ein Vorfall vorbei ist?",
      "body": [
        "Wenn jeder betroffene Server seine Erholungsprüfungen besteht, gilt der Vorfall als entschärft. Er gilt damit nicht als gelöst. Dafür braucht es einen Menschen, eine schriftliche Zusammenfassung und eine Ursache, die als bestätigt, vermutet oder unbekannt markiert ist. Schlägt noch eine Prüfung fehl, wird die Anfrage mit 409 abgelehnt, und wer das übergehen will, muss es ausdrücklich tun.",
        "Der Vorfallbericht folgt derselben Regel. Er vergleicht die Messwerte vor dem Fehler mit dem Journal des Servers, den letzten Befehlen, Updates und Neustarts und kennzeichnet seine Antwort als bekannt, wahrscheinlich oder unbekannt. Ein Neustartbefehl im Protokoll ist bekannt. Bei einem Server, der ohne Herunterfahren stehen geblieben ist, war es wahrscheinlich ein Stromausfall oder ein Absturz. Hat der Agent keinen Grund gemeldet, sagt der Bericht das.",
      ],
    },
    {
      "heading": "Was würde ich in jedem Monitoring prüfen?",
      "body": [
        {
          "items": [
            "Halten Sie den Datensammler an und sehen Sie sich das Dashboard an. Bleibt etwas grün, werden fehlende Daten als gute Nachricht gelesen.",
            "Lassen Sie eine Messung einmal fehlschlagen. Niemand sollte alarmiert werden.",
            "Halten Sie eine Datenbank an und zählen Sie die Vorfälle.",
            "Fragen Sie, wer die Überwachung überwacht. Diese hier läuft auf einer einzigen Maschine und kann ihren eigenen Ausfall nicht melden, daher wird weiterhin eine externe Verfügbarkeitsprüfung empfohlen; auf der Projektseite steht das als Einschränkung.",
          ],
        },
        "Das System läuft mit Docker Compose hinter einem Cloudflare Tunnel, genauso wie [Neks Cloud](/work/neks-cloud), mein eigenes Heimserver-Projekt. Die [Fallstudie](/work/infrastructure-operations-center/case-study) behandelt den Rest: die To-do-Liste pro Server, Updates und Terminals im Browser und die Zugriffsrechte.",
      ],
    },
  ],
  "related": [
    {
      "label": "Infrastructure Operations Center",
    },
    {
      "label": "Inspection Hub",
    },
  ],
};
