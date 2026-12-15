// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Offline-Beleg-OCR unter Android mit Google ML Kit und Jetpack Compose",
  "description": "Wie die native Android-Engine von SpenDrop Zahlungsbelege offline auf dem Gerät mit Google ML Kit, Jetpack Compose und Room SQLite ausliest, ohne Cloud-APIs von Drittanbietern.",
  "tags": [
    "Android",
    "Kotlin",
    "Jetpack Compose",
    "ML Kit",
    "OCR",
    "Offline First",
    "Room SQLite",
  ],
  "seoTitle": "Offline-Beleg-OCR unter Android mit ML Kit & Compose",
  "sections": [
    {
      "heading": "Die Herausforderung bei Datenschutz und Latenz in mobilen Ausgaben-Apps",
      "body": [
        "Die meisten kommerziellen mobilen Finanz-Apps setzen das Scannen von Belegen um, indem sie die Fotos der Nutzer an eine Cloud-API für Computer Vision hochladen. Für die Entwickler ist das bequem, bringt aber gravierende Nachteile mit sich: Es gefährdet die finanzielle Privatsphäre der Nutzer, weil rohe Transaktionsdokumente über das Internet gesendet werden, es versagt sofort, wenn der Nutzer in einem Geschäft im Untergeschoss schlechten Mobilfunkempfang hat, und es verursacht laufende API-Kosten pro Scan.",
        "Bei der Entwicklung der nativen Android-Implementierung von [SpenDrop](/work/spendrop) haben wir uns auf eine Offline-first-Architektur festgelegt: Belege müssen direkt auf dem Gerät des Nutzers gelesen werden, ohne jede Abhängigkeit von der Cloud.",
      ],
    },
    {
      "heading": "Texterkennung auf dem Gerät mit Google ML Kit",
      "body": [
        "Unter Android wird die OCR auf dem Gerät über Googles eigenständige ML-Kit-Bibliothek für Texterkennung umgesetzt (`com.google.android.gms:play-services-mlkit-text-recognition:19.0.0`). Das Erkennungsmodell läuft vollständig in der lokalen Laufzeitumgebung der App, beschleunigt durch die Neural Networks API (NNAPI) oder die GPU des Geräts, sofern verfügbar.",
        "In `ReceiptOcrEngine.kt` wird die Bitmap in ein `InputImage` verpackt und durch eine asynchrone Coroutine-Pipeline verarbeitet:",
        {},
      ],
    },
    {
      "heading": "Regelbasierte Pipeline zur Extraktion von Finanzdaten",
      "body": [
        "Rohe OCR liefert Bounding Boxes und unsortierte Textblöcke. Um aus rohem Text einen verlässlichen Ausgabendatensatz zu machen, braucht es strukturiertes, deterministisches Parsing:",
        {
          "steps": [
            "Belegbild wird vom ML-Kit-Modell auf dem Gerät verarbeitet",
            "Textblöcke werden zu Textzeilen mit normalisierter Zeilenhöhe gruppiert",
            "Regex-Filter erkennen Transaktionsdatum, Referenznummer und Zahlungsanbieter",
            "Betragskandidaten werden nach visueller Nähe zu Währungstokens ('RM', 'MYR') bewertet",
            "Werbepreise, Steuerprozente und Kontostände werden ausgeschlossen",
            "Der Kandidat mit der höchsten Konfidenz füllt den Prüf-Screen in Jetpack Compose",
          ],
          "caption": "Deterministische Pipeline zum Parsen von Finanzdaten unter Android.",
        },
        "Eine entscheidende Regel, die direkt aus der iOS-Engine von SpenDrop übernommen wurde, ist die **Unterscheidung der Betragskandidaten**. Belege führen häufig mehrere Geldbeträge auf: Zwischensumme, Service-Steuer, Rundungsdifferenzen und Wechselgeld. Der Parser bewertet jeden Kandidaten anhand seiner vertikalen Position und der Nähe zu Tokens und stellt so sicher, dass die tatsächliche Transaktionssumme ausgewählt wird, während Werbepreise oder Kontostände ausgeschlossen werden.",
      ],
    },
    {
      "heading": "Kameraausrichtung und EXIF-Rotationsmetadaten behandeln",
      "body": [
        "Eine berüchtigte Falle beim mobilen Dokumentenscan ist die Bildrotation. Wenn ein Nutzer einen Beleg mit der Gerätekamera aufnimmt oder einen Screenshot aus der Galerie auswählt, speichern Android-Hardwaresensoren den Pixelpuffer oft in der nativen Querformat-Ausrichtung des Sensors, begleitet von einem EXIF-Rotations-Tag (0, 90, 180 oder 270 Grad).",
        "Wenn eine OCR-Engine die rohen Bitmap-Abmessungen direkt an ML Kit übergibt, ohne die Sensorausrichtung zu berücksichtigen, schlägt die Texterkennung komplett fehl oder liefert verstümmelte Zeichenfolgen, weil das neuronale Modell versucht, vertikalen Text seitwärts zu lesen. SpenDrop liest die Rotationsgrade aus den Bildmetadaten aus, bevor das `InputImage` erzeugt wird:",
        {},
      ],
    },
    {
      "heading": "Local-first-Persistenz mit Room SQLite und Ganzzahlarithmetik",
      "body": [
        "Sobald die geparsten Transaktionswerte auf dem Prüf-Screen in Jetpack Compose erscheinen und der Nutzer den Eintrag bestätigt, schreibt SpenDrop den Datensatz sofort in den lokalen Speicher. Unter keinen Umständen blockiert die App die Interaktion, um auf eine HTTP-Antwort aus der Cloud zu warten.",
        "Um Rundungsfehler der IEEE-754-Gleitkommaarithmetik bei der Berechnung geteilter Rechnungen oder Umsatzsteuern zu vermeiden, werden alle Geldbeträge in eine Darstellung in ganzzahligen Sen umgewandelt (z. B. wird RM 45.80 strikt als `4580` Cent gespeichert). Die lokale Transaktion wird zusammen mit einem Outbox-Queue-Ereignis in einer einzigen Datenbanktransaktion in Room SQLite eingefügt:",
        {},
        "Ein Coroutine-Worker im Hintergrund, der den `ConnectivityManager` von Android beobachtet, leert die Outbox-Queue, sobald Internetzugang besteht, sodass die eigentliche Nutzererfahrung von der Netzwerkgeschwindigkeit völlig unberührt bleibt.",
      ],
    },
    {
      "heading": "Architektur und Test-Harness",
      "body": [
        "Die Android-Implementierung ist in saubere, modulare Schichten gegliedert:",
        {
          "items": [
            "**Präsentation (`:app`):** Deklarative UI mit der Jetpack Compose BOM, ViewModel-Zustandsautomaten und Abläufe für die Kameraaufnahme.",
            "**Domäne (`:core`):** Plattformneutrale Geschäftslogik, Währungsberechnungen in ganzzahligen Sen und Aufteilungsregeln.",
            "**Daten (`:core-database`):** Room SQLite mit verschlüsselter Persistenz und Synchronisierung im Hintergrund über WorkManager.",
          ],
        },
        "Die Engine ist durch **298 JVM-Unit-Tests** abgesichert, die Vektoren für Finanzberechnungen abdecken, sowie durch **52 Android-Unit-Tests**, die über Robolectric ausgeführt werden und vollständige mathematische Übereinstimmung mit den iOS- und Web-Implementierungen sicherstellen.",
      ],
    },
  ],
};
