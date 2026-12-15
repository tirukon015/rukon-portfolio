// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine iOS Share Extension, die einen Screenshot liest und in die App-Datenbank speichert",
  "description": "Wie die Share Extension von SpenDrop ein Bild aus jeder App lädt, im Speicherlimit bleibt, Vision-OCR ausführt und in den gemeinsamen SwiftData-Store der App speichert.",
  "tags": [
    "iOS",
    "Share Extension",
    "SwiftUI",
    "Apple Vision",
    "SwiftData",
    "App Groups",
    "NSItemProvider",
  ],
  "seoTitle": "iOS Share Extension mit Vision-OCR und SwiftData",
  "sections": [
    {
      "heading": "Die Erfassung muss dort stattfinden, wo die Zahlung ist",
      "body": [
        "Der Sinn von [SpenDrop](/work/spendrop) ist, dass Sie nie eine Ausgabe eintippen, die Ihr Telefon Ihnen bereits anzeigt. Eine Zahlungsbestätigung erscheint in Touch 'n Go, einer Banking-App oder Wallet; Sie machen einen Screenshot, tippen auf Teilen, wählen SpenDrop, und ein ausgefülltes Prüfformular erscheint über der App, in der Sie gerade waren. Das ist eine iOS Share Extension, und es ist der Teil der App, der die meiste Sorgfalt brauchte, um zuverlässig zu werden.",
        "Eine Extension ist keine kleine Kopie Ihrer App. Sie ist ein separater Prozess mit eigenem Lebenszyklus, einem viel knapperen Speicherbudget, ohne direkten Zugriff auf die Dateien Ihrer App und mit sehr wenig Einblick, wenn etwas schiefgeht. Diese Anleitung geht die Bausteine durch, die SpenDrop brauchte, in der Reihenfolge, in der ein Bild sie durchläuft.",
        {
          "steps": [
            "Das Share Sheet übergibt Anhänge",
            "UI sofort angehängt",
            "Bild laden (UTIs × Strategien)",
            "Auf 1280 px herunterskalieren",
            "Vision-OCR und Parsing",
            "Duplikatprüfung und Prüfung durch den Nutzer",
            "Im App-Group-Store speichern",
            "completeRequest",
          ],
          "caption": "Der Pfad der Share Extension. Lesen und Parsen verlassen nie das Telefon.",
        },
      ],
    },
    {
      "heading": "Etwas anzeigen, bevor irgendetwas passiert",
      "body": [
        "Die Hauptklasse der Extension ist ein kleiner UIKit-`ShareViewController`, der eine SwiftUI-View einbettet. Die erste Version zeigte bei manchen Teilvorgängen einen schwarzen Bildschirm. Die im Code festgehaltene Lösung: Die SwiftUI-Root wird synchron in `viewDidLoad` angehängt, mit expliziten Constraints und der Farbe `systemBackground`, und erst danach beginnt das asynchrone Laden des Bildes. Ein Kommentar im Quellcode formuliert das Ziel klar: Die Extension soll nie einen schwarzen Bildschirm zeigen.",
        "Auf der SwiftUI-Seite gibt es ein View-Model mit expliziten Phasen: Empfangen, Verarbeiten, Prüfen, kein Text gefunden und Fehler. Jede Phase hat einen Bildschirm. \"Kein Text gefunden\" bietet \"Enter Details Manually\", das ein leeres Prüfformular mit angehängtem Bild öffnet, und \"Retry\". Die OCR läuft in einem abbrechbaren Task mit Schutz gegen Wiedereintritt, sodass das Schließen des Sheets die Arbeit stoppt und ein doppelter Auslöser keine zwei Erkennungen starten kann.",
      ],
    },
    {
      "heading": "Ein Bild aus NSItemProvider herausbekommen",
      "body": [
        "Fotos, Dateien, ein frischer Screenshot und der eigene Teilen-Button einer Banking-App übergeben Bilder nicht auf dieselbe Weise. Einer liefert ein `UIImage`, ein anderer eine security-scoped Datei-URL, ein weiterer rohe `Data`, und sie registrieren unterschiedliche Typ-Identifier. Die Aktivierungsregel der Extension akzeptiert `public.image`, `public.file-url`, `public.png`, `public.jpeg` und `public.heic`.",
        "Der Loader probiert jede Kombination aus, statt zu raten. Für jeden Anhang baut er eine Liste möglicher Typ-Identifier, zuerst die, die der Provider tatsächlich registriert hat, dann eine priorisierte Liste (PNG, JPEG, HEIC, Bild, Datei-URL, URL, Daten), und für jeden Identifier probiert er der Reihe nach drei Ladestrategien:",
        {
          "items": [
            "`loadItem(forTypeIdentifier:)`, mit Behandlung von `UIImage`, `URL` (geöffnet mit `startAccessingSecurityScopedResource`) oder `Data`",
            "Datenrepräsentation: `loadDataRepresentation(forTypeIdentifier:)`",
            "Dateirepräsentation: `loadFileRepresentation(forTypeIdentifier:)`",
          ],
        },
        "Die erste, die ein dekodierbares Bild liefert, gewinnt. Das ist ausführlich, aber es verwandelte \"manchmal passiert nichts\" in eine Folge protokollierter Versuche, und genau das machte die Fehler behebbar.",
      ],
    },
    {
      "heading": "Im Speicherlimit der Extension bleiben",
      "body": [
        "Share Extensions bekommen weit weniger Speicher als eine vollständige App, und ein Screenshot in voller Auflösung, dekodiert im 3×-Maßstab des Bildschirms, ist eine große Bitmap, bevor Vision überhaupt selbst etwas allokiert. SpenDrop skaliert das Bild sofort nach dem Eintreffen auf 1280 Pixel an der längsten Seite herunter und rendert im Maßstab 1.0, damit das Ergebnis nicht erneut verdreifacht wird. Ein Kommentar im Code setzt als Ziel unter 30 MB.",
        {
          "caption": "Aus ShareViewController.swift. Der OCR-Dienst skaliert nach denselben Regeln erneut herunter, sodass auch der Pfad in der Haupt-App abgedeckt ist.",
        },
        "Die Vision-Anfrage selbst läuft in `Task.detached(priority: .userInitiated)` innerhalb eines `autoreleasepool`, sodass temporäre Objekte der Erkennung freigegeben werden, sobald sie fertig ist, und nicht erst am Ende einer Run-Loop, die die Extension womöglich nicht mehr erlebt. 1280 Pixel reichen Vision, um den Text eines Telefon-Screenshots zu lesen; der Parser, der aus diesem Text Betrag, Händler und Anbieter macht, ist in [Welcher RM-Betrag ist die Zahlung?](/blog/ignoring-advert-prices-when-reading-payment-screenshots) beschrieben.",
      ],
    },
    {
      "heading": "Eine Datenbank, zwei Prozesse",
      "body": [
        "Eine über das Share Sheet gespeicherte Ausgabe muss beim nächsten Öffnen der App auf dem Dashboard stehen, und die Duplikatprüfung in der Extension muss alles sehen, was die App gespeichert hat. Deshalb gibt es einen einzigen SwiftData-Store im App-Group-Container, den beide Targets mit identischem Schema öffnen. SpenDrop verwendet kein gemeinsames Framework: Jede Modell- und Engine-Datei wird in beide Targets kompiliert. Das hält den Build einfach und hat einen Preis, den die Historie zeigt: Ein Fix-Commit existiert nur, weil eine Datei mit Beispieldaten im Extension-Target fehlte.",
        "Wo genau dieser Store liegt, erwies sich als wichtiger, als mir klar war; [Der SwiftData-Store, den ich konfiguriert hatte, war nie der, der benutzt wurde](/blog/app-group-swiftdata-store-was-never-the-one-in-use) erzählt diese Geschichte. Die Extension speichert mit dem Quelltyp `shareExtension`, sodass jeder Datensatz verrät, wie er hereinkam, und ruft dann `extensionContext.completeRequest` zum Schließen auf.",
        "Seit Version 1.4.0 kann die Prüfung in der Extension als Expense, Money In oder Money Out speichern, vorausgewählt nur, wenn die Formulierung auf dem Bildschirm eindeutig ist, und sie verknüpft sofort das belastete Konto. Überweisungen werden dort nicht angeboten, weil sie zwei Konten brauchen.",
      ],
    },
    {
      "heading": "Der Extension eine eigene Beobachtbarkeit geben",
      "body": [
        "Die Standardausgabe einer Extension lässt sich schlecht beobachten: Sie ist ein anderer Prozess als die App, die Sie aus Xcode gestartet haben. Die Extension von SpenDrop schreibt jeden Schritt über einen Helfer `shareLog()` nach stdout, nach `NSLog` und in eine Append-only-Datei in der App Group. Die Haupt-App gibt diese Datei aus, wenn sie mit `--read-share-logs` gestartet wird. Nach einem fehlgeschlagenen Teilen öffnen Sie also die App mit diesem Flag und lesen genau, welcher Typ-Identifier und welche Strategie gescheitert ist.",
        "Dieselbe Idee führte zu einem Bilddiagnosemodus. Ein Start mit `--run-image-diagnostics` schickt drei mitgelieferte Beispiele, ein PNG, ein JPEG und ein HEIC, durch acht Schritte: Daten laden, `UIImage`, `CGImage`, Herunterskalieren, temporäres Schreiben, Schreiben und Lesen in der App Group, OCR und Parser. So lässt sich eingrenzen, ob ein Problem beim Dekodieren, beim Speichern oder bei der Erkennung liegt.",
        {
          "label": "Was verifiziert ist",
          "text": "Sowohl die App als auch die Share Extension lassen sich bauen, und die Extension lief im Simulator für die Screenshots auf der Projektseite, die vor Version 1.4.0 entstanden. Die eigenen Notizen des Projekts führen die Extension zur Laufzeit im Share Sheet als für 1.4.0 noch nicht erneut getestet, und 1.4.0 wurde noch nicht auf einem physischen iPhone ausgeführt. SpenDrop ist nicht im App Store.",
        },
      ],
    },
  ],
};
