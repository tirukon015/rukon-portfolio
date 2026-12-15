// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine mehrstufige Aufbereitungspipeline in Excel modellieren",
  "description": "Ein Laptop auf seinem Weg durch einen Excel-Bestandstracker: Vollständigkeitsprüfung, automatische Übergabeliste, Status aus Häkchen, E-Commerce-Zählungen und Garantie per EDATE.",
  "tags": [
    "Excel",
    "Bestand",
    "Workflow",
    "XLOOKUP",
    "EDATE",
    "Dynamische Arrays",
  ],
  "seoTitle": "Eine mehrstufige Bestandspipeline in Excel",
  "sections": [
    {
      "heading": "Das Problem: ein Gerät, mehrere Abteilungen, eine Arbeitsmappe",
      "body": [
        "Ein aufbereiteter Laptop durchläuft bei einem etablierten malaysischen Technologieunternehmen den Wareneingang, eine Hardwareprüfung, eine Softwareprüfung, die Qualitätskontrolle und das E-Commerce-Team, das ihn zum Verkauf einstellt, bis er verkauft ist und seine Garantie beginnt. Jede Abteilung muss ihre eigene Warteschlange sehen, und die Geschäftsleitung braucht Zählungen und Zeiten über alle hinweg. Vor jedem Websystem lief all das im internen Stock Tracker, einer Excel-Arbeitsmappe mit Makros, an der ich ab ihrem Start am 1 July 2025 gearbeitet und die ich gepflegt habe (Projektseite: [/work/itms](/work/itms)).",
        "Dieser Artikel begleitet ein Gerät durch die Arbeitsmappe und zeigt die Formel bei jedem Schritt. Die Identifikatoren und das Audit-Protokoll haben eigene Artikel, deshalb tauchen sie hier nur dort auf, wo die Pipeline sie nutzt. Alle Beispielwerte sind erfunden, und Preise sind weggelassen.",
        {
          "steps": [
            "Wareneingang",
            "Übergabe, wenn vollständig",
            "Hardwareprüfung",
            "Softwareprüfung",
            "QC-Prüfung",
            "E-Comm",
            "Eingestellt",
            "Verkauft, Garantie beginnt",
          ],
          "caption": "Die Stufen, wie der Tracker sie benennt.",
        },
      ],
    },
    {
      "heading": "Wareneingang: eine Vollständigkeitsprüfung, bevor sich etwas bewegt",
      "body": [
        "Die Mitarbeitenden im Wareneingang erfassen ein Gerät über Drop-downs: Quelle, Marke, Modell (abhängig von der Marke), CPU und Generation, dazu eine Modellnummer als Freitext. Formeln ergänzen die Seriennummer, einen lesbaren Namen und die Barcode-SKU, wie in [Barcode- und Gruppen-SKUs in Excel erzeugen](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin) beschrieben.",
        "Die letzte Spalte ist die Schranke. Sie meldet das Gerät erst dann als bereit zur Weitergabe, wenn jede Pflichtzelle ausgefüllt ist:",
        {
          "caption": "Sieben Zellen: Seriennummer, Quelle, Marke, Modell, Modellnummer, CPU und Generation.",
        },
        "Eine halb erfasste Zeile erreicht nie die Techniker. Ein Zähler pro Marke oben im Blatt (ein COUNTIFS für jede Marke) gibt dem Wareneingang einen schnellen Überblick darüber, was angekommen ist. Ein Scanfeld sucht ein Gerät per XLOOKUP anhand seines Barcodes. Nach einem Nutzerwunsch im August 2025 liefert es außerdem die Zelladresse des Geräts mit `ADDRESS(MATCH(...))`, sodass die Mitarbeitenden direkt zur Zeile springen können.",
      ],
    },
    {
      "heading": "Die Übergabe: eine per Formel gebaute Warteschlange im nächsten Blatt",
      "body": [
        "Das Technikerblatt kopiert keine Zeilen. Seine SKU-Spalte zieht das k-te Gerät, das im Wareneingang als \"To be check\" markiert ist, und jedes andere Attribut wird über diese SKU nachgeschlagen:",
        {
          "caption": "Vereinfacht. k stammt aus ROWS($L$3:L4), das pro Zeile um eins wächst.",
        },
        "RAM und SSD werden hier statt im Wareneingang eingetragen, weil die Techniker sie bestätigen. Der Anzeigename wird dann mit `TEXTJOIN(\" / \", TRUE, name, ram, ssd)` neu zusammengesetzt.",
        "Dieses Muster hat ein inhärentes Risiko, das man kennen sollte. Die nachgeschlagenen Spalten sind Formeln, die an die Position in der Warteschlange gebunden sind, aber die Spalten, in die Techniker tippen (Häkchen, RAM, Notizen), sind einfache Werte direkt daneben. Erfüllt ein früheres Gerät im Wareneingang die Schranke nicht mehr oder wird darüber eine Zeile eingefügt, verschiebt sich die Formelseite um eine Zeile, die getippte Seite aber nicht. Mir ist nicht bekannt, dass das passiert ist, aber genau auf diese Art von Versatz zielte die Überarbeitung vom January 2026, die im Änderungsprotokoll mit \"to minimize human error\" beschrieben ist. Ihr Ansatz war, Bearbeitungen auf ein separates Aktualisierungsblatt zu verlagern.",
      ],
    },
    {
      "heading": "Status aus den Häkchen der Abteilungen",
      "body": [
        "Jede Abteilung hat eine Häkchenspalte (Hardware, Software, QC, E-Commerce), und es gibt ein Verkauft-Häkchen. Der Status wird aus den Häkchen abgeleitet statt eingetippt, die Abteilung, die die Arbeit erledigt hat, erfasst sie also, indem sie ihre eigene Spalte abhakt:",
        {
          "caption": "Pseudocode des verschachtelten IF. Jeder Test prüft die Häkchenzellen auf ein Häkchen.",
        },
        "Der Status nennt die Warteschlange, in der ein Gerät wartet, nicht die gerade erledigte Arbeit: Sobald Hardware abgehakt ist, steht das Gerät in \"Software Check\". Bedingte Formatierung färbt jeden Status ein, sodass ein Techniker die Spalte nach seiner Farbe absuchen kann. Die Statusänderungen sind das, was das Protokollierungsmakro in [Jede Statusänderung in Excel mit VBA protokollieren](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) aufzeichnet.",
        "In der Kopie vom April 2026 trägt die Statusspalte außerdem ein Drop-down mit Status. Diese Liste enthält Ausnahmezustände wie das Versenden eines Geräts oder das Auslagern einer Reparatur, die die Häkchen nicht ausdrücken können, und nur ein Teil der Zeilen enthält noch die Formel. Per Häkchen abgeleiteter und von Hand gewählter Status existieren nebeneinander, typisch für eine Arbeitsmappe, die auf echte Ausnahmen getroffen ist.",
      ],
    },
    {
      "heading": "E-Commerce: Varianten zählen, und das Alter",
      "body": [
        "Das E-Commerce-Team arbeitet mit einem Übersichtsblatt, das verkaufbare Varianten statt Geräte zählt. Es listet jeden Gruppen-SKU-Schlüssel, der irgendein Gerät im Status E-Comm oder Posted hat, einmal auf und zählt sie:",
        {
          "caption": "Das + innerhalb von FILTER ist ein ODER zweier Bedingungen.",
        },
        "Nach dem Einstellen stammt das Einstelldatum des Geräts aus dem Audit-Protokoll (`MAXIFS` des Protokollzeitstempels für diese SKU und den Status Posted). Das Alter ist `TODAY()` minus dieses Datum, solange das Gerät noch eingestellt ist, und die bedingte Formatierung der SKU-Zelle nutzt diesen Alterswert. Ein Aktualisierungsblatt schlüsselt den Bestand außerdem nach Marke und Stufe auf, sodass die Zählungen pro Abteilung in einem einzigen Raster sichtbar sind.",
      ],
    },
    {
      "heading": "Verkauft: ein gestempeltes Datum und eine Garantie per EDATE",
      "body": [
        "Verkauft wird über einen Sold-Button (ein Makro, das nach dem Barcode fragt, ergänzt in Version 7 vor dem Start) oder durch Abhaken der Verkauft-Spalte. Ein Blattereignis soll beim Setzen des Häkchens das heutige Datum in die Zelle für das Verkaufsdatum stempeln, aber nur, wenn diese Zelle leer ist, damit eine spätere Korrektur des Häkchens das Verkaufsdatum nicht verschiebt. In der Kopie vom April 2026 war die fest codierte Spaltennummer dieses Handlers von der Verkauft-Spalte weggedriftet, ein Fehlerbild, das in [Warum mein VBA Spalten über den Kopfzeilennamen zuordnet](/blog/vba-map-columns-by-header-name-not-column-number) behandelt wird.",
        "Die Garantiedauer ist ein Drop-down mit den Werten \"3 Months\", \"6 Months\" und \"12 Months\". Das Enddatum liest die Zahl aus dem Text und addiert sie per EDATE:",
        {},
        "Zwei kleine Details sind es wert, übernommen zu werden. Das Anhängen eines Leerzeichens vor FIND bedeutet, dass ein Wert ohne Leerzeichen, etwa eine nackte \"12\", trotzdem geparst wird, statt einen Fehler zu liefern. Das abschließende `- 1` sorgt dafür, dass eine am 15 March verkaufte Dreimonatsgarantie am 14 June endet, nicht am 15 June. EDATE behandelt außerdem Monatsenden korrekt, was das Addieren von 30-Tage-Blöcken nicht tut.",
        "Die Geschäftsleitung sieht die Verkäufe in einer Verkaufsliste, gebaut mit demselben INDEX/SMALL(IF(...))-Muster wie die Technikerwarteschlange, aber nach dem Verkauft-Häkchen gefiltert, sowie in einem Tagesblatt, das Abschlüsse pro Abteilung aus dem Protokoll zählt. Als ein etabliertes malaysisches Technologieunternehmen diese Pipeline 2026 in das web-basierte ITMS überführte, das ein anderer Entwickler im Unternehmen gebaut hat, kamen dieselben Stufennamen mit. Wie sich der Rest der Arbeitsmappe auf Datenbanktabellen abbilden lässt, ist Thema eines eigenen Artikels dieser Reihe.",
      ],
    },
  ],
};
