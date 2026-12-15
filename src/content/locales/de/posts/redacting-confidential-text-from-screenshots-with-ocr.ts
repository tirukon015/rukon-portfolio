// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vertraulichen Text in Screenshots mit OCR schwärzen",
  "description": "Text-Bereinigung erreicht keine Wörter in Bildern. Wie die Screenshots dieses Portfolios per OCR geprüft, mit neutralen Platzhaltern geschwärzt und erneut geprüft wurden, und warum Logos ein menschliches Auge brauchten.",
  "tags": [
    "OCR",
    "Vertraulichkeit",
    "Python",
    "Bildverarbeitung",
    "Automatisierung",
  ],
  "sections": [
    {
      "heading": "Warum kann Text-Bereinigung einen Screenshot nicht schützen?",
      "body": [
        "Die Fallstudien auf dieser Site zeigen echte Bildschirme aus Systemen, die ich gebaut habe, aufgenommen mit synthetischen Demodaten. Die Site ersetzt vertrauliche Organisationsnamen im Text vor dem Rendern durch öffentliche Beschreibungen. Ein Screenshot ist aber kein Text: Zeigt eine Kopfzeile, eine Tabellenzelle oder ein Label im Bild einen Namen, sieht ihn jeder Besucher, und keine noch so umfangreiche String-Ersetzung auf der Seite ändert die Pixel.",
        "Eine Prüfung der veröffentlichten Bilder fand genau das: Organisationsnamen in Dashboard-Kopfzeilen, in Tabellenspalten und in einem Bild für Social Sharing, dazu Gerätemodellnamen, die eine bestimmte Geräteflotte identifizieren.",
      ],
    },
    {
      "heading": "Wie funktioniert der OCR-Durchlauf?",
      "body": [
        "Jedes Bild im Ordner `public/images` der Site läuft durch eine OCR-Engine (RapidOCR auf ONNX Runtime, lokal in einer isolierten Python-Umgebung ausgeführt). Für jede gefundene Zeile liefert die Engine den Text und seine Bounding Box. Zeilen, die zur Liste der geschützten Begriffe passen oder wie eine E-Mail-Adresse, Telefonnummer, IP-Adresse oder private Domain aussehen, werden mit ihrer Box erfasst.",
        {
          "steps": [
            "Jedes öffentliche Bild per OCR lesen",
            "Zeilen mit geschützten Begriffen und Mustern abgleichen",
            "Jede gefundene Box mit ihrer eigenen Hintergrundfarbe überdecken",
            "Die Zeile mit neutralen Platzhaltern neu zeichnen",
            "Erneut OCR, bis nichts mehr gefunden wird",
            "Logos mit dem Auge prüfen",
          ],
          "caption": "Die Schwärzungsschleife, die für die Screenshots dieser Site verwendet wurde.",
        },
      ],
    },
    {
      "heading": "Wie wird eine Zeile geschwärzt, ohne den Screenshot zu zerstören?",
      "body": [
        "Ein Wort mit einem schwarzen Balken abzudecken wäre ehrlich, aber hässlich, und es würde das Layout verbergen, das der Screenshot zeigen soll. Stattdessen wird jede gefundene Box mit der häufigsten Farbe entlang ihres eigenen Rands gefüllt, was in einem UI-Screenshot fast immer der Hintergrund hinter dem Text ist. Dann wird die Zeile an derselben Stelle neu gezeichnet, in einer an die ursprüngliche Box angepassten Größe und in der Textfarbe der ursprünglichen Zeile, wobei die geschützten Begriffe durch neutrale Platzhalter ersetzt werden: Aus einem Kunden wird \"Client\", aus einem Gerätemodell \"Model A\".",
        "Eine Liste gepackter Kartons liest sich also weiterhin wie eine Liste gepackter Kartons, mit intakten Kartonnummern, Daten und Zuständen, und die Teile, die die Organisation identifizierten, sind verschwunden.",
      ],
    },
    {
      "heading": "Warum nach dem Schwärzen erneut OCR laufen lassen?",
      "body": [
        "Weil das Entfernen von Text Text freilegen kann. Im zweiten Durchlauf tauchte ein Logo, das der erste Durchlauf als Teil einer längeren Zeile gelesen hatte, als eigenständiges Wort auf, und eine Tabellenzelle, die der erste Durchlauf übersprungen hatte, wurde gefunden. Ein dritter Durchlauf war sauber bis auf einen bewussten Platzhalter (`you@university.edu` in einem Anmeldeformular), der nicht vertraulich ist.",
      ],
    },
    {
      "heading": "Was kann OCR nicht finden?",
      "body": [
        "Logos. Ein stilisiertes Zeichen ist ein Bild, kein Wort, und OCR liest entweder nichts oder liest es nur, wenn es zufällig saubere Buchstaben enthält. Die verbleibenden Zeichen in Screenshots wurden gefunden, indem Kontaktbögen der betroffenen Bilder angesehen und diese Bereiche über Koordinaten überdeckt wurden, jeder davon danach in einem vergrößerten Ausschnitt geprüft.",
        "Die Projektlogos selbst sind eine andere Frage und eine Entscheidung für den Eigentümer, nicht für ein Skript: Sie sind die Identität der Projekte und sind geblieben.",
      ],
    },
    {
      "heading": "Was bleibt dadurch bestehen?",
      "body": [
        {
          "items": [
            "Das Verfahren und die Begriffsliste liegen in einem privaten Repository, weil die Liste selbst benennt, was nicht veröffentlicht werden darf.",
            "Wer einen Screenshot ändert, muss den OCR-Durchlauf vor der Veröffentlichung erneut ausführen.",
            "Die Git-Historie enthält weiterhin die Originale; sie zu entfernen ist eine separate, bewusste Entscheidung.",
          ],
        },
        "Die geschwärzten Bildschirme finden Sie in den Fallstudien zu [RPOMS](/work/rpoms) und zur [RPOMS Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
    {
      "label": "Fallstudie RPOMS Print Engine",
    },
  ],
};
