// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Word-Vorlage in Node.js befüllen, wenn Word die Platzhalter zerteilt",
  "description": "Wie RPOMS den eigenen Lieferschein des Büros als .docx mit JSZip befüllt: über Word-Runs verteilte Platzhalter, ein Ersetzen in zwei Durchgängen und ein Excel-Tracker daneben.",
  "tags": [
    "DOCX",
    "JSZip",
    "ExcelJS",
    "Node.js",
    "Next.js",
    "Dokumentenerzeugung",
  ],
  "seoTitle": "Word-Vorlage (.docx) in Node.js mit JSZip befüllen",
  "sections": [
    {
      "heading": "Das Problem: Papierkram, der bereits ein Format hat",
      "body": [
        "In RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, geht jede Lieferung mit einer Delivery Order hinaus. Das Büro hatte diesen Lieferschein bereits als Word-Dokument, mit eigenem Layout, Rahmen, Schriften und Logo, und der Kunde erwartete, dass er genau so aussieht. Meine erste Version zeichnete den Schein in HTML nach. Sie kam nah heran, passte aber nie ganz, und ein Lieferschein, der fast wie der echte aussieht, ist schlimmer als gar keine zweite Ausfertigung.",
        "Also habe ich aufgehört, ihn zu zeichnen. Der Generator öffnet jetzt die tatsächliche .docx des Büros, in der die Angaben einer echten Lieferung durch Platzhalter ersetzt wurden, befüllt diese Platzhalter und gibt die Datei zurück. Heraus kommt das Dokument, das das Büro ohnehin druckt. Dieser Artikel richtet sich an alle, die in Node.js ein Word-Dokument aus einer Vorlage erzeugen müssen, ohne schwere Templating-Bibliothek, und festgestellt haben, dass einfaches Suchen und Ersetzen die Hälfte der Platzhalter übersieht.",
      ],
    },
    {
      "heading": "Eine .docx ist ein Zip, und der Text steckt in word/document.xml",
      "body": [
        "Eine .docx-Datei ist ein Zip-Archiv. Der Inhalt des Dokuments ist eine einzige XML-Datei, `word/document.xml`. JSZip kann das Archiv öffnen, diese Datei als String lesen und zurückschreiben; der ganze Generator lautet also: Vorlage laden, einen String bearbeiten, wieder zippen.",
        {
          "caption": "Die Grundform von buildDoDocx() in RPOMS, gekürzt.",
        },
        "Ein Next.js-Route-Handler gibt diesen Buffer mit dem Word-MIME-Type und einem `Content-Disposition`-Dateinamen zurück, der der Namenskonvention des Büros folgt, wobei der Schrägstrich der DO-Nummer zu einem Unterstrich wird. JSZip war im Projekt zuvor nur als Abhängigkeit von ExcelJS vorhanden; ich habe es als direkte Abhängigkeit aufgenommen, als der Generator anfing, sich darauf zu stützen.",
      ],
    },
    {
      "heading": "Warum einfaches Ersetzen Platzhalter übersieht: Word-Runs",
      "body": [
        "Word speichert eine Textzeile nicht als einen String. Es speichert einen Absatz (`<w:p>`) aus Runs (`<w:r>`), jeder mit eigenem Textknoten (`<w:t>`). Eine Run-Grenze entsteht überall dort, wo sich Formatierung, Rechtschreibprüfungsstatus oder Bearbeitungsverlauf geändert haben, und das oft mitten in einem Wort. Der Platzhalter, den Sie als `Location XXXX` eingetippt haben, kann als `Location X` in einem Run und `XXX` im nächsten gespeichert sein. Eine Suche im XML nach `Location XXXX` findet nichts.",
        "Der Generator arbeitet deshalb in zwei Durchgängen, und beide laufen immer. Der erste ersetzt jedes Vorkommen, das vollständig in einem Run steht. Der zweite geht Absatz für Absatz vor: Er fügt den Text aller Runs zusammen, und wenn der zusammengefügte Text den Platzhalter noch enthält, ersetzt er ihn dort und schreibt das gesamte Ergebnis in den ersten Run, während er die anderen leert.",
        "Dass beide Durchgänge jedes Mal laufen, ist wichtig. Der Name des Kunden steht zweimal auf dem Schein, unter CUSTOMER und unter SHIP TO. In der echten Vorlage war eines davon ein einzelner Run und das andere zerteilt. Ein Generator, der nach erfolgreichem ersten Durchgang aufhört, würde eines befüllen und beim anderen `Location XXXX` stehen lassen.",
        {
          "label": "Kompromiss",
          "text": "Der zweite Durchgang legt den Text des Absatzes in seinen ersten Run, sodass jede Formatierung verloren geht, die sich zwischen den Runs dieses Absatzes unterschied. Für diesen Schein ist das akzeptabel, da jeder Platzhalter in einer schlicht formatierten Zelle steht. Für einen Absatz, der fetten und normalen Text mischt, wäre es das nicht.",
        },
      ],
    },
    {
      "heading": "Platzhalter-Design: längere zuerst und nie ein Wort wiederverwenden",
      "body": [
        "Zwei weitere Regeln entstanden aus Bugs, nicht aus Planung.",
        "Längere Platzhalter werden zuerst ersetzt, damit ein kurzer nicht innerhalb eines längeren greift. Die Ersetzungsliste ist von Hand sortiert, mit einem Kommentar, der das festhält.",
        "Ein Platzhalter darf nie Text sein, der auch regulär im Dokument vorkommt. Die Vorlage nutzte ursprünglich `QTY` für die Mengenzelle, und die Spaltenüberschrift lautet ebenfalls `QTY`. Das Befüllen der einen befüllte beide, und die Kopfzeile druckte die Menge: `No | DESCRIPTION | PRODUCT CODE | S/N | 250`. Die Wertzelle hat jetzt einen eigenen Platzhalter, `QTY_TOTAL`, und die Überschrift bleibt, wie sie ist. Die Regel, die ich daraus mitgenommen habe: Ein Platzhalter wie `Name XXX` oder `REF-XXXX-XX-XXX` sollte etwas sein, das kein echter Wert und keine Beschriftung auf der Seite je enthalten würde.",
        "Der Adressblock lieferte die letzte Lektion. Der Schein hat drei Adresszeilen, und die Adresse eines Kunden hat vier. Die erste Version ließ die vierte Zeile ohne jede Warnung weg, was eine unvollständige Adresse auf einem Lieferschein hinterlässt. Jetzt werden weniger als drei Zeilen mit leeren Strings aufgefüllt, sodass `Address Line 3` nie gedruckt wird, und mehr als drei werden in die letzte Zeile zusammengelegt statt abgeschnitten.",
      ],
    },
    {
      "heading": "Escaping, und ein doppeltes Escaping, das ich noch nicht behoben habe",
      "body": [
        "Werte, die in XML eingesetzt werden, müssen escaped werden: `&`, `<` und `>` werden zu Entities. RPOMS escaped jeden Wert vor dem Ersetzen. Für den ersten Durchgang, der auf rohem XML arbeitet, ist das korrekt.",
        "Im zweiten Durchgang stimmt es nicht ganz. Der zusammengefügte Run-Text wird direkt aus dem XML gelesen und ist daher bereits escaped, und der eingesetzte Wert wurde ebenfalls escaped. Der Produktivcode escaped das zusammengefügte Ergebnis dann noch einmal. Wenn ein Platzhalter über Runs verteilt ist und dieser Absatz ein `&`, `<` oder `>` enthält, sei es im Wert oder bereits im Text, würde der Schein die Entity (`&amp;`) statt des Zeichens zeigen. Das passiert nur auf diesem schmalen Pfad, aber es ist ein echter Bug, und er steckt noch im Code. Die korrekte Version schreibt den zusammengefügten Text zurück, ohne ihn erneut zu escapen:",
        {},
      ],
    },
    {
      "heading": "Der Tracker daneben: Excel im Spaltenlayout des Kunden",
      "body": [
        "Jede Lieferung erzeugt außerdem eine Tracker-Liste, die Tabelle pro Seriennummer, die der Kunde führt. Diese wird mit ExcelJS von Grund auf erzeugt, folgt aber demselben Prinzip: das Layout des Büros exakt übernehmen, statt ein besseres zu erfinden.",
        "Die Route erstellt eine Zeile pro Seriennummer über die Lieferungen, die der Nutzer im Verlaufsbildschirm angehakt hat. Standardmäßig exportiert sie nie den gesamten Verlauf. Die Spalten folgen der Tabelle des Büros, mit einer Ergänzung: Box Number steht direkt vor Serial Number, sodass sich ein ausgelieferter Router bis zu dem Karton zurückverfolgen lässt, in dem er das Haus verlassen hat. Die Modellbezeichnung aus dem Register wird auf die zwei Spalten der Tabelle aufgeteilt, die Marke in Display Name und der Rest in Model, und die beim Scannen gewählte Gehäusefarbe wird so angehängt, wie die Tabelle es erwartet, zum Beispiel `AR2140, BLK`.",
        {},
        "Aller Text bleibt schwarz, und nur die Füllfarben tragen Bedeutung, so wie die Tabelle des Büros gelesen wird. Auch der Dateiname folgt der Konvention des Büros: das Lieferdatum als DDMMYY, dann das Kürzel des Kunden. Mischt ein Export mehrere Kunden, steht dort `MIXED`, statt einen davon auszuwählen. `wb.xlsx.writeBuffer()` geht mit dem Tabellen-MIME-Type aus dem Route-Handler zurück. Exporte mit von Hand eingegebenem Text brauchen außerdem Escaping gegen Formel-Injection, das in [Gestufter CSV-Import](/blog/staged-csv-import-for-operational-data) behandelt wird.",
      ],
    },
    {
      "heading": "Was ich wieder genauso machen würde",
      "body": [
        {
          "items": [
            "Das Dokument befüllen, das die Leute bereits verwenden, statt es nachzubauen. Die Vorlage ist die Spezifikation, und ein PDF ist schlicht dieses Dokument, aus Word als PDF gespeichert. Ein bytegetreues serverseitiges PDF steht noch im Backlog und ist nicht umgesetzt.",
            "Davon ausgehen, dass jeder Platzhalter über Runs verteilt sein kann, und den Durchgang auf Absatzebene jedes Mal ausführen.",
            "Platzhalter so wählen, dass sie nicht mit echtem Text verwechselt werden können, und sie nach Länge absteigend sortieren.",
            "Genau einmal escapen. Festhalten, welche Strings Rohtext und welche bereits XML sind.",
            "Nie Daten weglassen, damit sie in eine Vorlage passen. Sie in den vorhandenen Platz falten und einen Menschen draufschauen lassen.",
          ],
        },
        "Das Liefermodul, zu dem dies gehört, einschließlich der Prüfung der gescannten Ladung, bevor überhaupt Papiere erstellt werden, ist auf der [RPOMS-Projektseite](/work/rpoms) beschrieben. Wie Register und Verpackung ist es fertig, wird aber hinter der Schreibsperre in Produktion zurückgehalten, während das Programm die Freigabe durchläuft.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
