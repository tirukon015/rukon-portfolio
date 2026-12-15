// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple Pay ist keine Bank: Zahlungskanäle, Finanzierungskonten und doppelte Datensätze",
  "description": "Ein Kauf kann als Apple-Pay-Zahlung und noch einmal als Bankbuchung ankommen. Wie man trennt, wie bezahlt wurde und woher das Geld kam, und das Duplikat zusammenführt.",
  "tags": [
    "Datenmodellierung",
    "Abgleich",
    "Duplikaterkennung",
    "Apple Pay",
    "SwiftData",
    "Persönliche Finanzen",
  ],
  "seoTitle": "Apple-Pay- und Bankbuchungen in einer Ausgaben-App abgleichen",
  "sections": [
    {
      "heading": "Derselbe Kauf, zweimal erfasst",
      "body": [
        "In [SpenDrop](/work/spendrop), meinem iOS-Ausgabentracker, kann eine Ausgabe aus mehreren Quellen kommen: ein geteilter Screenshot einer Zahlungsbestätigung, ein Belegfoto, eine manuelle Eingabe oder eine Apple-Pay-Zahlung, die von einer Shortcuts-Automation erfasst wird. Das Problem ist, dass ein einziger realer Kauf oft mehr als eines davon erzeugt. Sie halten Ihr Telefon an die Kasse, der Apple-Pay-Datensatz kommt an, und einen Tag später zeigt Ihre Banking-App eine eigene Belastung über denselben Betrag. Teilen Sie beides, zählt eine naive App den Kauf doppelt.",
        "Bevor dieses Problem überhaupt lösbar ist, gibt es ein Modellierungsproblem. „Apple Pay“ und „Maybank“ sind keine zwei alternativen Antworten auf dieselbe Frage. Dieser Artikel behandelt beides: wie SpenDrop eine Zahlung modelliert und wie es einen zweiten Datensatz davon erkennt und zusammenführt. Er richtet sich an alle, die Ausgabentracking, Bank-Feed-Matching oder irgendein System bauen, das dasselbe Ereignis aus mehr als einer Quelle erhält.",
      ],
    },
    {
      "heading": "Zwei Fragen, zwei Felder",
      "body": [
        "Eine Zahlung beantwortet zwei getrennte Fragen, und die App speichert sie getrennt.",
        "Der Payment Channel ist die Art der Zahlung: Apple Pay, QR-Zahlung, DuitNow QR, Banküberweisung, Online-Banking, Karte, E-Wallet, Bargeld, Sonstiges oder unbekannt. Der Funding Account ist die Herkunft des Geldes: eine bestimmte Bank, ein E-Wallet-Guthaben oder Bargeld. Ein Apple-Pay-Kauf hat den Kanal Apple Pay und als Finanzierungskonto die Bank, die die Karte ausgegeben hat. Eine DuitNow-QR-Zahlung aus einer Banking-App hat den Kanal DuitNow QR und diese Bank als Finanzierungskonto.",
        "Die Trennung bringt auch die Berichte in Ordnung. Mit einem einzigen Feld „Zahlungsmethode“ zeigt eine Aufschlüsselung Apple Pay, als wäre es eine Bank, und verbirgt, welche Bank tatsächlich bezahlt hat. Mit zwei Feldern kann der Breakdown-Tab sowohl „Wie bezahle ich?“ als auch „Welches Konto finanziert meine Ausgaben?“ beantworten. Auf dem Screen erscheint eine Apple-Pay-Ausgabe als „Apple Pay • CIMB“ mit beiden Logos, und der Parser füllt die Notiz mit „Paid via Apple Pay • CIMB“ vor, wenn ein Screen die Bank hinter der Karte nennt.",
        {
          "label": "Den Kanal nie raten",
          "text": "Der Kommentar zu PaymentChannel im Quellcode nennt die Regel: Lässt sich der Kanal nicht zuverlässig bestimmen, wird Unknown verwendet. Ein Kartenname wie „Visa Debit“ allein reicht nicht, um zu sagen, wie die Karte genutzt wurde, also ergibt er Unknown. Unknown ist ein gültiger, ehrlicher Wert; eine falsche Vermutung würde jeden darauf aufbauenden Bericht verfälschen.",
        },
        "Die drei neueren Kanalwerte, DuitNow QR, Online Banking und E-Wallet, wurden hinzugefügt, ohne einen gespeicherten Rohwert umzubenennen, sodass bestehende Datensätze ihre Bedeutung behielten. Seit Version 1.4.0 sind Finanzierungskonten echte Datensätze statt Text, mit pro Konto erfassten Geldeingängen und -ausgängen und bewusst ohne Saldo-Feld.",
      ],
    },
    {
      "heading": "Den anderen Datensatz finden",
      "body": [
        "Bevor eine Ausgabe aus dem Prüf-Screen gespeichert wird, sucht die App nach einer bestehenden Ausgabe, die dieselbe reale Zahlung darstellt. Weil zwischen der Apple-Pay-Autorisierung und der Buchung durch die Bank ein Tag oder mehr liegen kann, beginnt die Suche breit: Sie holt bis zu 20 bestehende Ausgaben mit exakt demselben Betrag, datiert innerhalb von 48 Stunden vor oder nach der neuen. Dann wendet sie vier Regeln der Reihe nach an, und die erste, die passt, gewinnt:",
        {
          "head": [
            "Regel",
            "Bedingung (unter Kandidaten mit gleichem Betrag innerhalb von ±48 h)",
            "Konfidenz",
          ],
          "rows": [
            [
              "1. Gleiche Referenz",
              "Beide haben eine Transaktionsreferenz, und diese sind gleich (ohne Beachtung der Groß-/Kleinschreibung)",
              "1.00",
            ],
            [
              "2. Gleicher Händler, gleicher Tag",
              "Händlernamen stimmen überein oder einer enthält den anderen, „Unknown“ wird ignoriert; gleicher Kalendertag",
              "0.95",
            ],
            [
              "3. Apple Pay und Bank",
              "Der bestehende Datensatz ist Apple Pay oder hat ein bekanntes Finanzierungskonto; gleicher Kalendertag",
              "0.90",
            ],
            [
              "4. Zeitlich nah",
              "Höchstens 2 Stunden auseinander",
              "0.85",
            ],
          ],
          "caption": "Aus TransactionReconciliationEngine.findMatch.",
        },
        "Das Fenster von ±48 Stunden gilt nur für die Kandidatensuche. Die Regel für Apple Pay und Bank selbst verlangt, dass beide Datensätze auf denselben Kalendertag fallen; ihr Code-Kommentar spricht von 24 Stunden, aber die Prüfung ist ein Vergleich auf denselben Tag. Eine Zahlung spät am Montag und eine Bankbuchung am Mittwoch werden also als Kandidaten geholt, aber nur zugeordnet, wenn sie eine Referenz teilen oder anderweitig von den obigen Regeln erfasst werden. Ich verpasse lieber dieses Paar und lasse den Nutzer entscheiden, als zwei tatsächlich getrennte Zahlungen über denselben Betrag zusammenzuführen.",
        "Dieselbe Funktion steuert die Duplikatwarnung, sodass ein zweimal geteilter Screenshot von Regel 1 erkannt wird, wenn er eine Referenz hat, und von Regel 2 oder 4, wenn nicht. Money-In- und Money-Out-Datensätze haben einen eigenen Duplikatdetektor mit derselben Haltung.",
      ],
    },
    {
      "heading": "Zusammenführen, ohne etwas zu verlieren",
      "body": [
        "Wird eine Übereinstimmung gefunden, entscheidet der Prüf-Screen nicht selbst. Er zeigt „Existing Transaction Detected“ mit dem Grund (zum Beispiel, dass bereits eine identische Referenz erfasst ist) und drei Optionen: „Reconcile with Existing (Recommended)“, „Add as Separate Transaction“ und Cancel.",
        "Der Abgleich ersetzt den bestehenden Datensatz nicht. Er ergänzt nur, was diesem Datensatz fehlte:",
        {
          "items": [
            "den Zahlungskanal, falls der bestehende Unknown ist",
            "das Finanzierungskonto und das Zahlungsinstrument, falls unbekannt oder leer",
            "den Händler, falls er „Unknown“ oder leer ist",
            "die Transaktionsreferenz und das Belegbild, falls sie fehlen",
            "die Notizen, angehängt statt überschrieben",
          ],
        },
        "Der Datensatz wird dann als abgeglichen markiert. Eine Apple-Pay-Zahlung, die den Händler kannte, aber nicht die Bank, zusammengeführt mit einem Bank-Screenshot, der Bank und Referenz kannte, wird zu einer Ausgabe, die alles kennt, und einmal gezählt.",
      ],
    },
    {
      "heading": "Die Funktion, die nie aufgerufen wird",
      "body": [
        "Eine frühere Version hatte eine Aufräumroutine, die die ganze Datenbank durchsuchte, Paare fand, die wie Duplikate aussahen, sie zusammenführte und den zweiten Datensatz löschte. Sie steht noch im Quellcode, als deprecated markiert, mit einem Kommentar, der den Grund erklärt: Sie löscht Ausgaben, ohne den Nutzer zu fragen, und wird absichtlich nirgends aufgerufen. Ihr Guard verweigert das Zusammenführen jedes Datensatzes mit einer Aufteilung, einem anderen Zahlenden oder einer verknüpften Erstattung, weil das Löschen eines solchen stillschweigend die daran hängenden Beziehungen zerstören würde, und zwei Tests rufen sie absichtlich auf, um zu prüfen, dass sie nie eine geteilte Ausgabe zusammenführt.",
        "Das ist die Regel, der der Rest der App jetzt folgt. Duplikatprüfungen warnen und bieten das Zusammenführen an; sie löschen nie von sich aus.",
      ],
    },
    {
      "heading": "Grenzen",
      "body": [
        "Abgeglichen wird auf den exakten Betrag, sodass eine Bankbuchung, die vom Apple-Pay-Betrag um eine Gebühr oder eine Währungsumrechnung abweicht, nicht gefunden wird. Der Händlerabgleich basiert auf Teilstrings und kann von sehr kurzen oder generischen Namen getäuscht werden. Die Logik ist durch den appinternen Test-Runner abgedeckt, einschließlich Abgleichszenarien, und diese Prüfungen liefen am 29. September 2026 im iOS-27-Simulator erfolgreich durch; SpenDrop wurde in Version 1.4.0 nicht auf einem physischen iPhone verifiziert und ist nicht im App Store.",
        "Wie der Parser überhaupt herausfindet, zu welcher Bank ein Screenshot gehört, einschließlich der Bank hinter Apple Pay, ist ein eigenes Problem; die Betragsseite behandelt [Welcher RM-Betrag ist die Zahlung?](/blog/ignoring-advert-prices-when-reading-payment-screenshots), und wie Ausgaben und Cashflow gezählt werden, sobald ein Datensatz gespeichert ist, steht in [Ausgaben, Cashflow und wer wem was schuldet](/blog/modelling-spending-cash-flow-and-who-owes-whom).",
      ],
    },
  ],
};
