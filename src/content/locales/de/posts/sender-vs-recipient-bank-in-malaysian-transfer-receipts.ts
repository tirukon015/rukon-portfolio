// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Absender- und Empfängerbank auf malaysischen Überweisungsbelegen unterscheiden",
  "description": "Ein Beleg einer Überweisung von CIMB an Maybank nennt beide Banken. Wie die Struktur des Belegs die Zahlung der Bank zuordnet, die sie tatsächlich gesendet hat.",
  "tags": [
    "OCR",
    "Beleg-Parsing",
    "Malaysische Banken",
    "DuitNow",
    "Swift",
    "iOS",
  ],
  "seoTitle": "Absender- vs. Empfängerbank in der Beleg-OCR erkennen",
  "location": "Malaysia",
  "sections": [
    {
      "heading": "Zwei Banken auf einem Beleg",
      "body": [
        "In Malaysia ist es Alltag, Geld an jemanden bei einer anderen Bank zu schicken: eine Interbank-Überweisung oder eine DuitNow-Überweisung aus der Banking-App, die mit einem Bestätigungsbildschirm endet, von dem man einen Screenshot machen kann. [SpenDrop](/work/spendrop), mein iOS-Ausgabentracker, macht aus diesem Screenshot eine Ausgabe und hält fest, von welchem Konto das Geld kam. Auf einem Interbank-Beleg ist das für Software nicht so offensichtlich wie für einen Menschen, denn der Beleg nennt zwei Banken: Ihre und die des Empfängers.",
        "Ein Beleg einer Überweisung von CIMB an Maybank enthält \"CIMB\" im Kopf und in den Kontodaten und \"Maybank\" neben dem Empfänger. Ein Parser, der fragt \"welche Banknamen kommen auf diesem Bildschirm vor?\", findet beide. Prüfen seine Regeln Maybank zuerst, wird die Ausgabe einer Bank zugeordnet, von der Sie nie gezahlt haben, und jeder spätere Bericht über Zahlungskonten ist falsch.",
        "Dieser Artikel richtet sich an alle, die Bankbelege, Überweisungsbestätigungen oder Kontoauszüge parsen, in Malaysia oder anderswo, wenn ein Dokument mehr als ein Institut in unterschiedlichen Rollen erwähnt.",
      ],
    },
    {
      "heading": "Warum das bloße Vorkommen von Schlüsselwörtern nicht reicht",
      "body": [
        "Die erste Version der Anbietererkennung in SpenDrop tat, was die meisten ersten Versionen tun: eine Liste von Bank-Schlüsselwörtern, der Reihe nach geprüft, der erste Treffer gewinnt. Das funktionierte bei Kaufbelegen, die eine Bank nennen, und bei E-Wallet-Bildschirmen. Es scheiterte genau bei den Dokumenten, bei denen die Antwort am meisten zählte.",
        "Die Lösung war, den OCR-Text nicht mehr als Wortsammlung zu behandeln, sondern als Dokument zu lesen. Ein Überweisungsbeleg hat eine Struktur, auf die sich Menschen verlassen, ohne es zu merken: einen Kopf mit dem Namen der App oder Bank, einen \"From\"-Block, der Ihr Konto beschreibt, und einen Empfängerblock mit Bezeichnungen wie \"Recipient bank\", \"Beneficiary bank\" oder \"To bank\". Die Bank im Empfängerblock ist per Definition nicht der Absender.",
      ],
    },
    {
      "heading": "Schritt eins: die Empfängerbanken sammeln",
      "body": [
        "Bevor irgendeine Absenderregel läuft, durchsucht der Detektor die Zeilen nach Empfängerbezeichnungen: \"receiving bank\", \"recipient bank\", \"beneficiary bank\", \"to bank\" und \"bank/e-wallet\". Findet er eine, prüft er diese Zeile und die zwei folgenden auf bekannte Banknamen und fügt jeden davon einer Menge von Empfängerbank-IDs hinzu. Manche Belege verwenden ein schlichtes Schlüssel-Wert-Layout, eine Zeile, in der nur \"Bank\" steht, gefolgt vom Namen der Bank in der nächsten Zeile, und auch dieses Muster wird erfasst.",
        "Hier ist ein erfundener Beleg in der Form, die diese Bildschirme haben, nachdem die OCR ihn in Zeilen zerlegt hat:",
        {
          "caption": "Synthetisches Beispiel. \"Maybank\" steht nach einer Empfängerbezeichnung und wird daher als Empfängerbank erfasst.",
        },
      ],
    },
    {
      "heading": "Schritt zwei: den From-Block lesen, dann die Absenderregeln anwenden",
      "body": [
        "Als Nächstes sucht der Detektor eine Zeile, die genau \"From\" lautet oder mit \"From:\" oder \"From \" beginnt, und nimmt sie zusammen mit den zwei Zeilen darunter. Dieser Text beschreibt das zahlende Konto. Dann läuft die Absenderregel jeder Bank, und jede Regel hat dieselbe Form: Die Bank gilt als Absender, wenn sie im From-Block genannt wird, oder in den ersten fünf Zeilen (dem Kopf), oder über einen ihrer eigenen Produktnamen, oder irgendwo überhaupt, vorausgesetzt, sie ist nicht in der Empfängermenge.",
        {},
        "Die letzte Bedingung hat den Fehler behoben. Eine Bank, die nur als Empfänger vorkommt, kann nie über den Weg \"irgendwo erwähnt\" gewählt werden. Regeln schließen eine Bank außerdem aus, wenn der From-Block eine andere nennt, sodass eine ausdrückliche Angabe des zahlenden Kontos alles andere auf dem Bildschirm schlägt.",
        {
          "steps": [
            "OCR-Zeilen",
            "Banken nach Empfängerbezeichnungen sammeln",
            "Den From-Block erfassen",
            "Absenderregeln (From-Block, Kopf, Produktnamen oder jede Erwähnung außerhalb der Empfängermenge)",
            "Anbieter und Zahlungskonto",
          ],
        },
        "E-Wallets werden genauso behandelt. Eine Touch 'n Go-Überweisung auf ein Maybank-Konto wird Touch 'n Go zugeordnet, weil Maybank in der Empfängermenge ist; einer der Tests mit echten Referenzbelegen existiert genau für diesen Fall.",
      ],
    },
    {
      "heading": "Apple Pay ist eine Hülle um eine Bank",
      "body": [
        "Dieselbe Idee, dass der sichtbare Name nicht immer das zahlende Konto ist, gilt für Apple Pay. Apple Pay ist eine Zahlungsweise, keine Quelle des Geldes. Wird ein Bildschirm als Apple Wallet erkannt oder erwähnt er Apple Pay, sucht der Detektor zusätzlich nach der Bank hinter der Karte, anhand von Banknamen oder einer Kartenzeile wie \"Maybank Visa Debit\", und speichert sie separat als zugrunde liegende Bank. Die Ausgabe zeigt dann \"Apple Pay • CIMB\" statt nur \"Apple Pay\". Warum SpenDrop die Zahlungsweise und die Herkunft des Geldes als zwei getrennte Felder speichert, erkläre ich in [Apple Pay ist keine Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation).",
      ],
    },
    {
      "heading": "Getestet mit echten Beleg-Layouts",
      "body": [
        "Die Testsuite des Parsers enthält drei Interbank-Fälle, die nach echten Beleg-Layouts geschrieben sind: CIMB an Maybank, Maybank an RHB und RHB an CIMB. Zusammen kommt jede dieser Banken einmal als Absender und einmal als Empfänger vor, und genau darum geht es: Eine Regelreihenfolge, die zufällig eine Bank bevorzugt, kann nicht alle drei bestehen. Alle drei bestehen, ebenso der Fall Touch 'n Go an Maybank.",
        "Diese Tests geben den Text der Belege direkt in den Parser, sie testen also die Parsing-Logik, nicht wie gut Apples Vision-Framework einen bestimmten Screenshot liest. Sie haben auch die üblichen Grenzen eines Schlüsselwort-Parsers: Eine Bank oder Wallet ohne Regel fällt mit geringer Konfidenz auf Unknown zurück, und ein neues Beleg-Layout mit einer unbekannten Empfängerbezeichnung würde erfordern, dass diese Bezeichnung ergänzt wird. SpenDrop ist im iOS-Simulator verifiziert und nicht im App Store.",
        {
          "label": "Die allgemeine Lehre",
          "text": "Wenn ein Dokument mehrere Akteure in unterschiedlichen Rollen erwähnt, bestimmen Sie zuerst die Rollen aus der Struktur des Dokuments (Bezeichnungen, Blöcke, Position) und lassen Sie erst dann Schlüsselwortregeln unter den Akteuren wählen, die die gesuchte Rolle spielen können.",
        },
        "Der Betrag auf demselben Bildschirm hat ein entsprechendes Problem, mit Werbung und Kontoständen statt einer zweiten Bank; das behandelt [Welcher RM-Betrag ist die Zahlung?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
      ],
    },
  ],
};
