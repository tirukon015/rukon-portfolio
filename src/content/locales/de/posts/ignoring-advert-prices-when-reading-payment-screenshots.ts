// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Welcher RM-Betrag ist die Zahlung? Jeden Betrag auf einem Beleg-Screenshot einordnen",
  "description": "Ein Zahlungs-Screenshot zeigt neben der Zahlung auch Gebühren, Salden und Werbepreise. Wie SpenDrop jeden RM-Wert per Schlüsselwort und Bildschirmposition einordnet.",
  "tags": [
    "OCR",
    "Apple Vision",
    "Swift",
    "Beleg-Parsing",
    "Touch 'n Go",
    "iOS",
  ],
  "seoTitle": "Den echten Betrag aus Beleg-OCR lesen, nicht die Werbung",
  "sections": [
    {
      "heading": "Ein Zahlungsbildschirm zeigt selten nur eine Zahl",
      "body": [
        "[SpenDrop](/work/spendrop) ist ein iOS-Ausgabentracker, den ich für alltägliche Zahlungen in Malaysia gebaut habe. Sie teilen eine Zahlungsbestätigung aus Touch 'n Go, einer Banking-App oder Apple Pay, Apples Vision-Framework liest den Text direkt auf dem Telefon, und ein regelbasierter Parser füllt ein Prüfformular aus. Das Erste, was dieser Parser richtig erkennen muss, ist der Betrag, und das ist schwieriger, als es klingt.",
        "Eine Überweisungsbestätigung von Touch 'n Go kann unter der Zahlung ein Werbebanner enthalten, etwa eine Klimaanlage für RM 450 unter einer Überweisung über RM 22.00. Ein Beleg listet Zwischensumme, Servicegebühr, Steuer und Gesamtbetrag auf. Ein Bankbildschirm zeigt womöglich den verbleibenden Kontostand, ein E-Wallet-Bildschirm vielleicht Cashback. Jeder dieser Werte ist ein RM-Betrag, und jeder reguläre Ausdruck, der die Zahlung finden soll, findet sie alle.",
        "Dieser Artikel richtet sich an alle, die einen Gesamtbetrag aus OCR-Text extrahieren, ob aus Belegen, Rechnungen oder App-Screenshots. Der Ansatz ist einfach: Zuerst bekommt jeder Betrag eine Bedeutung, erst danach wird einer ausgewählt.",
      ],
    },
    {
      "heading": "Zuerst alle Kandidaten finden",
      "body": [
        "Der Parser sucht nicht nach dem Betrag. Er sammelt jeden RM-Wert aus jeder OCR-Zeile in einer Kandidatenliste. Die Muster akzeptieren die Schreibweisen, mit denen malaysische Bildschirme Geld darstellen: `RM 22.00`, `RM22.00`, `MYR 22.00`, `22.00 RM`, `RM450` ohne Nachkommastellen, ein beschriftetes `Total:` oder `Jumlah` gefolgt von einer Zahl, das `-RM12.00` einer Benachrichtigung (das Vorzeichen wird nicht erfasst, der gespeicherte Betrag ist also positiv) und eine nackte Dezimalzahl wie `12.50`. Ein Wert muss größer als null und kleiner als 500,000 sein, und derselbe Betrag in derselben Zeile wird nur einmal erfasst.",
        "Jeder Kandidat speichert mehr als seinen Wert. Er behält den Zeilenindex, den vollständigen Zeilentext und die Bounding Box, die Vision für diese Zeile geliefert hat, denn der nächste Schritt braucht alle drei.",
      ],
    },
    {
      "heading": "Jedem Betrag eine Bedeutung geben",
      "body": [
        "Jeder Kandidat erhält einen von zehn semantischen Typen. Sieben davon können niemals die Zahlung sein:",
        {
          "head": [
            "Typ",
            "Kann die Zahlung sein?",
            "Wie er erkannt wird",
          ],
          "rows": [
            [
              "Saldo",
              "Nein",
              "Wörter für Saldo oder Kreditlimit in der Zeile oder als Beschriftung direkt darüber, auch auf Malaiisch (\"baki akaun\", \"baki tersedia\")",
            ],
            [
              "Werbung",
              "Nein",
              "Werbewörter in der Zeile, in der Zeile darüber oder darunter oder nahe am unteren Bildschirmrand (nächster Abschnitt)",
            ],
            [
              "Gebühr",
              "Nein",
              "Wörter wie \"service fee\", \"processing fee\", \"caj perkhidmatan\", SST, GST",
            ],
            [
              "Cashback",
              "Nein",
              "Wörter wie \"cashback\", \"rebate\", \"rebat\", \"duit pulangan\"",
            ],
            [
              "Rabatt",
              "Nein",
              "Wörter wie \"discount\", \"diskaun\", \"potongan\", \"voucher applied\"",
            ],
            [
              "Aktion, Produktpreis",
              "Nein",
              "reserviert für Aktions- und Artikelpreise",
            ],
            [
              "Gesamtbetrag",
              "Ja, vorrangig",
              "\"grand total\", \"total paid\", \"jumlah bayaran\"; eine Zeile mit \"subtotal\" zählt nie",
            ],
            [
              "Transaktionsbetrag",
              "Ja",
              "\"amount paid\", \"transfer amount\", \"paid to\", \"jumlah pindahan\" oder ein unbeschrifteter Betrag neben einem Status und einem Empfänger",
            ],
            [
              "Unbekannt",
              "Nur als Rückfalloption",
              "alles andere, nahe am unteren Rand niedriger bewertet",
            ],
          ],
          "caption": "Die Reihenfolge der Prüfungen ist wichtig: zuerst Saldo, dann Werbung, Gebühr, Cashback und Rabatt, und erst danach Gesamtbetrag und Transaktionsbetrag.",
        },
        "Die Reihenfolge ist Absicht. Eine Zeile wie `Cashback up to RM 5` enthält ebenfalls einen Betrag und womöglich irgendwo in der Nähe das Wort \"total\". Werden die ausschließenden Typen zuerst geprüft, wird ein Wert, der wie eine Gebühr oder ein Saldo aussieht, nie zum Gesamtbetrag befördert, nur weil in der Nähe ein Gesamtbetrags-Schlüsselwort steht.",
        "Unbeschriftete Beträge sind auf Überweisungsbildschirmen häufig, wo die große Zahl oben gar keine Beschriftung hat. Für sie betrachtet der Parser ein Fenster von zwei Zeilen nach oben und unten: Ein Betrag zwischen einem Status wie \"Transferred\" oder \"berjaya\" und einer Empfängerbeschriftung erhält die höchste Bewertung, einer in der Nähe nur eines der beiden etwas weniger, und ein Betrag mit Währungspräfix im oberen Bildschirmbereich noch etwas weniger.",
      ],
    },
    {
      "heading": "Position ist ein Signal: die Bounding Boxes von Vision nutzen",
      "body": [
        "Schlüsselwörter allein erkannten nicht jede Werbung. Banner sind so gestaltet, dass sie wie Inhalt aussehen, und nicht jede Aktion sagt \"promo\". Gemeinsam ist ihnen, wo sie stehen: Werbung auf Zahlungsbestätigungen sitzt unten, unter der Transaktion.",
        "Vision liefert für jede Zeile eine normalisierte Bounding Box mit dem Ursprung unten links. Damit ist der Positionstest ein einziger Vergleich:",
        {},
        "Die Liste der Werbe-Schlüsselwörter hat mehr als fünfzig Einträge, gesammelt aus echten Bannern: \"shop now\", \"min spend\", \"lucky draw\", \"terms and conditions\", \"near me\", \"validity:\" und einige Markennamen, die immer wieder auftauchten. Kurze Wörter wie \"ad\", \"ads\", \"promo\" und \"off\" werden nur als ganze Wörter erkannt, damit \"address\" oder \"office\" sie nicht auslösen.",
        "Nahe am unteren Rand zu stehen reicht allein nicht. Auch der Gesamtbetrag eines Belegs steht oft weit unten. Die Regel verlangt sowohl die Position als auch Werbeformulierungen in den umgebenden Zeilen, deshalb gewinnt ein Gesamtbetrag am Fuß eines Belegs trotzdem.",
      ],
    },
    {
      "heading": "Auswählen und die Person das letzte Wort haben lassen",
      "body": [
        "Sobald jeder Kandidat einen Typ hat, werden die ausgeschlossenen entfernt und der Rest sortiert: Ein Gesamtbetrag schlägt alles andere, danach entscheidet die höchste Bewertung. Bei einem synthetischen Beleg aus den Tests mit `Amount: RM50.00`, `Service Fee: RM1.00`, `Total: RM51.00`, `Balance: RM948.00` und `Cashback: RM5.00` liefert der Parser RM 51.00. Der Touch 'n Go-Test mit der Werbung für RM 450 liefert RM 22.00.",
        "Die Antwort des Parsers ist ein Vorschlag, keine Entscheidung. Der Prüfbildschirm füllt den gewählten Betrag vor, und wenn mehr als ein gültiger Kandidat übrig bleibt, zeigt er die anderen samt Beschriftung als antippbare Chips unter \"Possible amounts\". Ausgeschlossene Werte werden nicht angeboten, der Preis aus der Werbung erscheint also nie als Option; bleibt nur ein gültiger Kandidat, werden die Chips ausgeblendet. Nichts wird gespeichert, bevor der Nutzer bestätigt.",
        "Eine Rückfalllösung sollte man kennen. Wurde jeder Kandidat ausgeschlossen, gibt der Parser nicht stillschweigend auf: Er nimmt den am höchsten bewerteten Kandidaten mit halber Konfidenz, wodurch der Prüfbildschirm in den schwächeren Zustand \"Possible Expense Detected\" wechselt und der Nutzer genauer hinsieht.",
        {
          "steps": [
            "Vision-OCR-Zeilen mit Bounding Boxes",
            "Jeden RM-Wert sammeln",
            "Jeden einordnen (Saldo, Werbung, Gebühr, Cashback, Rabatt, Gesamtbetrag, Betrag)",
            "Ausgeschlossene Typen verwerfen",
            "Gesamtbetrag zuerst, dann höchste Bewertung",
            "Prüfformular mit Alternativen",
          ],
          "caption": "Der Betragsschritt in der On-Device-Pipeline von SpenDrop.",
        },
      ],
    },
    {
      "heading": "Wo es noch scheitert",
      "body": [
        "Papierbelege mit Spaltenausrichtung bringen das Modell aus dem Tritt. Bei einem synthetischen Beleg, auf dem das Wort TOTAL weit links von seinem Betrag stand, lieferte Vision \"TOTAL\" und \"RM 19.08\" als getrennte Beobachtungen. Der Betrag verlor seine Beschriftung, wurde zu einem unbeschrifteten Kandidaten, und eine Einzelposition erhielt eine höhere Bewertung. Der Prüfbildschirm stufte immerhin auf \"Possible Expense Detected\" herab, und der Fall ist als bekannte Einschränkung dokumentiert. Wie die Zeilen überhaupt geordnet werden, ist ein eigenes Problem, behandelt in der Notiz zum Sortieren von Vision-Text in Zeilen.",
        "Die Regeln basieren auf Schlüsselwörtern, ein unbekanntes Layout oder ein neuer Bannerstil endet also in einer Schätzung mit niedriger Konfidenz, bis eine Regel ergänzt wird. Die Tests des Parsers verwenden synthetischen OCR-Text, sie testen also den Parser, nicht wie gut Vision einen echten Screenshot liest. SpenDrop ist im iOS-Simulator verifiziert und nicht im App Store.",
        {
          "label": "Die Lehre",
          "text": "Das Layout erwies sich als stärkeres Signal als der Text allein. Wenn Ihre OCR-Engine Geometrie liefert, behalten Sie sie bei jeder Zeile durch den gesamten Parser, nicht nur den String.",
        },
        "Dieselbe Idee, dass die Extraktion vorschlägt und ein Mensch entscheidet, zieht sich durch die ganze App. Die [Projektseite von SpenDrop](/work/spendrop) beschreibt die vollständige Pipeline, und [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) wendet dasselbe Prinzip auf ein anderes System an.",
      ],
    },
  ],
};
