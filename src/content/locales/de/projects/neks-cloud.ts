// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Neks Cloud: selbst gehosteter persönlicher Cloud-Speicher",
  "seoDescription": "Ein funktionierender, selbst gehosteter Cloud-Speicher: fortsetzbare Uploads bis 20 GB, eigene Authentifizierung, gehärtetes Docker-Deployment, getestete Backups.",
  "fullName": "Neks Cloud: selbst gehosteter persönlicher Cloud-Speicher",
  "tagline": "Ein selbst gehosteter Cloud-Speicher mit fortsetzbaren Uploads bis 20 GB und Videowiedergabe im Browser, betrieben auf meinem eigenen Server.",
  "summary": "Ein persönlicher Cloud-Speicher, der auf meinem eigenen Heimserver läuft statt auf dem eines anderen: Ordner, fortsetzbare Uploads in Chunks, Papierkorb, Vorschauen, Suche, Kontingente pro Nutzer und ein Admin-Bereich, dazu Videowiedergabe mit Remux oder Transcode bei Bedarf. Es ist eine Next.js-16-Anwendung auf PostgreSQL 17 mit eigener Authentifizierung und ohne Speicherdienst eines Drittanbieters, ausgerollt mit Docker Compose und von außen über einen Cloudflare Tunnel erreichbar. Laut Projektprotokoll vom 1. Dezember 2026 bestehen 127 von 127 Tests gegen eine echte PostgreSQL-Datenbank. Es wurde mit einem KI-Coding-Agenten gebaut und hat derzeit einen Nutzer: mich.",
  "hrOverview": {
    "valueProposition": "Ein funktionierender, selbst gehosteter Cloud-Speicher: fortsetzbare Uploads bis 20 GB, selbst gebaute Authentifizierung, gehärtetes Docker-Deployment und Backups, die wiederhergestellt und geprüft wurden.",
    "role": "Alleiniger Entwickler (KI-gestützt)",
    "roleScope": "Anforderungen, Randbedingungen, Review und Betrieb: Next.js-16-Anwendung, PostgreSQL-Schema, Speicherschicht, Authentifizierung, Docker-Deployment, Tunnel und Backups. Mit einem KI-Coding-Agenten gebaut.",
    "context": "Unabhängiges Projekt, selbst gehostet auf meinem eigenen Server.",
    "highlights": [
      "Fortsetzbare Uploads in Chunks, die nie eine Datei im Arbeitsspeicher puffern, mit einem vom Server verwalteten Offset und einem Compare-and-Set-Update, sodass Wiederholungen und parallele Anfragen keine Datei beschädigen können",
      "Authentifizierung ohne Auth-Bibliothek: Passwörter mit Argon2id, serverseitige Sessions, CSRF-Schutz und Google-Anmeldung mit PKCE sowie eine Verknüpfungsregel, die gegen vorab gekaperte Konten schützt",
      "Gehärtetes Deployment: Container ohne Root-Rechte, schreibgeschützt und ohne jegliche Capabilities, und eine Datenbank in einem internen Netzwerk ohne veröffentlichten Port",
      "Video bei Bedarf: Direct Play, Remux oder Transcode, pro Browser gewählt, ab der ersten Sekunde spulbar",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 17",
      "Drizzle ORM",
      "Docker Compose",
      "FFmpeg",
    ],
  },
  "role": "Alleiniger Entwickler (KI-gestützt)",
  "period": "2026",
  "affiliation": "Unabhängiges Projekt",
  "facts": [
    {
      "label": "Standard-Dateigrößenlimit, hochgeladen in fortsetzbaren 8-MB-Chunks",
      "value": "20 GB",
    },
    {
      "label": "Bestandene Tests gegen eine echte PostgreSQL-Datenbank (Projektprotokoll, 1. Dezember 2026)",
      "value": "127",
    },
    {
      "label": "Außerhalb des internen Docker-Netzwerks veröffentlichte Datenbankports",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL 17",
    "Drizzle ORM",
    "Docker",
    "FFmpeg",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Next.js 16 App Router (Standalone-Ausgabe)",
        "React 19",
        "TypeScript (strict)",
        "Tailwind CSS 4",
        "Radix UI",
        "TanStack Query",
        "Zod",
      ],
    },
    {
      "label": "Daten & Speicher",
      "items": [
        "PostgreSQL 17",
        "Drizzle ORM mit SQL-Migrationen",
        "Trigramm-Suchindex",
        "Speicherung auf lokaler Festplatte hinter einer Provider-Schnittstelle",
      ],
    },
    {
      "label": "Authentifizierung",
      "items": [
        "Passwort-Hashing mit Argon2id",
        "Serverseitige Sessions",
        "CSRF-Schutz und Rate Limiting",
        "Google OpenID Connect mit PKCE",
        "SMTP-Verifizierung und Passwort-Zurücksetzung",
      ],
    },
    {
      "label": "Medien",
      "items": [
        "FFprobe und FFmpeg",
        "HLS mit hls.js",
        "Hardware-Encoding mit VAAPI und Quick Sync, verifiziert durch einen Test-Encode",
      ],
    },
    {
      "label": "Deployment & Betrieb",
      "items": [
        "Docker Compose",
        "Cloudflare Tunnel",
        "Skripte für Backup und Wiederherstellung",
        "Vitest gegen eine echte PostgreSQL-Datenbank",
      ],
    },
  ],
  "highlights": [
    "Dateien bis 20 GB werden in 8-MB-Chunks durch einen Tunnel hochgeladen, der Request-Bodies über 100 MB ablehnt, und setzen dort fort, wo sie unterbrochen wurden",
    "Kontingentprüfungen und die Auflösung doppelter Namen werden pro Nutzer mit einer Zeilensperre serialisiert, sodass sich nicht zwei gleichzeitige Uploads gemeinsam unter ein Kontingent zwängen können",
    "Dateien werden unter opaken Schlüsseln abgelegt und in einen Staging-Bereich geschrieben, geflusht und dann an ihren Platz umbenannt, sodass Umbenennen und Verschieben nie die Festplatte berühren und ein Leser nie eine halbe Datei sieht",
    "Eine Übung aus Backup, bewusstem Datenverlust und Wiederherstellung ist dokumentiert, bei der die Datei byte-identisch zurückkam",
  ],
  "workflow": [
    "Das erste Konto, das auf einem leeren Server angelegt wird, wird Administrator; danach ist die Registrierung offen oder genehmigungspflichtig, je nach Einstellung des Administrators",
    "Ein Nutzer lädt Dateien per Drag-and-drop hoch; jede Datei wird in Chunks gesendet und kann abgebrochen, wiederholt oder fortgesetzt werden",
    "Nach Abschluss berechnet der Server eine Prüfsumme, erkennt den Dateityp anhand des Inhalts und fügt die Datei dem Ordner hinzu",
    "Dateien werden im Browser in der Vorschau angezeigt: Bilder, PDF, Audio, Text, Markdown, CSV, JSON und Video",
    "Gelöschte Elemente landen im Papierkorb und können wiederhergestellt oder endgültig entfernt werden",
    "Ein Administrator verwaltet Konten, Kontingente, Speicher und ein Audit-Log der Administratoraktionen",
  ],
  "sections": [
    {
      "heading": "Warum einen Cloud-Speicher bauen",
      "body": [
        "Ich wollte meine eigenen Dateien auf meiner eigenen Hardware, von überall erreichbar, ohne Abo und ohne ein von jemand anderem gesetztes Speicherlimit. Außerdem wollte ich ein Projekt, bei dem die unspektakulären Teile des Softwarebetriebs meine Verantwortung waren: Authentifizierung, Speicherung, Deployment, Backup und Wiederherstellung.",
        "Neks Cloud ist das Ergebnis. Es läuft heute auf einem einzelnen Heimserver. Die Speicherung liegt hinter einer kleinen Provider-Schnittstelle, sodass sie später auf einen dedizierten Speicherrechner oder einen S3-kompatiblen Dienst umziehen könnte; vorhanden ist nur der Provider für die lokale Festplatte.",
      ],
    },
    {
      "heading": "Uploads, die eine schlechte Verbindung überstehen",
      "body": [
        "Der Server ist über einen Cloudflare Tunnel erreichbar, der jeden Request-Body über 100 MB ablehnt, daher müssen große Dateien in Teilen ankommen. Uploads werden in 8-MB-Chunks aufgeteilt und direkt auf die Festplatte gestreamt. Der Server führt pro Upload eine einzige Zahl, die sicher empfangenen Bytes, und akzeptiert einen Chunk nur genau an diesem Offset. Eine verlorene Antwort, eine Wiederholung oder eine doppelte Anfrage kann deshalb dieselben Bytes nicht zweimal schreiben.",
        "Wenn der letzte Chunk eintrifft, berechnet der Server eine SHA-256-Prüfsumme, erkennt den Dateityp an den ersten Bytes, statt dem Dateinamen zu vertrauen, und legt den Dateidatensatz in derselben Transaktion an, die die Upload-Session entfernt. Schlägt diese Transaktion fehl, wird das gespeicherte Objekt gelöscht, damit nichts verwaist. Das vollständige Design ist in [fortsetzbare Uploads mit Offset-Prüfung](/blog/resumable-chunked-uploads-offset-check-compare-and-set) beschrieben.",
      ],
    },
    {
      "heading": "Authentifizierung ohne Bibliothek",
      "body": [
        "Passwörter werden mit Argon2id gehasht, und Sessions werden auf dem Server gespeichert, sodass Abmelden oder Deaktivieren eines Kontos sofort wirkt. Session-Cookies sind HttpOnly, Secure und SameSite, und zustandsändernde Anfragen durchlaufen eine CSRF-Prüfung. Die Rolle eines Administrators wird bei jeder Anfrage aus der Datenbank gelesen.",
        "Die Google-Anmeldung nutzt den OpenID-Connect-Code-Flow mit PKCE, einem signierten State-Wert und einer Nonce. Ein bestehendes lokales Konto wird nur dann automatisch mit einer Google-Identität verknüpft, wenn die lokale E-Mail-Adresse verifiziert ist und Google für diese Adresse maßgeblich ist (eine Gmail-Adresse oder eine passende Workspace-Domain). Andernfalls meldet sich der Nutzer mit seinem Passwort an und verbindet Google in den Einstellungen. Diese Regel soll verhindern, dass jemand eine Adresse registriert, die ihm nicht gehört, und darauf wartet, dass sich der echte Inhaber mit Google anmeldet.",
      ],
      "note": "Die Google-Anmeldung ist eingeschaltet: Die Live-Anmeldeseite bietet sie mit Stand 3. Dezember 2026 an. Ihre automatisierten Tests laufen gegen einen simulierten Provider, und ich kann keine dokumentierte End-to-End-Verifizierung gegen Google vorweisen. E-Mail-Verifizierung und Passwort-Zurücksetzung sind umgesetzt, waren beim letzten Projektprotokoll aber nicht auf dem Server konfiguriert.",
      "figures": [
        {
          "alt": "Die Anmeldeseite von Neks Cloud: das Logo über einer Karte mit Feldern für E-Mail und Passwort, einem Link für vergessene Passwörter, einer Schaltfläche Sign in und einer Schaltfläche Continue with Google.",
          "caption": "Die Live-Anmeldeseite, aufgenommen am 3. Dezember 2026. Die Bildschirme hinter der Anmeldung enthalten meine eigenen Dateien und werden nicht gezeigt.",
        },
      ],
    },
    {
      "heading": "Videos abspielen, die der Browser nicht dekodieren kann",
      "body": [
        "Videos öffnen sich in einer separaten Player-Bibliothek, die Neks Cloud als gebaute Pakete einbindet. Für jede Datei entscheidet der Server, ob er sie unverändert ausliefert, nur den Container ändert oder sie nach H.264 neu kodiert, je nachdem, was der Browser abspielen zu können meldet.",
        "Ein Transcode ist von Anfang an spulbar: Der Server veröffentlicht sofort eine vollständige Playlist aus Sechs-Sekunden-Segmenten und kodiert jedes Segment, wenn es zum ersten Mal angefordert wird; nach einem Sprung startet er den Encoder an der Position des Zuschauers neu. Hardware-Encoding wird nur genutzt, wenn beim Start ein einsekündiger Test-Encode auf dem Rechner gelingt. Dieses Design ist in [spulbares Transcoding bei Bedarf](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid) beschrieben.",
      ],
    },
    {
      "heading": "Deployment und Wiederherstellung",
      "body": [
        "Der Stack besteht aus zwei Containern. Die Anwendung läuft als Nicht-Root-Benutzer auf einem schreibgeschützten Dateisystem, wobei sämtliche Linux-Capabilities entzogen sind. PostgreSQL liegt in einem internen Docker-Netzwerk ohne zum Host veröffentlichten Port. Datenbankmigrationen laufen beim Start unter einem Advisory Lock, und ein Health-Endpunkt meldet den Zustand von Datenbank und Speicher.",
        "Skripte sichern Datenbank, Dateien und Konfiguration und stellen sie wieder her. Das Projektprotokoll beschreibt eine Übung, bei der eine Datei gesichert, endgültig gelöscht und wiederhergestellt wurde und byte-identisch zurückkam, während die Konsistenzprüfung des Speichers nichts Fehlendes meldete.",
      ],
    },
    {
      "heading": "Wie es gebaut wurde",
      "body": [
        "Neks Cloud entstand Ende November 2026 innerhalb weniger Tage, wobei ein KI-Coding-Agent den Großteil des Codes schrieb. Mein Anteil waren Anforderungen und Randbedingungen, das Review des Ergebnisses sowie Installation und Betrieb auf meinem eigenen Server. Ich sage das hier, weil die Historie des Repositorys dasselbe zeigt und weil das auf dieser Seite beschriebene Engineering im Code steckt, egal wer ihn getippt hat.",
      ],
    },
  ],
  "status": [
    {
      "label": "Speicher: Ordner, Uploads, Vorschauen, Papierkorb, Suche",
      "detail": "Läuft seit dem 1. Dezember 2026 auf meinem eigenen Server hinter einem Cloudflare Tunnel, mit einem Konto.",
    },
    {
      "label": "Administration: Rollen, Registrierungsmodi, Kontingente, Audit-Log",
      "detail": "Teil der laufenden Anwendung. Es existiert nur ein Konto, daher ist das Verhalten mit mehreren Nutzern durch Tests belegt, nicht durch Nutzung.",
    },
    {
      "label": "Videowiedergabe mit Remux und Transcode bei Bedarf",
      "detail": "Im ausgerollten Image enthalten. Der Player hat Version 0.1.0, und Neks Cloud ist sein einziger Nutzer.",
    },
    {
      "label": "Google-Anmeldung",
      "detail": "Wird mit Stand 3. Dezember 2026 auf der Live-Anmeldeseite angeboten. Automatisierte Tests nutzen einen simulierten Provider; keine dokumentierte End-to-End-Verifizierung gegen Google.",
    },
    {
      "label": "E-Mail-Verifizierung und Passwort-Zurücksetzung",
      "detail": "Umgesetzt und während der Entwicklung gegen einen echten SMTP-Server geprüft. Laut Projektprotokoll vom 1. Dezember 2026 auf dem Live-Server nicht konfiguriert.",
    },
    {
      "label": "S3-kompatibler oder entfernter Speicher-Provider",
      "detail": "Die Provider-Schnittstelle existiert; umgesetzt ist nur die lokale Festplatte.",
    },
  ],
  "limitations": [
    "Ein Nutzer. Nichts davon wurde von einer zweiten echten Person genutzt.",
    "Keine Freigaben oder öffentlichen Links, keine Zwei-Faktor-Authentifizierung, kein Ordner-Upload und kein Ordner-Download als ZIP.",
    "Rate Limiting und Upload-Schutz liegen im Arbeitsspeicher, daher wird nur eine einzelne Anwendungsinstanz unterstützt.",
    "Keine CI. Lint, Typprüfung und Tests werden von Hand ausgeführt; die Zahl 127 von 127 stammt aus dem projekteigenen Protokoll vom 1. Dezember 2026, und die Suite ist seitdem gewachsen.",
    "Der Papierkorb hat keine automatische Aufbewahrungsfrist, und Sessions gelten fest 30 Tage.",
    "Das Repository ist privat.",
  ],
  "roadmap": [
    "Eine End-to-End-Verifizierung von Google-Anmeldung und E-Mail auf dem Live-Server dokumentieren",
    "Freigabelinks",
    "Ein Speicher-Provider für einen dedizierten Speicherserver",
  ],
  "links": [
    {
      "label": "Artikel: fortsetzbare Uploads",
    },
    {
      "label": "Artikel: spulbares Video-Transcoding",
    },
    {
      "label": "Fallstudie zum Infrastructure Operations Center",
    },
  ],
};
