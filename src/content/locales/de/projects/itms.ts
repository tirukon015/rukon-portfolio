// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ITMS: Bestandsverwaltungssystem, von Excel ins Web",
  "seoDescription": "Ein Bestandssystem, das sich von einem operativen Excel-Stock-Tracker zu einer Webanwendung entwickelt hat, mit direktem Etikettendruck und Hardware-Identitätsaudit.",
  "fullName": "ITMS: Das Bestandsverwaltungssystem des Technologieunternehmens, von einem Excel-Workflow zur Webanwendung",
  "tagline": "Ein Bestands-Workflow, der in Excel begann, ins Web wechselte und unterwegs Etikettendruck dazubekam.",
  "summary": "Das Bestandsverwaltungssystem des Technologieunternehmens für die Aufbereitung gebrauchter Laptops und seine Entwicklung. Es begann als interner Stock Tracker, eine Excel-Arbeitsmappe, an der ich gearbeitet und die ich gepflegt habe: live seit Juli 2025 und über ein versioniertes Änderungsprotokoll weiterentwickelt, mit automatischen Barcode- und Gruppen-SKUs, einer Pipeline vom Wareneingang bis zum Verkauf über die Stufen Hardware, Software, Qualitätsprüfung und E-Commerce, VBA-Makros, die jede Statusänderung mit Zeitpunkt und Urheber protokollieren, und einem schriftlichen Benutzerhandbuch. Das Team betrieb den Ablauf damit und reichte es wöchentlich ein. Als ein etabliertes malaysisches Technologieunternehmen den Workflow 2026 in eine Webanwendung überführte, baute ein anderer Entwickler im Unternehmen sie, während ich an anderen Projekten gebunden war. Seit ihrer Veröffentlichung behebe ich gemeinsam mit dem Entwickler Probleme, korrigiere Fehler und verbessere sie. Der Etikettendruck, schon Teil des Excel-Workflows, wurde zu einem Problem, das ich lösen sollte: Ich habe die RPOMS Print Engine unabhängig gebaut und integriere sie in ITMS.",
  "hrOverview": {
    "valueProposition": "Ein Bestandssystem, das sich von einem operativen Excel-Stock-Tracker zu einer Webanwendung entwickelt hat: Ich habe die fortgeschrittene Excel-Logik entwickelt, Wartungskorrekturen beigesteuert, direkten Etikettendruck gemergt und das Hardware-Identitätsaudit durchgeführt.",
    "role": "Mitwirkender: Excel-Automatisierung, Druckintegration & Systemaudit",
    "roleScope": "Excel-Formeln und VBA-Automatisierung; direkte Integration der Print Engine; Drawer-UI und CSV-Export; Architekturaudit zur Hardware-Identität",
    "context": "Etabliertes malaysisches Technologieunternehmen, Cyberjaya. Die Webanwendung wurde von einem anderen Entwickler im Unternehmen entwickelt.",
    "highlights": [
      "Den bisherigen internen Stock Tracker (Excel) erweitert: dynamische Gruppen-SKU-Formeln mit LET und TEXTJOIN, Prüfung auf doppelte Barcodes und VBA-Protokolle für QC-Übergänge",
      "Die Stufenkonzepte des Excel-Workflows (Wareneingang, Hardware, QC, E-Commerce, Garantie) bildeten die Grundlage für die spätere Webanwendung",
      "Direkten Etikettendruck und CSV-Export auf main in die Produktion gemergt (Commit 0f67de6) und damit ITMS mit der eigenständigen Print Engine verbunden",
      "UI-Fehler bei den Footer-Aktionen des Geräte-Drawers und bei der Darstellung des Verkaufszeitpunkts behoben",
      "Das Hardware-Identitätsaudit durchgeführt: offengelegt, wie generierte fortlaufende Bestandsnummern (HP1) doppelte Aufbereitungen verschleierten, und damit die Notwendigkeit einer SMBIOS-Hardwarebindung begründet",
    ],
    "technologies": [
      "Microsoft Excel / MS365",
      "VBA",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Web Bluetooth (über die Print Engine)",
    ],
  },
  "role": "Mitwirkender: Excel-Automatisierung, Druckintegration & Systemaudit",
  "roleScope": "Excel-Formeln und VBA-Automatisierung; direkte Integration der Print Engine; Drawer-UI und CSV-Export; Architekturaudit zur Hardware-Identität",
  "period": "2025 – heute (Excel-Tracker live seit Juli 2025; Webanwendung 2026; Druckintegration ausgerollt im Okt. 2026)",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "ecosystem": {
    "label": "Verwandte Systeme",
    "systems": [
      {
        "relation": "Unabhängige Druck-Engine, in ITMS integriert",
        "summary": "Die Web-Bluetooth-Etikettendruck-Workstation. Direkte Integration per Schaltfläche und CSV-Export in ITMS ausgerollt (Commit 0f67de6).",
      },
      {
        "relation": "Brücke für die Hardware-Identität",
        "summary": "Portables QC-Utility auf .NET Framework, das SMBIOS-Seriennummern und Mainboard-UUIDs ausliest, um ITMS eine unveränderliche Hardware-Identität zu liefern.",
      },
    ],
  },
  "tech": [
    "Microsoft Excel / MS365",
    "VBA-Makros",
    "Dynamische Formeln",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "Web Bluetooth (über die Print Engine)",
  ],
  "techGroups": [
    {
      "label": "Excel-Phase (meine Arbeit)",
      "items": [
        "Microsoft Excel / MS365 (Arbeitsmappe)",
        "Dynamische Formeln (LET, Lookups, TEXTJOIN)",
        "VBA-Makros",
        "Datenüberprüfung",
        "Bedingte Formatierung",
        "Benutzerdokumentation",
      ],
    },
    {
      "label": "Webanwendung (Basis von einem anderen Entwickler)",
      "items": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
      ],
    },
    {
      "label": "Druck & Integration (meine Arbeit)",
      "items": [
        "RPOMS Print Engine",
        "Druck-Relay-Seite",
        "ITMS-Druckdienst und -Schaltflächen (gemergt)",
        "CSV-Export",
      ],
    },
    {
      "label": "Hardware-Audit (meine Arbeit)",
      "items": [
        "Analyse der SMBIOS-Hardware-Identität",
        "Integrationsspezifikation für Laptop QC & SMBIOS Tool",
      ],
    },
  ],
  "highlights": [
    "Der Betrieb lief zuerst auf dem internen Stock Tracker, einer makrofähigen Excel-Arbeitsmappe, die ich um dynamische Gruppen-SKU-Erzeugung und automatisierte VBA-Statusprotokollierung erweitert habe",
    "Ihre Formeln erzeugten Barcode- und Gruppen-SKUs, verhinderten doppelte Scans beim Wareneingang und berechneten Kennzahlen zur Verweildauer pro Stufe (Avg E-Comm Min)",
    "Das Web-ITMS wurde 2026 von einem anderen Entwickler im Unternehmen auf Basis dieses Betriebsprozesses gebaut; ich habe Fehlerbehebung, Korrekturen am Drawer-Layout und Release-Dokumentation beigesteuert",
    "Direkten Thermo-Etikettendruck integriert: Druckschaltflächen im Geräte-Drawer und in der Detailansicht gemergt und auf Supabase ausgerollt (Commit 0f67de6)",
    "Eine Architekturuntersuchung zeigte, dass automatisch erzeugte Asset-Tags erneut aufbereitete Laptops verdeckten, und begründete damit die Anforderung an die Hardware-Brücke Laptop QC & SMBIOS Tool",
  ],
  "workflow": [
    "Excel-Stock-Tracker im täglichen Einsatz",
    "In eine Webanwendung überführt",
    "ITMS veröffentlicht und im Einsatz",
    "Fehlerbehebung, Wartung und Verbesserungen",
    "Etikettendruck über die Print Engine",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "ITMS ist das Bestandsverwaltungssystem für die Geräteaufbereitung des Technologieunternehmens: Geräte werden eingebucht, über Barcode- und Gruppen-SKUs identifiziert, durch ihre Stufen bewegt und verkauft oder im Garantiefall bearbeitet. Diese Seite beschreibt, wie es dorthin kam und welchen Anteil ich daran hatte, der sich von Phase zu Phase verändert hat.",
      ],
      "note": "Der Code der Webanwendung wurde von einem anderen Entwickler im Unternehmen geschrieben. Die auf dieser Seite beschriebenen Beiträge sind meine; die Interna des Systems werden nicht gezeigt, da es sich um interne Firmensoftware handelt.",
    },
    {
      "heading": "Der Excel-Workflow",
      "body": [
        "Vor jeder Webanwendung lief der Betrieb auf dem internen Stock Tracker, einer makrofähigen Excel-Arbeitsmappe, die am 1. Juli 2025 live ging. Ich habe sie wie ein kleines Produkt behandelt, und ihr eigener Änderungsverlauf verzeichnet Versionen von Juni 2025 bis Januar 2026: Aufteilung von Wareneingang, Technikerarbeit und E-Commerce auf getrennte Tabellenblätter; Erzeugung von Barcode-SKUs aus Seriennummer, Modell und Spezifikation; Gruppen-SKUs, damit der E-Commerce Varianten gemeinsam auf Easystore listen konnte; Umstellung langer SKUs auf QR-Codes; und Erfassung von Kosten, Verkaufspreis, Verkaufsdatum und Garantieende.",
        "Die Automatisierung steckte in Formeln und VBA. Ein Makro protokolliert jede Statusänderung mit Zeitstempel, der in der vorherigen Stufe verbrachten Zeit und der Person, die die Änderung vorgenommen hat, sodass sich messen ließ, wie lange jede Abteilung brauchte. Eine Update-Schaltfläche erlaubt es Mitarbeitenden, eine SKU zu scannen und ihren Datensatz zu bearbeiten, ohne formelgesteuerte Zellen anzufassen. Ein Benutzerhandbuch erklärt, welche Spalten Formeln enthalten, welche Dropdowns und welche Freitext sind und wie man die Dropdown-Listen erweitert, und mehrere Versionen gingen auf Wünsche der Nutzer zurück. Etiketten wurden daraus auf einem NIIMBOT-Drucker gedruckt, demselben Drucker, den später die Print Engine ansteuert.",
        "Das Team betrieb den Ablauf damit und teilte es als wöchentliche Einreichung. Dort habe ich auch den Prozess selbst gelernt, und genau das macht mich bis heute nützlich, wenn das Websystem sich nicht wie erwartet verhält.",
      ],
    },
    {
      "heading": "Die Webanwendung",
      "body": [
        "Ein etabliertes malaysisches Technologieunternehmen überführte den Workflow dann in eine Webanwendung. Ich war zu der Zeit an andere Firmenprojekte gebunden, daher baute ein anderer Entwickler das Web-ITMS: eine Anwendung mit Next.js, TypeScript und Supabase für Geräte, SKU-Erzeugung, Verkäufe, Garantie, Mitglieder, Audit-Verlauf und Reporting.",
        "Ich habe diese Anwendung nicht geschrieben, und dieses Portfolio beansprucht sie nicht für sich.",
      ],
    },
    {
      "heading": "Betreuung im Einsatz",
      "body": [
        "Sobald das Web-ITMS veröffentlicht war und das Team es nutzte, war ich wieder aktiv beteiligt. Ich behebe Probleme, sobald sie auftreten, korrigiere Fehler und nehme Verbesserungen vor, in Abstimmung mit dem Entwickler, wann immer etwas an der Anwendung selbst geändert werden muss.",
        "Aktuelle Beispiele im Code: Die Excel-Export-Bibliothek wird jetzt erst geladen, wenn jemand exportiert, sodass Seiten mit Tabellen sie nicht mehr ausliefern, und ein doppelter Abruf der Geräteliste beim ersten Laden wurde entfernt.",
      ],
    },
    {
      "heading": "Den Etikettendruck lösen",
      "body": [
        "Der Etikettendruck war eines der Probleme, die ich übernommen habe, und mein Vorgesetzter bat mich, es zu lösen. Statt es innerhalb von ITMS notdürftig zu umgehen, habe ich die RPOMS Print Engine gebaut: meine eigene, unabhängig entwickelte Browser-Workstation, die einen NIIMBOT B1 Pro Thermodrucker über Web Bluetooth ansteuert, mit einem Geräteetiketten-Modul für die QR-Etiketten des Technologieunternehmens und einer Relay-Seite, über die andere Anwendungen drucken.",
        "Ich habe die ITMS-Seite dieser Integration gebaut, gemergt und am 4. Oktober 2026 ausgerollt (Commit 0f67de6): einen kleinen Druckdienst, der Barcode- und Gruppen-SKUs eines Geräts validiert und das Relay öffnet, und Druckschaltflächen im Formular für neue Geräte, in den Gerätedetails und im Geräte-Drawer, dazu eine Schaltfläche zur Druckereinrichtung im Kopfbereich der Geräteliste. ITMS kommuniziert nie selbst mit dem Drucker; das übernimmt die geöffnete, verbundene Print Engine, die das tatsächliche Ergebnis zurückmeldet.",
      ],
    },
  ],
  "status": [
    {
      "label": "Interner Stock Tracker (Excel)",
      "detail": "Live seit dem 1. Juli 2025 und operativ genutzt, einschließlich wöchentlicher Einreichungen; durch das Web-ITMS abgelöst.",
    },
    {
      "label": "Web-ITMS",
      "detail": "Im Einsatz bei einem etablierten malaysischen Technologieunternehmen. Von einem anderen Entwickler im Unternehmen entwickelt; ich behebe Fehler, warte und verbessere es.",
    },
    {
      "label": "Ingestion-API und Prüfwarteschlange für das Laptop Tool",
      "detail": "In ITMS gemergt und am 8. November 2026 in die Produktion ausgerollt: Übernahme von Laptop-Tool-Einreichungen mit Idempotenzprüfung, Abgleich von Hardware-Duplikaten und eine Prüfwarteschlange mit vier Ausgängen.",
    },
    {
      "label": "Geräteetiketten-Modul der RPOMS Print Engine",
      "detail": "Live als Teil meiner unabhängig entwickelten Print Engine.",
    },
    {
      "label": "ITMS-Druckintegration und aktuelle Korrekturen",
      "detail": "In ITMS gemergt und am 4. Oktober 2026 ausgerollt (Commit 0f67de6); Druckschaltflächen im Geräte-Drawer, in den Details und im Formular für neue Geräte, dazu CSV-Export.",
    },
    {
      "label": "Automatisierte Testsuite",
      "detail": "341 Tests in 34 Testdateien bestehen im CI-Lauf vom 27. November 2026 und decken Gerätelebenszyklus, Anfragen und Export-Endpunkte ab.",
    },
  ],
  "facts": [
    {
      "label": "bestandene automatisierte Tests",
      "value": "341",
    },
    {
      "label": "Produktions-Release-Bundle",
      "value": "v1.0.0",
    },
  ],
  "limitations": [
    "ITMS ist interne Firmensoftware, daher gibt es keinen öffentlichen Link und keinen Screenshot.",
    "Der Excel-Tracker ist intern und enthält Betriebsdaten, daher wird er beschrieben statt gezeigt.",
    "Im CI-Lauf vom 27. November 2026 bestehen die Tests, der Lauf insgesamt scheitert jedoch im späteren Build-Schritt.",
  ],
  "confidentialNotice": "ITMS ist interne Software des Technologieunternehmens. Die Webanwendung wurde von einem anderen Entwickler im Unternehmen entwickelt; diese Seite beschreibt den Excel-Tracker, an dem ich gearbeitet habe, und meine Beiträge zum Websystem in einer Form, die sich öffentlich teilen lässt, ohne interne Screenshots, Daten oder Zugangsdaten.",
  "roadmap": [
    "Den Etikettendruck an der Linie mit dem echten Drucker über eine vollständige Charge validieren.",
  ],
  "links": [
    {
      "label": "Fallstudie zur RPOMS Print Engine",
    },
  ],
};
