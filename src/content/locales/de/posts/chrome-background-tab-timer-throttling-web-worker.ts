// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Chrome hat meinen Bluetooth-Drucker gedrosselt: Timer in einen Web Worker verlagern",
  "description": "Etiketten brauchten statt etwa 4 Sekunden 13 oder mehr, sobald der Druck-Tab im Hintergrund war. Ursache war Chromes Timer-Drosselung; die Lösung ein winziger Web Worker, der die Wartezeiten übernimmt.",
  "tags": [
    "Chrome",
    "Web Worker",
    "setTimeout",
    "Web Bluetooth",
    "Leistung",
    "TypeScript",
  ],
  "seoTitle": "Timer-Drosselung in Hintergrund-Tabs per Web Worker lösen",
  "sections": [
    {
      "heading": "Das Symptom: Drucken war schnell, bis der Tab verborgen war",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) ist eine Browser-App, die einen Bluetooth-Etikettendrucker steuert. Ein Etikett brauchte vom Scan bis aufs Papier etwa vier Sekunden. Dann begannen andere Webanwendungen, darüber zu drucken: Der Bediener arbeitet in einer anderen Website, die das Etikett an den Print-Engine-Tab übergibt, der bereits die Bluetooth-Verbindung hält. So druckt das Inventarsystem des Technologieunternehmens, [ITMS](/work/itms), Geräteetiketten über die Engine. In diesem Aufbau ist der Print-Engine-Tab fast immer im Hintergrund.",
        "Und im Hintergrund brauchten Etiketten dreizehn Sekunden oder mehr. Derselbe Drucker, dasselbe Etikett, derselbe Code. Nur die Sichtbarkeit des Tabs hatte sich geändert. Wenn Sie eine Browser-App haben, die irgendetwas Zeitkritisches mit Hardware macht, und der Nutzer Tabs wechseln kann, ist das für Sie.",
      ],
    },
    {
      "heading": "Warum ein verborgener Tab einen Bluetooth-Druck verlangsamt",
      "body": [
        "Chrome drosselt Timer in verborgenen Tabs, um Energie zu sparen. In einem verborgenen Tab werden Timer-Callbacks gebündelt und höchstens etwa einmal pro Sekunde geweckt, und nachdem der Tab einige Minuten verborgen war, können verkettete Timer weiter begrenzt werden, auf etwa einmal pro Minute. Für die meisten Seiten ist das unsichtbar. Für einen Druckertreiber ist es fatal, denn der Druckpfad ist voller kurzer Wartezeiten:",
        {
          "head": [
            "Wartezeit",
            "Dauer",
            "Warum es sie gibt",
          ],
          "rows": [
            [
              "Taktung zwischen unbestätigten Bluetooth-Schreibvorgängen",
              "mindestens 10 ms",
              "Der Drucker verliert Zeilen, wenn Schreibvorgänge zu schnell ankommen",
            ],
            [
              "Statusabfrage des Seitenzählers",
              "40 ms",
              "Erkennen, wann die Seite physisch gedruckt ist",
            ],
            [
              "Pause vor SetPageSize",
              "30 ms pro Seite",
              "Eine Eigenheit des Protokolls, die beide Referenztreiber beibehalten",
            ],
            [
              "Wiederholung eines Schreibvorgangs bei vollem Puffer",
              "4 ms",
              "Nur bei vorübergehenden Schreibfehlern",
            ],
            [
              "Timeouts für Antworten",
              "Hunderte ms bis Sekunden",
              "Obergrenzen; im Wettlauf mit der Antwort",
            ],
          ],
        },
        "Ein Router-Etikett besteht aus 132 Zeilenpaketen. Wenn jede Taktungspause von 10 ms Richtung einer Sekunde gedehnt wird und jede Statusabfrage ebenfalls, erklärt die Rechnung das Symptom. Nichts war kaputt. Jede Wartezeit war einfach viel länger als verlangt. Die Wartezeiten stehen aus guten Gründen im Protokoll, beschrieben im [Artikel zum B1-Pro-Protokoll](/blog/niimbot-b1-pro-ble-protocol-print-sequence), sie zu verkürzen oder zu entfernen kam also nicht in Frage.",
      ],
    },
    {
      "heading": "Die Lösung: ein Worker, der erst nach ms antwortet",
      "body": [
        "Dedizierte Web Worker werden nicht so gedrosselt wie die Main-Thread-Timer einer verborgenen Seite. Also wanderten die Wartezeiten in einen Worker. Der Worker hat acht Zeilen und tut genau eine Sache: eine ID und eine Dauer empfangen und die ID zurücksenden, wenn die Dauer verstrichen ist.",
        {},
        "Auf der Seite gibt es eine Funktion `sleep(ms)`, die jetzt jede Wartezeit im Druckpfad aufruft: der Schreibtakt, die Pausen und Statusabfragen des Adapters und die Antwort-Timeouts der Protokollschicht. Sie hält eine Map offener Promises nach ID und löst jedes auf, wenn der Worker dessen ID zurücksendet.",
        {
          "caption": "Aus sleep.ts. Der Worker wird erst bei der ersten Verwendung erzeugt.",
        },
      ],
    },
    {
      "heading": "Der Fallback darf eine Wartezeit nie verkürzen",
      "body": [
        "In zwei Situationen gibt es keinen Worker: in der Node-Testumgebung, wo es weder `Worker` noch `document` gibt, und in einem Browser, in dem der Worker nicht startet. In beiden fällt `sleep` auf ein schlichtes `setTimeout` zurück. So bleiben die Tests unverändert, die den Druckpfad gegen einen simulierten Drucker ausführen.",
        "Der heikle Fall ist ein Worker, der stirbt, während Wartezeiten offen sind. Die verlockende Abkürzung wäre, alles Offene auf einmal aufzulösen. Dann würden die nächsten Bluetooth-Pakete ganz ohne Abstand gesendet, und genau das lässt den Drucker Zeilen verlieren. Deshalb plant der Fehlerhandler jede offene Wartezeit mit ihrer ursprünglichen Dauer auf dem Main Thread neu ein und verwendet ab dann `setTimeout`:",
        {},
        "Ein langsames Etikett ist ärgerlich. Ein Etikett mit fehlenden Zeilen ist ein falsches Etikett. Wenn es einen Fallback gibt, sollte er in Richtung langsam scheitern.",
      ],
    },
    {
      "heading": "Die Messung",
      "body": [
        "Die Änderung wurde mit einem direkten Test dessen gemessen, was kaputt war: fünfzig Wartezeiten von 10 ms in einem verborgenen Tab. Mit Main-Thread-Timern dauerten sie 49.5 Sekunden, fast genau eine Sekunde pro Wartezeit. Über den Worker dauerten sie 0.84 Sekunden. Mit dem Worker brauchten Etiketten, die aus einem Hintergrund-Tab gedruckt wurden, wieder etwa vier Sekunden.",
        "Dabei wurde keine Protokoll-Wartezeit, kein Timeout, kein Taktungswert und keine Wiederholung geändert. Geändert hat sich nur, wo gewartet wird. Das war Absicht: Die Taktungswerte hängen davon ab, was der Drucker verträgt, und sie zu ändern gehört in einen eigenen, gemessenen Benchmark auf der Hardware.",
      ],
    },
    {
      "heading": "Wo das sonst noch gilt",
      "body": [
        "Alles auf einer Webseite, das einen Rhythmus halten muss, während der Nutzer woanders hinschaut, hat dieses Problem: Geräteprotokolle über Web Bluetooth, Web Serial oder WebUSB, Polling-Schleifen, die mit lokaler Hardware sprechen, oder Taktung jeder Art. Der Worker lässt die Seite im Hintergrund nicht mehr Arbeit leisten. Er sorgt nur dafür, dass eine kurze Wartezeit so lange dauert, wie sie sagt.",
        "Zwei Hinweise, wenn Sie das Muster übernehmen. Halten Sie den Worker trivial klein, denn er soll nur die Zeit verwalten; die Protokolllogik bleibt auf der Seite. Und lassen Sie Wartezeiten, die für die Oberfläche zählen, etwa Toasts oder Debounce-Timer, auf normalen Timern. Nur die Wartezeiten im Hardwarepfad müssen auch im verborgenen Zustand genau sein.",
        "Der anwendungsübergreifende Aufbau, der das Problem offengelegt hat, ist Thema eines eigenen Artikels über die Relay-Seite, und das Warteschlangenverhalten, auf dem er beruht, steht in [Fortlaufender Etikettendruck mit Seitenzählern](/blog/continuous-label-printing-page-counter-and-uncertain-jobs).",
      ],
    },
  ],
};
