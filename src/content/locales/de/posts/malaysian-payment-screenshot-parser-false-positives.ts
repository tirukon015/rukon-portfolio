// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Bildschirme, die wie Zahlungen aussehen, aber keine sind: malaysische Belege ohne falsche Ausgaben parsen",
  "description": "Saldo-, Kreditlimit- und Prämienbildschirme zeigen alle RM-Beträge. Wie SpenDrop sie verwirft, und die malaysischen Belegformate, die zwei meiner Parser lesen.",
  "tags": [
    "OCR",
    "Beleg-Parsing",
    "Regex",
    "Malaysia",
    "Touch 'n Go",
    "Bahasa Malaysia",
    "Tesseract.js",
  ],
  "seoTitle": "Falsche Ausgaben bei OCR malaysischer Belege vermeiden",
  "location": "Malaysia",
  "sections": [
    {
      "heading": "Ein RM-Betrag ist nicht immer eine Zahlung",
      "body": [
        "[SpenDrop](/work/spendrop) macht aus einem geteilten Zahlungs-Screenshot eine Ausgabe. Anfangs machte es auch aus einigen Dingen Ausgaben, die keine waren: einem Screenshot des E-Wallet-Guthabens, dem verfügbaren Limit einer Kreditkarte, einer Prämienseite. Jeder dieser Bildschirme zeigt eine RM-Zahl in großer Schrift, und ein Parser, der nach \"dem Betrag\" sucht, findet eine und bietet an, sie zu speichern.",
        "Dieser Artikel behandelt, wie SpenDrop entscheidet, dass ein Bildschirm überhaupt keine Zahlung ist, und die malaysischen Geldformate, die SpenDrop und ein zweites Projekt von mir, das Tankbuch [DriveKeep](/work/drivekeep), akzeptieren mussten. Er richtet sich an alle, die OCR oder Textparsing für malaysische Belege, E-Wallet-Bildschirme oder Bankbenachrichtigungen schreiben, auf denen Englisch und Bahasa Malaysia nebeneinander stehen.",
      ],
    },
    {
      "heading": "Saldo-, Limit- und Punktebildschirme erkennen",
      "body": [
        "Die Prüfung läuft über den gesamten OCR-Text, bevor irgendein Betrag ausgewählt wird. Sie sucht nach drei Wortfamilien und danach nach Belegen für eine Transaktion:",
        {
          "head": [
            "Familie",
            "Beispiele (Englisch und Malaiisch)",
          ],
          "rows": [
            [
              "Saldo",
              "z. B. \"available balance\", \"account balance\", \"current balance\", \"baki akaun\", \"baki tersedia\"",
            ],
            [
              "Limit",
              "z. B. \"credit limit\", \"card limit\", \"available credit\", \"had kredit\"",
            ],
            [
              "Punkte",
              "z. B. \"reward points\", \"point balance\", \"points earned\", \"mata ganjaran\", \"my rewards\"",
            ],
            [
              "Transaktionsindikatoren",
              "z. B. \"paid\", \"payment successful\", \"purchase\", \"total\", \"amount paid\", \"transferred\", \"debit\", \"resit\", \"receipt\", \"invoice\"",
            ],
          ],
        },
        "Ein Bildschirm gilt als reiner Saldobildschirm, wenn er Saldo-, Limit- oder Punkteformulierungen und keinen Transaktionsindikator enthält. Die zweite Bedingung ist wichtig, denn ein echter Zahlungsbeleg zeigt darunter oft das verbleibende Guthaben; er sagt aber auch \"Payment successful\", wird also weiterhin als Zahlung behandelt, und die Saldozahl darauf wird als Saldo eingeordnet und vom Betrag ausgeschlossen.",
        "Ist ein Bildschirm ein reiner Saldobildschirm, liefert der Parser gar keinen Betrag, eine niedrige Konfidenz und den Status `balance_inquiry`. Der Prüfbildschirm zeigt ein orangefarbenes Banner \"Account Balance / Credit Limit\" statt eines Formulars voller Vermutungen, und nichts wird gespeichert, es sei denn, der Nutzer gibt bewusst eine Ausgabe ein. Die Tests dafür sind nach dem benannt, was sie verhindern: Fehlalarme bei Bildschirmen für Kontostand, Kreditlimit und Prämienpunkte.",
      ],
    },
    {
      "heading": "Fehlgeschlagene Zahlungen und negative Benachrichtigungen",
      "body": [
        "Zwei weitere Fälle sahen wie Zahlungen aus und brauchten Regeln. Eine fehlgeschlagene Transaktion zeigt trotzdem den Betrag, den Sie zahlen wollten. Der Parser sucht nach Fehlerformulierungen in beiden Sprachen, \"payment failed\", \"unsuccessful\", \"declined\", \"rejected\", \"gagal\", \"transaksi gagal\", und der Prüfbildschirm zeigt \"Payment Failed\" statt \"Expense Detected\".",
        "Bank- und E-Wallet-Benachrichtigungen schreiben Belastungen mit Vorzeichen: `-RM12.00`. Die Betragsmuster akzeptieren einen optionalen Bindestrich, Halbgeviertstrich oder Geviertstrich vor der Währung und erfassen nur die Ziffern, sodass der gespeicherte Betrag positive RM 12.00 sind. Ein Test, der aus dem Layout einer echten Benachrichtigung gebaut ist, deckt das ab.",
        "Jeder erkannte Status wird auf einen aus einer kleinen Menge von Werten normalisiert, etwa `failed`, `balance_inquiry`, `transferred`, `payment_successful`, `approved` und `completed`, sodass der Rest der App nie rohe Formulierungen interpretieren muss. Und die Extraktoren liefern lieber nichts, als zu raten: Ein Händlerkandidat wird verworfen, wenn er eine Währung, das Wort \"account\", \"successful\" oder den Namen eines Anbieters enthält oder wenn er eines von etwa sechzig generischen Labels ist, etwa Überschriften, die auf jedem Beleg stehen.",
      ],
    },
    {
      "heading": "Malaysische Betragsformate in SpenDrop",
      "body": [
        "Apples Vision-Framework soll Englisch, Malaiisch und vereinfachtes Chinesisch erkennen (`en-US`, `ms-MY`, `zh-Hans`), was die Sprachen auf alltäglichen malaysischen Belegen abdeckt. Die Betragsmuster müssen dann akzeptieren, wie diese Bildschirme Geld schreiben:",
        {
          "items": [
            "`RM 25.90` und `RM25.90`, mit oder ohne Tausendertrennzeichen",
            "`MYR 25.90`, und die Währung nach der Zahl: `25.90 RM`",
            "`RM450` ohne Nachkommastellen (häufig in Werbung, was ein Grund war, warum Werbung ein Problem war)",
            "ein beschrifteter Wert: `Amount`, `Total`, `Jumlah` oder `Paid`, gefolgt von einer optionalen Währung",
            "eine nackte Dezimalzahl wie `12.50`, als letzte Möglichkeit",
          ],
        },
        "Jeder Wert muss größer als null und kleiner als 500,000 sein. Die Labels sind durchgehend zweisprachig: Gesamtbeträge umfassen \"jumlah bayaran\", \"jumlah keseluruhan\" und \"jumlah bersih\"; Gebühren umfassen \"caj perkhidmatan\"; Cashback umfasst \"rebat\" und \"duit pulangan\"; Rabatte umfassen \"diskaun\" und \"potongan\"; und ein Überweisungsbetrag kann \"jumlah pindahan\" heißen. Wie SpenDrop dann entscheidet, welcher von mehreren Beträgen die Zahlung ist, behandelt [Welcher RM-Betrag ist die Zahlung?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
      ],
    },
    {
      "heading": "Tankbelege: die Formate, die die Web-OCR von DriveKeep liest",
      "body": [
        "DriveKeep ist ein Tank- und Wartungsbuch für ein Auto und ein Motorrad. In der Web-App geht das Foto eines Tankbelegs an den Server, Tesseract.js liest es, und ein Regex-Parser extrahiert Tankstelle, Gesamtbetrag, Liter und Literpreis. Malaysische Tankbelege haben ihre eigenen Konventionen, und die Kommentare im Parser listen die Formen auf, für die er geschrieben wurde:",
        {
          "head": [
            "Feld",
            "Formate, die die Muster akzeptieren",
            "Plausibilitätsbereich",
          ],
          "rows": [
            [
              "Gesamtbetrag",
              "\"TOTAL: RM 74.83\", \"JUMLAH RM74.83\", \"TOTAL (RM) : 74.83\", \"NETT: 74.83\", \"AMT: 74.83\" oder ein Betrag mit RM davor oder danach",
              "mehr als RM 1, weniger als RM 1,000",
            ],
            [
              "Literpreis",
              "z. B. \"HARGA/L: 2.050\", \"PRICE/L 2.050\", \"RM 2.050/L\", \"2.050 / L\"",
              "zwischen 0.3 und 20",
            ],
            [
              "Menge",
              "\"VOLUME: 36.500L\", \"36.50 LITER\", \"QTY: 25.0L\", dazu \"kuantiti\" und \"isipadu\"",
              "zwischen 0.5 und 200 Litern",
            ],
            [
              "Tankstelle",
              "PETRONAS, Shell, Caltex, BHPetrol (\"BHP\"), Petron, als ganze Wörter",
              "entfällt",
            ],
          ],
          "caption": "Aus src/lib/ocr.ts von DriveKeep. Das Muster für den Gesamtbetrag erlaubt außerdem eine optionale Einheit in Klammern wie \"(RM)\" zwischen Label und Zahl.",
        },
        "Das wichtigste Detail ist der Preis: Zapfsäulenpreise werden mit drei Nachkommastellen gedruckt, `2.050`, nicht mit zwei. Ein Muster, das für Ladenbelege mit zwei Nachkommastellen geschrieben ist, verfehlt den Preis entweder oder schneidet ihn ab. Die Muster für den Literpreis in DriveKeep akzeptieren zwei oder drei Nachkommastellen nach einem Label sowie eine nackte Zahl mit drei Nachkommastellen, gefolgt von `/L`.",
        "Tankbelege erlauben außerdem eine Gegenprüfung, die Zahlungs-Screenshots nicht bieten. Liter mal Literpreis sollte den Gesamtbetrag ergeben. Fehlt also genau einer der drei Werte, berechnet der Parser ihn aus den beiden anderen, und nur dann; sind alle drei vorhanden und weicht der Gesamtbetrag um einen Ringgit oder mehr ab, berechnet er den Preis aus Gesamtbetrag und Litern neu, sofern dieser Preis realistisch ist. Die extrahierten Werte füllen immer nur ein bearbeitbares Formular; nichts wird gespeichert, bevor der Besitzer bestätigt. Die Web-App von DriveKeep ist live auf Vercel, ohne Anmeldung, und diese Muster wurden an synthetischen Belegen erprobt, nicht an einer Sammlung echter, daher wird keine Genauigkeitszahl behauptet.",
      ],
    },
    {
      "heading": "Die Regel des einen Parsers ist der Bug des anderen",
      "body": [
        "Stellt man die beiden Parser nebeneinander, fällt etwas Bemerkenswertes auf. Das Muster für den Gesamtbetrag in DriveKeep enthält \"balance\" unter den Labels, die es für den Betrag akzeptiert. SpenDrop behandelt dasselbe Wort als Grund, einen Betrag auszuschließen, weil auf einem Bank- oder E-Wallet-Bildschirm der Saldo das ist, was auf Ihrem Konto übrig bleibt. Würde der Tank-Parser je auf einen Bankbildschirm angesetzt, ließe ihn dieses eine Wort die falsche Zahl wählen. Schlüsselwortregeln enthalten Annahmen über eine bestimmte Art von Dokument, und sie sollten für genau diese Art von Dokument geschrieben, getestet und dokumentiert werden, nicht als allgemeiner \"Parser für malaysische Belege\" geteilt.",
        {
          "label": "Verifizierung",
          "text": "Die Parser-Prüfungen von SpenDrop speisen synthetischen OCR-Text in den Parser ein und bestanden am 29 September 2026 im iOS-Simulator; sie testen die Regeln, nicht die Erkennung von Vision. SpenDrop ist nicht im App Store. Der Web-Parser von DriveKeep wurde mit synthetischen Bildern in einem lokalen Produktions-Build getestet.",
        },
      ],
    },
  ],
};
