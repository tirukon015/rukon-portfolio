// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Das Bluetooth-Protokoll des NIIMBOT B1 Pro, Paket für Paket",
  "description": "Frame-Format, Prüfsumme, Connect-Paket, Identifikation und die komplette V4-Drucksequenz, mit der ich einen NIIMBOT B1 Pro über Web Bluetooth ansteuere, inklusive Prüfstand.",
  "tags": [
    "NIIMBOT",
    "Bluetooth Low Energy",
    "Web Bluetooth",
    "Protokoll",
    "Thermodrucker",
    "TypeScript",
  ],
  "seoTitle": "NIIMBOT B1 Pro BLE-Protokoll: Frames und Drucksequenz",
  "sections": [
    {
      "heading": "Für wen dieser Artikel ist",
      "body": [
        "Das ist die Protokollreferenz, die ich mir gewünscht hätte, als ich anfing, einen NIIMBOT B1 Pro, einen Bluetooth-Thermo-Etikettendrucker mit 300 dpi, für die [RPOMS Print Engine](/work/rpoms-print-engine) direkt aus dem Browser anzusteuern. NIIMBOT veröffentlicht das Protokoll nicht. Es gibt nur die App des Herstellers und einige Open-Source-Projekte, die es per Reverse Engineering erschlossen haben. Wenn Sie aus Ihrem eigenen Code auf einem B1 Pro drucken wollen, über Web Bluetooth oder einen anderen BLE-Stack, listet diese Seite die Bytes auf, die über die Funkstrecke gehen, und die Reihenfolge, in der sie gesendet werden müssen.",
        "Die Gesamtarchitektur, der Scanner-Workflow und der Testaufbau stehen im früheren Artikel [Etiketten aus dem Browser über Web Bluetooth drucken](/blog/printing-labels-from-the-browser-over-web-bluetooth). Dieser hier behandelt nur die Übertragung.",
        {
          "label": "Wie viel davon belegt ist",
          "text": "Jede Tatsache in meinen Protokollnotizen trägt eine Markierung. VERIFIED bedeutet bestätigt aus der Gerätedatendatei des Herstellers oder auf meinem eigenen Drucker. REFERENCE bedeutet, dass ein Referenzprojekt angibt, es auf einem echten B1 Pro validiert zu haben, ich es auf meinem aber nicht bestätigt habe. UNVERIFIED bedeutet, dass es aus einer Quelle übernommen wurde, die es auf diesem Modell nicht getestet hat. Am 24. September 2026 hat sich mein B1 Pro verbunden, sich identifiziert und ein Router-Etikett mit allen Bestätigungen gedruckt. Fehlercodes, druckerseitige Kopien und mehrseitige Jobs auf meinem Gerät sind noch offen.",
        },
        "Die Quellen waren die Gerätedatendatei, die in der Windows-App von NIIMBOT mitgeliefert wird (Modell-IDs, Auflösung, Dichtebereich, Papiertypen), sowie zwei MIT-lizenzierte Projekte: iscarelli/niimbot-web-bluetooth, das auf einem echten B1 Pro validiert wurde, und MultiMote/niimbluelib, die TypeScript-Bibliothek hinter niim.blue. Ich habe keinen Code daraus kopiert. Meine Implementierung habe ich anhand des Verhaltens geschrieben, das sie beschreiben.",
      ],
    },
    {
      "heading": "Transport: eine GATT-Characteristic, gefiltert nach Name",
      "body": [
        "Der Drucker stellt einen einzigen eigenen Service und eine einzige Characteristic bereit, auf die man sowohl schreibt als auch für Notifications abonniert. Auf meinem Gerät waren das:",
        {
          "head": [
            "Element",
            "Wert",
            "Status",
          ],
          "rows": [
            [
              "Service",
              "e7810a71-73ae-499d-8c15-faa9aef0c3f2",
              "Verifiziert",
            ],
            [
              "Characteristic",
              "bef8d6c9-9c21-4c9e-b632-bd58c1009f9f",
              "Verifiziert",
            ],
            [
              "Eigenschaften",
              "notify + write without response (Benachrichtigung + Schreiben ohne Antwort)",
              "Referenz",
            ],
            [
              "Service beworben?",
              "Nein: Auswahldialog nach Namenspräfix filtern, nicht nach Service",
              "Referenz",
            ],
            [
              "Namenspräfix",
              "B1 (gemeinsam mit B1 und B1 SE)",
              "Verifiziert",
            ],
          ],
        },
        "Die letzte Zeile ist wichtig. Der einfache B1 (Modell-ID 4096, 203 dpi) wirbt unter demselben Namenspräfix, sodass ein Name Ihnen nie sagen kann, dass Sie mit einem B1 Pro sprechen. Mein Adapter liest nach dem Verbinden die Modell-ID und lehnt alles ab, was nicht 4097 ist, mit einer Fehlermeldung, die nennt, was er tatsächlich gefunden hat. Ein 300-dpi-Raster an einen 203-dpi-Drucker zu senden schlägt nicht lautstark fehl. Sie bekommen einfach ein falsches Etikett.",
      ],
    },
    {
      "heading": "Frame-Format und Prüfsumme",
      "body": [
        "Jeder Befehl und jede Antwort ist ein Frame: zwei `0x55`-Bytes, ein Befehlsbyte, ein Längenbyte, die Nutzdaten, eine Ein-Byte-XOR-Prüfsumme und zwei `0xAA`-Bytes. Die Prüfsumme ist der Befehl XOR die Länge XOR jedes Nutzdatenbyte. Beide Referenzprojekte stimmen darin überein.",
        {
          "caption": "Aus frame.ts der Print Engine. Die Länge ist ein Byte, daher können Nutzdaten nie mehr als 255 Bytes umfassen.",
        },
        "Das Empfangen ist weniger ordentlich als das Senden. Eine einzelne BLE-Notification kann mehrere Frames enthalten, ein Frame kann auf zwei Notifications verteilt sein, und davor können verirrte Bytes stehen. Mein Parser hält einen Puffer, sucht nach `55 55`, wartet, bis die angegebene Länge angekommen ist, und prüft dann die Prüfsumme und den Trailer `AA AA`. Ein fehlerhafter Frame wird gemeldet, und der Parser rückt um ein Byte vor und synchronisiert sich auf das nächste `55 55`, statt den Puffer zu verwerfen.",
        "Die einzige Ausnahme vom Frame-Format ist das Connect-Paket: ein rohes `0x03`-Byte, gefolgt von einem normalen Frame für den Befehl `0xC1` mit den Nutzdaten `01`: `03 55 55 C1 01 01 C1 AA AA`. Der Drucker beantwortet es vielleicht, vielleicht auch nicht, deshalb wartet der Adapter einmal pro Verbindung 200 ms, bevor er mit der Identifikation beginnt. Diese Wartezeit gilt pro Session, nie pro Etikett.",
      ],
    },
    {
      "heading": "Den Drucker identifizieren",
      "body": [
        "Nach dem Verbinden stellen diese Lesezugriffe fest, was am anderen Ende ist:",
        {
          "head": [
            "Anfrage",
            "Antwort",
            "Nutzdaten",
            "Zweck",
          ],
          "rows": [
            [
              "0xA5",
              "0xB5",
              "01",
              "Statusdaten; Protokollversion aus den Bytes 11 und 12",
            ],
            [
              "0x40",
              "0x40 + Sub",
              "08",
              "Modell-ID, u16 Big-Endian (4097 = B1 Pro)",
            ],
            [
              "0x40",
              "0x40 + Sub",
              "09 / 0C / 0B",
              "Firmware, Hardwareversion, Seriennummer",
            ],
            [
              "0xDC",
              "0xDE",
              "03",
              "Fähigkeiten; Bytes 4-5 sind die Druckkopfbreite",
            ],
          ],
        },
        "Die Druckkopfbreite lohnt sich live auszulesen. Die Modelltabelle von niimbluelib nennt 567 Punkte für den B1 Pro, während das iscarelli-Projekt 576 aus der Fähigkeiten-Antwort las und bestätigte, dass Spalten ab 576 nicht drucken. Mein Profil verwendet 576 und protokolliert eine Warnung, wenn der Drucker etwas anderes meldet. Die Identifikationsabfragen selbst (Modell 4097, Firmware- und Hardwareversion) wurden auf meinem Drucker bestätigt. Ob die 576 auf dem Bildschirm vom Drucker oder vom Profil-Default kamen, wurde nicht festgehalten, daher bleibt dieser Wert als Reference markiert.",
      ],
    },
    {
      "heading": "Die V4-Drucksequenz für ein Etikett",
      "body": [
        "Das ist die Reihenfolge, mit der auf meinem Drucker ein bestätigtes Etikett fertig wurde. Jede Anfrage wartet mit einem Timeout auf ihren spezifischen Antwortbefehl, außer den als einseitig markierten.",
        {
          "steps": [
            "SetDensity 0x21 [1-5] -> 0x31 (Dichte)",
            "SetLabelType 0x23 [1 = Lücken] -> 0x33",
            "PrintStart 0x01, 9 Bytes: Seiten u16, vier Nullen, Seitenfarbe 0, Geschwindigkeit, 0 -> 0x02",
            "PrintStatus 0xA3 einseitig, dann 30 ms warten",
            "SetPageSize 0x13, 13 Bytes: Zeilen u16, Spalten u16, Kopien u16, sieben Nullen -> 0x14",
            "Bildzeilen als 0x84- / 0x85-Pakete, ohne Bestätigung",
            "PageEnd 0xE3 [01] -> 0xE4 (Seitenende)",
            "PrintStatus 0xA3 -> 0xB3 abfragen, bis der Seitenzähler die Gesamtzahl erreicht",
            "PrintEnd 0xF3 [01] -> 0xF4 (Druckende)",
          ],
          "caption": "Ein Etikett mit 50 x 30 mm: 354 Zeilen mal 576 Spalten.",
        },
        "Drei Details haben in den Referenzprojekten die meiste Zeit gekostet und sind leicht falsch zu machen.",
        "Erstens der einseitige PrintStatus und die 30-ms-Pause vor SetPageSize. Beide Referenzen machen es, und keine erklärt es. Ich habe es beibehalten und als Eigenheit aus der Referenz markiert. Mit 30 ms pro Etikett macht es weniger als ein Prozent eines Drucks aus.",
        "Zweitens die Abfrage des Seitenzählers vor PrintEnd. PageEnd wird bestätigt, wenn der Drucker die Seite gepuffert hat, nicht wenn er sie gedruckt hat. PrintEnd schiebt das Etikett aus, sodass es abgeschnitten wird, wenn man PrintEnd sendet, sobald PageEnd bestätigt ist. Der Adapter fragt PrintStatus alle 40 ms ab. Die Antwort enthält die Seitennummer als u16 sowie Druck- und Vorschubprozente, und der Adapter sendet PrintEnd erst, wenn die Seitenzahl die Anzahl der Etiketten im Job erreicht.",
        "Drittens die Fehlerbehandlung. Schlägt nach der Annahme von PrintStart irgendetwas fehl, versucht der Adapter trotzdem, PrintEnd zu senden, damit das Etikett nicht halb unter dem Druckkopf liegen bleibt, und wirft den Fehler dann erneut. Der Fehler hält fest, ob PrintStart angenommen worden war, und die Queue entscheidet daran, ob ein Retry sicher ist. Diese Unterscheidung zwischen einem Fehler, bei dem ein Retry sicher ist, und einem, bei dem womöglich schon ein Etikett existiert, verhindert, dass die Queue jemals von sich aus ein Duplikat druckt.",
      ],
    },
    {
      "heading": "Zeilenpakete: 0x84 für leer, 0x85 für Punkte",
      "body": [
        "Bilddaten werden Druckerzeile für Druckerzeile gesendet, ohne Bestätigung pro Paket. Eine Zeile auf dem B1 Pro hat 576 Punkte, MSB-first in 72 Bytes gepackt, wobei 1 Schwarz bedeutet. Zwei Befehle transportieren Zeilen, und bei beiden kann ein Paket für bis zu 200 identische aufeinanderfolgende Zeilen stehen:",
        {},
        "Ein volles Zeilenpaket umfasst 72 + 6 Bytes Nutzdaten plus 7 Bytes Framing, also deutlich innerhalb der Grenze von 255 Bytes Nutzdaten. Das iscarelli-Projekt hat die Variante mit Punktzahl Byte für Byte gegen die Ausgabe von niim.blue verifiziert. Das Zusammenfassen identischer Zeilen hält die Paketanzahl niedrig: Das Router-Etikett komprimiert auf 132 Pakete. Wie das Raster erzeugt wird und warum manche Etikettendesigns weit mehr Pakete brauchen, behandelt [Etiketten für einen Druckkopf mit 576 Punkten rastern](/blog/rendering-labels-for-a-576-dot-thermal-printhead).",
        "Da es keine Bestätigung pro Paket gibt, ist das Pacing die einzige Flusskontrolle. Writes without response, die zu schnell ankommen, können verloren gehen, und die Referenz berichtet, dass der B1 Pro mehrere in einem Write gebündelte Frames verstümmelt. Mein Transport hält unbestätigte Writes mindestens 10 ms auseinander, gemessen vom Beginn eines Writes bis zum Beginn des nächsten, und bündelt nie Frames. Nach PageEnd vergleicht der Adapter die höchste Zeile, deren Empfang der Drucker gemeldet hat (sofern das Modell diesen Zähler sendet), mit der Seitenhöhe und lässt die Seite mit einer klaren Meldung fehlschlagen, wenn Zeilen fehlen.",
      ],
    },
    {
      "heading": "Status, Fehler und Verbindungsabbrüche",
      "body": [
        "Eine Heartbeat-Anfrage, `0xDC [04]`, wird beim B1 Pro mit `0xD9` und 13 Bytes Nutzdaten beantwortet. Die Referenz hat sie mit kontrollierten Änderungen aufgezeichnet: Byte 2 ist der Akkustand in Prozent, Byte 4 die Klappe (0 = geschlossen), Byte 5 das Papier (0 = eingelegt). Byte 1 verhält sich wie ein Zähler; die Referenz hat ausdrücklich widerlegt, dass es ein Fehlercode ist. Ich dekodiere diese Werte nur, wenn das Modell 4097 ist und die Nutzdaten genau 13 Bytes lang sind, und zeige sonst die rohen Bytes als unbekannt an. Der Status ist nur ein Hinweis. Er blockiert nie einen Druck, weil die eigene Fehlerantwort des Druckers maßgeblich ist.",
        "Fehler kommen entweder als unaufgefordertes `0xDB [code]` oder als Byte 6 ungleich null in einer 10-Byte-PrintStatus-Antwort. Die Codes, die ich auf Meldungen für die Mitarbeitenden abbilde, sind Klappe offen (0x01), keine Etiketten mehr (0x02), Akku schwach (0x03), Daten abgelehnt (0x06), überhitzt (0x07), Vorschubproblem (0x08) und beschäftigt (0x09). Alle sind auf dem B1 Pro noch Unverified. Der Plan ist, auf der Hardware-Testseite während eines Drucks die Klappe zu öffnen und die Etiketten ausgehen zu lassen und festzuhalten, was tatsächlich zurückkommt.",
        "Eine abgebrochene Verbindung zeigt sich als `gattserverdisconnected`. Ein laufender Job schlägt sofort mit „Printer disconnected during printing“ fehl, statt auf einen Timeout zu warten. Die Wiederverbindung verwendet dasselbe `BluetoothDevice`-Objekt, sodass kein Auswahldialog erscheint, solange der Tab offen bleibt. Nach einem Neuladen der Seite verlangt der Browser wieder den Auswahldialog.",
      ],
    },
    {
      "heading": "Was ich jemandem raten würde, der anfängt",
      "body": [
        "Identifizieren Sie über die Modell-ID, nie über den Namen. Warten Sie vor PrintEnd auf den Seitenzähler. Halten Sie die Protokollschicht frei von Wissen über Etiketten, Vorlagen und Scanner, damit die gesamte Sequenz gegen einen simulierten Drucker getestet werden kann, der die exakten Bytes prüft. Und notieren Sie neben jeder Konstante, woher Sie sie haben und ob Sie sie auf Ihrer eigenen Hardware funktionieren sehen haben. Diese Aufzeichnung war nützlicher als jede einzelne Korrektur, weil sie mir sagte, welche Fakten ich zuerst testen sollte, als der Drucker ankam.",
        "Die Engine, aus der das stammt, einschließlich Testsuite und Deployment, wird in der [Fallstudie zur RPOMS Print Engine](/work/rpoms-print-engine) beschrieben.",
      ],
    },
  ],
};
