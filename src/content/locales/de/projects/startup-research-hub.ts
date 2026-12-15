// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Startup Research Hub Malaysia: YC-Modelle & KI-Watchlist",
  "fullName": "Startup Research Hub Malaysia: YC-Modell-Taxonomie & KI-Finanz-Watchlist",
  "tagline": "Marktanalyse-Plattform in einer einzigen Datei ohne Abhängigkeiten, mit 100 YC-Geschäftsmodellen und 50 KI-Unternehmen.",
  "summary": "Eine eigenständige, interaktive Marktanalyse-Plattform ohne Abhängigkeiten, gebaut als in sich geschlossene Anwendung in einer einzigen Datei von 238 KB. Sie bündelt Recherchen zu 100 Marktchancen in Malaysia, abgebildet auf Startup-Geschäftsmodelle von Y Combinator, dazu eine Finanz-Watchlist mit 50 KI-Unternehmen, die Burn Rates, Finanzierungsphasen und Unit Economics verfolgt. Sie braucht keine serverseitige Infrastruktur, keine Datenbanken und keine Bundler und bietet sofortiges Filtern nach mehreren Attributen, Kreuztabellen nach Branche und dynamischen CSV-Export vollständig im Browser.",
  "hrOverview": {
    "valueProposition": "Marktanalyse-Plattform in einer einzigen Datei ohne Abhängigkeiten, die 100 YC-Geschäftsmodelle und Finanzkennzahlen von 50 KI-Unternehmen analysiert.",
    "role": "Alleinentwickler & Researcher",
    "roleScope": "Gesamte Entwicklung und Marktanalyse: Architektur, eingebettete relationale JSON-Engine, responsive Oberfläche und Finanzrecherche.",
    "context": "Unabhängige Venture-Recherche und Marktanalyse.",
    "highlights": [
      "Architektur in einer einzigen Datei von 238 KB ohne Abhängigkeiten entwickelt, die zu 100 % im Client läuft und keine Hosting-Kosten verursacht",
      "Strukturierte Taxonomie von 100 malaysischen Marktarchetypen, abgebildet auf Venture-Playbooks von Y Combinator",
      "Responsive Filter-Engine für mehrere Attribute mit Sofortsuche und dynamischem CSV-Export im Client gebaut",
    ],
    "technologies": [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Eingebettetes JSON",
      "Clientseitige CSV-Engine",
    ],
  },
  "role": "Alleinentwickler & Researcher",
  "period": "2024 - 2026",
  "affiliation": "Unabhängiges Projekt",
  "facts": [
    {
      "label": "YC-Geschäftsmodell-Blueprints",
      "value": "100",
    },
    {
      "label": "Finanzprofile von KI-Unternehmen",
      "value": "50",
    },
    {
      "label": "Größe der eigenständigen Einzeldatei",
      "value": "238 KB",
    },
    {
      "label": "Externe Abhängigkeiten oder Build-Tools",
      "value": "0",
    },
  ],
  "tech": [
    "HTML5",
    "CSS3",
    "Vanilla JavaScript",
    "Eingebetteter Datenspeicher",
  ],
  "techGroups": [
    {
      "label": "Plattformarchitektur",
      "items": [
        "Einzeldatei mit HTML5/CSS3/ES6",
        "Pipeline ganz ohne Build",
        "Eingebettete JSON-Datenbank",
        "Keine externen Netzwerkaufrufe",
      ],
    },
    {
      "label": "Interaktive Funktionen",
      "items": [
        "Multifilter-Engine im Arbeitsspeicher",
        "Suchindex in Echtzeit",
        "CSV-Export per Blob im Client",
        "Responsives Grid-Layout",
      ],
    },
    {
      "label": "Forschungsgebiet",
      "items": [
        "Geschäftsmodelle von Y Combinator",
        "Tech-Taxonomie für Südostasien",
        "Analyse der Unit Economics",
        "Modellierung des Kapitalverbrauchs von KI-Unternehmen",
      ],
    },
  ],
  "highlights": [
    "Vollständig portable Anwendung in einer einzigen Datei von 238 KB, ohne npm-Installationen, Build-Schritte oder Server-Hosting",
    "Umfassender Datensatz mit 100 lokalisierten Startup-Chancen in Malaysia, abgebildet auf bewährte YC-Archetypen",
    "Kuratierte Finanz-Watchlist mit 50 KI-Unternehmen mit Angaben zu Kapitalisierung, Monetarisierungsmodellen und Margenstrukturen",
    "Suche und Filtern nach mehreren Tags ohne Latenz, synchron im Arbeitsspeicher des Clients ausgeführt",
  ],
  "workflow": [
    "Die einzelne HTML-Datei in einem beliebigen modernen Browser öffnen – sie läuft sofort, offline oder online",
    "100 YC-Modellprofile durchsuchen, gegliedert nach B2B, Fintech, Logistik, EdTech und Gesundheit",
    "Nach Marktreife, regulatorischem Burggraben, anfänglichem Kapitalbedarf oder TAM filtern",
    "Zur KI-Finanz-Watchlist wechseln, um Bruttomarge, Inferenz-Rechenkosten und ARR-Multiples zu bewerten",
    "Gefilterte Auswahl direkt als strukturierte CSV-Datei für die Modellierung in Tabellenkalkulationen exportieren",
  ],
  "sections": [
    {
      "heading": "Entwicklung in einer einzigen Datei ohne Abhängigkeiten",
      "body": [
        "Moderne Webentwicklung bringt oft schwere Build-Toolchains, Megabytes an node_modules und komplexe Hosting-Abhängigkeiten mit sich, auch für etwas, das im Kern ein informationsdichtes interaktives Werkzeug ist.",
        "Startup Research Hub entstand als Übung in architektonischer Sparsamkeit: eine vollständig in sich geschlossene Anwendung in einer einzigen Datei von 238 KB, die semantisches HTML5, sauber gekapseltes CSS3, reaktives Vanilla JavaScript und einen eingebetteten relationalen JSON-Datensatz vereint. Sie enthält keine CDN-Links und keine Tracking-Pixel und öffnet sich in jedem Browser sofort, auch offline.",
      ],
    },
    {
      "heading": "Taxonomie & Rechercheumfang",
      "body": [
        "Das Tool strukturiert zwei umfangreiche Recherche-Datensätze:",
        "1. 100 Startup-Chancen in Malaysia: Jeder Eintrag verbindet einen bewährten Y-Combinator-Archetyp mit der lokalen Marktdynamik, regulatorischen Bedingungen, tragfähigen Monetarisierungsmodellen und strukturellen Markteintrittsbarrieren.",
        "2. KI-Finanz-Watchlist mit 50 Unternehmen: Analysiert führende Unternehmen für angewandte KI nach Finanzierungsphase, geschätzten ARR-Multiples, Unit Economics der Inferenz, Bruttomargen und Burggräben durch Recheninfrastruktur.",
      ],
    },
    {
      "heading": "Interaktive Funktionen & Pipeline im Arbeitsspeicher",
      "body": [
        "Die clientseitige Engine bietet sofortiges Filtern über mehrere Spalten, unscharfe Teilstring-Suche und Gruppierung nach Branche, ohne Netzwerklatenz auszulösen. Gefilterte Ansichten lassen sich direkt als CSV exportieren, per Blob-Erzeugung im Client und Standard-Escaping nach RFC 4180.",
      ],
    },
  ],
  "status": [
    {
      "label": "Engine in einer einzigen Datei ohne Abhängigkeiten",
      "detail": "In sich geschlossenes Artefakt von 238 KB, das in jedem modernen Browser ohne externe Ressourcen läuft.",
    },
    {
      "label": "Taxonomie mit 100 YC-Geschäftsmodellen",
      "detail": "Vollständig recherchierte Datenbank lokalisierter Markt-Blueprints mit Monetarisierungsmechaniken.",
    },
    {
      "label": "KI-Finanz-Watchlist mit 50 Unternehmen",
      "detail": "Profile mit Burn Rates, Kapitaleffizienz und Bruttomargen.",
    },
    {
      "label": "Clientseitige Suche und Mehrfachfilter",
      "detail": "Sofortige Abfrage-Engine im Arbeitsspeicher ohne Latenz.",
    },
    {
      "label": "Dynamische CSV-Export-Engine",
      "detail": "Blob-Erzeugung im Client mit korrektem Escaping von Zeichen.",
    },
  ],
  "limitations": [
    "Wird als eigenständige HTML-Datei gepflegt, nicht als gehosteter Cloud-Dienst für mehrere Nutzer.",
    "Für Aktualisierungen des Datensatzes muss das eingebettete JSON-Array in der Datei geändert werden.",
  ],
  "roadmap": [
    "Online-Veröffentlichung als statischer Web-Showcase auf rukon.dev",
    "Interaktiver TAM-Rechner für eigene Annahmen zu den Unit Economics",
  ],
  "links": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
