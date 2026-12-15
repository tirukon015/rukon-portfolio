// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Router Retest & Distribution: Betriebssystem für die Halle",
  "fullName": "Router Retest & Distribution: System für das Betriebsmanagement",
  "tagline": "Plattform für den Hallenbetrieb: Router-Verteilung, Produktivitätspunkte der Reinigungskräfte und Tageszielverfolgung.",
  "summary": "Eine eigenständige Webanwendung für den Hallenbetrieb, gebaut für die Router-Retest- und Reinigungsanlage von Malaysia's No. 1 E-Waste Recycling Company. Sie löst die Aufgabe, mehrstufige Router-Reinigung über das Hallenpersonal hinweg mit gewichteten Produktivitätszielen zu steuern (L1 = 2 Pkt., L2 = 4 Pkt., L3 = 6 Pkt., L4 = 10 Pkt., bei einem Tagesziel von 350 Punkten). Sie bietet Vorgesetzten Sammelverteilung ohne Seriennummern-Scan, eine eigene Return-&-Sort-Station mit Unterstützung für Hardware-Barcodescanner und Kamera sowie Live-Auswertungen der Tagesleistung. Konzipiert als eigenständige Next.js-15-Anwendung mit eigener PostgreSQL-Datenbank und Google-OIDC-PKCE-Authentifizierung, sodass die Betriebsdaten sauber von RPOMS entkoppelt bleiben.",
  "hrOverview": {
    "valueProposition": "Web-App für die Produktionshalle, die Reinigungsquoten für Router, gestaffelte Produktivitätspunkte und tägliche Leistungsberichte erfasst.",
    "role": "Alleinentwickler",
    "roleScope": "Vollständige Full-Stack-Umsetzung: Next.js 15 App Router, PostgreSQL-Schemadesign, Google-OIDC-PKCE-Authentifizierung und Oberfläche für die Arbeitsplätze in der Halle.",
    "context": "Router-Aufbereitung bei Malaysia's No. 1 E-Waste Recycling Company.",
    "highlights": [
      "Manuelle Router-Verteilung digitalisiert, mit gewichteter Punkteberechnung über 4 Schwierigkeitsstufen der Reinigung",
      "Schnelle Return-&-Sort-Station umgesetzt, die sowohl physische USB-2D-Scanner als auch Webcams unterstützt",
      "Vollständig eigenständige Architektur mit eigener PostgreSQL-Instanz und ohne jede Kopplung an RPOMS entworfen",
    ],
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Google OIDC PKCE",
      "Tailwind CSS",
    ],
  },
  "role": "Alleinentwickler",
  "period": "2025 - 2026",
  "affiliation": "Malaysia's No. 1 E-Waste Recycling Company / etabliertes malaysisches Technologieunternehmen",
  "confidentialNotice": "Gebaut für den Betrieb von Malaysia's No. 1 E-Waste Recycling Company. Betriebskennzahlen und Architekturmuster sind dokumentiert; interne Namen von Mitarbeitenden und Kundenidentifikationen sind geschützt.",
  "image": {
    "alt": "Logo des Router Retest & Distribution Operations System",
  },
  "facts": [
    {
      "label": "Gewichtete Reinigungsstufen (L1–L4)",
      "value": "4",
    },
    {
      "label": "Tägliche Punktevorgabe pro Reinigungskraft",
      "value": "350",
    },
    {
      "label": "Von der RPOMS-Datenbank entkoppelt",
      "value": "100%",
    },
  ],
  "ecosystem": {
    "label": "RPOMS-Ökosystem",
    "systems": [
      {
        "relation": "Hauptsystem, gleiches Programm",
        "summary": "Die Plattform für die Router-Aufbereitung: Annahme, Verpackung, Lieferung und tägliches Reporting. Diese App läuft daneben auf ihrer eigenen Datenbank und verbindet sich nie mit ihr.",
      },
    ],
  },
  "tech": [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "PostgreSQL",
    "Google OIDC",
    "Tailwind CSS",
  ],
  "techGroups": [
    {
      "label": "Frontend & UI",
      "items": [
        "Next.js 15 App Router",
        "React 19",
        "Tailwind CSS",
        "Lucide React",
        "HTML5-Barcode-Detection-API",
      ],
    },
    {
      "label": "Backend & Datenbank",
      "items": [
        "Node.js",
        "PostgreSQL",
        "Prisma / pg client",
        "Transaktionale Punkte-Ledger",
      ],
    },
    {
      "label": "Auth & Sicherheit",
      "items": [
        "Google OIDC mit PKCE",
        "Session-Cookies",
        "Rollenbasierter Zugriff (Vorgesetzte vs. Reinigungskräfte)",
      ],
    },
  ],
  "highlights": [
    "Automatisiert die Vergabe von Produktivitätspunkten nach Schwierigkeit des Router-Modells (L1 einfache Reinigung bis L4 aufwendige Aufbereitung mit Klebstoffresten)",
    "Vorgesetzte können 50+ Geräte in Sekunden sammelweise zuweisen, ohne Engpass durch einzelne Seriennummern-Scans",
    "Die schnelle Return-&-Sort-Station prüft gereinigte Geräte, aktualisiert die Tagesfortschrittsbalken in Echtzeit und markiert Ausschuss",
    "Die tägliche Leistungstafel zeigt die individuelle Leistung im Vergleich zum Ziel von 350 Punkten und motiviert die Halle",
  ],
  "workflow": [
    "Vorgesetzte melden sich per Google OIDC an und wählen eine Person aus, der eine Charge eingehender Router zugewiesen wird",
    "Das System erhöht die offene Zuweisungszahl der Reinigungskraft und erfasst ein Verteilungsereignis mit Zeitstempel",
    "Die Reinigungskraft erledigt am Arbeitsplatz die physische Reinigung, Klebstoffentfernung und Desinfektion",
    "Die Reinigungskraft bringt die Charge zur Return-&-Sort-Station; Vorgesetzte oder Vorarbeiter scannen die Seriennummern per USB-Barcodescanner oder Kamera",
    "Das System ordnet das Router-Modell einer Punktestufe zu (L1=2 bis L4=10), schreibt die Punkte dem Tageskonto der Reinigungskraft gut und aktualisiert die Produktionsanzeige",
  ],
  "sections": [
    {
      "heading": "Die betriebliche Herausforderung",
      "body": [
        "In der Router-Retest- und Reinigungsanlage kommen Router in sehr unterschiedlichem Zustand an: Manche müssen nur entstaubt und abgewischt werden (Level 1: 2 Punkte), andere sind mit hartnäckigem Klebstoff, beschädigten Aufklebern oder Schmutz überzogen und erfordern Lösungsmittelbäder und Abschaben (Level 4: 10 Punkte).",
        "Ohne gestaffeltes Punktesystem hatten Mitarbeitende einen Anreiz, sich die einfachen Router herauszusuchen und schwierige Geräte zu meiden. Die Erfassung auf Papier führte zu Streitigkeiten, verlorenen Zählungen und verspäteten Berichten zum Schichtende.",
      ],
    },
    {
      "heading": "Architektur & Eigenständigkeit",
      "body": [
        "Statt RPOMS mit kleinteiligen Reinigungs-Unteraufgaben zu überladen, wurde die Router Distribution von Malaysia's No. 1 E-Waste Recycling Company als vollständig eigenständige Next.js-15-Anwendung konzipiert. Sie arbeitet mit einer eigenen PostgreSQL-Datenbank und Google-OIDC-PKCE-Authentifizierung.",
        "Diese architektonische Trennung stellt sicher, dass häufiges Polling der Arbeitsplätze in der Halle und Echtzeit-Scans weder die zentralen Bestandssperren von RPOMS noch die Supabase-Connection-Pools beeinträchtigen.",
      ],
    },
    {
      "heading": "Ergonomie am Arbeitsplatz: Scannen in zwei Modi",
      "body": [
        "Die Return-&-Sort-Station wurde auf maximalen Durchsatz der Techniker ausgelegt. Sie unterstützt sowohl gängige USB-2D-Barcodescanner im Keyboard-Wedge-Modus als auch optisches Scannen per Webcam im Browser über die HTML5 Barcode Detection API.",
        "Beim Scannen bestätigen Tonsignale die erfolgreiche Erfassung und aktualisieren den Live-Punktebalken der Reinigungskraft im Vergleich zum Ziel von 350 Punkten, ohne dass Maus oder Tastatur nötig sind.",
      ],
    },
  ],
  "status": [
    {
      "label": "Verteilungsmodul für Vorgesetzte",
      "detail": "Schnelle Sammelzuweisung ohne Engpass durch Seriennummern.",
    },
    {
      "label": "Return-&-Sort-Prüfstation",
      "detail": "Barcode-Erkennung per Hardware-Scanner und Kamera mit sofortiger Punktezuordnung.",
    },
    {
      "label": "Engine für gewichtete Produktivitätspunkte (L1–L4)",
      "detail": "Transaktionales Punkte-Ledger, das Tagesleistungen mit der Quote von 350 Punkten vergleicht.",
    },
    {
      "label": "Google-OIDC-PKCE-Authentifizierung",
      "detail": "Rollenbasierte Authentifizierung, die Aktionen der Vorgesetzten von den Ansichten der Reinigungskräfte trennt.",
    },
    {
      "label": "Übergabe für das Produktions-Deployment",
      "detail": "Container-Konfiguration für die Produktion und Migration der eigenen PostgreSQL-Datenbank vorbereitet.",
    },
  ],
  "limitations": [
    "Erfordert eine stabile Netzwerkverbindung zum lokalen PostgreSQL-Server in der Halle.",
    "Barcode-Scannen per Kamera braucht ausreichende Beleuchtung am Arbeitsplatz; für hohe Stückzahlen werden USB-Hardwarescanner empfohlen.",
    "6 geänderte Dateien sind im lokalen Arbeitsverzeichnis derzeit nicht committet.",
  ],
  "roadmap": [
    "Automatischer Export eines täglichen Zusammenfassungsberichts als Excel/PDF",
    "Anbindung an einen Hallenmonitor für Live-Ranglisten der Produktivität",
  ],
  "links": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
