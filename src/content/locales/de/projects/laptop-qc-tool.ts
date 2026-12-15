// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Laptop QC & SMBIOS Tool: portable Hardware-Qualitätsprüfung",
  "fullName": "Laptop QC & SMBIOS Tool: portable Hardware-Qualitätsprüfung & Aufbereitungsaudit",
  "tagline": "Installationsfreies WPF-Utility auf .NET Framework, das unveränderliche SMBIOS-Kennungen ausliest und QC-Verläufe auf dem Gerät protokolliert.",
  "summary": "Ein portables Windows-Utility, gebaut mit C# und WPF auf .NET Framework 4.7.2, für Techniker in der Aufbereitung. Ersetzt fehleranfälliges manuelles Abtippen von Spezifikationen durch direktes Auslesen über Win32 WMI und SMBIOS: Mainboard-Seriennummern, UUIDs, CPU, RAM, Akkuzustand und SMART-Werte der Laufwerke. Führt ein verschlüsseltes Prüfjournal auf dem Gerät in ProgramData, erzeugt standardisierte QC-Freigaben und verbindet die physische Hardware mit der ITMS-Webanwendung für die Bestandsverwaltung. Seit v1.4.0 ist es mit einem zentralen Server gekoppelt, einer ASP.NET-Core-8-API mit PostgreSQL. Die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests gegen PostgreSQL, die am 25. November 2026 alle bestanden.",
  "hrOverview": {
    "valueProposition": "Installationsfreies Desktop-Utility auf .NET Framework, das unveränderliche SMBIOS-Hardware-Seriennummern, den Akkuzustand und verschlüsselte QC-Audit-Logs erfasst.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Architektur, WMI/SMBIOS-Hardwareabstraktion, WPF-Oberfläche nach MVVM, verschlüsseltes lokales Journal und Test-Engineering (die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests).",
    "context": "Aufbereitungslinie im Unternehmen.",
    "highlights": [
      "Fehler bei der manuellen Eingabe von Spezifikationen beseitigt, indem die unveränderliche Hardware-Identität direkt aus BIOS/SMBIOS ausgelesen wird",
      "Ein verschlüsseltes JSON-Audit-Journal auf dem Gerät entworfen, um wiederkehrende Rückläufer zu erkennen und Manipulation zu verhindern",
      "Die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests, die am 25. November 2026 bestanden, zur Validierung von Hardware-Parsing, Prüfregeln und verschlüsselter Speicherung",
    ],
    "technologies": [
      "C#",
      ".NET Framework 4.7.2",
      "WPF",
      "Win32 WMI / SMBIOS",
      "xUnit",
      "AES-Verschlüsselung",
    ],
  },
  "role": "Alleiniger Entwickler",
  "period": "2026",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "confidentialNotice": "Für die Aufbereitung im Unternehmen gebaut. Systemarchitektur und Testkennzahlen werden genannt; proprietäre betriebliche Endpunkte und Technikerschlüssel sind weggelassen.",
  "image": {
    "alt": "Logo von Laptop QC & SMBIOS Tool",
  },
  "facts": [
    {
      "label": "Client-Tests laut Release Notes zu v1.6.0",
      "value": "771",
    },
    {
      "label": "Erforderliche Installer (portable USB-Anwendung)",
      "value": "0",
    },
    {
      "label": "Auslesen der SMBIOS-Hardware-Identität",
      "value": "100%",
    },
  ],
  "tech": [
    "C#",
    ".NET Framework 4.7.2",
    "WPF",
    "Win32-APIs",
    "WMI / SMBIOS",
    "ASP.NET Core 8",
    "PostgreSQL",
    "xUnit",
  ],
  "techGroups": [
    {
      "label": "Anwendung & Oberfläche",
      "items": [
        "C#",
        ".NET Framework 4.7.2",
        "WPF",
        "MVVM-Muster",
      ],
    },
    {
      "label": "Hardwareabstraktion",
      "items": [
        "Win32_BaseBoard",
        "Win32_BIOS",
        "Win32_DiskDrive",
        "Win32_Battery",
        "SMBIOS-UUID",
      ],
    },
    {
      "label": "Sicherheit & Speicherung",
      "items": [
        "Geschütztes JSON-Journal auf dem Gerät",
        "DPAPI-/AES-Verschlüsselung",
        "System.Text.Json",
      ],
    },
    {
      "label": "Zentraler Server",
      "items": [
        "ASP.NET-Core-8-API",
        "PostgreSQL",
        "Docker Compose",
      ],
    },
    {
      "label": "Tests & Qualität",
      "items": [
        "xUnit",
        "771 Client- und 23 Server-Tests laut Release Notes zu v1.6.0",
      ],
    },
  ],
  "highlights": [
    "Bindet Aufbereitungsdatensätze an unveränderliche Seriennummern von Mainboard und BIOS statt an veränderliche Betriebssystemnamen",
    "Automatisiert die vollständige Hardwareinventur: CPU-Kerne, RAM-Module, Akkuverschleiß aus Nenn- gegenüber Vollladekapazität und NVMe-Zustand",
    "Führt ein verschlüsseltes Append-only-Audit-Journal in ProgramData, um Geräte zu erkennen, die zur Garantie oder Reparatur zurückkommen",
    "Automatisierte Tests decken Fallbacks beim Hardware-Parsing, Grenzfälle und kryptografische Integrität ab; die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests, die am 25. November 2026 bestanden",
  ],
  "workflow": [
    "USB-Stick an den eingehenden aufbereiteten Laptop anschließen und die eigenständige Einzeldatei starten",
    "Das Utility fragt Win32 WMI und SMBIOS ab und ermittelt BIOS-Seriennummer, Mainboard-UUID, CPU, Arbeitsspeicher und Laufwerkszustand",
    "Der Techniker arbeitet die interaktive QC-Checkliste ab: Displaytest, Tastaturmatrix, Webcam, Audio, Anschlüsse und Akkutest",
    "Erzeugt einen verifizierten QC-Bericht, signiert das verschlüsselte lokale Log und bereitet die Nutzdaten für die Übernahme in den ITMS-Bestand auf",
  ],
  "sections": [
    {
      "heading": "Die Herausforderung in der Aufbereitung",
      "body": [
        "Techniker in der Aufbereitung mussten bisher Prozessorklassen, Speichergrößen, Akkuverschleiß in Prozent und Seriennummern von Hand in Bestandsformulare übertragen. Menschliche Fehler führten zu nicht passenden Bestandscodes, falsch ausgezeichneten Spezifikationen und der Unmöglichkeit zu erkennen, wenn derselbe physische Laptop nach einem Garantiefall in die Einrichtung zurückkam.",
        "Hinzu kommt, dass die Standard-Einstellungsseiten von Windows wichtige Hardware-Einschränkungen oft verdecken: Dynamische Turbotakte verschleiern die Basisfrequenzen, und softwareseitige Asset-Tags werden bei jeder Neuformatierung eines Laufwerks gelöscht.",
        "Laptop QC & SMBIOS Tool wurde als installationsfreie Windows-Anwendung in einer einzigen Datei entwickelt (WPF auf .NET Framework 4.7.2, unter Windows 10 und 11 vorinstalliert), die direkt vom USB-Stick des Technikers läuft, um die Hardware-Erfassung zu automatisieren und einen unveränderlichen Audit-Trail der Qualitätskontrolle durchzusetzen.",
      ],
    },
    {
      "heading": "Engineering der Hardware-Identität",
      "body": [
        "Statt auf vom Benutzer änderbare Windows-Rechnernamen oder generierte Asset-Tags zu vertrauen, fragt das Tool systemnahe Win32-WMI-Provider und die rohen SMBIOS-Tabellen ab, um die unveränderliche Hardware-Identität des Herstellers zu ermitteln: BIOS-Seriennummer (Win32_BIOS.SerialNumber), Mainboard-Seriennummer (Win32_BaseBoard.SerialNumber) und System-UUID (Win32_ComputerSystemProduct.UUID).",
        "Hat ein Mainboard-Hersteller generische Platzhalter eingetragen (etwa 'Default string', 'None' oder 'To be filled by O.E.M.'), aktiviert die Engine heuristische Fallback-Bäume, die die permanenten MAC-Adressen der Netzwerkadapter (Win32_NetworkAdapter.MACAddress) und die Geräte-IDs der Speichercontroller einbeziehen, um über alle Aufbereitungszyklen hinweg eine deterministische Geräteidentifikation sicherzustellen.",
      ],
    },
    {
      "heading": "Interaktiver QC-Prüfablauf",
      "body": [
        "Über die passive Hardwareprüfung hinaus führt das Tool Techniker durch eine interaktive Qualitätskontrolle, bevor ein Gerät zur Verpackung freigegeben wird:",
        "1. Displaymatrix: Durchläuft vollflächige RGB- sowie weiße und schwarze Füllungen, um hängende Pixel, Lichthöfe der Hintergrundbeleuchtung und IPS-Druckstellen sichtbar zu machen.",
        "2. Tastaturmatrix: Erfasst über rohe Win32-Input-Hooks das Drücken und Loslassen jeder einzelnen Taste in einem interaktiven visuellen Layout und erkennt tote Tasten und Ghosting.",
        "3. Akkuzustand & Verschleiß: Fragt Win32_Battery ab, vergleicht DesignCapacity mit FullChargeCapacity, berechnet den Verschleiß in Prozent und warnt, wenn der Zustand unter die Aufbereitungsschwelle fällt (typischerweise 80%).",
        "4. Audio & Anschlüsse: Führt eine Loopback-Prüfung mit Audioton und eine aktive Erkennung der USB-Anschlüsse durch.",
      ],
    },
    {
      "heading": "Verschlüsseltes Journal auf dem Gerät",
      "body": [
        "Um manipulationssichere Aufzeichnungen unabhängig von der Netzwerkverfügbarkeit bereitzustellen, schreibt jedes Gerät ein kryptografisch geschütztes Append-only-JSON-Journal, das unter C:\\ProgramData\\EnterpriseOrg\\LaptopTool\\ gespeichert wird. Die Nutzdaten sind mit Windows DPAPI geschützt (ProtectedData.Protect mit DataProtectionScope.LocalMachine).",
        "Wird ein Gerät Monate später erneut gescannt, erkennt das Tool sofort frühere Aufbereitungszyklen, die Verschleißrate des Akkus und frühere Freigaben durch Techniker und verhindert so betrügerische Garantieansprüche oder wiederholt ungelöste Defekte.",
      ],
    },
    {
      "heading": "Lebenszyklus, zentraler Server und Rückverfolgbarkeit",
      "body": [
        "Die Versionen 1.3.0 bis 1.6.0, im Changelog auf den 25. November 2026 datiert und am 27. November 2026 als Release v1.6.0 veröffentlicht, machen aus dem Prüftool eine Lebenszyklusakte für Laptops. Jeder Laptop durchläuft die Stufen vom Eingang über Hardware, Software und QC bis zur Lieferbereitschaft, mit Nacharbeitsschleifen: Ein fehlgeschlagener Test wird repariert und erneut geprüft, und QC kann einen Laptop an Hardware oder Software zurückgeben. QC ist das Tor: Eine Freigabe ist nur möglich, wenn jeder erforderliche Hardware-, Software- und Checklistenpunkt bestanden ist, und eine nach der QC-Freigabe erkannte Hardwareänderung hebt diese Freigabe auf, bis QC erneut prüft.",
        "Seit v1.4.0 ist das Tool mit einem zentralen Server gekoppelt: einer ASP.NET-Core-8-API mit PostgreSQL, betrieben mit Docker Compose, die jeden hochgeladenen Datensatz gegen die eigenen Daten erneut prüft. Die ITMS-Nutzdaten enthalten jetzt einen Rückverfolgbarkeitsdatensatz mit einem SHA-256-Hash, den das Tool mit der von ITMS zurückgegebenen Quittung abgleicht; eine Abweichung gilt als nicht zugestellt.",
      ],
    },
    {
      "heading": "Tests und Verifizierung",
      "body": [
        "Die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests gegen PostgreSQL, die am 25. November 2026 alle bestanden; kein CI-Lauf bestätigt diese Zahl. Die letzte Zahl aus der CI sind 596 xUnit-Tests am 29. Oktober 2026. Die Tests validieren WMI-Fallback-Parser, Berechnungen des Display-Seitenverhältnisses, die Trefferprüfung der Tastaturmatrix, Berechnungen des Akkuverschleißes und die Serialisierung verschlüsselter Nutzdaten.",
        "Automatisierte Tests prüfen, dass jeder bekannte OEM-Platzhalter die Fallback-Hierarchie über UUID und MAC korrekt auslöst, sodass der Geräte-Fingerabdruck auch bei abgespeckter oder angepasster Firmware deterministisch bleibt.",
      ],
    },
  ],
  "status": [
    {
      "label": "Engine zur Hardware-Erfassung (BIOS, Mainboard, RAM, Akku)",
      "detail": "Direkte WMI-Abfrageschicht mit Fallback-Heuristiken für herstellerspezifische Tabellen.",
    },
    {
      "label": "WPF-Oberfläche & QC-Ablauf für Techniker",
      "detail": "Interaktive Prüfbildschirme für Display, Tastatur, Audio und Akkuverschleiß.",
    },
    {
      "label": "Verschlüsseltes Audit-Journal auf dem Gerät",
      "detail": "Verschlüsselter lokaler Append-only-Speicher, der den vollständigen Aufbereitungsverlauf bewahrt.",
    },
    {
      "label": "Automatisierte xUnit-Testsuite",
      "detail": "596 Tests bestanden in der CI am 29. Oktober 2026 und validieren Hardwaremodelle, Validatoren und verschlüsselte Speicherung. Die Release Notes zu v1.6.0 verzeichnen 771 Client-Tests und 23 Server-Tests, die am 25. November 2026 bestanden; kein CI-Lauf bestätigt das.",
    },
    {
      "label": "Direkter Transport-Connector zur ITMS-API",
      "detail": "Veröffentlicht in v1.1.0 (29. Oktober 2026), sendet mit Schlüssel-Authentifizierung an die Requests-API von ITMS; die ITMS-Seite ist seit dem 8. November 2026 in Produktion.",
    },
    {
      "label": "UTF-8-JSON-QR-Übernahme und SSD-Zustand (v1.2.0)",
      "detail": "Veröffentlicht am 6. November 2026: ein einheitliches, unkomprimiertes UTF-8-JSON-QR-Format, bemessen für schnelles Scannen vom Bildschirm, sowie SSD-Verschleiß und -Zustand für NVMe-, SATA- und eMMC-Laufwerke.",
    },
    {
      "label": "Lebenszyklus, QC-Tor und Rückverfolgbarkeitsdaten (v1.3.0 bis v1.6.0)",
      "detail": "Am 27. November 2026 als Release v1.6.0 veröffentlicht. Die Release Notes verzeichnen es als durchgängig umgesetzt und durch automatisierte Tests sowie einen Live-Lauf vom Client über den Server bis PostgreSQL verifiziert; die praktische Abnahme an echten Laptops steht noch aus.",
    },
    {
      "label": "Zentraler Server (ASP.NET-Core-8-API mit PostgreSQL)",
      "detail": "Seit v1.4.0 mit Docker Compose und Migrationen im Repository. Laut Repository nicht ausgerollt: Dessen Audit vom 25. November 2026 führt das Ausrollen des Servers hinter TLS als noch offen.",
    },
  ],
  "limitations": [
    "Speziell für Windows 10/11 x64 entwickelt; läuft nicht unter Linux oder macOS.",
    "Bestimmte generische White-Label-Mainboards melden Platzhalter-Seriennummern ('To be filled by O.E.M.'), was den MAC/UUID-Fallback auslöst.",
    "Die direkte ITMS-Cloud-Synchronisierung erfordert eine Netzwerkverbindung in der Produktion, andernfalls wird auf das verschlüsselte lokale Journal zurückgegriffen.",
    "Die Testzahlen zu v1.6.0 stammen aus den Release Notes, nicht aus einem CI-Lauf, und dieselben Notes halten fest, dass die praktische Abnahme an echten Laptops noch aussteht.",
  ],
  "roadmap": [
    "Automatischer Druck von Barcode-Etiketten über das Relay der RPOMS Print Engine",
    "Direkter, automatisierter Upload-Connector zu ITMS mit OAuth2",
    "Integrierter Benchmark der Entladekurve des Akkus unter Last",
  ],
  "links": [
    {
      "label": "Fallstudie zu ITMS",
    },
  ],
};
