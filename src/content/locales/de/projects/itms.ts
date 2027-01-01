// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ITMS: Bestandsverwaltungs- und B2B-Betriebsplattform",
  "seoDescription": "Eine Bestandsplattform, aus einem Excel-Tracker zu Next.js und Supabase gewachsen, mit B2B-Dokumenten, Etikettendruck sowie RPOMS- und Hardware-Integrationen.",
  "fullName": "ITMS: Die Bestandsverwaltungs- und B2B-Betriebsplattform des Technologieunternehmens, von einem Excel-Workflow zu einer vernetzten Webanwendung",
  "tagline": "Das System, an das die anderen Tools des Unternehmens anknüpfen: vier Integrationen über APIs, mit dem BBTech Laptop Tool, dem Inspection Hub, der RPOMS Print Engine und RPOMS, davon zwei bereits in Produktion.",
  "summary": "Das Bestandsverwaltungssystem des Technologieunternehmens für seine Aufbereitung gebrauchter Laptops und der Hub, an den seine anderen Systeme anknüpfen. Vier Integrationen, jede mit eigenem API-Vertrag: Das BBTech Laptop Tool sendet die erkannte Hardware jedes Laptops an die ITMS-Intake-API, mit idempotenten Übermittlungen und einer Prüfwarteschlange für Mitarbeitende (in Produktion seit 8. November 2026); die RPOMS Print Engine druckt Geräteetiketten über ihr Relay und meldet das tatsächliche Druckergebnis zurück (in Produktion seit 4. Oktober 2026); RPOMS sendet abgeschlossene Lieferaufträge über eine HMAC-signierte Server-zu-Server-API; und der Inspection Hub, der Server, den ich auf einer selbst gehosteten Ubuntu-Maschine betreibe, liefert ITMS die Hardware-Historie, Scan-Anfragen und Kundenrücksendungen jedes Laptops (diese beiden auf dem Entwicklungsbranch, auf Staging getestet). ITMS enthält außerdem Gerätesuche, Garantieansprüche, ein anpassbares Dashboard und ein B2B-Modul für Angebote, Rechnungen, Lieferaufträge und Bestellungen. Es begann als der interne Stock Tracker, eine Excel-Arbeitsmappe, die ich seit Juli 2025 pflegte; ein anderer Entwickler im Unternehmen baute 2026 die erste Webversion, und seitdem entwickle ich seine Module und Integrationen.",
  "hrOverview": {
    "valueProposition": "Eine Bestandsplattform, die aus einem operativen Excel-Tracker zu einer Webanwendung mit Next.js und Supabase gewachsen ist und die ich jetzt weiterentwickle: Hardware-Übernahme aus dem Laptop Tool, direkter Etikettendruck, Garantieansprüche und ein B2B-Betriebsmodul mit RPOMS- und Inspection-Hub-Integrationen.",
    "role": "Entwickler: Module, Integrationen & Excel-Automatisierung",
    "roleScope": "Excel-Formeln und VBA; Intake-API und Prüfwarteschlange des Laptop Tool; Print-Engine-Integration; Dashboard und Garantieansprüche; B2B-Betriebsmodul; RPOMS- und Inspection-Hub-Integrationen",
    "context": "Etabliertes malaysisches Technologieunternehmen, Cyberjaya. Die erste Webversion wurde von einem anderen Entwickler im Unternehmen gebaut; seit Ende 2026 entwickle ich die neuen Module und Integrationen.",
    "highlights": [
      "Den internen Stock Tracker (Excel) um dynamische Gruppen-SKU-Formeln (LET, TEXTJOIN), Prüfungen auf doppelte Barcodes und VBA-Protokolle jeder Statusänderung erweitert",
      "Hardware-Übernahme aus dem BBTech Laptop Tool gebaut: eine API mit idempotenten Übermittlungen, Abgleich von Hardware-Duplikaten und einer Prüfwarteschlange für Mitarbeitende, am 8. November 2026 in Produktion ausgerollt",
      "ITMS für direkten Etikettendruck mit meiner RPOMS Print Engine verbunden, mit CSV-Export, ausgerollt am 4. Oktober 2026 (Commit 0f67de6)",
      "Ein anpassbares Dashboard, Garantieansprüche mit teilbaren Anspruchslinks, Gerätesuche und Massendruck ergänzt (auf main seit 27. November 2026)",
      "Ein B2B-Betriebsmodul gebaut: Angebote, Proforma-Rechnungen, Liefer- und Bestellaufträge, Gutschriften, serverseitig erzeugte PDFs, einen Excel-Importassistenten mit Probelauf, Forderungsalterung sowie ein Backup- und Wiederherstellungscenter, im Dezember 2026 auf Staging getestet",
      "Die ITMS-Seite einer signierten Lieferauftrags-API für RPOMS und der Laptop-Hardware-Historie aus dem Inspection Hub gebaut; 539 automatisierte Tests bestehen in der CI am 13. Dezember 2026",
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Vitest",
      "Microsoft Excel / VBA",
      "Web Bluetooth (über die Print Engine)",
    ],
  },
  "role": "Entwickler: Module, Integrationen & Excel-Automatisierung",
  "roleScope": "Excel-Formeln und VBA; Intake-API und Prüfwarteschlange des Laptop Tool; Print-Engine-Integration; Dashboard und Garantieansprüche; B2B-Betriebsmodul; RPOMS- und Inspection-Hub-Integrationen",
  "period": "2025 – heute (Excel-Tracker Juli 2025; Webanwendung 2026; meine Module und Integrationen seit Okt. 2026)",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "home": {
    "line": "Eine Bestandsplattform für die Aufbereitung gebrauchter Laptops, aus einem Excel-Workflow zu einer vernetzten Webanwendung gewachsen.",
    "points": [
      "Laptop-Intake-API und Prüfwarteschlange für Mitarbeitende, in Produktion seit November 2026",
      "Direkter Etikettendruck über die Print Engine, Garantieansprüche und ein anpassbares Dashboard",
      "B2B-Dokumente und RPOMS-Lieferauftragsabgleich, gebaut und auf Staging getestet",
      "539 automatisierte Tests bestehen in der CI",
    ],
  },
  "image": {
    "alt": "Logo des ITMS-Bestandsverwaltungssystems",
  },
  "shareImage": {
    "alt": "Logo des ITMS-Bestandsverwaltungssystems",
  },
  "ecosystem": {
    "label": "Verbundene Systeme",
    "systems": [
      {
        "relation": "Etikettendruck, in Produktion",
        "summary": "Meine Web-Bluetooth-Etikettendruck-Workstation. ITMS öffnet ihre Relay-Seite, um Geräte-QR-Etiketten zu drucken; die Print Engine steuert den Drucker und meldet das tatsächliche Ergebnis zurück.",
      },
      {
        "relation": "Hardware-Übernahme, in Produktion",
        "summary": "Das portable Windows-QC-Utility sendet die erkannte Hardware jedes Laptops an die ITMS-Intake-API oder als einzelnen QR-Code für die Offline-Übernahme, wo Mitarbeitende sie prüfen, bevor ein Gerät angelegt wird.",
      },
      {
        "relation": "Lieferaufträge, Empfangsseite auf Staging getestet",
        "summary": "ITMS empfängt abgeschlossene RPOMS-Lieferaufträge über eine signierte Server-zu-Server-API mit dem angehängten offiziellen Dokument; Mitarbeitende gleichen sie ab, genehmigen und drucken sie in ITMS.",
      },
      {
        "relation": "Hardware-Historie; der Hub ist in Produktion",
        "summary": "Die Serverseite des Laptop Tool bewahrt alle Scans und Hardware-Änderungen jedes Laptops auf. ITMS zeigt diese Historie am Gerät, kann einen neuen Scan anfordern und Kundenrücksendungen öffnen, ohne dass Hub-Daten ein Gerät anlegen oder ändern.",
      },
    ],
  },
  "tech": [
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Vitest",
    "Microsoft Excel / MS365",
    "VBA-Makros",
    "Web Bluetooth (über die Print Engine)",
  ],
  "techGroups": [
    {
      "label": "Excel-Phase (meine Arbeit)",
      "items": [
        "Microsoft Excel / MS365",
        "Dynamische Formeln (LET, Lookups, TEXTJOIN)",
        "VBA-Makros",
        "Datenüberprüfung",
        "Bedingte Formatierung",
        "Benutzerdokumentation",
      ],
    },
    {
      "label": "Webanwendung",
      "items": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL, Row Level Security)",
        "Vitest",
      ],
    },
    {
      "label": "Module, die ich gebaut habe",
      "items": [
        "Intake-API und Prüfwarteschlange des Laptop Tool",
        "Anpassbares Dashboard",
        "Garantieansprüche",
        "B2B-Dokumente und serverseitig erzeugte PDFs",
        "Excel-/CSV-Importassistent",
        "Backup- und Wiederherstellungscenter",
      ],
    },
    {
      "label": "Integrationen (meine Arbeit)",
      "items": [
        "Relay der RPOMS Print Engine",
        "RPOMS-Lieferaufträge (HMAC-signierte API)",
        "Hardware-Historie des Inspection Hub",
        "BBTech Laptop Tool (API und Offline-QR)",
      ],
    },
  ],
  "highlights": [
    "Vier Systeme über APIs mit ITMS verbunden: Hardware-Übernahme des Laptop Tool und Etikettendruck über die Print Engine in Produktion; RPOMS-Lieferaufträge (HMAC-signiert) und Hardware-Historie des Inspection Hub auf Staging getestet",
    "Der Betrieb lief zuerst auf dem internen Stock Tracker, einer makrofähigen Excel-Arbeitsmappe, die ich um dynamische Gruppen-SKU-Erzeugung und automatisierte VBA-Statusprotokollierung erweitert habe",
    "Das erste Web-ITMS wurde 2026 von einem anderen Entwickler im Unternehmen auf Basis dieses Prozesses gebaut; ich bin von der Fehlerbehebung zur Entwicklung seiner neuen Module übergegangen",
    "Die Laptop-Tool-Übernahme ging am 8. November 2026 in Produktion: idempotente Übermittlungen, Abgleich von Hardware-Duplikaten und eine Prüfwarteschlange, sodass kein Laptop ohne menschliche Freigabe ins Inventar gelangt",
    "Direkter Thermodruck von Etiketten über meine Print Engine, aus dem Formular für neue Geräte, den Gerätedetails und dem Geräte-Drawer (Commit 0f67de6)",
    "Ein B2B-Betriebsmodul für Angebote, Proforma-Rechnungen, Liefer- und Bestellaufträge und Gutschriften, mit serverseitig erzeugten PDFs, einem Importassistenten, der niemals zwei Kunden ohne Bestätigung zusammenführt, und einem Backup- und Wiederherstellungscenter",
    "Eine signierte API für Lieferaufträge aus RPOMS und Laptop-Hardware-Historie aus dem Inspection Hub, wobei ITMS die Hoheit über seine eigenen Datensätze behält",
  ],
  "workflow": [
    "Excel-Stock-Tracker im täglichen Einsatz",
    "Erste Webversion durch einen anderen Entwickler",
    "Laptop-Tool-Übernahme und Prüfwarteschlange",
    "Etikettendruck über die Print Engine",
    "Dashboard, Garantieansprüche und B2B-Betrieb",
    "Lieferaufträge aus RPOMS, Hardware-Historie aus dem Inspection Hub",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "ITMS ist das Bestandsverwaltungssystem für die Aufbereitung gebrauchter Geräte des Technologieunternehmens: Geräte werden eingebucht, über Barcode- und Gruppen-SKUs identifiziert, durch ihre Stufen bewegt und verkauft oder im Garantiefall bearbeitet. Inzwischen umfasst es auch die Geschäftsdokumente rund um diese Verkäufe, und es ist der Ort, an dem die anderen Systeme des Technologieunternehmens ihre Daten abgeben. Diese Seite beschreibt, wie es dorthin kam und welchen Anteil ich daran hatte, der von Phase zu Phase gewachsen ist.",
      ],
      "note": "Die erste Version der Webanwendung wurde von einem anderen Entwickler im Unternehmen geschrieben. Die auf dieser Seite beschriebenen Module und Integrationen stammen von mir; die Interna des Systems werden nicht gezeigt, da es sich um interne Firmensoftware handelt.",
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
        "Ein etabliertes malaysisches Technologieunternehmen überführte den Workflow dann in eine Webanwendung. Ich war zu der Zeit an andere Firmenprojekte gebunden, daher baute ein anderer Entwickler das erste Web-ITMS: eine Anwendung mit Next.js, TypeScript und Supabase für Geräte, SKU-Erzeugung, Verkäufe, Garantie, Mitglieder, Audit-Verlauf und Reporting.",
        "Ich habe diese erste Version nicht geschrieben, und dieses Portfolio beansprucht sie nicht für sich. Nach ihrer Veröffentlichung wurde ich wieder aktiv beteiligt: zuerst bei der Fehlerbehebung und Problemlösung, während das Team sie nutzte, dann beim Bau neuer Teile.",
      ],
    },
    {
      "heading": "Hardware-Übernahme aus dem Laptop Tool",
      "body": [
        "Laptops wurden früher von Hand ins Inventar eingetragen, und generierte Bestandsnummern verbargen die Tatsache, dass derselbe Laptop zu einer zweiten Aufbereitung zurückgekommen war. Das BBTech Laptop Tool liest bereits die Firmware-Seriennummer und Hardware eines Laptops; ich baute die ITMS-Seite, die sie empfängt.",
        "Ein Laptop kommt entweder über die Intake-API an, bei der jede Übermittlung ihre eigene Request-ID trägt, damit ein erneuter Versuch keinen zweiten Datensatz anlegen kann, oder als einzelner QR-Code, der an der Werkbank für Laptops ohne Netzwerk gescannt wird. Nichts gelangt direkt ins Inventar: Übermittlungen landen in einer Prüfwarteschlange, werden zum Erkennen von Duplikaten mit vorhandener Hardware abgeglichen, und ein Mitarbeitender entscheidet. Die Inbetriebnahme in Produktion erfolgte am 8. November 2026.",
      ],
    },
    {
      "heading": "Den Etikettendruck lösen",
      "body": [
        "Der Etikettendruck war eines der Probleme, die ich übernommen habe, und mein Vorgesetzter bat mich, es zu lösen. Statt es innerhalb von ITMS notdürftig zu umgehen, habe ich die RPOMS Print Engine gebaut: meine eigene, unabhängig entwickelte Browser-Workstation, die einen NIIMBOT B1 Pro Thermodrucker über Web Bluetooth ansteuert, mit einem Geräteetiketten-Modul für die QR-Etiketten des Technologieunternehmens und einer Relay-Seite, über die andere Anwendungen drucken.",
        "Ich habe die ITMS-Seite dieser Integration gebaut, gemergt und am 4. Oktober 2026 ausgerollt (Commit 0f67de6): einen kleinen Druckdienst, der Barcode- und Gruppen-SKUs eines Geräts validiert und das Relay öffnet, und Druckschaltflächen im Formular für neue Geräte, in den Gerätedetails und im Geräte-Drawer, dazu eine Schaltfläche zur Druckereinrichtung im Kopfbereich der Geräteliste. ITMS kommuniziert nie selbst mit dem Drucker; das übernimmt die geöffnete, verbundene Print Engine, die das tatsächliche Ergebnis zurückmeldet. Massendruck und eine Druckerstatus-Anzeige folgten im November.",
      ],
    },
    {
      "heading": "Dashboard, Garantie und B2B-Betrieb",
      "body": [
        "Auf main seit 27. November 2026: ein Dashboard, dessen Widgets jede Person selbst anordnet und behält, Garantieansprüche mit einer öffentlichen Anspruchsseite und teilbaren Anspruchslinks, eine Gerätesuche mit Suche nach Modellvarianten und geschäftliches Reporting.",
        "Der größte Teil ist ein B2B-Betriebsmodul, gebaut auf dem Entwicklungsbranch und im Dezember 2026 auf Staging getestet. Es umfasst Angebote, Proforma-Rechnungen, Lieferaufträge, Bestellungen und Gutschriften, jede mit eigener Nummerierung, und erzeugt die offiziellen Dokumente des Unternehmens serverseitig als PDFs aus versionierten Vorlagen. Ein Importassistent für Excel und CSV bringt die Historie ein, die das Team in Tabellenkalkulationen geführt hat: Ein Probelauf listet zuerst jede Zeile auf, die eine Entscheidung braucht, und er führt niemals zwei Schreibweisen eines Kunden zusammen oder behandelt das Dokument eines anderen Kunden als denselben Datensatz, ohne dass eine Person es bestätigt. Kundenauszüge, Forderungsalterung, Angebots-Nachverfolgung und eine Management-Übersicht stehen darüber, und ein Backup- und Wiederherstellungscenter prüft, dass Backups stattfinden, und sagt in Worten, wenn eines fehlschlägt.",
        "Der Zugriff ist berechtigungsbasiert und wird auf dem Server geprüft, sodass eine Aktion, die der Server ablehnen würde, gar nicht erst angeboten wird.",
      ],
    },
    {
      "heading": "Integrationen: RPOMS und der Inspection Hub",
      "body": [
        "ITMS hat jetzt eine Empfangsseite für Lieferaufträge aus RPOMS, der Betriebsplattform, die ich für das Router-Programm gebaut habe. Jede Anfrage ist mit einem gemeinsamen Secret und einem Zeitstempel signiert, die RPOMS-Datensatz-ID statt der gedruckten DO-Nummer identifiziert den Auftrag, und eine Revisionsnummer unterscheidet einen erneuten Versuch von einer echten Änderung. ITMS behält das erste offizielle Dokument, das es für eine Revision erhält, und ersetzt es nie, und ruft RPOMS nie zurück. Mitarbeitende gleichen die Aufträge in ITMS ab, genehmigen und drucken sie. Die Empfangsseite wurde im Dezember 2026 auf Staging getestet; die Sendeseite in RPOMS ist noch nicht veröffentlicht.",
        "Der Inspection Hub, die Serverseite meines BBTech Laptop Tool und seit Dezember 2026 in Produktion, bewahrt die Hardware-Historie jedes Laptops auf, den das Tool scannt. ITMS zeigt diese Historie am Gerät, kann beim Hub einen neuen Scan anfragen und öffnet Kundenrücksendungen zusammen mit ihrem Garantieanspruch. Ein Laptop wird nur bei exakt passender Firmware-Seriennummer mit einem Gerät verknüpft oder bei der Asset-Nummer, wenn die Seriennummern dem nicht widersprechen; passen zwei Kandidaten, wird nichts verknüpft und ein Administrator entscheidet. Hub-Daten legen niemals ein Gerät an oder ändern es, und ITMS sendet dem Hub nur Referenznummern und den von Mitarbeitenden eingegebenen Grund, niemals Namen, Telefonnummer, Adresse oder Preis eines Kunden.",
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
      "detail": "Im Einsatz bei einem etablierten malaysischen Technologieunternehmen. Erste Version von einem anderen Entwickler im Unternehmen; ich entwickle die neuen Module und Integrationen.",
    },
    {
      "label": "Laptop-Tool-Intake-API & Prüfwarteschlange",
      "detail": "Am 8. November 2026 in Produktion ausgerollt: idempotente Übermittlungen, Offline-QR-Übernahme, Abgleich von Hardware-Duplikaten und eine Prüfwarteschlange für Mitarbeitende.",
    },
    {
      "label": "Etikettendruck über die Print Engine",
      "detail": "Ausgerollt am 4. Oktober 2026 (Commit 0f67de6); Druckschaltflächen im Geräte-Drawer, in den Details und im Formular für neue Geräte, dazu CSV-Export.",
    },
    {
      "label": "Dashboard, Garantieansprüche und Gerätesuche",
      "detail": "Auf main seit 27. November 2026, vom laufenden Server aus committet.",
    },
    {
      "label": "B2B-Betriebsmodul",
      "detail": "Auf dem Entwicklungsbranch gebaut und im Dezember 2026 auf Staging getestet; noch nicht in Produktion veröffentlicht.",
    },
    {
      "label": "RPOMS-Lieferauftragsabgleich",
      "detail": "ITMS-Empfangsseite einer signierten Server-zu-Server-API, im Dezember 2026 auf Staging getestet; der RPOMS-Sender und die Produktionsveröffentlichung stehen noch aus.",
    },
    {
      "label": "Hardware-Historie des Inspection Hub",
      "detail": "ITMS-Seite im Dezember 2026 auf dem Entwicklungsbranch gebaut; der Hub selbst ist seit 5. Dezember 2026 in Produktion.",
    },
    {
      "label": "Automatisierte Testsuite",
      "detail": "539 Tests bestehen und 1 wird übersprungen, über 51 Testdateien hinweg, mit erfolgreichem Build, im CI-Lauf vom 13. Dezember 2026 auf dem Entwicklungsbranch.",
    },
  ],
  "facts": [
    {
      "label": "bestandene automatisierte Tests",
      "value": "539",
    },
    {
      "label": "verbundene Systeme, 2 in Produktion",
      "value": "4",
    },
    {
      "label": "B2B-Dokumenttypen",
      "value": "5",
    },
  ],
  "limitations": [
    "ITMS ist interne Firmensoftware, daher gibt es keinen öffentlichen Link und keinen Screenshot.",
    "Der Excel-Tracker ist intern und enthält Betriebsdaten, daher wird er beschrieben statt gezeigt.",
    "Das B2B-Modul und die RPOMS- und Inspection-Hub-Integrationen sind noch nicht in Produktion. Die CI auf main scheiterte zuletzt im Build-Schritt (27. November 2026); der Entwicklungsbranch besteht Tests und Build.",
  ],
  "confidentialNotice": "ITMS ist interne Software des Technologieunternehmens. Die erste Webversion wurde von einem anderen Entwickler im Unternehmen entwickelt; diese Seite beschreibt den Excel-Tracker, an dem ich gearbeitet habe, und die Module und Integrationen, die ich gebaut habe, in einer Form, die sich öffentlich teilen lässt, ohne interne Screenshots, Daten oder Zugangsdaten.",
  "roadmap": [
    "Das B2B-Betriebsmodul und den RPOMS-Lieferauftragsabgleich von Staging in Produktion veröffentlichen.",
    "ITMS an den Produktions-Inspection-Hub anbinden, damit Hardware-Historie und Kundenrücksendungen an jedem Gerät erscheinen, und die RPOMS-Sendeseite veröffentlichen.",
    "Den Etikettendruck an der Linie mit dem echten Drucker über eine vollständige Charge validieren.",
  ],
  "links": [
    {
      "label": "Fallstudie zur RPOMS Print Engine",
    },
    {
      "label": "Fallstudie zu RPOMS",
    },
    {
      "label": "Fallstudie zum BBTech Laptop Tool",
    },
    {
      "label": "Fallstudie zum Inspection Hub",
    },
  ],
};
