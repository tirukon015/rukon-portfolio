// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Kilometerzähler-Foto lesen: Vorverarbeitung, Tesseract.js und Plausibilität",
  "description": "Die Web-App von DriveKeep liest vier mit sharp vorverarbeitete Varianten eines Kilometerzähler-Fotos mit Tesseract.js und bewertet jeden Kandidaten am vorigen Stand.",
  "tags": [
    "OCR",
    "Tesseract.js",
    "sharp",
    "Node.js",
    "Bildvorverarbeitung",
    "Next.js",
  ],
  "seoTitle": "Kilometerzähler-OCR mit Tesseract.js, sharp und Prüfungen",
  "sections": [
    {
      "heading": "Warum Kilometerzähler ein schwieriges OCR-Ziel sind",
      "body": [
        "In [DriveKeep](/work/drivekeep), meinem Tank- und Wartungsprotokoll, beginnt ein Tankvorgang mit zwei Fotos: dem Tankbeleg und dem Kilometerzähler. Der Kilometerstand ist der wichtigere der beiden Werte, weil jede Strecke und jeder Verbrauchswert aus der Differenz zwischen Ständen berechnet wird. Eine falsch gelesene Ziffer verfälscht die Zahlen des nächsten Tankvorgangs.",
        "Es ist auch das schwierigere Foto. Ein Kombiinstrument liegt hinter gewölbtem Glas, ist oft von innen beleuchtet, manchmal mit hellen Ziffern auf dunklem Grund, manchmal ein Segment-LCD, meist mit Tageskilometerzähler, Uhr und Temperaturanzeige im selben Bild. Eine universelle OCR-Engine wie Tesseract liest Text auf Papier gut; ein Foto eines Kombiinstruments ist etwas anderes.",
        "Dieser Artikel beschreibt die serverseitige Pipeline in der Next.js-Web-App von DriveKeep, also den Teil, der live und getestet ist. Er richtet sich an Entwickler, die Tesseract.js oder ähnliche Engines auf Fotos von Displays, Zählern oder Anzeigen einsetzen, bei denen der erwartete Wert eine Zahl mit bekannter Historie ist.",
      ],
    },
    {
      "heading": "Mehrere vorverarbeitete Varianten statt einer Vermutung",
      "body": [
        "Keine einzelne Vorverarbeitungseinstellung passt zu jedem Foto: Was ein dunkles Foto rettet, ruiniert eines mit Blendlicht. Deshalb erzeugt der Server mit sharp mehrere Varianten des Bildes und lässt die Ergebnisse gegeneinander antreten. Für Kilometerzähler skaliert er auf eine Breite von 1,200 Pixeln (Belege bekommen 1,600) und erzeugt vier:",
        {
          "caption": "Vereinfacht aus preprocessImageForOcr in src/lib/ocr.ts; jede Variante wird als PNG kodiert.",
        },
        "Die invertierte Variante ist die, die speziell für Kilometerzähler gedacht ist. Tesseract erwartet dunklen Text auf hellem Grund, und viele Kombiinstrumente sind genau umgekehrt.",
      ],
    },
    {
      "heading": "Zwei Lesemodi pro Variante",
      "body": [
        "Jede Variante wird von einem einzigen Tesseract.js-Worker zweimal gelesen. Der erste Durchlauf liest nur Ziffern: eine Zeichen-Whitelist von `0123456789` und der Seitensegmentierungsmodus für eine einzelne Zeile, und jede Folge von vier bis sieben Ziffern zwischen 1,000 und 999,999 wird mit der Konfidenz des Durchlaufs zu einem Kandidaten. Der zweite Durchlauf liest auch Buchstaben, im automatischen Segmentierungsmodus, und übergibt den Text demselben Regex-Parser, den die Belege nutzen; dieser sucht nach einer Zahl hinter Bezeichnungen wie ODO, KM, MI oder mileage und akzeptiert nur eine, die mindestens dem vorigen Stand entspricht.",
        "Ein Foto kann also bis zu acht Lesungen liefern, manche ohne Bezeichnung, manche mit, alle mit einer Konfidenz. Der nächste Schritt entscheidet zwischen ihnen.",
      ],
    },
    {
      "heading": "Kandidaten am vorigen Stand bewerten",
      "body": [
        "Die App weiß etwas, das Tesseract nicht weiß: den zuletzt erfassten Kilometerstand des Fahrzeugs. Kilometerzähler zählen nur aufwärts, und zwischen zwei Tankvorgängen steigen sie um einige hundert Kilometer, nicht um Hunderttausende. Die Bewertung nutzt das direkt:",
        {
          "caption": "Aus performOdometerOcr. Eine hinter einer Bezeichnung gefundene Lesung bekommt +50; eine, die höchstens 50,000 km über dem vorigen Stand liegt, bekommt +40.",
        },
        "In einem Test der Pipeline mit einem synthetischen Kilometerzähler-Bild las der reine Ziffern-Durchlauf `053261` als `953261`, die klassische Verwechslung einer führenden Null mit einer Neun. Diese Lesung wurde nicht durch eine Sonderregel gelöscht. Sie hat einfach verloren: Sie liegt weit mehr als 50,000 km über dem vorigen Stand und bekam daher keinen Plausibilitätsbonus, 53,261 dagegen schon, und 53,261 wurde verwendet. Die Konfidenz von Tesseract allein hätte das nicht erkannt; das Domänenwissen schon.",
        "Belege werden anders bewertet, nämlich danach, in wie viele Felder sich der Text einer Variante parsen lässt (Liter und Gesamtbetrag zählen am meisten, dann Preis und Tankstelle, dann Datum), plus ihrer Konfidenz, und die Werte der am besten bewerteten Variante werden verwendet.",
      ],
    },
    {
      "heading": "Ein Vorschlag, dann serverseitige Regeln",
      "body": [
        "Was auch immer die OCR liefert, füllt nur ein bearbeitbares Formular. Der Eigentümer prüft die Zahlen und tippt auf Confirm & Save, und erst dann erreicht der Tankvorgang die API, die ihre eigenen Regeln anwendet, egal woher die Zahlen kamen: Ein Kilometerstand unter dem des letzten Tankvorgangs wird mit 400 abgelehnt, und ein Tankvorgang, der wie ein Duplikat eines bestehenden aussieht, bekommt ein 409. Die OCR darf sich irren, weil sie nie selbst etwas schreibt. Wie aus diesen Kilometerständen Verbrauchswerte werden, steht in [Gemessen oder geschätzt](/blog/measured-vs-estimated-fuel-economy-full-tank-method).",
        "Die Route enthält außerdem einen optionalen Cloud-Extraktionspfad, der ein gehostetes Vision-Modell aufruft, wenn ein API-Key konfiguriert ist. Die Projektdokumentation führt ihn als nicht konfiguriert; alles hier Beschriebene ist die lokale Tesseract-Pipeline.",
      ],
    },
    {
      "heading": "Was gemessen ist und was nicht",
      "body": [
        "Die Pipeline wurde nur mit synthetischen Bildern erprobt: ein synthetischer Beleg, gelesen als 22.45 L, RM 2.05 pro Liter und RM 46.02, und der oben genannte synthetische Kilometerzähler. Es wird keine Genauigkeitszahl behauptet, weil es keinen gelabelten Satz echter Fotos von Kombiinstrumenten gibt, an dem man messen könnte. Ein OCR-Aufruf für einen Beleg dauerte auf dem Audit-Rechner etwa 5.4 Sekunden, und bis zu acht Erkennungen pro Kilometerzähler-Foto haben offensichtliche Kosten. Die Web-App von DriveKeep ist ohne Anmeldung live auf Vercel.",
        "Die iOS-App geht einen anderen Weg, vollständig auf dem Telefon: zuerst eine Bildqualitätsprüfung, das Vision-Framework von Apple, Ausschnitte des Kombiinstrument-Bereichs, eine Sieben-Segment-Prüfung und ein Konsens über mehrere Lesungen, mit Apples Foundation Models ab iOS 27. Dieser Code wurde für das Audit des Projekts weder gebaut noch ausgeführt, daher wird er hier nicht als funktionierend beschrieben; der Teil zur strukturierten Extraktion wird separat als Code durchgegangen. Die Fotoqualität zu prüfen, bevor man Modellzeit dafür aufwendet, wird in [einer Fotoqualitätsprüfung auf Unschärfe, Blendlicht und Belichtung](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) behandelt.",
      ],
    },
  ],
};
