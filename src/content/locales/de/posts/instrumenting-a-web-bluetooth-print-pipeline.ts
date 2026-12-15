// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wohin gehen die 4 Sekunden eines Etiketts? Eine Scan-to-Print-Pipeline instrumentieren",
  "description": "Stufenweises Tracing eines Etikettendrucks über Web Bluetooth, ein Audit jeder Wartezeit im Code und die Regel, keine Beschleunigung zu behaupten, bevor die Hardware sie gemessen hat.",
  "tags": [
    "Leistung",
    "Tracing",
    "Web Bluetooth",
    "Thermodrucker",
    "Profiling",
    "TypeScript",
  ],
  "seoTitle": "Profiling einer Web-Bluetooth-Druckpipeline, Stufe für Stufe",
  "sections": [
    {
      "heading": "\"Es fühlt sich langsam an\" ist keine Messung",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) druckt bei jedem Scan eines Routers ein Etikett auf einem NIIMBOT B1 Pro über Web Bluetooth. Der erste echte Druck am 24 September 2026 dauerte von Anfang bis Ende etwa vier Sekunden. Danach stellte sich die übliche Frage: Wohin gehen die vier Sekunden, und welcher Teil davon liegt in unserer Hand?",
        "Dieser Artikel handelt davon, das ohne Raten zu beantworten, für alle, die eine Pipeline optimieren, die in Hardware endet: Geben Sie jeder Stufe einen Zeitstempel, zerlegen Sie jede Zahl, die zwei Dinge verbirgt, listen Sie jede bewusste Wartezeit mit ihrem Grund auf, und behaupten Sie keine Verbesserung, die die Hardware nicht bestätigt hat.",
      ],
    },
    {
      "heading": "Ein Trace-Event für jede Stufe",
      "body": [
        "Jede Stufe vom Scan bis zum Papier schreibt ein benanntes Event in einen Ringpuffer fester Größe, mit einem Zeitstempel aus `performance.now()`, dem zugehörigen Etikett und einem kleinen Detailobjekt wie einer Paketanzahl oder einer Seitennummer:",
        {
          "steps": [
            "Scan: SCAN_RECEIVED, ENTER_RECEIVED, SCAN_COMPLETE",
            "Erkennung: DETECTION_START, DETECTION_END, TEMPLATE_RESOLUTION",
            "Rendern: RENDER_START, RENDER_END",
            "Queue: QUEUE_INSERT, QUEUE_START",
            "Bluetooth: BLE_WRITE_START, PACKET_TRANSFER, ACK",
            "Drucker: PRINTER_PROCESSING, STATUS",
            "Ergebnis: PRINT_COMPLETE oder PRINT_FAILED",
          ],
        },
        "Das Aufzeichnen kostet pro Etikett ein paar Objektallokationen und wartet nie, kann also den Pfad, den es misst, nicht verlangsamen. Nichts wird in die Konsole geschrieben. Der Diagnosebildschirm liest den Puffer und leitet Zeiten pro Etikett ab: Scan bis Job, Erkennung, Vorlage, Rendern, Wartezeit in der Queue, Drucker-Setup, Übertragung, Bestätigung und Drucken. Die Router-Seite und die Seite Print Jobs des Moduls für Geräteetiketten zeigen die Zeiten des letzten Etiketts, und ein Test für fortlaufendes Drucken fasst sie über 10, 25, 50 oder 100 Etiketten zusammen.",
        "Ein Fehler in der Messung selbst tauchte später auf. Beim Modul für Geräteetiketten startete der Timer, wenn ein Job in die Queue kam, was die Renderzeit unbemerkt versteckte. Jetzt startet er wie alles andere beim Scan. Messen Sie ab dem Ereignis, das der Nutzer erlebt, nicht ab dem Punkt, an dem Ihr Code den Job zum ersten Mal sieht.",
      ],
    },
    {
      "heading": "Die Zahl zerlegen, die zwei Dinge verbarg",
      "body": [
        "Der erste Hardwarebericht schlüsselte die vier Sekunden so auf:",
        {
          "head": [
            "Phase",
            "Zeit",
          ],
          "rows": [
            [
              "Setup: Dichte, Etikettentyp, PrintStart, Seitengröße",
              "etwa 378 ms",
            ],
            [
              "Übertragung: 132 Zeilenpakete plus die Bestätigung von PageEnd",
              "etwa 2,294 ms",
            ],
            [
              "Drucker druckt, bestätigt durch seinen Seitenzähler",
              "etwa 1,586 ms",
            ],
            [
              "PrintEnd",
              "etwa 96 ms",
            ],
          ],
          "caption": "Router-Etikett, erster echter Druck, 24 September 2026.",
        },
        "\"Übertragung\" waren zwei verschiedene Dinge addiert: unsere Bluetooth-Schreibvorgänge und die Zeit, die der Drucker brauchte, um das Seitenende zu bestätigen. Die beiden haben verschiedene Verantwortliche. Das eine ist unser Pacing, das andere die Pufferung des Druckers. Solange sie zusammengefasst waren, wäre jede Optimierung der Übertragungszahl Raterei gewesen. Deshalb erfasst der Adapter jetzt die Schreibzeit der Zeilen und die Bestätigungszeit von PageEnd getrennt, und das Setup ist pro Befehl aufgeteilt, sodass der nächste langsame Befehl mit Namen sichtbar wird.",
        "Die Aufteilung legte auch den größten Posten offen, den wir kontrollieren. Das Pacing schlief nach jedem Paket 10 ms, zusätzlich zur Dauer des Schreibvorgangs selbst: 132 × 10 ms sind 1,320 ms bewusster Leerlauf innerhalb dieser 2,294. Der Pacer hält jetzt dasselbe Minimum von 10 ms ein, gemessen vom Beginn eines Schreibvorgangs bis zum Beginn des nächsten, sodass die bereits im Schreibvorgang verbrachte Zeit auf den Abstand angerechnet wird. Der Drucker erhält Pakete nach wie vor nie in kürzerem Abstand als 10 ms.",
      ],
    },
    {
      "heading": "Ein Audit jeder Wartezeit im Code",
      "body": [
        "Bevor ich irgendein Timing änderte, listete ich jedes `setTimeout`, `setInterval`, jeden Sleep, jede Verzögerung und jedes Polling im Quellcode auf und schrieb auf, warum es existiert. Das meiste blieb, und die Tabelle erklärt, warum.",
        {
          "head": [
            "Wartezeit",
            "Wert",
            "Urteil",
          ],
          "rows": [
            [
              "Zwischen unbestätigten Schreibvorgängen",
              "10 ms, Beginn zu Beginn",
              "Als Standard behalten; schnellere Modi nur in Benchmarks pro Durchlauf",
            ],
            [
              "Nach dem Connect-Paket",
              "200 ms einmal pro Verbindung",
              "Behalten; nie pro Etikett",
            ],
            [
              "Vor SetPageSize",
              "30 ms pro Seite",
              "Behalten; Protokolleigenheit aus beiden Referenzen, unter 1% eines Etiketts",
            ],
            [
              "Abstand beim Abfragen des Seitenzählers",
              "40 ms (vorher 150 ms)",
              "Reduziert: begrenzt nur, wie spät wir eine fertige Seite bemerken",
            ],
            [
              "Wiederholung des Schreibvorgangs bei vollem Puffer",
              "4 ms, bis zu 30-mal",
              "Behalten; läuft nur im Fehlerfall",
            ],
            [
              "Timeouts für Protokollantworten",
              "600 bis 10,000 ms",
              "Behalten; Obergrenzen, nie bis zum Ende abgewartet",
            ],
            [
              "Abschluss bei Scanner-Leerlauf",
              "120 ms",
              "Behalten; Rückfalloption für Scanner, die kein Enter senden",
            ],
          ],
        },
        "Das Ergebnis war gerade deshalb nützlich, weil es unspektakulär war. Abgesehen vom Paketabstand und dem Polling-Abstand schläft auf dem Druckpfad nichts für eine feste Zeit, außer dem, was das Protokoll braucht. Fünf Tage später machte dieselbe Liste ein anderes Problem leicht zu diagnostizieren: Als ein Hintergrund-Tab jede dieser Wartezeiten auf bis zu eine Sekunde verlängerte, war offensichtlich, welcher Code verschoben werden musste, wie in [dem Artikel über die Drosselung von Hintergrund-Tabs](/blog/chrome-background-tab-timer-throttling-web-worker) beschrieben.",
      ],
    },
    {
      "heading": "Zwei Probleme aus dem Audit, die nichts mit Geschwindigkeit zu tun hatten",
      "body": [
        "Das Diagnoseprotokoll wurde bei jedem Bluetooth-Frame neu gerendert. Statusabfragen laufen alle 40 ms, also wurde während eines Drucks eine Liste mit 2,000 Zeilen etwa 50-mal pro Sekunde neu gerendert. Der React-Hook, der das Protokoll liest, fasst Benachrichtigungen jetzt zu einem Rendern pro 120 ms zusammen. Die Seiten für die Mitarbeitenden abonnieren das Protokoll überhaupt nicht.",
        "Wurde im Geräteauswahldialog derselbe Drucker erneut gewählt, kam ein zweiter `gattserverdisconnected`-Listener hinzu, sodass ein späterer Verbindungsabbruch doppelt behandelt wurde. Der Listener wird jetzt entfernt, bevor er hinzugefügt wird. Keines der beiden Probleme taucht in einer Stufenzeit auf; beide fielen auf, weil ich bei der Suche nach Wartezeiten jeden Besitzer einer Ressource gelesen habe.",
      ],
    },
    {
      "heading": "Softwarekosten gegen Physik",
      "body": [
        "Gegen den simulierten Drucker kostet die Softwareseite eines Geräteetiketts sehr wenig: 0.1 bis 0.3 ms im Scan-Handler, sodass das Scanfeld sofort wieder frei ist; etwa 7 bis 12 ms für Rendern und Rastern, etwa 40 ms für das erste Rendern einer Sitzung, weshalb Vorlagen beim Start vorgewärmt werden; nichts zwischen der Queue und dem Druckstart; und etwa 4 ms für die Schleife, die die 179 Zeilenpakete erzeugt.",
        "Auf dem echten Drucker ist die Zeit Protokoll und Hardware. Mit mindestens 10 ms Abstand zwischen Paketen brauchen 179 Pakete mindestens 1.8 Sekunden Übertragung, und danach braucht der Drucker seine eigene Zeit zum Drucken. Der größte softwaregesteuerte Posten war der Paketabstand. Der größte Posten insgesamt ist der Drucker selbst. Fortlaufendes Drucken, bei dem wartende Etiketten als ein Job gesendet werden, entfernt Setup und Abschluss pro Etikett, etwa 470 ms, und lässt das nächste Etikett übertragen, während das vorherige gedruckt wird.",
      ],
    },
    {
      "heading": "Keine Geschwindigkeitsaussage ohne die Hardware",
      "body": [
        "Schnellere Einstellungen gibt es im Code: ein Pacing von 5 ms, Schreibvorgänge ohne Pacing, gebündelte Jobs. Sie lassen sich auf der Seite Hardware test für jeweils einen Benchmark-Durchlauf auswählen und bleiben standardmäßig aus. Die Regel lautet: Eine Einstellung wird erst zum Standard, nachdem ein Durchlauf von zehn Etiketten auf dem echten Drucker vollständig, scharf und scanbar herauskommt, zehn von zehn. Dieser Durchlauf ist noch nicht aufgezeichnet, daher wird über das erste gemessene Etikett hinaus keine Beschleunigung auf der Hardware behauptet.",
        "Die Softwareseite hat ihre eigene Absicherung: einen Benchmark von Baseline gegen aktuellen Stand gegen den Simulator, beschrieben in [einem Performance-Gate, das keinen Fehlalarm mehr schlug](/blog/benchmark-regression-gate-medians-noise-floor). Die beiden messen verschiedene Dinge, und keines ersetzt das andere.",
      ],
    },
  ],
};
