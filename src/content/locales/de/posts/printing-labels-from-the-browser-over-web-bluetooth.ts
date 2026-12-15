// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Etiketten aus dem Browser per Web Bluetooth drucken: die RPOMS Print Engine",
  "seoTitle": "Etiketten aus dem Browser per Web Bluetooth drucken",
  "description": "Scannen und Etikett drucken: ein NIIMBOT B1 Pro direkt aus Chrome, ohne Hersteller-App und Backend. Protokollarbeit, 116 Tests ohne Drucker und die Lehren aus dem ersten echten Druck.",
  "tags": [
    "Web Bluetooth",
    "TypeScript",
    "Hardware",
    "Vite",
    "Testing",
    "Barcode",
  ],
  "sections": [
    {
      "heading": "Die Aufgabe",
      "body": [
        "Auf der Aufbereitungslinie, die RPOMS steuert, bekommt jeder Router ein Etikett mit seiner Seriennummer als Barcode, und jeder gepackte Karton ein Etikett mit seiner Nummer als QR-Code. Der Drucker ist ein NIIMBOT B1 Pro, ein kleiner Bluetooth-Thermodrucker für Etiketten von 50 mal 30 mm. Der Weg des Herstellers ist seine eigene App und in der Praxis eine Excel-Tabelle, die sie füttert. Der Ablauf, den ich wollte: eine Seriennummer mit einem USB-Barcodescanner scannen, und ein Etikett kommt heraus. Keine App, keine Tabelle, kein Server dazwischen.",
        "Web Bluetooth macht das aus einem Browser möglich, mit echten Grenzen: nur Chrome und Edge auf dem Desktop, kein Firefox, kein Browser auf einem iPhone, und die Seite muss über HTTPS oder von localhost ausgeliefert werden. Für einen festen Arbeitsplatz neben einem Drucker sind diese Grenzen in Ordnung. Die Print Engine ist eine eigenständige Vite- und React-App, die für sich gebaut und validiert wird, bevor irgendetwas das produktive RPOMS berührt.",
      ],
    },
    {
      "heading": "Schichten, die nichts voneinander wissen",
      "body": [
        {
          "steps": [
            "USB-Scanner",
            "ScannerService",
            "RouterPrintWorkflow",
            "TemplateService + Renderer",
            "PrintQueue",
            "B1-Pro-Adapter",
            "Web Bluetooth",
            "Drucker",
          ],
          "caption": "Der Scanner berührt nie Bluetooth; die UI sieht nie einen Frame oder einen Opcode.",
        },
        "Die Geräteschicht kennt die BLE-Verbindung, die Identifikation, den Status und die Drucksequenz und darf nichts über Seriennummern oder Templates wissen. Der Druckdienst ist eine FIFO-Warteschlange, ein Auftrag nach dem anderen, die einen Auftrag festhält, wenn der Drucker einen Fehler meldet, und ihn beim Fortsetzen erneut versucht. Der Template-Dienst speichert JSON-Templates in Millimetern, mit Elementen für Text, Logo, Code 128, QR, Linie und Rechteck sowie `{{VARIABLE}}`-Bindungen, und darf nichts über Bluetooth wissen. Der Renderer rechnet Millimeter in Punkte um und erzeugt ein 1-Bit-Raster für einen Druckkopf mit 576 Punkten bei 300 dpi. Workflows verbinden Scans mit Templates und mit der Warteschlange. Die UI spricht nur mit einem einzigen `PrintEngine`-Objekt.",
        "Nichts im Kern importiert React, und DOM-Zugriffe beschränken sich auf den Web-Bluetooth-Transport und einen Shim für die Browserumgebung. Deshalb kann jedes andere Modul in Node laufen, und so laufen auch die Tests.",
      ],
    },
    {
      "heading": "116 Tests und ein simulierter Drucker",
      "body": [
        "Das Protokoll besteht aus Paketen: ein Frame mit Prüfsumme, ein Connect-Paket, Identifikationsabfragen, dann Zeilen mit Rasterdaten, je nach Inhalt auf zwei Arten kodiert, ein Seitenende und eine Bestätigung. All das lässt sich ohne Drucker testen, und wird es auch. Ein simulierter B1 Pro in den Test-Helfern beantwortet die Identifikation mit der richtigen Modell-ID, lehnt die falsche ab, prüft die exakten Bytes der Drucksequenz, liefert Fehlercodes und lässt sich mitten im Auftrag ausschalten, um zu beweisen, dass die Warteschlange den Auftrag hält und nach dem Wiederverbinden erneut druckt, ohne ein Etikett doppelt auszugeben.",
        "Weitere Suites decken den Barcode-Encoder, die Template-Validierung und das Raster ab, den Scanner-Dienst, den Parser für Kartonbereiche, das Router-Register, das ein Modell an der Seriennummer erkennt, die Versionen des Template-Speichers und den Import-Export-Rundlauf, sowie eine Performance-Suite, die pro Template eine Tabelle mit Renderzeit, Raster-Bytes und Paketanzahl ausgibt. Die Router-Seite wurde außerdem in einem echten Headless-Chrome mit simulierten Scanner-Tastenanschlägen durchgespielt.",
        {
          "label": "Was die Simulation beweist",
          "text": "Der simulierte Drucker beweist, dass unsere Seite in sich konsistent ist. Nur echte Hardware beweist, dass der Drucker zustimmt. Das Protokolldokument markiert jede Tatsache als VERIFIED, REFERENCE oder UNVERIFIED, je nachdem, ob sie aus Herstellerdateien oder an unserem eigenen Gerät bestätigt wurde, von einem Projekt stammt, das sie an einem echten B1 Pro validiert hat, oder aus einer Quelle übernommen wurde, die das nicht getan hat.",
        },
        "Das Protokoll entstand anhand der Gerätedatendatei des Herstellers und zweier Open-Source-Projekte für Web Bluetooth, die ihre Arbeit an echten Druckern validiert hatten. Es wurde kein Code kopiert; übernommen wurde die Beschreibung des Verhaltens.",
      ],
    },
    {
      "heading": "Ein Scanner ist eine Tastatur, die sehr schnell tippt",
      "body": [
        "Ein USB-Barcodescanner ist ein Keyboard Wedge: Er tippt die Seriennummer in das Feld, das gerade den Fokus hat, und sendet dann Enter. Der Scanner-Dienst hört also auf ein Eingabefeld und betrachtet einen Scan bei Enter als abgeschlossen. So war es entworfen. Dann, am ersten Tag mit einem echten Scanner, kamen sechs nacheinander gescannte Seriennummern als ein Wert mit Leerzeichen dazwischen an und wurden als eine einzige ungültige Seriennummer abgelehnt. Dieser Scanner sendete kein Enter.",
        "Der Dienst schließt einen Scan jetzt bei einem der folgenden Ereignisse ab: Enter oder Enter auf dem Ziffernblock, Tab, ein Zeilenumbruch, den manche Wedge-Treiber als Text einfügen, Leerraum im Puffer oder 120 ms Stille nach Eingaben in Maschinengeschwindigkeit, bei denen jede Taste in weniger als 40 ms Abstand ankam. Seriennummern enthalten nie Leerraum, also wird ein Puffer mit mehreren davon der Reihe nach in einen Scan pro Seriennummer aufgeteilt. Menschliches Tippen erfüllt die Leerlaufregel nie, also schickt sich kein halb getippter Wert von selbst ab. Eine Scanner-Testseite zeigt die rohen Tasten, die ein Scanner sendet, denn der nächste Scanner wird wieder anders sein.",
      ],
    },
    {
      "heading": "Was der erste echte Druck ergab",
      "body": [
        "Das Router-Etikett besteht aus 132 Zeilenpaketen, etwa 10,8 kB, und rendert in acht bis zehn Millisekunden. Der erste Hardwarebericht zeigte etwa 2.294 ms für die Übertragung, und 1.320 ms davon waren Absicht: eine Pause von 10 ms nach jedem der 132 Pakete, zusätzlich zur Schreibzeit. Der Taktgeber hält jetzt dasselbe Minimum von 10 ms zwischen Schreibvorgängen ein, ohne es auf einen Schreibvorgang aufzuschlagen, der ohnehin länger gedauert hat. Schnellere Einstellungen gibt es, ein kleinerer Takt, schnelle Schreibvorgänge, Batching, und sie bleiben aus, bis ein Benchmark auf der Hardware-Seite zehn gute Etiketten von zehn zeigt. Bis diese Zahl existiert, wird keine Geschwindigkeitsverbesserung auf der Hardware behauptet.",
        "Die zweite Lehre aus dem ersten Druck: Nach jedem Etikett schob der Drucker das Papier heraus und zog es vor dem nächsten wieder zurück, anders als bei der Hersteller-App. Die Ursache war ein Druckauftrag pro Etikett. Fortlaufendes Drucken, bei dem wartende Etiketten als ein Auftrag gesendet werden, ist jetzt der Standard.",
        {
          "head": [
            "Am echten Drucker geprüft",
            "Status",
          ],
          "rows": [
            [
              "Verbinden, identifizieren (Modell 4097, 300 dpi, Druckkopf mit 576 Punkten)",
              "Verifiziert",
            ],
            [
              "Ein Router-Etikett, vollständige Sequenz mit jeder Bestätigung",
              "Verifiziert",
            ],
            [
              "Etikettenqualität, Kopien, Fehlercodes, Wiederherstellung nach Aus- und Einschalten, Geschwindigkeits-Benchmark",
              "Auf der Hardware noch nicht erledigt",
            ],
          ],
          "caption": "Stand 24. September 2026. Das Softwareverhalten jeder Zeile ist gegen den Simulator getestet.",
        },
      ],
    },
    {
      "heading": "Die Grenze zu RPOMS",
      "body": [
        "Das produktive RPOMS bleibt unberührt, während dies validiert wird. Die Integrationsgrenze besteht aus zwei rein lesenden Datenanbietern: Zu einer Seriennummer liefern sie die Druckdaten des Routers oder ein Nicht-gefunden-Ergebnis, zu einer Kartonnummer den Karton. Nicht gefunden ist ein normales Ergebnis, keine Exception: Die Mitarbeiterin oder der Mitarbeiter sieht eine Meldung, nichts wird gedruckt, und das Scanfeld ist wieder bereit. Authentifizierung und die Frage, wer Templates bearbeiten darf, gehören zu RPOMS, weshalb die eigenständige App zum Zeitpunkt des Schreibens kein Login hatte.",
        "Das Ganze sind einige tausend Zeilen TypeScript ohne Framework plus eine dünne UI. Wenn Sie Hardware aus einem Browser ansteuern, würde ich zwei Entscheidungen wiederholen: die Protokollschicht frei von allem halten, was weiß, was ein Etikett ist, und für jede Protokolltatsache aufschreiben, woher man sie hat.",
        "Das System, dem sie dient, ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
    {
      "heading": "Update: was sich seit dem Schreiben geändert hat",
      "body": [
        "Dieser Artikel beschreibt die Engine im Stand von Ende September 2026, als der Druckpfad mit 116 Tests und einem echten Etikett verifiziert war. Seitdem hat die Engine ein optionales Backend mit Node.js und PostgreSQL bekommen, mit Google-Anmeldung, Geräte-Provisionierung und Synchronisierung, ein zweites Modul für Geräteetiketten und eine Relay-Seite, über die eine andere Webanwendung über einen geöffneten Arbeitsplatz drucken kann. Sie ist auf einem selbst gehosteten Ubuntu-Server unter print.rukon.dev deployt, und die Suite ist auf 218 App-Tests und 26 Backend-Tests gewachsen.",
        "Was sich nicht geändert hat: Der Pfad vom Scan zum Druck stellt weiterhin keine Netzwerkanfrage, und RPOMS liefert der Engine weiterhin keine Daten. Der aktuelle Stand, mit dem, was live ist und was nicht, steht in der [Fallstudie zur Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
