// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Automated Laptop Driver Inspection & Repair Tool für Windows",
  "fullName": "Automated Laptop Driver Inspection & Repair Tool: Treiberprüfung und Reparatur aus offiziellen Quellen",
  "tagline": "Start Inspection drücken, jeden fehlenden, generischen oder veralteten Treiber sehen und ihn ausschließlich aus der offiziellen Quelle beheben.",
  "summary": "Eine Desktop-Anwendung für Windows 10 und 11 für die Laptop-Aufbereitungslinie des Technologieunternehmens, geschrieben in Python mit PySide6. Ein einziger, rein lesender PowerShell- und WMI-Durchlauf erfasst die Identität des Laptops und jedes Gerät, ordnet jedes einer Hardwarekategorie zu, bewertet seinen Treiber als OK, fehlend, fehlerhaft, deaktiviert, generisch oder veraltet und ermittelt das passende Paket aus den Katalogen von Lenovo, Dell und HP oder über Windows Update. Fix Driver Issues führt Suchen, Herunterladen, Installieren und Verifizieren hinter einer HTTPS-Allowlist mit Hash- und Authenticode-Prüfung aus und meldet Installed nur, wenn Windows es bestätigt. Berichte werden als PDF, TXT, CSV und JSON exportiert, der Verlauf bleibt in lokalem SQLite, und das Tool wird als Installer und als portable Einzel-EXE für den firmeneigenen USB-Stick ausgeliefert. Version 1.0.0 mit 98 automatisierten Tests.",
  "hrOverview": {
    "valueProposition": "Desktop-Prüftool, das Treiberprobleme auf aufbereiteten Laptops findet und ausschließlich aus offiziellen Quellen behebt, mit einem Bericht pro Gerät.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Entwurf und Umsetzung: Hardwareerfassung und -klassifizierung, Adapter zur Treiberermittlung, sicheres Herunterladen und Installieren, der Verifizierungsablauf, die Qt-Oberfläche, Paketierung und Dokumentation.",
    "context": "Laptop-Aufbereitung und -Prüfung im Unternehmen.",
    "highlights": [
      "Jedes Gerät eines Laptops aus einem einzigen, rein lesenden WMI-Durchlauf in Hardwarekategorien eingeordnet, mit einem echten, aufgezeichneten ThinkPad-Scan als Test-Fixture",
      "Treiber ausschließlich aus offiziellen Quellen ermittelt, wobei Firmware von der automatischen Installation ausgenommen ist und unsignierte Pakete blockiert werden",
      "Einen 1.0.0-Installer und eine portable Einzel-EXE ausgeliefert, mit 98 automatisierten Tests, die nie einen Treiber installieren oder Windows verändern",
    ],
    "technologies": [
      "Python 3",
      "PySide6 (Qt)",
      "PowerShell / WMI",
      "Windows Update Agent",
      "pnputil",
      "SQLite",
      "PyInstaller",
    ],
  },
  "role": "Alleiniger Entwickler",
  "period": "2026",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "confidentialNotice": "Internes Firmenwerkzeug: Der Code ist nicht öffentlich, und es werden keine Prüfdaten gezeigt. Die Zahlen auf dieser Seite stammen aus der Dokumentation des Repositorys und seiner Testsuite.",
  "tech": [
    "Python 3",
    "PySide6 (Qt Widgets)",
    "PowerShell / WMI",
    "Windows Update Agent",
    "pnputil",
    "Authenticode",
    "SQLite",
    "PyInstaller",
    "Inno Setup",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Python 3",
        "PySide6 (Qt Widgets)",
        "QThreadPool-Worker",
        "Lucide-SVG-Icons",
        "SQLite-Verlauf",
      ],
    },
    {
      "label": "Windows-Integration",
      "items": [
        "PowerShell / WMI und CIM",
        "COM-API des Windows Update Agent",
        "pnputil",
        "expand.exe",
        "Get-AuthenticodeSignature",
      ],
    },
    {
      "label": "Paketierung",
      "items": [
        "PyInstaller-Ordner-Build und portable EXE",
        "Inno-Setup-Installer",
        "pytest",
      ],
    },
  ],
  "highlights": [
    "Ein einziger PowerShell-Prozess erfasst Computer, BIOS, Betriebssystem, CPU, RAM, PnP-Geräte, signierte Treiber, Laufwerke, Adapter und Audio-Endpunkte in etwa 6 bis 12 Sekunden, ohne Administratorrechte",
    "Geräte werden anhand von PCI- und USB-Klassencodes, NDIS-Medium, Setup-Klasse und Namensmustern klassifiziert, virtuelle Geräte werden getrennt gehalten",
    "Die Treiberermittlung priorisiert offizielle Quellen: Katalog-Parser für Lenovo, Dell und HP, dann Windows Update, dann offizielle Links; Firmware ist von der automatischen Installation ausgenommen",
    "Downloads durchlaufen eine HTTPS-Allowlist, die gefälschte Domains, Zugangsdaten in URLs und inoffizielle Weiterleitungen ablehnt, danach Hash-, Größen- und Authenticode-Prüfungen",
    "Kein falscher Erfolg: Installed nur, wenn Windows oder der Installer es bestätigt, Verified erst, nachdem eine frische erneute Abfrage jede Prüfung besteht, und ein Treiberergebnis wird nie als Hardwaretest dargestellt",
    "Bewusst rein lesend: kein Formatieren, kein Löschen von Dateien, kein Flashen des BIOS, keine Änderung an der Erzwingung von Treibersignaturen; Prüfung und Berichte funktionieren offline",
  ],
  "workflow": [
    "Prüfung starten",
    "Ergebnisse nach Hardwarekategorie",
    "Treiberprobleme aus offiziellen Quellen beheben",
    "Verifizieren und erneut scannen",
    "Prüfung abschließen und Bericht erstellen",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "Ein etabliertes malaysisches Technologieunternehmen bereitet Laptops auf und prüft sie, und der Schritt, der früher vom Gedächtnis eines Technikers abhing, waren die Treiber: Welchem Gerät fehlt einer, welches läuft mit einem generischen Microsoft-Treiber, wo liegt das richtige Paket, und hat die Behebung tatsächlich gegriffen? Das Tool beantwortet all das auf einem Bildschirm. Ein Techniker drückt Start Inspection und erhält die Identität des Laptops, jede Hardwarekategorie mit Status, für jedes Gerät Hardware-ID, Treiberanbieter, Version, Datum, INF, Signatur und Problemcode aus dem Geräte-Manager sowie die offizielle Quelle für alles, was ersetzt werden muss.",
        "Es ist in erster Linie ein Prüfwerkzeug. Es werden keine Treiber mitgeliefert; Pakete werden nur bei Bedarf vom Laptophersteller, vom Hardwarehersteller oder von Microsoft heruntergeladen und in einem vom Techniker gewählten Ordner abgelegt. Physische Hardwaretests sind ein separater Prozess im Unternehmen, und das Tool stellt ein Treiberergebnis nie als solchen dar.",
      ],
      "note": "Interne Firmensoftware: hier anhand des Repositorys und der Dokumentation beschrieben, ohne Screenshots oder Prüfdaten.",
    },
    {
      "heading": "Wie eine Prüfung abläuft",
      "body": [
        "Ein einziger PowerShell-Prozess, rein lesend und ohne Administratorrechte, liefert in etwa sechs bis zwölf Sekunden Computer, BIOS, Betriebssystem, CPU, RAM, jede PnP-Entität mit Hardware- und kompatiblen IDs und Problemcode, die signierten Treiber, Grafik, Monitore, physische Laufwerke, Netzwerkadapter, Audio-Endpunkte und OEM-Dienste. Ein Parser macht daraus typisierte System- und Gerätedatensätze; ein Klassifikator weist jedem Gerät anhand von PCI- oder USB-Klassencode, NDIS-Medium, Setup-Klasse oder Namensmuster eine Kategorie zu und trennt virtuelle Geräte ab; eine Statusregel bewertet jeden Treiber als OK, fehlend, fehlerhaft, deaktiviert, generisch, Warnung oder unbekannt.",
        "Die Engine fasst das zu einem Ergebnis pro Kategorie und einem Gesamturteil zusammen: Ready, Issues Found, Manual Inspection Required oder Driver Installation Required. Eine vollständige Prüfung mit Internetzugang fragt außerdem bei den offiziellen Quellen nach, ob ein neuerer Treiber existiert. Jeder langsame Schritt läuft in einem Worker-Thread, sodass die Oberfläche nie einfriert. Die Tests des Klassifikators laufen gegen einen echten, aufgezeichneten ThinkPad-Scan, der als Fixture aufbewahrt wird, neben Fällen mit fehlerhaften Daten.",
      ],
    },
    {
      "heading": "Treiber sicher beheben",
      "body": [
        "Fix Driver Issues ist eine Kette: suchen, herunterladen, installieren, verifizieren, erneut scannen. Adapter zur Treiberermittlung durchsuchen die Kataloge von Lenovo, Dell und HP nach der exakten Hardware-ID und der erwarteten Version, greifen ersatzweise auf Windows Update zurück und bieten andernfalls den offiziellen Link an; Firmware wird nie automatisch installiert. Downloads laufen über eine URL-Allowlist, die HTTP, gefälschte Domains, Zugangsdaten in der URL und Weiterleitungen außerhalb der Allowlist ablehnt, und jede Datei wird nach Größe, Hash und Authenticode-Signatur geprüft, bevor irgendetwas ausgeführt wird.",
        "Die Installation verweigert unsignierte Pakete, Befehle außerhalb des Pakets und INF-Dateien ohne Katalog, bildet Exit-Codes (0, 3010 Neustart ausstehend, Fehler) ehrlich ab und nutzt pnputil, den stillen Installer des Herstellers, MSI oder Windows Update, je nachdem, was das Paket vorgibt. Die Verifizierung fragt das Gerät erneut ab und meldet verifiziert, weiterhin defekt, falsche Version, Gerät verschwunden oder Neustart ausstehend. Durchgängig gilt: kein falscher Erfolg. Installed nur, wenn Windows es bestätigt, Verified erst, wenn die frische Prüfung besteht.",
      ],
    },
    {
      "heading": "Tests und Paketierung",
      "body": [
        "98 automatisierte Tests decken ab: das Parsen von Hardware-IDs, die Erkennung auf dem aufgezeichneten Scan, die Prüf-Engine, Katalog-Parser und Priorisierung, die Download-Allowlist und Fehlerfälle (Hash-Abweichung, 404, unterbrochen, abgeschnitten, inoffizielle Weiterleitung), Installationsverweigerungen und Exit-Codes einschließlich Zip-Slip, den End-to-End-Behebungsablauf, die Regeln für den Download-Speicherort sowie Berichte und Verlauf. Jeder Test nutzt einen isolierten Datenordner, und keiner installiert einen Treiber oder verändert Windows. Ein Testmodus mit sechs Szenarien zeigt auf jedem Bildschirm und in jedem Bericht ein orangefarbenes Banner für simulierte Daten.",
        "Das Build-Skript erzeugt einen Ordner-Build, einen Inno-Setup-Installer mit Flags für die stille Installation und eine portable Einzel-EXE, die Verlauf, Logs und Einstellungen direkt daneben auf dem firmeneigenen USB-Stick ablegt. Berichte werden als PDF, TXT, CSV und JSON exportiert, und zur Laufzeit hängt das Tool nur von PySide6 und requests ab. Benutzerhandbuch sowie Dokumente zu Architektur, Treiberermittlung, Installation, Tests und Fehlerbehebung werden mit dem Repository ausgeliefert.",
      ],
    },
  ],
  "status": [
    {
      "label": "Prüfung, Klassifizierung und Berichte",
      "detail": "Gebaut und durch die automatisierte Suite abgedeckt; Version 1.0.0 als Installer und portable EXE paketiert. Der Einsatz an der Linie ist im Repository nicht dokumentiert.",
    },
    {
      "label": "Treiberreparatur aus offiziellen Quellen",
      "detail": "Suchen, Herunterladen, Installieren und Verifizieren mit Allowlist und Signaturprüfung umgesetzt; die Checkliste für echte Laptops im Testleitfaden ist der nächste Validierungsschritt.",
    },
  ],
  "limitations": [
    "Physische Hardwaretests liegen außerhalb des Umfangs; ein etabliertes malaysisches Technologieunternehmen nutzt dafür einen separaten Prozess.",
    "Die automatische Installation umfasst nur signierte Pakete aus offiziellen Quellen; alles andere wird als Link angeboten.",
    "Das Repository ist intern, daher gibt es keinen öffentlichen Link und keine Screenshots.",
  ],
  "facts": [
    {
      "label": "automatisierte Tests, keiner installiert einen Treiber",
      "value": "98",
    },
    {
      "label": "Laufzeitabhängigkeiten",
      "value": "2",
    },
    {
      "label": "Berichtsformate",
      "value": "4",
    },
  ],
  "image": {
    "alt": "Logo des Treiberprüftools",
  },
  "links": [
    {
      "label": "Fallstudie zu Laptop QC & SMBIOS Tool",
    },
  ],
};
