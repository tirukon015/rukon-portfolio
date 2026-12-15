// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple-Vision-Text in Zeilen sortieren, ohne dass Swifts Sortierung abstürzt",
  "description": "VNRecognizeTextRequest liefert Boxen, keine Zeilen. Sie von oben nach unten und links nach rechts sortieren, mit einem Comparator, dem Swifts Sortierung vertrauen kann.",
  "tags": [
    "Apple Vision",
    "Swift",
    "OCR",
    "iOS",
    "Sortierung",
    "VNRecognizeTextRequest",
  ],
  "seoTitle": "VNRecognizeTextRequest-Ergebnisse in Swift in Zeilen sortieren",
  "sections": [
    {
      "heading": "Vision liefert Boxen, Ihr Parser will Zeilen",
      "body": [
        "[SpenDrop](/work/spendrop) liest Zahlungs-Screenshots auf dem iPhone mit Apples Vision-Framework. `VNRecognizeTextRequest` gibt ein Array von `VNRecognizedTextObservation`s zurück, eine pro gefundenem Textabschnitt, jede mit Kandidaten-Strings und einer normalisierten Bounding Box. Ein regelbasierter Parser denkt dagegen in Zeilen: \"der Betrag steht in der Zeile nach Transferred\", \"der Bankname steht in den zwei Zeilen unter Recipient bank\". Boxen in Lesereihenfolge in Zeilen zu verwandeln ist der erste Schritt der Pipeline, und dabei kann man leicht subtile Fehler machen.",
        "Diese Notiz richtet sich an Swift-Entwickler, die Vision-OCR-Ergebnisse nachbearbeiten. Sie behandelt das Koordinatensystem, warum der naheliegende Comparator unsicher ist, und die quantisierte Version, die SpenDrop verwendet.",
      ],
    },
    {
      "heading": "Zwei Fallen: der Ursprung und die Toleranz",
      "body": [
        "Die normalisierten Koordinaten von Vision haben ihren Ursprung unten links, ein größeres `midY` bedeutet also weiter oben im Bild. Aufsteigend nach `midY` zu sortieren liest den Bildschirm von unten nach oben. `1 - midY` ergibt den Abstand von oben, der in natürlicher Reihenfolge sortiert.",
        "Text in derselben optischen Zeile hat selten exakt dasselbe `midY`: Ein fetter Betrag und eine kleine Bezeichnung daneben unterscheiden sich um einen Bruchteil. Die naheliegende Lösung ist eine Toleranz: \"Liegen zwei Boxen vertikal nur wenige Tausendstel auseinander, gelten sie als dieselbe Zeile, und man vergleicht `minX`\". Dieser Comparator ist keine gültige Ordnung. Mit einer Toleranz kann A \"in derselben Zeile\" wie B und B \"in derselben Zeile\" wie C sein, während A und C es nicht sind, die Äquivalenz ist also nicht transitiv. Swifts `sorted(by:)` verlangt eine strenge schwache Ordnung; verletzt das Prädikat sie, ist das Ergebnis undefiniert und kann, wie der Kommentar im Quellcode von SpenDrop festhält, in einem Laufzeitabsturz enden.",
      ],
    },
    {
      "heading": "In Zeilenbänder quantisieren",
      "body": [
        "Die Lösung ist, den unscharfen Vergleich in einen exakten zu verwandeln. Den Abstand von oben in feste Bänder teilen, das Band jeder Box als Ganzzahl nehmen und Ganzzahlen vergleichen. Zwei Boxen sind genau dann in derselben Zeile, wenn sie im selben Band liegen, und das ist per Konstruktion transitiv:",
        {},
        "Eine Bandhöhe von 0.018 entspricht knapp 2% der Bildhöhe. Jede sortierte Observation wird dann zu einer Zeile, die ihren Text, ihre Konfidenz und ihre Bounding Box behält. Die Box zu behalten ist Absicht: Der Parser nutzt sie später, um Werbung am unteren Bildschirmrand zu erkennen, wie in [Welcher RM-Betrag ist die Zahlung?](/blog/ignoring-advert-prices-when-reading-payment-screenshots) beschrieben.",
        "Die Anfrage drumherum läuft mit `.accurate`-Erkennung, Sprachkorrektur und den Sprachen `en-US`, `ms-MY` und `zh-Hans`, auf einem bereits auf 1280 Pixel herunterskalierten Bild, innerhalb eines Detached Task und eines `autoreleasepool`.",
      ],
    },
    {
      "heading": "Was Bänder nicht lösen",
      "body": [
        "Bänder haben Ränder. Zwei Boxen in derselben optischen Zeile können eine Bandgrenze überspannen und ein Band auseinander landen, was ihre Reihenfolge vertauscht. Zahlungs-Screenshots haben meist gut getrennte Zeilen, was das unwahrscheinlicher macht, aber bei dichten Dokumenten ist es besser, die Boxen zuerst zu Zeilen zu clustern und dann die Cluster zu sortieren.",
        "Bänder können auch nicht zusammenfügen, was Vision bereits getrennt hat. Bei einem synthetischen Papierbeleg mit dem Wort TOTAL am linken Rand und RM 19.08 weit rechts gab Vision sie als zwei getrennte Observations zurück. Die Sortierung ordnete sie korrekt ein, aber es sind trotzdem zwei Zeilen, also verlor der Betrag seine Bezeichnung, und eine Einzelposition gewann. Der Prüfbildschirm von SpenDrop stufte auf \"Possible Expense Detected\" herab, und der Fall ist als bekannte Einschränkung dokumentiert. Boxen, die sich ein Band teilen, vor dem Parsen zu einer Zeile zusammenzuführen, ist der naheliegende nächste Schritt; umgesetzt ist er nicht.",
        {
          "label": "Belege",
          "text": "Dass der Toleranz-Comparator einen Absturz verursacht hat, stammt aus dem Kommentar im Code, nicht aus einem aufgezeichneten Absturzprotokoll. SpenDrop ist im iOS-Simulator verifiziert und nicht im App Store.",
        },
        "Wenn Sie die Extension-Seite dieser Pipeline bauen, behandelt [Eine iOS Share Extension, die einen Screenshot liest](/blog/ios-share-extension-ocr-shared-swiftdata-store), wie das Bild hereinkommt und wie man im Speicherlimit bleibt.",
      ],
    },
  ],
};
