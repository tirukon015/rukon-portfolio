// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "rukon-link: QR-Link-Hub mit geschützten Kontaktdaten",
  "fullName": "rukon-link: QR-Link-Hub mit geschützten Kontaktdaten und First-Party-Analytics",
  "tagline": "Eine Link-Seite für einen QR-Code, die Social-Media-Links offen teilt und Kontaktdaten nur auf Anfrage.",
  "summary": "Ein persönlicher Link-Hub für einen QR-Code: öffentliche Social-Media-Links, während E-Mail, Telefon und WhatsApp erst freigegeben werden, nachdem ein Besucher über ein validiertes, rate-limitiertes Formular danach fragt. Er bringt eigene datenschutzfreundliche Analytics mit (keine Tracker von Drittanbietern, keine Cookies, keine gespeicherten IP-Adressen) sowie ein privates Admin-Dashboard mit Posteingang für Kontaktanfragen und Einstellungen zur Datenaufbewahrung. Next.js 16, TypeScript und Supabase PostgreSQL, deployt auf Vercel unter link.rukon.dev.",
  "hrOverview": {
    "valueProposition": "Ein QR-Code für alle Profile, ohne private Kontaktdaten auf die Seite zu stellen.",
    "role": "Alleinentwickler",
    "roleScope": "Produkt, Full-Stack-Entwicklung, Datenbank, Sicherheit & Analytics",
    "context": "Privates Projekt",
    "highlights": [
      "Kontaktdaten liegen nur in serverseitigen Umgebungsvariablen und werden pro Anfrage freigegeben, nie mit der Seite ausgeliefert",
      "Kontaktformular mit Same-Site-Prüfung, Honeypot, Mindestausfüllzeit, Validierung und datenbankgestütztem Rate Limit",
      "First-Party-Analytics ohne Cookies oder Tracker von Drittanbietern; Adressen werden nur als täglich wechselnder, gesalzener Hash gespeichert",
      "Admin-Dashboard: Traffic, Quellen, Geräte und Standorte, Klicks pro Link und ein Posteingang für Kontaktanfragen",
      "Aufbewahrungseinstellungen mit geplanter Bereinigung, die alte Ereignisse zu Tagessummen zusammenfasst",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS v4",
    ],
  },
  "role": "Alleinentwickler",
  "roleScope": "Produkt, Full-Stack-Entwicklung, Datenbank, Sicherheit & Analytics",
  "period": "Oktober 2026 (live)",
  "affiliation": "Privates Projekt",
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Supabase Auth",
    "PostgreSQL",
    "pg_cron",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Server Actions",
      ],
    },
    {
      "label": "Daten",
      "items": [
        "Supabase PostgreSQL",
        "Row Level Security (standardmäßig verweigert)",
        "SQL-Aggregatfunktionen",
        "pg_cron-Job für die Aufbewahrung",
      ],
    },
    {
      "label": "Sicherheit",
      "items": [
        "Supabase Auth (Admin)",
        "HMAC-signierte Freigabe-Tokens",
        "Same-Site-Prüfungen",
        "Rate Limiting",
        "Security-Header",
      ],
    },
  ],
  "highlights": [
    "Private Kontaktdaten gibt es nur auf dem Server, und sie werden pro Anfrage freigegeben, mit einem signierten Token, mit dem derselbe Besucher sie 24 Stunden lang erneut sehen kann",
    "Das Kontaktformular prüft Same-Site-Origin, Honeypot, Ausfüllzeit und jedes Feld und ist pro gehashter Adresse in der Datenbank rate-limitiert",
    "Analytics ohne Cookies oder Drittanbieter: Seitenaufrufe und Link-Klicks per Beacon gesendet, Bots herausgefiltert, IP-Adressen nie gespeichert",
    "Eine SQL-Funktion liefert alle Dashboard-Werte in einem einzigen Roundtrip",
    "Alte Ereignisse werden zu Tagessummen zusammengefasst und nach Zeitplan gelöscht, die Aufbewahrungsdauer wird im Admin-Panel festgelegt",
  ],
  "workflow": [
    "QR-Code scannen",
    "Social-Media-Link öffnen oder Kontaktdaten anfragen",
    "Anfrage validieren und rate-limitieren",
    "Nur die angefragten Kontaktwege freigeben",
    "Anfragen und Traffic im Admin-Panel prüfen",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "rukon-link ist die Seite hinter einem persönlichen QR-Code. Sie listet Social-Media-Profile und Links zu diesem Portfolio offen auf, während E-Mail, Telefon und WhatsApp nicht auf der Seite stehen und erst freigegeben werden, wenn ein Besucher danach fragt. Dahinter steht ein privates Admin-Panel für die Anfragen und die eigenen Analytics der Seite.",
      ],
    },
    {
      "heading": "Kontaktdaten auf Anfrage",
      "body": [
        "Die privaten Daten existieren nur in serverseitigen Umgebungsvariablen, sie stehen also nie im HTML oder JavaScript, das ein Besucher herunterlädt. Wer sie haben möchte, füllt ein kurzes Formular mit Name, E-Mail und Einwilligung aus. Der Server prüft, dass die Anfrage von derselben Site kam, lehnt einen ausgefüllten Honeypot oder ein unplausibel schnell ausgefülltes Formular ab, validiert und bereinigt jedes Feld und wendet ein in der Datenbank gespeichertes Rate Limit auf eine gehashte Adresse an: drei Anfragen in zehn Minuten, zehn pro Tag.",
        "Dann gibt er nur die angefragten Kontaktwege zurück, zusammen mit einem signierten, in konstanter Zeit verglichenen Token, mit dem der Besucher die Daten 24 Stunden lang erneut sehen kann, ohne noch einmal zu fragen. Jede Anfrage landet im Admin-Posteingang, wo sie als kontaktiert oder erledigt markiert oder gelöscht werden kann.",
      ],
    },
    {
      "heading": "Datenschutzfreundliche Analytics",
      "body": [
        "Seitenaufrufe und Link-Klicks werden von der Seite selbst erfasst, ohne Tracker von Drittanbietern und ohne Cookies. Die rohe IP-Adresse wird nie gespeichert, nur ein Hash daraus mit geheimem Salt und Datum, der sich täglich ändert und nicht über Tage hinweg verknüpft werden kann. Land und Stadt kommen von der Edge des Hostings, und Bot-Traffic wird herausgefiltert.",
        "Das Admin-Dashboard zeigt Aufrufe, Besuche, eindeutige Besucher, Link-Klicks und Kontaktanfragen für heute, gestern, sieben oder dreißig Tage, den aktuellen Monat oder einen frei gewählten Zeitraum, mit Traffic-Diagramm und Aufschlüsselung nach Quelle, Gerät, Betriebssystem, Browser und Standort. Eine einzige SQL-Funktion berechnet das gesamte Dashboard in einem Roundtrip. Ereignisse, die älter als die Aufbewahrungsdauer sind – standardmäßig 90 Tage, im Admin-Panel einstellbar –, werden von einem geplanten Job zu Tagessummen zusammengefasst und gelöscht.",
      ],
    },
    {
      "heading": "Architektur und Sicherheit",
      "body": [
        "Eine Next.js-16-Anwendung auf Vercel mit Supabase PostgreSQL dahinter. Vier Tabellen, alle mit Präfix, mit aktivierter Row Level Security und ohne Policies, sodass nur der Server sie lesen oder schreiben kann. Der Admin-Zugang ist eine Supabase-Anmeldung per E-Mail, beschränkt auf eine bestätigte Adresse und in jeder Admin-Seite und API-Route geprüft; der Request-Proxy erneuert nur die Session und markiert Admin-Antworten als privat und nicht indexierbar.",
        "Die Seite sendet einen Standardsatz an Security-Headern, erzeugt ihre eigenen Social-Share-Bilder und hält Admin-Bereich und API aus Suchmaschinen heraus.",
      ],
    },
  ],
  "status": [
    {
      "label": "Öffentliche Link-Seite, Kontaktanfragen, Analytics, Admin-Panel",
      "detail": "Live unter link.rukon.dev auf Vercel, Admin-Bereich und API sind von Suchmaschinen ausgeschlossen.",
    },
    {
      "label": "Benachrichtigungen bei neuen Kontaktanfragen",
      "detail": "Nicht gebaut: Neue Anfragen erscheinen nur im Admin-Posteingang.",
    },
  ],
  "limitations": [
    "Keine automatisierten Tests und keine CI; nur Lint- und Typprüfungen.",
    "Noch keine Content Security Policy, und das Rate Limit des Analytics-Endpunkts gilt pro Serverinstanz.",
    "Ein einziges Admin-Konto.",
    "Das Repository ist privat. Zugang kann auf Anfrage gewährt werden.",
  ],
  "links": [
    {
      "label": "Live-Seite",
    },
    {
      "label": "GitHub-Profil (das rukon-link-Repository ist privat)",
    },
    {
      "label": "Fallstudie zu LinkNest",
    },
  ],
};
