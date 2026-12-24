// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Inspection Hub: Laptop-Prüfhistorie & Hardware-API",
  "seoDescription": "Ein ASP.NET-Core- und PostgreSQL-Server für Laptop-Prüfungen: Hardware-Historie, Änderungserkennung, Remote-Scans und eine API, die ITMS liest. In Produktion.",
  "fullName": "Inspection Hub: zentrale Prüfprotokolle, Hardware-Historie und Integrations-API für aufbereitete Laptops",
  "tagline": "Der Server, auf dem jede Laptop-Prüfung landet, jede Hardware-Änderung bemerkt wird und andere Systeme fragen, was ein Laptop wirklich enthält.",
  "summary": "Der zentrale Server meiner Laptop-Prüfplattform. Das portable BBTech Laptop Tool prüft Laptops von registrierten USB-Sticks; der Inspection Hub empfängt, was es findet, bewahrt jeden Hardware-Scan auf, vergleicht jeden mit dem vorherigen und listet die Änderungen zur Prüfung durch eine Person auf. Hier wird die Plattform administriert (USB-Sticks, Mitarbeitende, Abteilungen, Checklisten, Testdefinitionen, Updates und Audit), und er beantwortet ITMS-Anfragen über eine Lese-API für Hardware-Historie, Remote-Scan-Anfragen und Kundenrücksendungsnachweise. ASP.NET Core 8 mit PostgreSQL auf einem selbst gehosteten Ubuntu-Server, seit dem 5. Dezember 2026 in Produktion.",
  "hrOverview": {
    "valueProposition": "Ein Produktionsserver für Laptop-Prüfungen: Er bewahrt jeden Hardware-Scan auf, erkennt Teilewechsel zur Prüfung und gibt ITMS eine Lese-API für Hardware-Historie und Rücksendungen.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Architektur, ASP.NET-Core-API, PostgreSQL-Schema und Migrationen, Administrationsoberfläche, Deployment auf einem selbst gehosteten Ubuntu-Server, ITMS-Integrations-API",
    "context": "Etabliertes malaysisches Technologieunternehmen, Cyberjaya. Serverseite des BBTech Laptop Tool, im eigenen Teil desselben Repositorys.",
    "highlights": [
      "Den Hub am 5. Dezember 2026 hinter einem Cloudflare Tunnel und nginx in Produktion gebracht, betrieben als eigener gehärteter systemd-Dienst",
      "Speichert jeden Hardware-Schnappschuss unverändert und listet ersetzte, hinzugefügte, entfernte und verschlissene Teile zur Prüfung durch eine Person auf",
      "Lese-API für ITMS: Laptops nach Seriennummer oder Teilseriennummer, Scans, Änderungen, Online-Status, Scan-Anfragen und Rücksendungen",
      "Nächtliche Backups mit Prüfsumme sowie eine getestete, prüfsummenverifizierte Wiederherstellung",
      "Rollenbasierten Zugriff, Help & Support mit E-Mail-Benachrichtigung und vollständige Test-Rückverfolgbarkeit in den Releases 2.11.0 bis 2.18.2 ergänzt",
      "385 automatisierte Hub-Tests laufen bei jeder Änderung (Release 2.18.2, 23. Dezember 2026)",
    ],
    "technologies": [
      "C#",
      "ASP.NET Core 8",
      "PostgreSQL",
      "nginx",
      "Cloudflare Tunnel",
      "systemd",
      "xUnit",
    ],
  },
  "role": "Alleiniger Entwickler",
  "roleScope": "Architektur, ASP.NET-Core-API, PostgreSQL-Schema und Migrationen, Administrationsoberfläche, Deployment auf einem selbst gehosteten Ubuntu-Server, ITMS-Integrations-API",
  "period": "Dezember 2026 – heute (seit 5. Dezember 2026 in Produktion)",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "home": {
    "line": "Der Server hinter der Laptop-Plattform: Prüfprotokolle, Hardware-Änderungserkennung und eine API, die ITMS liest.",
    "points": [
      "ASP.NET Core 8 und PostgreSQL auf einem selbst gehosteten Ubuntu-Server, seit dem 5. Dezember 2026 in Produktion",
      "Bewahrt jeden Hardware-Scan auf und markiert ersetzte, hinzugefügte oder verschlissene Teile zur Prüfung",
      "Remote-Scan-Anfragen und Kundenrücksendungsnachweise für ITMS",
      "385 automatisierte Hub-Tests bei jeder Änderung",
    ],
  },
  "ecosystem": {
    "label": "Verbundene Systeme",
    "systems": [
      {
        "relation": "Sendet Prüfungen von registrierten USB-Sticks",
        "summary": "Die portable Windows-Anwendung, die die Hardware jedes Laptops ausliest und ihre Prüfprotokolle vor dem Synchronisieren hierher auf dem USB-Stick versiegelt.",
      },
      {
        "relation": "Liest Hardware-Historie und öffnet Rücksendungen",
        "summary": "Die Bestandsplattform zeigt die Hardware-Historie eines Laptops auf seiner Geräteseite an, fordert Scans an und öffnet Kundenrücksendungen über die API des Hub.",
      },
    ],
  },
  "tech": [
    "C#",
    "ASP.NET Core 8",
    "PostgreSQL",
    "nginx",
    "Cloudflare Tunnel",
    "systemd",
    "xUnit",
  ],
  "techGroups": [
    {
      "label": "Server",
      "items": [
        "C#",
        "ASP.NET Core 8",
        "Eingebettete, additive Datenbankmigrationen",
        "Self-contained linux-x64-Build",
      ],
    },
    {
      "label": "Daten",
      "items": [
        "PostgreSQL",
        "Append-only Hardware-Schnappschüsse",
        "Audit-Verlauf",
      ],
    },
    {
      "label": "Betrieb",
      "items": [
        "Ubuntu",
        "systemd",
        "nginx",
        "Cloudflare Tunnel",
        "Nächtliche Backups mit Prüfsumme",
      ],
    },
    {
      "label": "Integration",
      "items": [
        "Zugangsdaten pro USB-Stick für die Desktop-App",
        "Lese-API für ITMS",
        "Scan-Anfragen und Rücksendungen",
      ],
    },
  ],
  "highlights": [
    "Ein Hardware-Schnappschuss wird niemals geändert oder gelöscht; jeder neue Scan wird mit dem letzten verglichen und die Unterschiede zur Prüfung aufgelistet",
    "Ein Unterschied gilt als Beweis, nicht als Schlussfolgerung: Ein nicht lesbares Teil wird als nicht lesbar protokolliert, niemals als fehlend",
    "Ein Laptop wird an seiner Seriennummer erkannt, sonst an seiner System-UUID, sonst an seiner Mainboard-Seriennummer, niemals allein an einer MAC-Adresse",
    "Das Einzige, was ein anderes System von einem Laptop anfordern kann, ist ein Hardware-Scan; es gibt keine Möglichkeit, dort einen Befehl auszuführen",
    "Der Hub bewahrt drei Referenznummern pro Laptop auf (Asset, Verkauf, Garantie) und keine Kundendaten",
  ],
  "workflow": [
    "Laptop Tool prüft einen Laptop von einem registrierten USB-Stick",
    "Versiegelte Prüfung wird zum Hub synchronisiert",
    "Hub vergleicht den Scan mit dem vorherigen",
    "Änderungen werden zur Prüfung durch eine Person aufgelistet",
    "ITMS liest die Historie, fordert Scans an und öffnet Rücksendungen",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "Aufbereitete Laptops ändern sich zwischen Besuchen: Eine Festplatte wird getauscht, Speicher ergänzt, ein Akku verschleißt. Der Inspection Hub ist der Ort, an dem jede Prüfung eines Laptops aufbewahrt wird, sodass diese Änderungen sichtbar sind, statt von einem Kunden entdeckt zu werden.",
        "Er ist die Serverseite meines BBTech Laptop Tool. Die Desktop-Anwendung läuft von einem registrierten USB-Stick und verbindet sich nie direkt mit der Datenbank oder mit ITMS; sie synchronisiert ihre versiegelten Prüfprotokolle zum Hub, und der Hub ist der einzige Ort, an dem die Plattform administriert wird: USB-Sticks und ihre Aktivierung, Mitarbeitende und Abteilungen, Checklisten und Testdefinitionen, WLAN- und Remote-Konfiguration, Updates, Audit-Verlauf und Systemzustand.",
      ],
      "note": "Der Hub ist interne Firmensoftware. Diese Seite beschreibt sein Design und Verhalten; Adressen, Zugangsdaten und Daten werden nicht gezeigt.",
    },
    {
      "heading": "Hardware-Historie",
      "body": [
        "Jede Prüfung speichert einen Schnappschuss der Hardware des Laptops. Ein Schnappschuss wird niemals geändert oder gelöscht. Der Hub vergleicht jeden neuen mit dem vorherigen und listet auf, was sich unterscheidet: ein ersetztes, hinzugefügtes oder entferntes Teil, ein um zehn Punkte oder mehr gesunkener Akkuzustand oder Laufwerkswert, ein Wert, der diesmal nicht gelesen werden konnte, oder eine BIOS-Änderung, die die Sicherheit aller anderen Angaben senkt.",
        "Ein Unterschied ist ein Beweis, keine Schlussfolgerung. Er sagt nicht, wer ein Teil getauscht hat, und entscheidet keinen Garantiefall. Ein Wert, den der Laptop nicht meldet, wird mit dem Grund gespeichert und niemals als Fehler angezeigt, denn viele Akkus melden keine Seriennummer und keinen Ladezyklus.",
      ],
    },
    {
      "heading": "Remote-Scans und Rücksendungen",
      "body": [
        "Mitarbeitende können einen frischen Hardware-Scan für einen bestimmten Laptop anfordern. Die Anfrage wartet bis zu sieben Tage, bis das Laptop Tool auf diesem Laptop mit einem registrierten USB-Stick geöffnet und online ist, und die Person am Laptop wird benachrichtigt. Ein Hardware-Scan ist das Einzige, was angefordert werden kann; es gibt keine Möglichkeit, auf einem Laptop einen Befehl auszuführen.",
        "Bei einer Kundenrücksendung bewahrt der Hub die Hardware-Nachweise und Befunde auf. Die Rücksendung oder der Anspruch selbst mit Kunde, Verkauf und Preis bleibt in ITMS.",
      ],
    },
    {
      "heading": "Die API für ITMS",
      "body": [
        "ITMS liest über eine schlüsselgeschützte API vom Hub: Laptops gefunden nach Seriennummer, Asset-Nummer, Modell oder Teilseriennummer, die Referenzen und den neuesten Scan eines Laptops, seinen Online-Status, jeden Scan und jede Änderung sowie die von ihm geöffneten Scan-Anfragen und Rücksendungen. Die Zuständigkeitsgrenze ist ausdrücklich: Hardware, Scans, Prüfungen und Testergebnisse gehören dem Hub; Bestand, Verkauf, Kunde, Preis und die Garantieentscheidung gehören ITMS.",
        "Der Hub bewahrt pro Laptop nur drei Referenznummern auf, die Asset-, Verkaufs- und Garantienummer, und keine Kundendaten.",
      ],
    },
    {
      "heading": "Betrieb",
      "body": [
        "Der Hub läuft auf einem selbst gehosteten Ubuntu-Server als eigenes Konto und gehärteter systemd-Dienst und lauscht nur auf einem Loopback-Port hinter nginx und einem Cloudflare Tunnel, der TLS bereitstellt. Er wird als self-contained Build ausgeliefert, sodass der Server keine .NET-Runtime benötigt, und seine Datenbankmigrationen sind eingebettet, additiv und werden beim Start angewendet.",
        "Backups laufen nächtlich: ein Datenbank-Dump und der Release-Speicher, jeweils mit einer SHA-256-Prüfsumme, mit Aufbewahrung von vierzehn. Wiederherstellungen werden prüfsummenverifiziert in eine leere Datenbank ausgeführt. Jedes Release hat seinen eigenen Deployment-Datensatz und eigene Release Notes; der Live-Hub läuft auf Release 2.18.2 vom 23. Dezember 2026, und jedes Update wird geprüft, indem jede vorhandene Tabelle vorher und nachher verglichen wird.",
      ],
    },
    {
      "heading": "Von 2.11.0 bis 2.18.2",
      "body": [
        "Zwischen dem 20. und 23. Dezember 2026 ging der Hub von 2.10.0 auf 2.18.2. Jeder Versuch jedes Tests erreicht jetzt den Hub, nicht nur das letzte Ergebnis in einer versiegelten Prüfung: wer ihn ausgeführt hat und wann, Reparaturnotizen, die ausgewählten Tests und die Entscheidungen. Zusammen mit Schnappschüssen dessen, was ITMS meldet, ergibt das für jeden Laptop eine vollständige Historie und für jede Person einen Tätigkeitsnachweis. Die Administrationsseite erhielt USB-Bearbeitung und Massenaktionen, Schutz gegen doppelte Registrierungen, Lebenszyklus-Zählungen und einen Übermittlungsverlauf mit Wiederholung.",
        "Der Zugriff wurde rollenbasiert: Ein Super Admin entscheidet pro Rolle, ob sie den Hub öffnen, Änderungen vornehmen oder das Laptop Tool herunterladen darf, der Server prüft es auf jeder Seite und in jedem Formular, und jede Änderung wird im Tätigkeitsverlauf festgehalten. Downloads des Laptop Tool liegen jetzt hinter der Anmeldung und werden protokolliert. Ein Help-&-Support-Bereich ermöglicht allen, die sich anmelden können, ein Problem mit bis zu fünf Bildern zu melden, zu verfolgen und erneut zu öffnen, während die Personen, die Meldungen bearbeiten, antworten, zuweisen, priorisieren und per E-Mail benachrichtigt werden. Mitarbeitende können endgültig gelöscht werden, ohne dass ihre früheren Prüfungen oder der Audit-Verlauf verloren gehen.",
      ],
      "note": "Die E-Mail-Zustellung an ein echtes Postfach wurde noch nicht erprobt, da der Live-Hub keine SMTP-Einstellungen hat.",
    },
  ],
  "status": [
    {
      "label": "Inspection-Hub-Server",
      "detail": "Seit dem 5. Dezember 2026 in Produktion; live auf Release 2.18.2 (23. Dezember 2026), wie in seinen Release Notes festgehalten.",
    },
    {
      "label": "Hardware-Historie und Änderungserkennung",
      "detail": "Veröffentlicht in 2.3.0 (13. Dezember 2026), zusammen mit Remote-Scan-Anfragen und Rücksendungen.",
    },
    {
      "label": "ITMS liest den Hub",
      "detail": "Die API des Hub ist live; die ITMS-Seite ist auf ihrem Entwicklungsbranch gebaut und noch nicht veröffentlicht.",
    },
    {
      "label": "Automatisierte Tests",
      "detail": "385 Hub-Tests laufen bei jeder Änderung, wie in den Release Notes von 2.18.2 festgehalten.",
    },
    {
      "label": "Rollenbasierter Zugriff und Help & Support",
      "detail": "Veröffentlicht in 2.17.0 und 2.18.0 bis 2.18.2 (22. und 23. Dezember 2026). E-Mail-Benachrichtigung funktioniert über die SMTP-Einstellungen des Hub, die der Live-Hub noch nicht hat.",
    },
  ],
  "facts": [
    {
      "label": "automatisierte Hub-Tests",
      "value": "385",
    },
    {
      "label": "in Produktion seit",
      "value": "5. Dezember 2026",
    },
  ],
  "limitations": [
    "Interne Firmensoftware: keine öffentliche Adresse, keine Screenshots, keine Daten.",
    "Die Abnahme an echten Laptops und USB-Sticks und eine echte Übermittlung an ITMS stehen noch aus.",
  ],
  "confidentialNotice": "Für den Aufbereitungsbetrieb des Technologieunternehmens gebaut. Design, Verhalten und Deployment-Ansatz werden beschrieben; Hosts, Zugangsdaten, Mitarbeitende und Daten sind ausgelassen.",
  "roadmap": [
    "ITMS in Produktion an den Hub anbinden.",
    "Die Abnahme an echten Laptops und USB-Sticks abschließen.",
  ],
  "links": [
    {
      "label": "Fallstudie zum BBTech Laptop Tool",
    },
    {
      "label": "Fallstudie zu ITMS",
    },
  ],
};
