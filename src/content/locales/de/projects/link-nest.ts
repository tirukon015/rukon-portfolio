// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "LinkNest: mandantenfähiges Link-in-Bio-SaaS",
  "fullName": "LinkNest: mandantenfähige digitale Identität & datenschutzfreundlicher Kontakt-Hub",
  "tagline": "Mandantenfähiges SaaS für digitale Profile mit datenschutzfreundlichen Kontaktanfragen und WhatsApp-Voreinstellungen.",
  "summary": "Eine mandantenfähige SaaS-Plattform für digitale Profile und Linkverwaltung, entstanden aus der Einzelnutzer-Architektur von rukon-link. Entwickelt, um Fachleuten und Creators eine einheitliche digitale Präsenz zu geben, ohne die Privatsphäre zu opfern. Bietet eine strikte Link-Hierarchie (1 hervorgehobener Super Link + 5 Standard-Links), einen Genehmigungsablauf durch Administratoren für zusätzliche Link-Kontingente (+1 bis +3) und ein datenschutzfreundliches System für den Kontaktaustausch, bei dem Telefonnummern und E-Mail-Adressen nie öffentlich sichtbar werden. Besucher senden strukturierte Kontaktanfragen, die Creators genehmigen und mit vorkonfigurierten internationalen Vorwahlen (+60 Malaysia, +880 Bangladesch) in direkte WhatsApp-Unterhaltungen umwandeln können. Gebaut mit Next.js 16, React 19, TypeScript und Supabase PostgreSQL mit strikter Row Level Security (RLS).",
  "hrOverview": {
    "valueProposition": "Mandantenfähiges Link-in-Bio-SaaS mit datenschutzfreundlichen Kontaktanfragen und Supabase Row Level Security.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Vollständige Full-Stack-Architektur: Next.js 16 App Router, mandantenfähiges Supabase-Schema mit RLS, WhatsApp-Brücke und Kontingentverwaltung.",
    "context": "Unabhängige SaaS-Plattform.",
    "highlights": [
      "Eine Einzelnutzer-Profilseite in ein mandantenfähiges SaaS mit vollständiger Datenisolation über Supabase RLS umgebaut",
      "Kontaktanfragen werden geprüft, bevor etwas offengelegt wird, sodass Telefonnummern und E-Mail-Adressen nie auf der öffentlichen Seite erscheinen",
      "Eine Brücke für WhatsApp-Direktnachrichten mit voreingestellter regionaler Weiterleitung (+60 und +880) gebaut",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase PostgreSQL mit RLS",
    ],
  },
  "role": "Alleiniger Entwickler",
  "period": "2026",
  "affiliation": "Unabhängiges SaaS",
  "facts": [
    {
      "label": "Strukturierte Link-Hierarchie (Super Link + Standard)",
      "value": "1 + 5",
    },
    {
      "label": "Telefonnummern oder E-Mail-Adressen auf einer öffentlichen Profilseite",
      "value": "0",
    },
    {
      "label": "Mandantenfähige Supabase Row Level Security",
      "value": "RLS",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Supabase PostgreSQL",
    "Supabase Auth",
  ],
  "techGroups": [
    {
      "label": "Frontend & Oberfläche",
      "items": [
        "Next.js 16 App Router",
        "React 19",
        "Tailwind CSS",
        "react-icons",
        "@dnd-kit",
        "Zod",
      ],
    },
    {
      "label": "Daten & Sicherheit",
      "items": [
        "Supabase PostgreSQL",
        "Row Level Security (RLS)",
        "Isolation der Mandanten",
      ],
    },
    {
      "label": "Integrationen & Weiterleitung",
      "items": [
        "WhatsApp-Click-to-Chat-API",
        "Voreingestellte internationale Ländervorwahlen (+60, +880)",
        "Durchsetzung strukturierter Link-Kontingente",
      ],
    },
  ],
  "highlights": [
    "Ersetzt unsichere öffentliche Kontaktkarten durch einen sicheren Kontaktvermittler, bei dem Anfragen vor jeder Offenlegung geprüft werden",
    "Sorgt mit der Hierarchie aus 1 Super Link + 5 Standard-Links für klare visuelle Disziplin und verhindert überladene Profile",
    "Mandantenisolation in der Datenbank über Supabase-Row-Level-Security-Policies durchgesetzt",
    "Bindet vorausgefüllte WhatsApp-Click-to-Chat-Deeplinks ein, konfiguriert für Südost- und Südasien",
  ],
  "workflow": [
    "Der Nutzer legt ein Profil an und konfiguriert 1 hervorgehobenen Super Link und bis zu 5 Standard-Links",
    "Ein Besucher sieht das öffentliche Profil; die Kontaktdaten sind hinter einer Schaltfläche für strukturierte Kontaktanfragen geschützt",
    "Der Besucher gibt Name, Organisation und Nachricht ein, um direkten Kontakt anzufragen",
    "Der Creator erhält eine Benachrichtigung im privaten Dashboard und genehmigt oder lehnt die Anfrage ab",
    "Nach der Genehmigung kann der Creator sofort einen WhatsApp-Chat mit vorausgefüllter Begrüßung öffnen, ohne seine Telefonnummer im Web preiszugeben",
  ],
  "sections": [
    {
      "heading": "Vom Einzelnutzer-Tool zum mandantenfähigen SaaS",
      "body": [
        "rukon-link schützte persönliche Kontaktdaten erfolgreich vor Web-Scrapern, war aber mit statischen Umgebungskonfigurationen fest auf einen einzigen Nutzer zugeschnitten. Andere Fachleute und Unternehmer brauchten dieselbe Balance aus offener Auffindbarkeit und strikter Wahrung der Kontaktdaten.",
        "LinkNest überträgt diesen Ansatz in eine skalierbare, mandantenfähige Plattform. Jeder Nutzer erhält ein authentifiziertes Dashboard, um seine digitale Präsenz zu verwalten, eingehende Kontaktanfragen zu prüfen und Interaktionsstatistiken zu verfolgen.",
      ],
    },
    {
      "heading": "Die 1 + 5 Link-Hierarchie & Kontingentsteuerung",
      "body": [
        "Die meisten Link-in-Bio-Dienste leiden unter Link-Wildwuchs: endlose Schaltflächen, die die visuelle Hierarchie verwässern und Besucher überfordern. LinkNest erzwingt eine bewusste Darstellung: 1 hervorgehobener Super Link (z. B. das aktuelle Vorzeigeprojekt, ein Newsletter oder eine wichtige Veröffentlichung), gefolgt von bis zu 5 Standard-Links.",
        "Nutzer, die zusätzliche Links benötigen, stellen in der App eine Anfrage zur Kontingenterweiterung (+1 bis +3 Links), die von Administratoren geprüft wird; das verhindert visuelle Überladung und erhält eine hohe Interaktionsqualität.",
      ],
    },
    {
      "heading": "Datenschutzfreundlicher Kontaktvermittler & WhatsApp-Brücke",
      "body": [
        "Telefonnummern und private E-Mail-Adressen direkt anzuzeigen lädt Scraping-Bots, Phishing und Spam ein. LinkNest fungiert als vertraulicher Kontaktvermittler: Besucher übermitteln ihre Angaben und ihr Anliegen.",
        "Nach der Genehmigung durch den Profilinhaber erzeugt die Plattform eine vorformatierte WhatsApp-Click-to-Chat-URI mit voreingestellten Ländervorwahlen (+60 für Malaysia, +880 für Bangladesch) und ermöglicht so sicher direkte berufliche Gespräche.",
        "Auf dem main-Branch erzeugt das Annehmen einer Kontaktanfrage zusätzlich einen einmaligen Link zur Freigabe der Kontaktdaten, 72 Stunden gültig, der dem Besucher die angefragten Kanäle einmal anzeigt. Das Changelog führt dies unter den noch nicht veröffentlichten Änderungen.",
      ],
    },
    {
      "heading": "Architektur mit Row Level Security",
      "body": [
        "Die Mandantenfähigkeit wird nativ in Supabase PostgreSQL über Row Level Security (RLS) durchgesetzt. Jede Tabelle ist über `user_id` dem jeweiligen Nutzer zugeordnet, und Policies stellen strikt sicher, dass Mandanten nur ihre eigenen Profil-Links, Analyseereignisse und Kontaktanfragen lesen und ändern können.",
      ],
    },
  ],
  "status": [
    {
      "label": "Mandantenfähige digitale Profilseiten",
      "detail": "Responsive öffentliche Profile mit eigenen Handles und Designoptionen.",
    },
    {
      "label": "Strikte Hierarchie aus 1 Super Link + 5 Standard-Links",
      "detail": "Klare Layoutvorgaben, die Link-Wildwuchs verhindern.",
    },
    {
      "label": "Datenschutzfreundliches System für Kontaktanfragen",
      "detail": "Besucher fragen Kontakt an; der Creator prüft und genehmigt vor jeder Offenlegung.",
    },
    {
      "label": "WhatsApp-Integration mit Voreinstellungen (+60, +880)",
      "detail": "Deeplink-Generator mit Formatierung regionaler Ländervorwahlen.",
    },
    {
      "label": "Isolation über Supabase Row Level Security",
      "detail": "PostgreSQL-RLS-Policies stellen sicher, dass Nutzer nur ihre eigenen Mandantendaten lesen und ändern können.",
    },
    {
      "label": "QR-Code-Generator mit herunterladbaren SVG-Vektordateien",
      "detail": "Auf dem main-Branch und im Changelog unter den noch nicht veröffentlichten Änderungen geführt: QR-Codes zum Herunterladen als SVG-Vektorgrafik oder als PNG-Badge mit 2000px.",
    },
  ],
  "limitations": [
    "Läuft derzeit auf einem Supabase-Staging-Projekt; das Routing der eigenen Domain wartet auf die endgültige DNS-Umstellung.",
    "Die Analyse-Diagramme liegen auf der Admin-Seite: tägliche Aufrufe und Klicks, Referrer, Browser und Gerät, mit Export der Plattformkennzahlen als CSV oder JSON. Das Changelog führt sie unter den noch nicht veröffentlichten Änderungen.",
  ],
  "roadmap": [
    "CNAME-Zuordnung eigener Domains für die persönlichen Domains der Creators",
    "Stripe-Integration für den automatisierten Kauf zusätzlicher Link-Kontingente",
  ],
  "links": [
    {
      "label": "Fallstudie zu Rukon Link",
    },
  ],
};
