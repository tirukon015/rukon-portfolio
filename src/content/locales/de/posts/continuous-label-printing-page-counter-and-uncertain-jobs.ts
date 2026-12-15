// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Durchgehender Etikettendruck ohne Duplikate: Seitenzähler und „Uncertain“-Jobs",
  "description": "Warum ein Druckjob pro Etikett das Papier vor- und zurückschob, wie mehrseitige Jobs das lösten und wie die Warteschlange zwischen sicherem Retry und möglichem Duplikat wählt.",
  "tags": [
    "Druckwarteschlange",
    "Thermodrucker",
    "Web Bluetooth",
    "Retry-Semantik",
    "Idempotenz",
    "TypeScript",
  ],
  "seoTitle": "Durchgehender Druck, Seitenzähler und unsichere Jobs",
  "sections": [
    {
      "heading": "Zwei Probleme, wenn man Etiketten einzeln druckt",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) druckt für jeden Router, den ein Mitarbeiter scannt, ein Etikett auf einem NIIMBOT B1 Pro, einem Bluetooth-Thermodrucker. Die erste Version schickte jedes Etikett als eigenen Druckjob. Am ersten Tag mit dem echten Drucker, dem 24. September 2026, zeigten sich damit zwei Probleme.",
        "Das sichtbare: Nach jedem Etikett schob der Drucker das Papier heraus und zog es vor dem nächsten wieder zurück, was die App des Herstellers nicht tut. Das unsichtbare: Brach die Bluetooth-Verbindung mitten in einem Job ab, konnte die Warteschlange nicht wissen, ob das Etikett herausgekommen war. Ein erneuter Versuch konnte ein Duplikat drucken. Kein erneuter Versuch konnte einen Router ohne Etikett lassen. An einer Produktionslinie ist beides falsch, und das zweite ist die Art Fehler, die niemand bemerkt, bis zwei Kartons dieselbe Seriennummer tragen.",
        "Dieser Artikel richtet sich an alle, die eine Druckwarteschlange vor einem echten Drucker bauen, besonders vor einem, der seinen Fortschritt über einen Zähler meldet statt über ein sauberes „fertig“ pro Etikett.",
      ],
    },
    {
      "heading": "Warum das Papier vor- und zurücklief",
      "body": [
        "Im Protokoll des B1 Pro beginnt ein Job mit PrintStart und endet mit PrintEnd, und PrintEnd schiebt das fertige Etikett bis zur Abreißkante heraus. Startet der nächste Job, zieht der Drucker das Papier zurück in die Druckposition. Ein Job pro Etikett bedeutete einen Vor- und Rücklauf pro Etikett. Es bedeutete auch, dass jedes Etikett die komplette Job-Einrichtung bezahlte (Druckdichte, Etikettentyp, PrintStart und die Seitengröße, etwa 378 ms bei der ersten Hardwaremessung) plus das Ende, und dass die Bluetooth-Übertragung von Etikett B erst beginnen konnte, wenn Etikett A vollständig gedruckt war.",
        "Das Protokoll hatte die Antwort schon. PrintStart enthält die Gesamtzahl der Seiten. Innerhalb eines Jobs bekommt jede Seite ihr eigenes SetPageSize, ihre Zeilen und ihr PageEnd, und nur auf die letzte Seite folgt PrintEnd. Die Lösung war, sich an das Sitzungsmodell des Geräts selbst zu halten, statt an Timings zu drehen.",
        {
          "steps": [
            "Warteschlange: die ältesten wartenden Etiketten nehmen, bis zu 50",
            "PrintStart mit der Gesamtzahl der Etiketten",
            "Pro Seite: SetPageSize, Zeilen, PageEnd",
            "Höchstens zwei Seiten vor dem Seitenzähler des Druckers bleiben",
            "Warten, bis der Zähler die Gesamtzahl erreicht",
            "Ein PrintEnd",
          ],
          "caption": "Wartende Etiketten gehen als ein durchgehender Druckjob hinaus.",
        },
        "Der Vorlauf beträgt zwei Seiten. Nach dem Senden von Seite i wartet der Adapter, falls es weiter zurückliegende Seiten gibt, die der Drucker noch nicht gedruckt hat, bis der Zähler Seite i minus zwei erreicht, bevor er weitere sendet. Das nächste Etikett wird übertragen, während das vorherige druckt, aber der Puffer des Druckers füllt sich nie mit einem langen Stapel, den ein Fehler in einem unbekannten Zustand hinterlassen würde.",
        "Nach diesem ersten Tag wurde durchgehender Druck zum Standard. Er ist gegen einen simulierten Drucker getestet. Mehrseitige Jobs auf dem B1 Pro sind Referenzverhalten, das eines der Open-Source-Projekte, auf denen ich aufgebaut habe, auf einem echten B1 Pro validiert hat; die Läufe mit 10, 25, 50 und 100 Etiketten auf meinem eigenen Gerät müssen noch aufgezeichnet werden.",
      ],
    },
    {
      "heading": "Der Seitenzähler ist der einzige Beweis, dass ein Etikett gedruckt wurde",
      "body": [
        "PageEnd wird bestätigt, wenn der Drucker eine Seite gepuffert hat, nicht wenn er sie gedruckt hat. Was den Druck tatsächlich verfolgt, ist der Seitenzähler in der PrintStatus-Antwort. Der Adapter fragt ihn alle 40 ms ab und sendet PrintEnd erst, wenn der Zähler die Gesamtzahl des Jobs erreicht, denn ein zu frühes PrintEnd schneidet das Etikett ab.",
        "Die erste mehrseitige Version hatte noch einen Fehler. Sie schloss alle Etiketten eines Stapels erst ab, wenn der gesamte Druckjob fertig war. Bei 50 Etiketten in der Warteschlange zeigten alle 50 bis zum Ende „Printing“. Schlimmer: Brach die Verbindung nach Etikett 30 ab, galten die Etiketten 1 bis 30 als unsicher, obwohl der Zähler des Druckers selbst sie bestätigt hatte.",
        "Der Adapter fragte den Zähler ab, gab das Ergebnis aber an niemanden weiter. Die Lösung war ein Fortschritts-Callback aus der Statusabfrage des Adapters. Die Warteschlange geht den Stapel in Druckreihenfolge durch, addiert die Exemplare jedes Jobs und markiert einen Job als gedruckt, sobald der Zähler ihn passiert:",
        {
          "caption": "Vereinfacht aus PrintQueue.ts.",
        },
        "Ein Test hält das fest: In einem durchgehenden Stapel wird jedes Etikett abgeschlossen, sobald der Zähler des Druckers es passiert, nicht erst am Ende des Stapels.",
      ],
    },
    {
      "heading": "Sicher wiederholen oder „Uncertain“: Entscheidung anhand eines Bits",
      "body": [
        "Wenn ein Druck fehlschlägt, lautet die Frage, ob irgendetwas herausgekommen sein könnte. Der Adapter beantwortet sie mit einem Flag am Fehler: `jobStarted`, gesetzt, sobald der Drucker PrintStart bestätigt hat. Dazu trägt der Fehler `labelsConfirmed`, den letzten vom Drucker gemeldeten Seitenstand. Die Warteschlange ordnet dann jedes Etikett des fehlgeschlagenen Stapels ein:",
        {
          "head": [
            "Situation",
            "Etikett wird zu",
            "Was als Nächstes passiert",
          ],
          "rows": [
            [
              "Der Zähler hatte dieses Etikett bereits passiert",
              "printed",
              "Erledigt. Der Drucker hat es bestätigt.",
            ],
            [
              "Der Fehler kam, bevor PrintStart angenommen war",
              "waiting",
              "Wird automatisch gedruckt, sobald der Drucker wieder bereit ist. Es kann nichts herausgekommen sein.",
            ],
            [
              "Der Job war ungültig (falsche Exemplarzahl, falsche Größe)",
              "failed",
              "Ein Mensch korrigiert die Eingabe.",
            ],
            [
              "Alles andere nach PrintStart",
              "held (angezeigt als Uncertain)",
              "Ein Mensch sieht am Drucker nach und wählt Reprint oder Discard.",
            ],
          ],
        },
        "Unbekannte Fehler werden als schlimmster Fall behandelt: Sagt der Fehler nicht, ob der Job begonnen hat, nimmt die Warteschlange an, dass er begonnen hat. Die Regel, die das ganze Design schützt, lautet: Die Warteschlange dupliziert nie von sich aus ein Etikett. Ein unsicheres Etikett wartet auf einen Menschen, der sehen kann, ob ein Etikett an der Abreißkante hängt. Das Warteschlangen-Panel sagt es klar: Unsichere Etiketten wurden vielleicht gedruckt, vielleicht nicht, prüfen Sie den Drucker, nichts wird automatisch nachgedruckt.",
        "Eine weitere Unterscheidung ist wichtig. Ein Fehler bei noch bestehender Verbindung, etwa eine offene Abdeckung oder aufgebrauchte Etiketten, pausiert die gesamte Warteschlange, bis jemand Resume drückt, damit die folgenden Etiketten nicht in denselben Fehler laufen. Ein Verbindungsabbruch pausiert nicht: Die Warteschlange wartet, bis der Drucker wieder bereit ist, und macht von selbst weiter, wobei die zurückgehaltenen Etiketten zurückgehalten bleiben.",
      ],
    },
    {
      "heading": "Status, die genau eine Sache bedeuten",
      "body": [
        "Jedes Ergebnis eines Etiketts wird zu einem lokalen Verlaufseintrag, der erst geschrieben wird, nachdem die Warteschlange den Job abgeschlossen hat. Dieser Eintrag wird später mit dem Server synchronisiert, also mussten die Status eindeutig sein:",
        {
          "head": [
            "Status",
            "Bedeutung",
          ],
          "rows": [
            [
              "waiting",
              "In der lokalen Warteschlange, noch nicht gesendet",
            ],
            [
              "printing",
              "An den Drucker gesendet, wartet auf den Seitenzähler",
            ],
            [
              "printed",
              "Vom Zähler des Druckers bestätigt",
            ],
            [
              "failed",
              "Nichts hat den Drucker erreicht; zum Nachdrucken durch einen Menschen aufbewahrt",
            ],
            [
              "held",
              "Nach PrintStart fehlgeschlagen; wurde vielleicht gedruckt, vielleicht nicht",
            ],
            [
              "cancelled",
              "Von einem Menschen verworfen; nicht erfasst",
            ],
          ],
        },
        "Nichts wird je als gedruckt markiert, ohne dass der Drucker es bestätigt. „Gesendet“ ist eine Aussage über die Software; „gedruckt“ muss eine Aussage über das Etikett sein, und die kann nur der Zähler des Druckers treffen.",
      ],
    },
    {
      "heading": "Was sich auf andere Aufrufer übertragen ließ",
      "body": [
        "Dieselbe Semantik wurde wieder wichtig, als andere Anwendungen über die Engine zu drucken begannen: Ein Aufrufer muss „gedruckt“, „nicht gedruckt, sicher zu wiederholen“ oder „vielleicht gedruckt, bitte prüfen“ erfahren, nie nur „in der Warteschlange“. Die Protokollseite davon, einschließlich der Frage, warum PrintEnd auch nach einem Fehler immer gesendet wird, damit das Etikett nicht unter dem Druckkopf liegen bleibt, steht im [Artikel zum B1-Pro-Protokoll](/blog/niimbot-b1-pro-ble-protocol-print-sequence).",
        "Wenn Sie etwas Ähnliches bauen, sind die übertragbaren Teile klein: Finden Sie das eine Signal, das Ihnen das Gerät gibt und das „physisch fertig“ bedeutet, legen Sie es als Fortschritt offen, statt es im Treiber zu verstecken, und halten Sie im Moment des Fehlers fest, ob der Punkt ohne Rückkehr bereits überschritten war. Alles andere folgt aus diesen beiden Fakten.",
      ],
    },
  ],
};
