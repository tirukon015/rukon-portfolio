// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Commerce Operations Hub: Prototyp eines Retail-Backoffice",
  "fullName": "Commerce Operations Hub: Frontend-Prototyp für ein Multichannel-Retail-Backoffice",
  "tagline": "Ein klickbarer Frontend-Prototyp eines Retail-Backoffice auf synthetischen Daten, mit den Bestandsregeln als reine Funktionen.",
  "summary": "Ein Prototyp in der Entwurfsphase für meinen Arbeitgeber: die Admin-Seite einer Commerce-Plattform, die Bestellungen, Produkte, Bestand, Kunden, Vertriebskanäle und den Sync-Status an einem Ort zusammenführen würde. Es ist eine Next.js-16-Anwendung, die vollständig im Browser auf vorab generierten synthetischen Daten läuft. Es gibt kein Backend, keine Datenbank, keine Anmeldung und keine Marktplatz-Anbindung, und die öffentliche Demo ist rein lesend. Echt sind das Domänenmodell und die Geschäftsregeln: eine einzige Verfügbarkeitsformel, ein aus offenen Bestellungen abgeleiteter gebundener Bestand und Bundles ohne eigenen Bestand.",
  "hrOverview": {
    "valueProposition": "Ein vollständiger, klickbarer Backoffice-Prototyp, um eine geplante Commerce-Plattform zu zeigen, bevor ein Backend finanziert oder gebaut wird.",
    "role": "Alleiniger Entwickler (KI-gestützt)",
    "roleScope": "Domänenmodell, Geschäftsregeln, Oberfläche mit neun Screens und ein rein lesender Demo-Build. Nur Frontend, auf synthetischen Daten. Mit einem KI-Coding-Agenten gebaut.",
    "context": "Prototyp in der Entwurfsphase für ein etabliertes malaysisches Technologieunternehmen.",
    "highlights": [
      "Eine Verfügbarkeitsformel für alle Screens, wobei der gebundene Bestand aus offenen Bestellungen abgeleitet statt gespeichert wird",
      "Deterministische synthetische Daten aus einem Generator mit festem Seed und einer fixierten Uhr, sodass die Demo an jedem Tag identisch ist",
      "Lesemodus in der Anwendung zweifach erzwungen, damit eine öffentliche Demo nicht den Anschein erwecken kann, Änderungen zu speichern",
      "Schnittstellen für Datenquelle und Vertriebskanäle vorab definiert, als Andockstelle für ein künftiges Backend",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Recharts",
    ],
  },
  "role": "Alleiniger Entwickler (KI-gestützt)",
  "period": "2026",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "confidentialNotice": "Dies ist ein Prototyp, den ich für meinen Arbeitgeber gebaut habe. Das Unternehmen, seine Vertriebskanäle und seine Zahlen werden hier nicht genannt, und jeder Datensatz im Prototyp ist synthetisch.",
  "facts": [
    {
      "label": "Screens, von Bestellungen und Bestand bis zum Sync-Status",
      "value": "9",
    },
    {
      "label": "Backend-Services: Es läuft im Browser auf synthetischen Daten",
      "value": "0",
    },
    {
      "label": "Verfügbarkeitsformel, von allen Screens genutzt",
      "value": "1",
    },
  ],
  "previewFigure": {
    "alt": "Der Bestands-Screen des Prototyps: Summen für verkaufsfähig, vorrätig, gebunden, niedriger Bestand und ausverkauft, darüber eine Artikeltabelle mit den Spalten vorrätig, gebunden, nicht verfügbar, Puffer und verfügbar sowie einem Status pro Zeile.",
    "caption": "Der Bestands-Screen der rein lesenden Demo, auf synthetischen Daten. Firmenname und Logo wurden aus der Aufnahme entfernt; sonst ist nichts verändert.",
  },
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Recharts",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Next.js 16 App Router",
        "React 19",
        "TypeScript (strict)",
        "Tailwind CSS 4",
        "Recharts",
        "Lucide-Icons",
      ],
    },
    {
      "label": "State & Daten",
      "items": [
        "React Context mit Reducer",
        "Typisiertes Domänenmodell",
        "Pseudozufalls-Datengenerator mit festem Seed",
        "Session Storage für Einstellungen und gespeicherte Ansichten",
      ],
    },
    {
      "label": "Andockstellen für ein Backend",
      "items": [
        "Datenquellen-Schnittstelle",
        "Adapter-Schnittstelle für Vertriebskanäle (simuliert)",
      ],
    },
  ],
  "highlights": [
    "Verkaufsfähig ist vorrätig minus gebunden minus nicht verfügbar minus ein Sicherheitspuffer, nie unter null, und das wird in genau einer Funktion berechnet",
    "Der gebundene Bestand wird aus offenen Bestellungen über alle Kanäle abgeleitet und kann daher nicht von den Bestellungen abweichen, die ihn verursachen",
    "Ein Bundle hat keinen eigenen Bestand: Seine Verfügbarkeit ist die kleinste ganze Zahl an Bundles, die seine Komponenten zulassen",
    "Geldbeträge werden in ganzen Sen geführt und Tagesgrenzen nutzen malaysische Zeit, damit Rundungs- und Datumsfehler nicht in Berichte gelangen",
  ],
  "workflow": [
    "Ein Betrachter öffnet die Übersicht und sieht Bestellungen, Bestandslage und Kanalstatus für den generierten Zeitraum",
    "Bestellungen lassen sich suchen, filtern und öffnen, einschließlich Angeboten, Retouren und abgebrochenen Checkouts",
    "Der Bestand zeigt für jeden Artikel vorrätig, gebunden, nicht verfügbar und verfügbar und markiert alles, was überverkauft ist",
    "Der Sync-Status zeigt für jeden simulierten Kanal Zustand, letzte Ereignisse und Warnungen",
    "Jedes Bedienelement, das Daten ändern würde, ist deaktiviert und als rein lesend gekennzeichnet",
  ],
  "sections": [
    {
      "heading": "Wofür es gedacht ist",
      "body": [
        "Mein Arbeitgeber verkauft über einen eigenen Onlineshop und mehrere Marktplätze, auf einer gehosteten Commerce-Plattform. Zur Debatte stand, ob diese Plattform schrittweise durch eine Eigenentwicklung ersetzt werden soll. Eine solche Entscheidung lässt sich anhand eines Dokuments schwer treffen, daher war der erste Schritt ein Prototyp zum Durchklicken: das Backoffice so, wie es aussehen und sich verhalten würde, mit realistischen Daten, bevor Geld in ein Backend fließt.",
        "Dieser Eintrag ist genau dieser Prototyp und nichts weiter. Die Ersatzplattform ist ein Plan. Es gibt weder Backend noch Datenbank, Authentifizierung, Zahlungs- oder Marktplatz-Integration.",
      ],
    },
    {
      "heading": "Eine Bestandszahl, an einer Stelle berechnet",
      "body": [
        "Die Regel, auf der das ganze Design ruht: Es gibt eine Bestandszahl pro Artikel, und kein Vertriebskanal besitzt sie. Verkaufsfähig ist vorrätig minus gebunden minus nicht verfügbar minus ein Sicherheitspuffer, und nie unter null. Jeder Screen ruft dafür dieselbe Funktion auf, und eine zweite Funktion stuft das Ergebnis als gesund, niedrig, reserviert oder ausverkauft ein.",
        "Der gebundene Bestand wird nicht gespeichert. Er wird aus den offenen Bestellungen aller Kanäle berechnet, wobei Bundles in ihre Komponenten aufgelöst werden. Der Status einer Bestellung entspricht einer Bestandswirkung (reserviert, abgegangen, retourniert oder keine), und eine Statusänderung erzeugt die Differenz zwischen beiden Wirkungen. Eine Zeile wird als überverkauft markiert, wenn mehr gebunden ist als physisch vorhanden, also genau die Situation, die die geplante Plattform verhindern soll.",
      ],
    },
    {
      "heading": "Demodaten, die jeden Tag gleich sind",
      "body": [
        "Eine Demo, die sich bei jedem Öffnen ändert, lässt sich schwer besprechen und unmöglich überprüfen. Die Daten stammen hier aus einem kleinen Pseudozufallsgenerator mit festem Seed und einer fixierten Uhr, sodass rund neunzig Tage an Bestellungen, ihre Kanalverteilung und ihre Wirkung auf den Bestand bei jedem Laden und auf jedem Rechner identisch sind. Offene Bestellungen reservieren nur Bestand, den der Bestands-Seed tatsächlich enthält, mit Ausnahme eines bewusst platzierten Überverkaufs, damit der Warnzustand gezeigt werden kann.",
      ],
    },
    {
      "heading": "Eine öffentliche Demo, die nicht in die Irre führen kann",
      "body": [
        "Der Demo-Build ist rein lesend, und das wird innerhalb der Anwendung zweifach erzwungen. Jede Schaltfläche, die als datenändernd gekennzeichnet ist, wird deaktiviert dargestellt, und der Store ersetzt jede solche Aktion durch ein blockiertes Ergebnis, sodass ein Bedienelement, das durch die erste Schicht rutscht, trotzdem nichts bewirkt. Ein Banner weist auf jeder Seite darauf hin. Ein Formular zu zeigen, das scheinbar speichert und stillschweigend nichts tut, wäre schlimmer gewesen, als gar keins zu zeigen.",
      ],
    },
    {
      "heading": "Wie es gebaut wurde",
      "body": [
        "Der Prototyp entstand Ende November 2026 an einem Tag, wobei ein KI-Coding-Agent den Großteil des Codes schrieb, auf Grundlage der Anforderungen und Regeln, die ich vorgegeben und geprüft habe. Er hat keine automatisierten Tests und keine CI. Ich führe ihn auf, weil das Domänenmodell und die oben beschriebenen Regeln der Teil des geplanten Systems sind, den ich unverändert übernehmen würde, und sie heute schon im Code nachzulesen sind.",
      ],
    },
  ],
  "status": [
    {
      "label": "Backoffice-Oberfläche mit neun Screens",
      "detail": "Als rein lesende Demo auf synthetischen Daten ausgerollt. Nur Frontend.",
    },
    {
      "label": "Bestands- und Bestellregeln",
      "detail": "Reine Funktionen, die von allen Screens genutzt werden. Nicht durch automatisierte Tests abgedeckt.",
    },
    {
      "label": "Synchronisierung der Vertriebskanäle",
      "detail": "Mit vorgefertigten Ergebnissen hinter einer Adapter-Schnittstelle simuliert. Kein Marktplatz ist angebunden.",
    },
    {
      "label": "Backend, Datenbank und Anmeldung",
      "detail": "Existieren nicht. Eine Datenquellen-Schnittstelle markiert, wo sie andocken würden.",
    },
  ],
  "limitations": [
    "Alles ist simuliert. Keine Bestellung, kein Produkt, kein Kunde und keine Bestandszahl ist echt.",
    "Keine automatisierten Tests und keine CI.",
    "An einem einzigen Tag gebaut; es hat nicht die Iterationen durchlaufen, die ein Produktivsystem bekommt.",
    "Mitarbeiterrollen sind nur Bezeichnungen, da es keine Authentifizierung gibt.",
    "Das Repository und die Adresse der Demo sind nur für meinen Arbeitgeber zugänglich.",
  ],
  "roadmap": [
    "Ein Backend hinter der Datenquellen-Schnittstelle, falls der schrittweise Plan genehmigt wird",
    "Echte Kanal-Adapter, beginnend mit einem Marktplatz",
  ],
  "links": [
    {
      "label": "Artikel: das Storefront-Theme lokal in der Vorschau ansehen",
    },
  ],
};
