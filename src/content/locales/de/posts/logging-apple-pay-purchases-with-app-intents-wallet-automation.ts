// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple-Pay-Zahlungen automatisch erfassen mit einem App Intent und einer Wallet-Automation",
  "description": "Ein App Intent lässt die Wallet-Automation in Kurzbefehle jeden Apple-Pay-Kauf an SpenDrop übergeben. Der Intent, sein Duplikatschutz und was iOS Apps sehen lässt.",
  "tags": [
    "App Intents",
    "Kurzbefehle",
    "Apple Pay",
    "iOS",
    "Swift",
    "Automatisierung",
  ],
  "seoTitle": "App Intents + Wallet-Automation zum Erfassen von Apple Pay",
  "sections": [
    {
      "heading": "Eine Zahlung ohne Screenshot erfassen",
      "body": [
        "[SpenDrop](/work/spendrop), mein iOS-Ausgabentracker, erfasst eine Zahlung normalerweise über einen geteilten Screenshot. Für Apple Pay gibt es einen besseren Weg. Die App Kurzbefehle hat eine Wallet-Automation \"Transaktion\", die beim Bezahlen mit einer Karte ausgelöst wird und Händler, Betrag und Kartenname an eine Aktion übergeben kann. Wenn die App diese Aktion bereitstellt, lässt sich ein Apple-Pay-Kauf ohne Screenshot und ohne Tippen erfassen.",
        "Diese Notiz zeigt den App Intent, den SpenDrop dafür bereitstellt, den Schutz, der verhindert, dass aus einer Zahlung zwei Ausgaben werden, und die Grenzen. Sie richtet sich an iOS-Entwickler, deren App auf Apple-Pay-Käufe reagieren soll.",
        {
          "label": "Noch nicht auf einem Gerät getestet",
          "text": "Die Wallet-Automation läuft nur auf einem physischen iPhone, und SpenDrop Version 1.4.0 wurde darauf noch nicht verifiziert. Der Intent lässt sich bauen, seine Metadaten werden erzeugt, und die Erfassungslogik ist durch die In-App-Tests im iOS 27-Simulator abgedeckt; die Automation wurde noch nicht von Anfang bis Ende ausgeführt. SpenDrop ist nicht im App Store.",
        },
      ],
    },
    {
      "heading": "Der Intent",
      "body": [
        "Ein App Intent ist ein Struct mit typisierten Parametern und einer Methode `perform()`. Kurzbefehle zeigt ihn als Aktion an und lässt die Automation die Parameter aus ihren Variablen füllen:",
        {
          "caption": "Aus App/ApplePayIntent.swift von SpenDrop, leicht umformatiert.",
        },
        "`openAppWhenRun = false` ist wichtig: Der Kauf wird im Hintergrund erfasst, und die Automation zeigt ein einzeiliges Ergebnis, sodass das Bezahlen eines Kaffees keine App öffnet. Auch die Integritätsprüfung ist wichtig. Konnte die Datenbank von SpenDrop nicht geöffnet werden und läuft die App in ihrem Safe Mode, verweigert der Intent das Schreiben, statt in einen temporären Store zu speichern, der verworfen wird. Dieser Safe Mode ist in [SwiftData-Migrationen, die keine Daten verlieren können](/blog/swiftdata-versioned-schema-migration-without-losing-data) erklärt.",
        "Zur Nutzung legt der Nutzer in Kurzbefehle eine persönliche Automation an: Wallet, Karten auswählen, dann \"Log Apple Pay Purchase\" mit den Variablen Händler, Betrag und Karte hinzufügen.",
      ],
    },
    {
      "heading": "Den Kauf erfassen, und zwar einmal",
      "body": [
        "Der Intent übergibt alles an eine kleine Funktion `ApplePayAutomation.record`, die reines Swift ist und sich daher ohne Kurzbefehle testen lässt. Sie verwirft einen Betrag, der keine endliche Zahl über null ist, verwendet \"Apple Pay purchase\", wenn der Händler leer ist, und rechnet den Betrag in ganzzahlige Sen um, bevor sie irgendetwas vergleicht.",
        "Eine Automation kann für eine Zahlung zweimal auslösen, deshalb überspringt die Funktion einen Kauf, wenn innerhalb von zehn Minuten bereits eine Ausgabe mit demselben Betrag und demselben Händler (ohne Beachtung der Groß- und Kleinschreibung) existiert, und teilt dem Nutzer mit, dass er nicht erneut hinzugefügt wurde.",
        "Dann speichert sie eine Ausgabe mit dem Kanal Apple Pay, einer Notiz, dass sie von der Automation erfasst wurde, und einer Kategorie aus den gelernten Händlerregeln von SpenDrop. Über den Kartennamen wird die Bank hinter der Karte ermittelt: \"Maybank Visa Debit\" wird Maybank zugeordnet, und ein unbekannter Kartenname lässt die Bank unbekannt, statt sie zu raten. Die Ausgabe wird mit dem passenden Konto verknüpft. Wenn der Bankbeleg desselben Kaufs später als Screenshot eintrifft, bietet der in [Apple Pay ist keine Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation) beschriebene Abgleich an, die beiden zusammenzuführen, statt den Kauf doppelt zu zählen.",
      ],
    },
    {
      "heading": "Was iOS eine App nicht sehen lässt",
      "body": [
        "Für Apple Pay funktioniert das, weil Apple die Automation bereitstellt. Auf anderes lässt es sich nicht übertragen. Eine iOS-App kann die Benachrichtigungen einer anderen App nicht lesen, also können eine Touch 'n Go-Zahlung, eine DuitNow-QR-Zahlung aus einer Banking-App oder eine Benachrichtigung des Kartenausstellers SpenDrop nicht auslösen. Diese laufen weiterhin über den Weg aus Screenshot und Share Extension.",
        "Zwei Implementierungsdetails sollten verbessert werden. Der Duplikatschutz lädt jede Ausgabe und filtert im Speicher, wo eine zeitlich begrenzte Abfrage genügen würde. Und das Speichern ignoriert Fehler mit `try?`; die eigenen Notizen des Projekts führen das unter den verbleibenden lokalen Speichervorgängen, die auf behandelte Fehler umgestellt werden sollen.",
      ],
    },
  ],
};
