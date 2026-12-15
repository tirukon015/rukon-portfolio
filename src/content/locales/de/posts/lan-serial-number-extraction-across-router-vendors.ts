// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Hardware-Seriennummern über LAN auslesen: UPnP, CSTECGI und SNMP bei verschiedenen Telco-Routern",
  "description": "Wie das Multi-Vendor Network Hardware Diagnostic Tool echte Werksseriennummern von Kaon-, Huawei- und TP-Link-Routern per Ethernet ausliest, ohne Barcode-Scanner.",
  "tags": [
    "Netzwerk",
    "PowerShell",
    "UPnP",
    "SNMP",
    "Hardwarediagnose",
    "Telco-Router",
    "Win32",
  ],
  "seoTitle": "Router-Seriennummern über LAN lesen: UPnP, CSTECGI, SNMP",
  "sections": [
    {
      "heading": "Der Engpass in der Halle: Tausende Scans von Barcode-Aufklebern",
      "body": [
        "An Aufbereitungslinien für Telco-Router mit hohem Durchsatz muss jedes zurückgegebene Gerät geprüft, getestet und erfasst werden. Bisher scannten Techniker mit optischen Handscannern den winzigen Seriennummern-Barcode auf dem Etikett des Routers.",
        "In der Produktion fallen physische Etiketten häufig aus: Aufkleber sind zerkratzt, durch Hitze verblasst, von Kunden abgezogen oder von Halterungen verdeckt. Techniker verbrachten Minuten damit, mikroskopisch klein gedruckte Seriennummern zu entziffern oder 16-stellige alphanumerische Zeichenfolgen von Hand einzutippen. Um das zu automatisieren, haben wir das automatische Auslesen der Seriennummer über LAN direkt in das Multi-Vendor Network Hardware Diagnostic Tool eingebaut.",
      ],
    },
    {
      "heading": "Die Erkennungshierarchie: unkonfigurierte Router finden",
      "body": [
        "Bevor ein Router nach seiner Seriennummer gefragt werden kann, muss der Computer seine IP-Adresse finden. Wenn auf Werkseinstellungen zurückgesetzte Router auf dem Arbeitstisch ankommen, ist DHCP häufig deaktiviert oder handelt nur langsam aus, sodass der Laptop des Technikers auf einer selbst zugewiesenen APIPA-Adresse (`169.254.x.x`) bleibt.",
        "Das Diagnosewerkzeug führt eine mehrstufige Erkennungshierarchie aus, ohne stillschweigend globale Windows-Netzwerkeinstellungen zu verändern:",
        {
          "steps": [
            "Per DHCP zugewiesenes aktives Standard-Gateway prüfen",
            "Ohne Gateway den aktiven Win32-ARP-Cache über LocalArp P/Invoke (SendARP) abfragen",
            "SSDP-M-SEARCH-Multicast-Erkennung über UDP-Port 1900 senden",
            "Bei APIPA (169.254.x.x) bekannte Kandidaten-Gateways prüfen (192.168.1.254, 192.168.1.1, 192.168.0.1)",
            "Temporäres Subnetz-Banner anzeigen, das eine statische IP-Zuweisung per Klick vorschlägt",
          ],
          "caption": "Ablauf zur Erkennung des Zielrouters bei eingeschränkten Netzwerkbedingungen.",
        },
      ],
    },
    {
      "heading": "Herstellerspezifische Ausleseprotokolle",
      "body": [
        "Consumer- und ISP-Router laufen mit sehr unterschiedlichen proprietären Firmware-Stacks. Die Diagnose-Engine implementiert auf das jeweilige Modell zugeschnittene Abfrage-Handler:",
        {
          "head": [
            "Routerhersteller / Modell",
            "Primärer Auslesekanal",
            "Ausweichkanal",
            "Erwartetes Format",
          ],
          "rows": [
            [
              "KAON Broadband (Modell AR2140)",
              "UPnP-Gerätebeschreibung als XML (`/rootDesc.xml`)",
              "CSTECGI-HTTP-RPC (`/cgi-bin/cstecgi.cgi`)",
              "Präfix `KAON2140` + 8–12 Zeichen",
            ],
            [
              "ONTs von Huawei EchoLife / OptiXstar",
              "HTTP-ASP-Geräteinfo (`/deviceinfo.asp`, `OntSN`)",
              "SNMP-v2c-MIB-Abfragen (`1.3.6.1.2.1.1.1.0`)",
              "Präfix `HWTC` oder hex `48575443`",
            ],
            [
              "TP-Link (Modelle EX510, Archer AX20)",
              "XML des UPnP-Dienstes WANIPConnection",
              "Nicht authentifizierte HTTP-Status-API",
              "13-stellige alphanumerische Zeichenfolge",
            ],
          ],
          "caption": "Protokollübersicht pro Hersteller für das Auslesen der Hardware-Seriennummer.",
        },
        "Bei Kaon-AR2140-Routern gibt die UPnP-Root-Beschreibung als XML das Seriennummern-Tag des Herstellers `<serialNumber>` direkt bei nicht authentifizierten Abfragen auf Port 80 oder 1900 preis. Bei Huawei-GPON-ONTs liefert das Parsen nicht authentifizierter JavaScript-Variablen (`var OntSN = 'HWTC...';`) im ersten Weiterleitungsframe zum Login die Hardware-Seriennummer, bevor eine Authentifizierung verlangt wird.",
      ],
    },
    {
      "heading": "Strenge Validierung und kein Raten",
      "body": [
        "Ein Diagnosewerkzeug an einer Linie mit hohem Durchsatz darf niemals raten. Liefert eine Abfrage einen Platzhalter, verfälscht dessen Erfassung die Bestandsdaten.",
        "Die Engine wendet einen strengen Validierungsfilter an: Sie verwirft MAC-Adressen (sowohl mit Trennzeichen `00:1B:9E...` als auch als rohes Hex), IP-Adressen, Modellbezeichnungen (`AR2140`), wiederholte Dummy-Zeichen (`00000000`, `XXXXXXXX`), fortlaufende Zahlen (`12345678`) und generische Platzhalter (`UNKNOWN`, `N/A`). Die exakte Groß- und Kleinschreibung bleibt erhalten.",
      ],
    },
    {
      "heading": "Automatisierte Testsuite und physische Validierung",
      "body": [
        "Die Engine zum Auslesen der Seriennummern wird durch **84 automatisierte Assertions** in zwei PowerShell-Testsuites verifiziert, die simulierte UPnP-XML-Endpunkte, HTML-Nutzlasten, Tokens zur Erzeugung von Router-Ersetzungen und das Schwärzen von Zugangsdaten abdecken. Bei unterstützten Modellen entfällt die manuelle Suche nach dem Barcode, während der Bediener die vollständige Kontrolle behält.",
      ],
    },
  ],
};
