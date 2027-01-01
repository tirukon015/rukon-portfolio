// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Infrastructure Operations Center: selbst gehostete Serverüberwachung",
  "seoDescription": "Ein selbst gehostetes Operations Center für Server, Websites und Backups: Live-Karte, To-do-Liste pro Server, Vorfälle mit Ursachen, Browser-Terminal und rollenbasierter Zugriff.",
  "fullName": "Infrastructure Operations Center: selbst gehostete Überwachung, Vorfälle und Serverbetrieb",
  "tagline": "Ein Bildschirm, um die Server, Websites und Backups des Unternehmens zu beobachten, zu sehen, was zu tun ist, und es zu tun.",
  "summary": "Ein selbst gehostetes Netzwerk- und Infrastruktur-Operations-Center, das ich im Dezember 2026 für meinen Arbeitgeber gebaut habe. Es zeigt jeden Server auf einer Live-Karte mit seinen Verbindungen und Fallback-Servern, führt eine To-do-Liste pro Server (Updates, Neustarts, fehlgeschlagene Dienste, volllaufende Festplatten, Zertifikate), eröffnet Vorfälle, die sagen, warum etwas fehlgeschlagen ist, und ermöglicht einer bedienenden Person, einen Server zu aktualisieren oder ein Terminal im Browser zu öffnen, innerhalb der Rechte, die ihre Rolle erlaubt. Eine Node.js- und React-Anwendung auf PostgreSQL, mit Prometheus, Alertmanager, Blackbox Exporter und Grafana hinter einer eigenen Anmeldung, betrieben mit Docker Compose. Am 24. Dezember 2026 als 1.0.0 veröffentlicht und beobachtet drei echte Server.",
  "hrOverview": {
    "valueProposition": "Ein selbst gehostetes Operations Center, das Server, Websites und Backups überwacht, Fehler erklärt und Bedienenden erlaubt, mit Rechten pro Server im Browser zu handeln.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Architektur, Fastify-API und Status-Engine, React-Bedienoberfläche, PostgreSQL-Schema, Prometheus- und Alertmanager-Konfiguration, Server-Agent, Docker-Compose-Deployment, Sicherheit und Dokumentation",
    "context": "Etabliertes malaysisches Technologieunternehmen, Cyberjaya. Internes Betriebswerkzeug für die Server des Unternehmens.",
    "highlights": [
      "Version 1.0.0 in zwei Tagen gebaut und veröffentlicht (23. und 24. Dezember 2026), in Produktion auf drei echten Servern",
      "Jede API- und Grafana-Anfrage durchläuft die eigene Anmeldung der Anwendung; Grafana hat kein eigenes Anmeldeformular",
      "Vorfälle halten die Belege dahinter fest: das PromQL, den Zeitpunkt der Stichprobe und die Zahlen unmittelbar vor dem Fehler",
      "67 von 67 Abnahme- und Fehlersimulationsprüfungen bestanden, darunter ein simulierter HTTP-500-Fehler, der in 28 Sekunden erkannt wurde",
      "Keine Passwörter, Schlüssel, Server oder Adressen im Repository: Ein Installer erzeugt sie auf der Maschine",
    ],
    "technologies": [
      "Node.js",
      "Fastify",
      "React",
      "Vite",
      "PostgreSQL",
      "Prometheus",
      "Alertmanager",
      "Grafana",
      "Docker Compose",
    ],
  },
  "role": "Alleiniger Entwickler",
  "roleScope": "Architektur, Fastify-API und Status-Engine, React-Bedienoberfläche, PostgreSQL-Schema, Prometheus- und Alertmanager-Konfiguration, Server-Agent, Docker-Compose-Deployment, Sicherheit und Dokumentation",
  "period": "Dezember 2026 – heute (1.0.0 veröffentlicht am 24. Dezember 2026)",
  "affiliation": "Etabliertes malaysisches Technologieunternehmen",
  "home": {
    "line": "Ein selbst gehostetes Operations Center: Live-Serverkarte, To-do-Liste pro Server, Vorfälle mit Ursachen und ein Browser-Terminal.",
    "points": [
      "Node.js, React und PostgreSQL mit Prometheus, Alertmanager und Grafana hinter einer Anmeldung",
      "To-do-Liste pro Server: Updates, Neustarts, fehlgeschlagene Dienste, Festplatten und Zertifikate",
      "Vorfälle, die festhalten, warum etwas fehlgeschlagen ist, mit den Zahlen unmittelbar davor",
      "67 von 67 Abnahmeprüfungen bestanden; 1.0.0 veröffentlicht am 24. Dezember 2026",
    ],
  },
  "tech": [
    "Node.js",
    "Fastify",
    "React",
    "Vite",
    "PostgreSQL",
    "Prometheus",
    "Alertmanager",
    "Blackbox Exporter",
    "Grafana",
    "Docker Compose",
    "Cloudflare Tunnel",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Node.js 22",
        "Fastify 5",
        "React mit Vite",
        "WebSocket-Terminal über SSH",
      ],
    },
    {
      "label": "Überwachung",
      "items": [
        "Prometheus",
        "Alertmanager",
        "Blackbox Exporter (HTTP, TCP, ICMP, DNS)",
        "node- und PostgreSQL-Exporter",
        "Grafana hinter einem Auth-Proxy",
      ],
    },
    {
      "label": "Daten",
      "items": [
        "PostgreSQL 17",
        "Bestand, Vorfälle und Audit-Log",
        "Täglich geprüfte Backups",
      ],
    },
    {
      "label": "Betrieb",
      "items": [
        "Docker Compose mit internen Netzwerken",
        "Cloudflare Tunnel, kein eingehender Port",
        "Server-Agent für Debian und Ubuntu",
      ],
    },
  ],
  "highlights": [
    "Eine Funktion, die für einen Server nicht konfiguriert ist, wird als nicht überwacht angezeigt; sie zählt nie als gesund",
    "Vorfälle öffnen sich von selbst, gruppieren sich nach Abhängigkeit und lassen sich nicht auflösen, solange die Prüfung noch fehlschlägt",
    "Die Schaltfläche Update aktualisiert einen Server oder alle, nacheinander, und startet niemals einen Server neu",
    "Neustartgründe werden gemeldet: eine Person, ein Stromausfall, Speicher, Festplatte oder Netzwerk, mit den Zahlen unmittelbar davor",
    "Zugriff pro Server: nur ansehen, Helfer, Bediener, Admin oder genau die angehakten Rechte",
  ],
  "workflow": [
    "Ein Server wird hinzugefügt und sein Agent installiert",
    "Prometheus und Probes sammeln seine Zahlen",
    "Die Status-Engine macht daraus einen Zustand mit Belegen",
    "Fehler eröffnen Vorfälle und Alarme; Arbeit erscheint auf der To-do-Liste",
    "Eine bedienende Person handelt im Browser: aktualisieren, Terminal, quittieren, auflösen",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "Das Unternehmen betreibt mehrere Server, auf denen seine Geschäftssysteme, Websites und Backups laufen. Vor diesem Projekt bedeutete herauszufinden, dass etwas nicht stimmte, dass es jemandem auffiel. Das Operations Center bringt all das auf einen Bildschirm: eine Live-Karte der Server mit ihren Verbindungen und Ausweichservern, eine To-do-Liste pro Server, Vorfälle, Leistungsdiagramme und Backup-Prüfungen, ausgelegt für eine Wandbildschirm-Anzeige von 24 bis 35 Zoll.",
        "Es wird auf einer Linux-Maschine mit Docker und dem Compose-Plugin installiert. Eine neue Installation kennt nur die Maschine, auf der sie läuft; jeder Server, jede Website, jedes Netzwerkgerät und jeder Backup-Job wird von einer Person hinzugefügt, und nichts davon sind Beispieldaten.",
      ],
      "note": "Interne Firmensoftware. Diese Seite beschreibt ihr Design und Verhalten; Hosts, Adressen, Zugangsdaten und Daten werden nicht gezeigt.",
    },
    {
      "heading": "Architektur",
      "body": [
        "Die Anwendung besteht aus einer Fastify-API mit einer Status-Engine und einer React-Bedienoberfläche. Sie speichert Bestand, Vorfälle und das Audit-Log in PostgreSQL, fragt Prometheus in PromQL nach Zahlen und schreibt die Ziele, die Prometheus und der Blackbox Exporter lesen. Alertmanager sendet Alarme über einen authentifizierten Webhook an die Anwendung zurück.",
        "Die Container liegen in internen Docker-Netzwerken ohne veröffentlichte Ports außer dem der Anwendung, der auf der Loopback-Adresse hinter einem Cloudflare Tunnel lauscht. Grafana ist nur über die Anwendung erreichbar, die die angemeldete Person weitergibt, sodass jede API- und Dashboard-Anfrage dieselbe Anmeldung durchläuft. Container-Zahlen kommen aus dem eigenen schreibgeschützten Exporter der Anwendung über einen Socket-Proxy, der nur Lesezugriffe erlaubt.",
      ],
    },
    {
      "heading": "Status, Vorfälle und die To-do-Liste",
      "body": [
        "Der Zustand eines Servers wird aus Belegen abgeleitet, und die Belege werden gezeigt: die Abfrage, der Zeitpunkt der Stichprobe und der Zustand des Ziels. Eine nicht konfigurierte Funktion wird als nicht überwacht statt als gesund angezeigt. Wenn eine Prüfung fehlschlägt, öffnet sich ein Vorfall von selbst, wird mit den Fehlern gruppiert, von denen er abhängt, und bleibt offen, solange die Prüfung fehlschlägt; eine Erholung markiert ihn als abgeschwächt, und eine Person löst ihn mit einer Grundursache auf.",
        "Die To-do-Liste pro Server wird von einem Agent gespeist, der ausstehende Updates, nötige Neustarts, fehlgeschlagene Dienste, volllaufende Festplatten und ablaufende Zertifikate meldet, jeweils mit dem Befehl, der hilft. Neustartgründe sagen, wer einen Server neu gestartet hat oder ob es ein Stromausfall, Speicher, Festplatte oder Netzwerk war, mit den Zahlen unmittelbar davor.",
      ],
    },
    {
      "heading": "Im Browser handeln",
      "body": [
        "Eine bedienende Person kann einen Server oder alle nacheinander aktualisieren; ein Update startet niemals einen Server neu. Ein Terminal im Browser öffnet Tabs und teilt sie auf mehreren Servern gleichzeitig auf. Was jede Person tun darf, wird pro Server festgelegt: nur ansehen, Helfer, Bediener, Admin oder genau die angehakten Rechte, und jede Aktion wird ins Audit-Log geschrieben.",
        "Die Anmeldung erfolgt per Passwort oder Google. Benachrichtigungen gehen per E-Mail oder Telegram, sobald konfiguriert, neben Tönen auf dem Wandbildschirm, Wartungsfenstern, die einen Server als in Wartung statt als ausgefallen zeigen, und einer API.",
      ],
    },
    {
      "heading": "Tests und Release",
      "body": [
        "Eine Abnahme- und Fehlersimulationssuite deckt Zugriffskontrolle, Onboarding, Live-Telemetrie, Vorfälle, Alarme und Wartung ab. Im abschließenden Lauf bestanden 67 von 67 Prüfungen: Ein simulierter HTTP-500-Fehler versetzte das Ziel in 28 Sekunden in den kritischen Zustand, ein gestoppter Exporter wurde erkannt, und ein Vorfall ließ sich nicht auflösen, solange seine Prüfung noch fehlschlug. Alles, was die Suite anlegt, ist als Testdaten markiert und wird am Ende entfernt.",
        "Version 1.0.0 wurde am 24. Dezember 2026 veröffentlicht. Das Repository enthält keine Passwörter, Schlüssel, Server oder Adressen: Der Installer erzeugt die Passwörter auf der Maschine und zeigt die erste Anmeldung einmal an, und Standortwerte liegen in Dateien, die Git ignoriert. Das Operations Center sichert sich jede Nacht und verifiziert jede Woche eine Wiederherstellung.",
      ],
    },
  ],
  "status": [
    {
      "label": "Operations Center 1.0.0",
      "detail": "Veröffentlicht am 24. Dezember 2026 und beobachtet drei echte Server mit installiertem Agent.",
    },
    {
      "label": "Abnahme und Fehlersimulation",
      "detail": "67 von 67 Prüfungen im abschließenden Lauf bestanden.",
    },
    {
      "label": "Geschäftssysteme und Websites",
      "detail": "Die Geschäftssysteme und Websites des Unternehmens sind noch nicht im Bestand; ihre Endpunkte wurden nicht geliefert.",
    },
    {
      "label": "E-Mail- und Telegram-Benachrichtigungen",
      "detail": "Gebaut und getestet; ausgeschaltet, bis die Mail- und Telegram-Einstellungen des Unternehmens eingegeben sind.",
    },
  ],
  "facts": [
    {
      "label": "bestandene Abnahmeprüfungen",
      "value": "67/67",
    },
    {
      "label": "überwachte echte Server",
      "value": "3",
    },
  ],
  "limitations": [
    "Interne Firmensoftware: keine öffentliche Adresse, keine Screenshots, keine Daten.",
    "Alle Probes starten vom eigenen Host des Operations Center, und es kann seinen eigenen Ausfall nicht melden; eine externe Uptime-Prüfung wird empfohlen.",
    "Eine einzelne Instanz ohne Hochverfügbarkeit; Backups bleiben auf ihrem Host, bis eine Kopie an einem anderen Ort eingerichtet ist.",
    "Server-Updates decken Debian und Ubuntu ab; SNMP-Netzwerkgeräte, Windows-Exporter und Logs sind vorbereitet, aber noch nicht in Gebrauch.",
  ],
  "confidentialNotice": "Für die eigene Infrastruktur des Unternehmens gebaut. Design, Verhalten und Testergebnisse werden beschrieben; Server, Adressen, Zugangsdaten und Daten sind ausgelassen.",
  "roadmap": [
    "Die Geschäftssysteme und Websites zum Bestand hinzufügen.",
    "E-Mail- und Telegram-Benachrichtigungen sowie eine Offsite-Backup-Kopie einschalten.",
    "SNMP-Netzwerkgeräte und Logs in Betrieb nehmen.",
  ],
  "links": [
    {
      "label": "Fallstudie zu Neks Cloud",
    },
  ],
};
