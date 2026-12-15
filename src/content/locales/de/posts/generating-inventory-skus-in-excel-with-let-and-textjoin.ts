// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Barcode- und Gruppen-SKUs in Excel aus Spezifikationsspalten erzeugen",
  "description": "Wie ein Excel-Bestandstracker mit LET und TEXTJOIN eine Seriennummer pro Marke über 99 hinaus, eine Barcode-SKU und einen Variantenschlüssel erzeugte, und wo Formel-IDs brechen.",
  "tags": [
    "Excel",
    "LET",
    "TEXTJOIN",
    "SKU",
    "Barcode",
    "Lagerverwaltung",
  ],
  "seoTitle": "Lager-SKUs in Excel mit LET und TEXTJOIN erzeugen",
  "sections": [
    {
      "heading": "Das Problem: Jeder Laptop braucht ein Etikett, bevor man viel über ihn weiß",
      "body": [
        "Ein Betrieb für aufbereitete Laptops erhält Geräte in Chargen, aus mehr als einer Quelle, und jedes Gerät braucht am Tag seiner Ankunft ein scanbares Etikett. Danach findet jede Abteilung das Gerät durch Scannen. Ein E-Commerce-Team braucht zudem eine zweite Kennung: eine, die für jedes Gerät gleich ist, das unter demselben Listing verkauft wird, damit ein Dell mit 16 GB und 512 GB als ein Produkt im Regal gezählt werden kann, obwohl jedes Gerät sein eigenes Etikett hat.",
        "Bei einem etablierten malaysischen Technologieunternehmen lief das über den hauseigenen Stock Tracker, eine Excel-Arbeitsmappe mit Makros, an der ich gearbeitet und die ich gepflegt habe. Sie ging am 1. Juli 2025 live (die Projektseite ist [/work/itms](/work/itms)). Sie erzeugte drei Kennungen per Formel und ohne Makros: eine Seriennummer pro Marke, eine Barcode-SKU für das Etikett und einen Gruppen-SKU-Schlüssel für E-Commerce-Varianten. Dieser Artikel erklärt, wie jede davon funktioniert, auf welche Sonderfälle sie stießen und welche eine Eigenschaft eine per Formel erzeugte ID riskant macht. Die Beispiele unten verwenden erfundene Werte.",
      ],
    },
    {
      "heading": "Eine Seriennummer pro Marke, die über 99 hinaus weiterläuft",
      "body": [
        "Die Seriennummer besteht aus den ersten beiden Buchstaben der Marke plus einer laufenden Zählung, wie viele Geräte mit diesem Präfix oberhalb der aktuellen Zeile vorkommen. Die erste Version war nur Präfix und Zählung. Bei 100 brach das optisch: Das Änderungsprotokoll des Trackers verzeichnet am 1. August 2025 ein Update für \"SKU update on over 100 units\" (DE99, dann DEA0 und DEB0 bei 200). Die Hunderter der Zählung wurden zu einem Buchstaben, was die Seriennummern kurz hielt:",
        {
          "caption": "Vereinfacht aus dem Tracker. CHAR(65) ist A, also wird 100 zu DEA0, 105 zu DEA5 und 200 zu DEB0.",
        },
        "LET ist das, was das lesbar hält. Ohne LET tauchen `LEFT(Brand,2)` und das COUNTIF jeweils drei- oder viermal in einem verschachtelten IF auf, und eine Änderung an einer Kopie verfehlt stillschweigend die anderen. Mit LET hat jeder Zwischenwert einen Namen, und das abschließende IF liest sich wie die Regel, die es umsetzt.",
        "Das Schema hat Grenzen, die man kennen sollte, bevor man es übernimmt. Zwei Marken, deren Namen mit denselben zwei Buchstaben beginnen, würden sich eine Folge teilen. Die Markenliste im Tracker hatte kein solches Paar, aber nichts erzwingt das. Nach Z (2.600 bis 2.699) liefert CHAR Satzzeichen, das Schema hat also eine Obergrenze. Außerdem wird die Seriennummer nach dem Buchstaben nicht mit Nullen aufgefüllt, sodass DEA5 und DEA50 unterschiedlich lang sind. Für einen Scanner ist das in Ordnung, in einer sortierten Spalte sieht es aber falsch aus.",
      ],
    },
    {
      "heading": "Die Barcode-SKU: Spezifikationsspalten mit TEXTJOIN verketten",
      "body": [
        "Die Etiketten-SKU wird aus der Seriennummer und den Spezifikationsspalten gebildet, die das Wareneingangspersonal aus Dropdowns auswählt: Marke, Modell, eine frei eingegebene Modellnummer, CPU und CPU-Generation. Die Formel läuft erst, wenn die Marke ausgefüllt ist, sodass eine halb ausgefüllte Zeile leer bleibt, statt eine unvollständige SKU zu erzeugen, die jemand drucken könnte.",
        {
          "caption": "Erfundenes Beispiel: DE12 + LATI + 7400 + i7 + 8G ergibt DE12LATI7400i78G.",
        },
        "TEXTJOIN mit `TRUE` als zweitem Argument überspringt leere Zellen. Die Barcode-SKU nutzt kein Trennzeichen, hier spielt das also kaum eine Rolle. Für den Gruppenschlüssel mit Bindestrichen weiter unten spielt es eine große: Mit `&` und fest eingetragenen Bindestrichen hinterlässt eine leere Zelle einen doppelten Bindestrich im Schlüssel, und TEXTJOIN lässt ihn einfach weg.",
        "Die Seriennummer am Anfang macht die Barcode-SKU eindeutig. Der Spezifikationsteil ist nur dazu da, damit ein Mensch auf dem Etikett ungefähr ablesen kann, was das Gerät ist. Diese Lesbarkeit hat ihren Preis: Eine lange Modellnummer macht die SKU länger, als als 1D-Barcode auf ein kleines Thermoetikett passt. Das Benutzerhandbuch des Trackers beschreibt eine Info-Zelle, die rot wird, wenn die SKU zu lang ist, um als Barcode gedruckt zu werden, und weist das Personal an, die frei eingegebene Modellnummer zu kürzen. Am 4. August 2025 ergänzt das Änderungsprotokoll \"use of QR code for long SKU instead of barcode\". Ein QR-Code fasst denselben String auf viel kleinerer Fläche.",
      ],
    },
    {
      "heading": "Der Gruppen-SKU-Schlüssel: eine Kennung pro verkaufbarer Variante",
      "body": [
        "Das E-Commerce-Team musste nicht wissen, um welches Gerät es sich handelte. Es musste wissen, zu welchem Listing es gehörte. Der Gruppenschlüssel lässt die Seriennummer weg und behält nur die Merkmale, zwischen denen ein Käufer wählt, darunter RAM, Speicher und ob der Bildschirm ein Touchscreen ist, verbunden mit Bindestrichen, damit der Schlüssel lesbar bleibt:",
        {
          "caption": "Vereinfacht. Erfundenes Beispiel: SHP-LAT-7400-i7-8G-16-512-T. Der erste Teil ist eine Klassifizierungsspalte mit zwei Werten im Tracker.",
        },
        "Jedes Gerät mit demselben Schlüssel ist für das Listing dasselbe Produkt. Dadurch wurde das E-Commerce-Übersichtsblatt zu einer kurzen Formel statt einer manuellen Zählung: `UNIQUE(FILTER(group keys, status is E-Comm or Posted))` listet jede Variante einmal auf, und ein COUNTIFS daneben zählt, wie viele mit diesem Schlüssel sich aktuell in diesen beiden Status befinden. Das Änderungsprotokoll datiert die Gruppen-SKU auf den 17. Juni 2025, also vor dem Go-live.",
        "Kürzen auf feste Breite hat eine Eigenheit, auf die man testen sollte. `LEFT(RAM, 2)` macht aus \"16GB\" \"16\", aber aus \"8GB\" \"8G\". Beides bleibt eindeutig, die Gruppierung funktioniert also, aber der Schlüssel ist weniger einheitlich, als er aussieht. Wer einen solchen Schlüssel baut, sollte jeden Wert aufschreiben, der in jeder Spalte tatsächlich vorkommen kann, und prüfen, was das Kürzen mit jedem davon macht.",
      ],
    },
    {
      "heading": "Warum eine per Formel erzeugte ID fragil ist",
      "body": [
        "Die Seriennummernformel zählt die passenden Zeilen oberhalb der aktuellen. Die Seriennummer ist also eine Funktion der Zeilenposition, keine gespeicherte Tatsache. Wird eine Zeile gelöscht oder die Tabelle sortiert, wird jede spätere Seriennummer mit demselben Präfix neu berechnet. Die bereits auf Laptops geklebten Etiketten nicht. Ich habe in der Arbeitsmappe keinen Hinweis gefunden, dass das ein Problem verursacht hat, und der Betrieb hat meist nur Zeilen angehängt. Aber es ist eine Eigenschaft der Formel, und es ist das Erste, wovor ich jeden warnen würde, der das Muster übernimmt.",
        "Die üblichen Gegenmaßnahmen in Excel laufen alle darauf hinaus, den berechneten Wert in einen gespeicherten zu verwandeln: ihn nach der Vergabe als Wert einfügen oder ein Makro ihn beim Anlegen der Zeile schreiben lassen. Jede davon gibt genau das auf, was die Formel attraktiv gemacht hat: dass niemand an etwas denken muss.",
        {
          "label": "Faustregel",
          "text": "Ein Wert, der gedruckt und auf einen physischen Gegenstand geklebt wird, darf nie neu berechnet werden. Einmal ableiten, dann speichern.",
        },
      ],
    },
    {
      "heading": "Was ins Web-ITMS übernommen wurde",
      "body": [
        "2026 verlagerte ein etabliertes malaysisches Technologieunternehmen den Workflow in eine Webanwendung. Gebaut hat sie ein anderer Entwickler im Unternehmen, nicht ich; ich unterstütze bei Fehlersuche und Wartung gemeinsam mit ihm. Dieselben zwei Kennungen blieben erhalten, und zwei Schwächen des Trackers wurden in diesem Design behoben. Das sichtbare Seriennummernschema ist dasselbe (Präfix, dann ein Buchstabe ab 100), aber die nächste Seriennummer wird aus der höchsten vorhandenen Seriennummer für dieses Präfix abgeleitet und im Gerätedatensatz gespeichert, sodass sie nicht von der Zeilenreihenfolge abhängt. Die Zusammensetzung von Barcode-SKU und Gruppenschlüssel ist nicht mehr fest in einer Formel verankert. Sie ist eine geordnete Liste von Feldern in einer Konfiguration, ohne Trennzeichen verbunden für den Barcode und mit Bindestrichen für den Gruppenschlüssel.",
        "Auch das Drucken ist umgezogen. Etiketten wurden aus dem Tracker auf einem NIIMBOT-Drucker gedruckt, und das Websystem druckt beide SKUs über die [RPOMS Print Engine](/work/rpoms-print-engine), mein eigenes Projekt, das dieselbe Art Drucker per Web Bluetooth ansteuert. Diese Seite beschreibt [Etiketten aus dem Browser per Web Bluetooth drucken](/blog/printing-labels-from-the-browser-over-web-bluetooth). Wie der Tracker anschließend jede SKU durch die Abteilungen verfolgte, behandelt [Jede Statusänderung in Excel mit VBA protokollieren](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time).",
      ],
    },
  ],
};
