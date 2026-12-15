// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Von Millimetern zu Punkten: ein 50×30-mm-Etikett für einen 576-Punkt-Druckkopf rastern",
  "description": "Wie ein Etiketten-Template in Millimetern zum 1-Bit-Raster für einen 300-dpi-Thermodruckkopf wird: Geometrie, Schwellenwert, Barcodes in ganzen Punkten und warum manche mehr Pakete kosten.",
  "tags": [
    "Thermodruck",
    "Canvas 2D",
    "Barcode",
    "QR-Code",
    "Raster",
    "TypeScript",
  ],
  "seoTitle": "Etiketten für einen 300-dpi-Thermodruckkopf rastern",
  "sections": [
    {
      "heading": "Das Problem: Ein Etikett wird in Millimetern entworfen und in Punkten gedruckt",
      "body": [
        "Ein Thermodirektdrucker versteht keine Schriften, Bilder oder Barcodes. Er versteht Zeilen aus Punkten, die entweder erhitzt werden oder nicht. Alles zwischen einem Etikettendesign und diesen Zeilen ist Aufgabe der Anwendung. In der [RPOMS Print Engine](/work/rpoms-print-engine) übernimmt das ein Renderer, der ein JSON-Template in Millimetern in genau das 1-Bit-Raster umwandelt, das ein NIIMBOT B1 Pro druckt.",
        "Dieser Artikel richtet sich an alle, die einen solchen Renderer für einen kleinen Thermodrucker schreiben: die Geometrie, der Schwellenwert und die Entscheidungen, die darüber bestimmen, ob sich ein Barcode scannen lässt. Wie das Raster anschließend zum Drucker gelangt, behandelt [der Artikel zum B1-Pro-Protokoll](/blog/niimbot-b1-pro-ble-protocol-print-sequence).",
      ],
    },
    {
      "heading": "Die Geometrie eines 50 × 30 mm großen Etiketts bei 300 dpi",
      "body": [
        "Bei 300 dpi gibt es 300 / 25,4 = 11,81 Punkte pro Millimeter. Ein Etikett von 50 × 30 mm hat also etwa 591 × 354 Punkte. Der Druckkopf ist allerdings 576 Punkte breit, etwa 48,8 mm. Das Raster, das tatsächlich an den Drucker geht, misst 576 × 354: Druckkopfbreite mal Etikettenlänge.",
        {
          "head": [
            "Größe",
            "Wert",
          ],
          "rows": [
            [
              "Punkte pro mm",
              "11,81",
            ],
            [
              "Ganzes Etikett",
              "591 × 354 Punkte",
            ],
            [
              "Gesendetes Raster",
              "576 × 354 Punkte (72 Bytes pro Zeile)",
            ],
            [
              "Nicht bedruckbar",
              "etwa 0,6 mm auf jeder Seite (insgesamt 15 Punkte)",
            ],
            [
              "Designregel",
              "Inhalte mindestens 1,5 mm vom linken und rechten Rand entfernt halten",
            ],
          ],
        },
        "Templates werden auf dem ganzen 50 × 30 mm großen Etikett entworfen, weil man genau das mit dem Lineal misst. Das Druckraster ist ein Fenster in Druckkopfbreite, das aus dem ganzen Etikett ausgeschnitten wird. Laut Gerätedatei des Herstellers ist der Inhalt auf dem Druckkopf zentriert, daher ist das die Standardposition des Fensters. Wo das Fenster auf einem bestimmten Drucker wirklich landet, ist ein Kalibrierwert: Offsets in Millimetern, angewendet in ganzen Punkten, und eine optionale Drehung um 180°, falls Etiketten auf dem Kopf herauskommen. Es gibt auch Skalierungsfaktoren, aber die Regel im Kalibrierverfahren lautet, sie auf 1 zu lassen, solange kein gemessenes Raster belegt, dass Druckkopf oder Vorschub abweichen. Ein Template zu strecken, um ein ungemessenes Problem zu verdecken, verschiebt das Problem nur.",
        "Die Editor-Vorschau schraffiert die beiden nicht bedruckbaren Streifen, sodass ein Template nie dort bedruckbar wirken kann, wo der Drucker nicht druckt.",
      ],
    },
    {
      "heading": "Das Template auf ein Canvas rendern",
      "body": [
        "Das Rendern erfolgt in vier Schritten: Daten binden, das ganze Etikett zeichnen, das Druckkopffenster ausschneiden, auf ein Bit reduzieren.",
        {
          "steps": [
            "{{VARIABLES}} an jedes Element binden; jeden fehlenden Wert sammeln",
            "Das 591 × 354 große Etikett Element für Element auf ein Canvas zeichnen",
            "Das 576-Punkt-Fenster ausschneiden, Kalibrier-Offsets und Drehung anwenden",
            "Auf 1 Bit reduzieren: Luminanz unter 128 ist schwarz",
          ],
        },
        "Das Binden kommt zuerst und schlägt als Ganzes fehl. Fehlt eine Variable oder ist sie leer, werden alle fehlenden Namen gemeinsam gemeldet, und nichts erreicht den Drucker. Ein Etikett mit leerer Seriennummer ist schlechter als gar kein Etikett.",
        "Text verwendet mitgelieferte Roboto-Schriften statt Systemschriften, sodass ein Etikett auf jedem Arbeitsplatz und offline gleich gerendert wird. Text wird standardmäßig verkleinert, bis er in seine Box passt. Bilder haben ihren eigenen Schwellenwert, weil ein Logo oft eine andere Grenze braucht als der Rest des Etiketts.",
        "Für ein Logo reichte dieser Schwellenwert pro Bild nicht. Das Template für Geräteetiketten enthält ein Markenlogo, dessen zweiter Buchstabe ein helles Petrol ist. Bei einem Luminanz-Schwellenwert verschwand er einfach. Die Lösung war ein kleines Build-Skript, das jeden sichtbaren Pixel der Farbvorlage in tiefes Schwarz auf transparentem Hintergrund umwandelt und ein eigenes 1-Bit-Asset schreibt. Thermopapier hat nur eine Farbe, also ist es besser, die monochrome Version einmal bewusst festzulegen, als darauf zu hoffen, dass ein Schwellenwert die richtigen Pixel erwischt.",
      ],
    },
    {
      "heading": "Schwellenwert und Bit-Packing",
      "body": [
        "Das Canvas liefert RGBA-Pixel. Die Umwandlung in das Format des Druckers ist kurz genug, um sie vollständig zu zeigen:",
        {
          "caption": "Aus raster.ts. 1 = schwarz, MSB-first gepackt: Bit 0x80 ist der Punkt ganz links in jedem Byte.",
        },
        "Es gibt kein Dithering. Dithering hilft bei Fotos und schadet Barcodes und kleinem Text, und ein Produktionsetikett hat keine Fotos. Transparente Pixel zählen als weißes Papier. Das Ergebnis, eine `MonoBitmap` mit Breite, Höhe, Stride und Bytes, ist das Einzige, was der Rest des Systems sieht. Die Vorschau zeigt genau dieses Raster, nicht das Canvas, aus dem es stammt, also ist das, was der Editor zeigt, auch das, was der Drucker bekommt.",
      ],
    },
    {
      "heading": "Barcodes mit Modulen aus ganzen Punkten",
      "body": [
        "Code 128 wird selbst kodiert, mit automatischem Wechsel zwischen den Zeichensätzen A, B und C. Die wichtige Entscheidung liegt beim Zeichnen. Ein Code-128-Symbol besteht aus einer Anzahl Module, also dem schmalsten Balken oder Zwischenraum. Der Renderer wählt die größte ganze Anzahl Punkte pro Modul, die in die Box des Elements passt, und zeichnet jeden Balken an Punktgrenzen.",
        "Für eine 16-stellige Router-Seriennummer hat das Symbol 145 Module. Bei 3 Punkten pro Modul sind das 435 Punkte, 36,8 mm auf dem Etikett. In der Version desselben Etiketts aus der Hersteller-App ist der Barcode auf etwa 45,6 mm gestreckt, was Bruchteile von Modulen bedeutet: Manche Balken werden auf einen Punkt mehr gerundet als andere. Ich habe das bewusst nicht nachgebildet. Auf einem 300-dpi-Thermodruckkopf lassen sich Balken, die alle exakte Vielfache eines Punkts sind, zuverlässiger scannen als ein breiterer Barcode mit ungleichmäßigen Balken.",
        "QR-Codes folgen derselben Regel. Die Modulmatrix kommt aus der Bibliothek `qrcode`, und jedes Modul wird als ganze Anzahl Punkte gezeichnet, die größte, die in die Box passt, zentriert. Für das Template der Geräteetiketten geht ein Test noch weiter: Er liest den QR-Code aus dem fertigen Druckraster zurück und vergleicht ihn Modul für Modul mit der Kodierung des exakten Eingabewerts. Das fängt den Fall ab, in dem eine Änderung am Rendering zwar noch etwas erzeugt, das wie ein QR-Code aussieht, aber nicht mehr der richtige ist.",
      ],
    },
    {
      "heading": "Warum manche Etiketten mehr Bluetooth-Pakete kosten",
      "body": [
        "Der Drucker empfängt Zeilen, und ein Paket kann für bis zu 200 identische aufeinanderfolgende Zeilen stehen. Die Kosten eines Etiketts über Bluetooth hängen also nicht von seiner Größe ab, sondern davon, wie viele verschiedene Zeilenfolgen es hat.",
        "Das Router-Etikett besteht überwiegend aus horizontalen Bändern: ein Logo, eine Trennlinie, ein Modellname, ein Barcode, dessen Zeilen alle identisch sind, und die Seriennummer. Es wird zu 132 Zeilenpaketen kodiert. Das Geräteetikett setzt links einen QR-Code neben umbrochenen Text und rechts ein Logo. Ein QR-Code ändert fast jede Modulzeile, und Text und Logo daneben ändern sich ebenfalls, also wiederholen sich wenige Zeilen. Es braucht 179 Pakete.",
        {
          "head": [
            "Etikett",
            "Zeilenpakete",
            "Mindestübertragungszeit bei 10 ms pro Paket",
          ],
          "rows": [
            [
              "Router-Etikett (Barcode)",
              "132",
              "etwa 1,3 s",
            ],
            [
              "Geräteetikett (QR neben Text und Logo)",
              "179",
              "etwa 1,8 s",
            ],
          ],
          "caption": "Pakete müssen mindestens 10 ms auseinanderliegen, also legt die Paketanzahl eine Mindestübertragungszeit fest, die keine Softwareänderung beseitigen kann.",
        },
        "Auf der Softwareseite dauert der gesamte Render- und Rasterschritt im Simulator etwa 7 bis 12 ms pro Etikett, rund 40 ms beim ersten Rendern einer Session, weshalb Templates beim Start vorgewärmt werden. Neben der Bluetooth-Untergrenze ist das Rauschen. Wenn Sie Etiketten für einen Bluetooth-Drucker entwerfen und Ihnen Geschwindigkeit wichtig ist, ist das Design selbst der Hebel: Inhalte in horizontalen Bändern werden schneller übertragen als Inhalte nebeneinander.",
      ],
    },
    {
      "heading": "Was die Ausgabe stabil hält",
      "body": [
        "Das Etikettendesign stand von Anfang an fest, und jede spätere Änderung musste die physische Ausgabe unberührt lassen. Neues Verhalten des Renderers ist daher Opt-in. Textumbruch, nötig für das Geräteetikett, ist eine Eigenschaft, die ein Template einschalten muss, sodass Templates ohne sie genau wie vorher gerendert werden. Ein Test bildet außerdem einen Hash über das gerenderte Raster jedes mitgelieferten Templates und schlägt fehl, wenn sich auch nur ein Punkt verschiebt.",
        "All das ist auf Rasterebene verifiziert. Der Drucker hat ein Router-Etikett mit jeder Bestätigung fertiggestellt, aber eine systematische physische Prüfung, mit einem Lineal am Raster des Kalibrier-Templates und dem Produktionsscanner an jedem Barcode, gehört zur Hardwarevalidierung, die noch nicht protokolliert wurde.",
      ],
    },
  ],
};
