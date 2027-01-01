// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Was eine Rolle in IT-Systemen tatsächlich umfasst",
  "description": "Ein bodenständiger Blick darauf, was Arbeit an IT-Systemen im Alltag umfasst, jenseits der engen Vorstellung, Computer zu reparieren.",
  "tags": [
    "IT-Systeme",
    "IT-Support",
  ],
  "sections": [
    {
      "heading": "Was umfasst eine Rolle in IT-Systemen tatsächlich?",
      "body": [
        "Eine Rolle in IT-Systemen ist für die Technologie verantwortlich, auf der ein Unternehmen als Ganzes läuft: Hardware-Support, Fehlerbehebung bei Software, Systemkonfiguration und zunehmend der Bau oder die Pflege interner Werkzeuge, von denen das Unternehmen abhängt. Die Aufgabe ist, dafür zu sorgen, dass diese Teile zusammen funktionieren, nicht nur einen davon zu verantworten.",
      ],
    },
    {
      "heading": "Warum erstreckt sich eine Rolle in IT-Systemen über Hardware, Software und Betrieb?",
      "body": [
        "In den meisten Beschreibungen wird die Rolle auf \"repariert Computer\" verkürzt, und das verfehlt das meiste, was sie tatsächlich ist: zu verstehen, wie Systeme, Hardware, Software und Daten eines Unternehmens zusammenpassen, und dieses Gesamtbild am Laufen zu halten.",
      ],
    },
    {
      "heading": "Wie das in meiner Arbeit aussieht",
      "body": [
        "Meine eigene Arbeit umfasst Fehlerbehebung und Installation von Hardware, Wartung von Websites und Systemen sowie Konzeption und Bau von RPOMS, dem Betriebsmanagementsystem, von dem eine Produktionslinie abhängt. Das sind keine getrennten Jobs, sondern eine Rolle, die den gesamten Stack der IT-Bedürfnisse eines Unternehmens abdeckt.",
        "Neben RPOMS gehören zur Rolle das Laptop QC & SMBIOS Tool, ein portables .NET-Framework-Hilfsprogramm für Techniker in der Aufbereitung, und die Integration des Etikettendrucks in ein Inventarsystem, das ein anderer Entwickler gebaut hat.",
      ],
    },
    {
      "heading": "Was umfasst Arbeit an IT-Systemen, Ebene für Ebene?",
      "body": [
        "Arbeit an IT-Systemen umfasst sechs Ebenen, von den Geräten, die Menschen benutzen, bis zu den Produktionssystemen, von denen ein Unternehmen abhängt. Die Tabelle listet sie mit einem Beispiel aus meiner eigenen Arbeit auf.",
        {
          "head": [
            "Ebene",
            "Worin die Arbeit besteht",
            "Beispiel aus meiner eigenen Rolle",
          ],
          "rows": [
            [
              "Geräte und Nutzer",
              "Fehlerbehebung, Installation, jemanden wieder arbeitsfähig machen",
              "Fehlerbehebung und Installation von Hardware",
            ],
            [
              "Websites und bestehende Systeme",
              "Das, was bereits läuft, korrekt und aktuell halten",
              "Wartung von Websites und Systemen",
            ],
            [
              "Operative Tabellen",
              "Formeln, Validierung und Dokumentation in den Tabellen, auf die sich ein Team verlässt",
              "Ein Excel-Lager-Tracker mit dynamischen Formeln und protokollierten Statusänderungen",
            ],
            [
              "Kleine maßgeschneiderte Werkzeuge",
              "Hilfsprogramme, die eine wiederholte manuelle Prüfung überflüssig machen",
              "Ein portables .NET-Framework-Hilfsprogramm für Techniker in der Aufbereitung",
            ],
            [
              "Integrationen",
              "Systeme verbinden, die von verschiedenen Menschen gebaut wurden",
              "Etikettendruck, ergänzt in einem Inventarsystem, das ein anderer Entwickler gebaut hat",
            ],
            [
              "Produktionssysteme",
              "Das System entwerfen, bauen und betreiben, von dem eine Linie abhängt",
              "RPOMS, die Plattform, auf der eine Linie zur Aufbereitung von Routern läuft",
            ],
          ],
        },
        "Die Tabellenebene wird leicht abgetan und trägt oft das Geschäft. Sie mit derselben Disziplin wie Code zu behandeln ist das Thema von [Eine operative Tabelle versionieren wie Software](/blog/versioning-an-operational-spreadsheet-like-software).",
      ],
    },
    {
      "heading": "Ist eine Rolle in IT-Systemen dasselbe wie IT-Support oder Softwareentwicklung?",
      "body": [
        "Sie überschneidet sich mit beiden und ist keines von beiden. IT-Support stellt für eine Person einen funktionierenden Zustand wieder her. Softwareentwicklung baut ein Produkt nach einer Spezifikation. Arbeit an IT-Systemen liegt quer dazu: Sie entscheidet, welche Probleme ein Werkzeug verdienen, baut oder integriert dieses Werkzeug und hält es dann am Laufen.",
        "Diese Spannweite ist nützlich, weil die Probleme zusammenhängen. Ein Hardware-Audit kann ein Datenproblem aufdecken, etwa als generierte Lagerpräfixe doppelte Aufbereitungen desselben Geräts verbargen, beschrieben in [Warum die Hardware-Identität zählt](/blog/hardware-identity-vs-generated-stock-prefixes-refurbishment). Jemand, der nur eine Ebene sieht, hätte das nicht gefunden.",
      ],
    },
    {
      "heading": "Was fügt die Verantwortung für ein Produktionssystem der Rolle hinzu?",
      "body": [
        "Verantwortung nach dem Release. Sobald eine Linie von der Software abhängt, gehören Deployments, eine Staging-Umgebung, Backups, die tatsächlich wiederhergestellt und nicht nur erstellt wurden, und Vorfallberichte zur Rolle. Diese Themen behandelt [Warum Systemwartung nach dem Deployment wichtig ist](/blog/why-system-maintenance-matters-after-deployment).",
      ],
    },
    {
      "heading": "Was sollte jemand erwarten, der in die Arbeit an IT-Systemen einsteigt?",
      "body": [
        "Hardware- und Softwareprobleme hängen oft zusammen. Eines davon gut zu diagnostizieren heißt meist, beide zu verstehen.",
        "Interne Werkzeuge zu bauen ist ebenfalls Arbeit an IT-Systemen, keine von Support und Wartung getrennte Kategorie.",
        "Dokumentation und klare Kommunikation zählen so viel wie die technische Lösung, denn an den meisten Problemen ist jemand beteiligt, der nicht technisch versiert ist.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Arbeit an IT-Systemen ist breiter und konstruktiver, als ihr Ruf vermuten lässt. Es geht genauso ums Bauen und Pflegen wie ums Reparieren.",
      ],
    },
  ],
  "related": [
    {
      "label": "Meine Erfahrung bei einem etablierten malaysischen Technologieunternehmen",
    },
  ],
};
