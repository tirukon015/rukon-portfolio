// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Treiber nur aus offiziellen Quellen installieren: Allow-Lists, Katalog-Hashes und Authenticode",
  "description": "Wie das Laptop Driver Inspection & Repair Tool Treiber nur aus offiziellen, signierten Paketen installiert und nie einen Erfolg meldet, den es nicht bestätigt hat.",
  "tags": [
    "Windows",
    "Treiber",
    "Python",
    "PySide6",
    "Authenticode",
    "Lieferkettensicherheit",
    "Aufbereitung",
  ],
  "seoTitle": "Treiber aus offiziellen Quellen: Allow-Lists, Hashes, Authenticode",
  "sections": [
    {
      "heading": "Der Treiberschritt an einer Aufbereitungslinie",
      "body": [
        "Ein aufbereiteter Laptop verlässt die Linie mit neu installiertem Windows, und der Schritt, der bisher vom Gedächtnis eines Technikers abhing, waren die Treiber: Welchem Gerät fehlt einer, welches läuft mit dem generischen Treiber von Microsoft, wo liegt das richtige Paket, und hat die Installation tatsächlich gegriffen. Wer im Web nach einem Treiber anhand seines Namens sucht, installiert am Ende einen Wrapper von einer Download-Seite. Das [Laptop Driver Inspection & Repair Tool](/work/driver-inspection-tool) wurde so gebaut, dass die einzigen Treiber, die es automatisch installiert, vom Laptophersteller, vom Hardwarehersteller oder von Microsoft stammen, und dass es nie einen Erfolg meldet, den es nicht gesehen hat.",
        "Es ist in erster Linie ein Inspektionswerkzeug. Ein einziger lesender Durchlauf mit PowerShell und WMI, etwa sechs bis zwölf Sekunden ohne Administratorrechte, erfasst jedes Plug-and-Play-Gerät mit seinen Hardware- und Kompatibilitäts-IDs, seinem Problemcode und dem gebundenen Treiber. Eine Statusregel macht daraus ein Vokabular: Code 28 bedeutet Treiber fehlt, die Codes 22, 29 und 32 bedeuten deaktiviert, jeder andere Problemcode ist ein Treiberfehler mit der Beschreibung von Microsoft, eine GPU mit Microsoft Basic Display Adapter gilt als fehlend, ein Touchpad mit dem PS/2-Maustreiber als generisch, und ein Gerät ohne Problemcode und ohne gebundenen Treiber als unbekannt, nie fälschlich als fehlend.",
      ],
    },
    {
      "heading": "Zuordnung: Hardware-IDs gegen offizielle Kataloge",
      "body": [
        "Die Suche verwendet nie generischen Text wie Wi-Fi-Treiber, wenn eine Hardware-ID existiert. Drei Hersteller veröffentlichen maschinenlesbare Kataloge, die ihre eigenen Update-Werkzeuge nutzen, und der Resolver parst diese: den Katalog von Lenovo System Update mit PnP-IDs, der erwarteten Treiberversion pro Hardware-ID, einem SHA-256 und dem Befehl für die stille Installation; den Katalog von Dell Command Update mit PCI-Hersteller- und Geräte-IDs pro System, MD5 und Größe; und die Referenz von HP Image Assistant, die Geräte-IDs auf SoftPaqs mit URL, SHA-256 und Silent-Schaltern abbildet. Windows Update wird über die Windows Update Agent API abgefragt, die nur Treiber zurückgibt, die für diesen PC passen.",
        "Hersteller ohne stabilen Katalog, darunter Acer, ASUS, MSI, Intel, AMD und NVIDIA, werden weder gescrapt, noch wird für sie eine API erfunden; das Werkzeug öffnet stattdessen ihre offizielle Seite. Kandidaten werden zuerst nach offizieller Quelle gereiht, Firmware zuletzt, dann nach Trefferqualität von exakter Hardware-ID bis hin zu bloßer Modellübereinstimmung, dann Laptophersteller vor Microsoft vor Hardwarehersteller, dann automatisch installierbar vor neuester Version. Ein Gerät wird nur dann als Update verfügbar markiert, wenn die erwartete installierte Version eines offiziellen Kandidaten für genau diese Hardware-ID neuer ist als die installierte; eine unbekannte Zielversion wird nie als Update gemeldet. Katalog-XML, das eine DTD oder Entitäten deklariert, wird vor dem Parsen abgelehnt.",
      ],
    },
    {
      "heading": "Download: jede Weiterleitung erneut geprüft",
      "body": [
        "Ein Download durchläuft eine URL-Prüfung, bevor auch nur ein Byte übertragen wird: nur HTTPS, ein Host auf der offiziellen Allow-List, keine in die URL eingebetteten Zugangsdaten, und die Allow-List wird bei jeder Weiterleitung erneut angewendet, sodass ein Kataloglink, der über einen inoffiziellen Host springt, abgelehnt wird. Die Datei wird mit Fortschrittsanzeige und Abbruchmöglichkeit gestreamt, dann werden ihr SHA-256 oder MD5 und ihre Größe mit dem Katalog verglichen; bei Abweichung wird die Datei gelöscht und der Download als fehlgeschlagen gemeldet. Fehler werden klassifiziert, kein Internet, Server nicht verfügbar, URL abgelaufen, unterbrochen, und jeder bietet erneut versuchen, offizielle Quelle öffnen oder überspringen an.",
        {
          "items": [
            "Pakete werden im vom Techniker gewählten Download-Ordner nach Hersteller, Kategorie und Paket abgelegt; eine identische Datei wird wiederverwendet, eine abweichende nie überschrieben.",
            "Der USB-Stick, auf dem das Werkzeug ausgeliefert wird, ist kein Treiber-Repository: Nichts ist gebündelt, und heruntergeladene Pakete werden weder vom Werkzeug noch von seinem Deinstallationsprogramm gelöscht.",
            "Ohne Internet funktionieren Inspektion und Berichte weiterhin, und offizielle Links werden weiterhin aufgeführt.",
          ],
        },
      ],
    },
    {
      "heading": "Installieren und verifizieren: kein falscher Erfolg",
      "body": [
        "Die Installation hat Vorbedingungen: Administratorrechte, eine offizielle Quelle, keine Firmware und eine gültige Authenticode-Signatur. Bei einem INF-Paket bedeutet das seine Katalogdateien; ein Paket ohne .cat-Datei ist unsigniert und wird blockiert. Befehle außerhalb des Pakets werden abgelehnt, Archive werden auf Zip-Slip-Pfade geprüft, und die Installationsmethode richtet sich nach dem Paket: pnputil für INF-Pakete, die dokumentierten Silent-Schalter des Herstellers, MSI oder die Windows Update API. Exit-Codes werden so abgebildet, wie sie sind: 0 heißt installiert, 3010 heißt Neustart ausstehend, alles andere ist ein Fehler mit angezeigtem Code.",
        "Die Verifizierung ist eine frische Neuabfrage des Geräts, kein Auslesen der Installer-Ausgabe. Sie meldet verifiziert, weiterhin defekt, falsche Version, Gerät verschwunden oder Neustart ausstehend, und nur verifiziert zählt. Die Regel zieht sich durch das ganze Werkzeug: Installiert nur, wenn Windows oder der Installer es bestätigt, Verifiziert nur, nachdem eine frische Prüfung jede Bedingung erfüllt, und ein Treiberergebnis wird nie als Hardwaretest dargestellt, weil ein etabliertes malaysisches Technologieunternehmen die Hardware in einem separaten Prozess testet.",
        {
          "label": "Getestet, ohne Windows anzufassen",
          "text": "98 automatisierte Tests decken die Allow-List (gefälschte Domains, HTTP, Zugangsdaten, inoffizielle Weiterleitungen), Hash- und Größenabweichungen, 404, 503 und unterbrochene Downloads, die Ablehnung unsignierter Pakete und von Firmware, die Abbildung der Exit-Codes und den gesamten Ablauf aus Finden, Herunterladen, Installieren und Verifizieren ab. Jeder Test nutzt einen isolierten Datenordner, und keiner installiert einen Treiber. Ein Testmodus mit sechs Szenarien zeigt auf jedem Bildschirm und in jedem Bericht ein orangefarbenes Banner für simulierte Daten.",
        },
      ],
    },
  ],
};
