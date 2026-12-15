// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS AI: Kosmetische Router-Prüfung per Vision-Modell",
  "fullName": "RPOMS AI: kosmetische Router-Prüfung, bei der die KI beobachtet und Regeln entscheiden",
  "tagline": "Eine Fotoprüfung, bei der ein Vision-Modell den Schaden beschreibt und eine deterministische Regel-Engine entscheidet.",
  "summary": "Ein KI-gestütztes System zur Sichtprüfung aufbereiteter Router, gebaut für dasselbe National Device Circularity Programme wie RPOMS, aber vollständig davon getrennt. Ein Foto des Router-Gehäuses durchläuft ein Qualitäts-Gate, ein selbst gehostetes Vision-Modell (Qwen2.5-VL 7B auf Ollama) meldet nur, was es sieht, und eine versionierte, deterministische Regel-Engine wendet die schriftlichen kosmetischen Kriterien des Programms an und antwortet mit Acceptable, Not acceptable oder Unclear. Ein Qualifikations-Gate verhindert jedes Urteil, das das Modell am Referenzsatz nicht bewiesen hat. Next.js 16 und PostgreSQL auf Supabase, 247 automatisierte Tests. Der öffentliche Checker ist deployt; in Produktion ist noch kein Modell aktiv, und an echten Fotos von der Linie wurde er noch nicht eingesetzt.",
  "hrOverview": {
    "valueProposition": "Macht aus fotobasierten kosmetischen Kriterien eines Kunden eine nachvollziehbare Prüfentscheidung, mit einer KI, die beobachtet und nie entscheidet.",
    "role": "Alleinentwickler",
    "roleScope": "Architektur, Vision-Pipeline, Regel-Engine, Evaluation, selbst gehostete Inferenz & Deployment",
    "context": "Enterprise Device Circularity Programme (Cyberjaya, Malaysien)",
    "highlights": [
      "Die Ausgabe des Vision-Modells hat kein Urteilsfeld: Es meldet Art, Anzahl, Ausmaß und Sichtbarkeit, und eine reine, versionierte Regel-Engine entscheidet",
      "Qualifikations-Gate: Ein Modell darf nur die Urteile abgeben, die es an den dreizehn Referenzfotos bewiesen hat, alles andere ist Unclear",
      "Das Qualitäts-Gate lehnt unscharfe, dunkle, überbelichtete, spiegelnde oder schlecht ausgerichtete Fotos ab, bevor ein Modell aufgerufen wird",
      "Kostenlose, selbst gehostete Inferenz: Ollama hinter einem Gateway mit Token-Prüfung und einem Tunnel, erreicht aus einem Vercel-Deployment",
      "Ehrlich evaluiert: Mit Gate 2 richtige und 0 falsche Urteile an den Referenzen, die übrigen 11 bleiben Unclear",
      "247 automatisierte Tests mit Vitest und In-Process-PostgreSQL (PGlite)",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Ollama",
      "Qwen2.5-VL",
      "Zod",
      "Vitest",
    ],
  },
  "role": "Alleinentwickler",
  "roleScope": "Architektur, Vision-Pipeline, Regel-Engine, Evaluation, selbst gehostete Inferenz & Deployment",
  "period": "September 2026 (deployt; Modell noch nicht aktiv)",
  "affiliation": "Programm „Enterprise Systems & Refurbishment“",
  "facts": [
    {
      "label": "automatisierte Tests",
      "value": "247",
    },
    {
      "label": "falsche Urteile mit Gate, 13 Referenzen",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL / Supabase",
    "Ollama",
    "Qwen2.5-VL 7B",
    "Zod",
    "Vitest + PGlite",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zod",
      ],
    },
    {
      "label": "Daten",
      "items": [
        "PostgreSQL (Supabase)",
        "postgres.js",
        "PGlite für lokale Arbeit und Tests",
        "Row Level Security",
        "Unveränderliche Referenztabellen",
      ],
    },
    {
      "label": "Vision & Entscheidung",
      "items": [
        "Qwen2.5-VL 7B (Lizenz Apache-2.0)",
        "Ollama",
        "Ausgabevertrag nur für Beobachtungen",
        "Deterministische Regel-Engine",
        "Qualifikations-Gate",
        "Bildqualitäts-Gate",
      ],
    },
    {
      "label": "Inferenz-Hosting",
      "items": [
        "Selbst gehostete GPU/iGPU (Vulkan)",
        "Inferenz-Gateway mit Token-Prüfung",
        "Cloudflare-Tunnel",
        "Vercel",
      ],
    },
    {
      "label": "Sicherheit & Qualität",
      "items": [
        "Admin-Anmeldung per scrypt und Google OAuth",
        "HMAC-signierte Sessions",
        "Rate Limiting",
        "Vitest",
        "GitHub",
      ],
    },
  ],
  "highlights": [
    "Das Modell wird gefragt, was es sieht, nie, ob der Router besteht: Sein Ausgabeschema hat kein Feld für ein Urteil",
    "Die Kriterien von Malaysia's No. 1 E-Waste Recycling Company werden von einer reinen Regel-Engine angewendet, deren Version bei jeder Entscheidung gespeichert wird, sodass sich jedes Urteil auf die zugrunde liegende Regel und Beobachtung zurückführen lässt",
    "Es wurden keine numerischen Schwellenwerte erfunden: Wo die schriftlichen Kriterien vage sind, lautet die Antwort bewusst Unclear",
    "Ein Qualifikations-Gate macht aus dem, was das Modell bewiesen hat, das, was es sagen darf; ohne das Gate wären sechs beschädigte Router durchgekommen",
    "Fotos werden im Browser verkleinert und neu kodiert, was Standortdaten entfernt, und werden ausschließlich einem Administrator angezeigt",
    "Die Inferenz kostet nichts: ein Open-Weight-Modell auf lokaler Hardware, erreicht über ein Gateway, das ein Token prüft",
  ],
  "workflow": [
    "Eine Seite des Routers fotografieren",
    "Qualitäts-Gate",
    "Vision-Modell beobachtet",
    "Regeln von Malaysia's No. 1 E-Waste Recycling Company entscheiden",
    "Qualifikations-Gate",
    "Acceptable, Not acceptable oder Unclear",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "RPOMS AI prüft den kosmetischen Zustand eines aufbereiteten Routers anhand eines Fotos. Jemand fotografiert eine Seite des Gehäuses, und das System antwortet mit ACCEPTABLE, NOT ACCEPTABLE oder UNCLEAR samt kurzer Erklärung, gemessen an den schriftlichen Abnahmekriterien des Programms. Ein Admin-Bereich, der von der öffentlichen Seite aus nicht verlinkt ist, umfasst Prüfungen und Reviews, den Referenzsatz, Modellkonfiguration und -lebenszyklus, Einstellungen und ein Audit-Log.",
        "Es gehört zum RPOMS-Ökosystem, teilt aber nichts mit RPOMS: eigenes Repository, eigene Datenbank, eigenes Deployment. Ich habe es allein gebaut, vom Design der Entscheidungspipeline bis zur Evaluation und zum Inferenz-Setup.",
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Die kosmetischen Abnahmekriterien des Programms existieren nur als dreizehn kommentierte Beispielfotos in einer Tabelle, jedes mit einer Notiz und einem Ja oder Nein. Die Notizen verwenden Wörter wie lang, mehrere, minimal und klein, ohne Zahlen dahinter.",
        "Gibt man das einem Vision-Modell und fragt, ob ein Router besteht, erhält man selbstbewusste Urteile ohne nachvollziehbare Grundlage. Das Ziel war eine Entscheidung, die sich erklären, reproduzieren und prüfen lässt und die Unclear sagt, statt zu raten.",
      ],
    },
    {
      "heading": "Wie eine Entscheidung zustande kommt",
      "body": [
        "Eine einzige Pipeline-Funktion wird von der öffentlichen Prüfung und den Evaluationsläufen gemeinsam genutzt. Zuerst lehnt ein Qualitäts-Gate ohne Modellbeteiligung ein Foto ab, das zu klein, unscharf, dunkel, überbelichtet oder voller Spiegelungen ist oder auf dem kein Router oder keine glatte Fläche zu sehen ist. Dann meldet das Vision-Modell nur Beobachtungen: die Art der Markierung, wie viele, wie groß und wie sichtbar. Sein Ausgabevertrag hat kein Urteilsfeld.",
        "Eine deterministische Regel-Engine wendet die Kategorien von Malaysia's No. 1 E-Waste Recycling Company auf diese Beobachtungen an, und jede Entscheidung speichert die Regelversion, unter der sie getroffen wurde. Zuletzt vergleicht ein Qualifikations-Gate das Urteil mit dem, was das aktive Modell am Referenzsatz bewiesen hat: Ein Modell darf nur dann akzeptieren, wenn es dort keine falschen und mindestens zwei richtige Akzeptanzen hatte. Alles, was es sich nicht verdient hat, wird zu UNCLEAR, was die Öffentlichkeit als Bitte um manuelle Prüfung sieht.",
        "Die dreizehn Referenzen sind per Hash fixiert und durch Datenbank-Trigger geschützt, die Updates und Löschungen verweigern. Da die Originalbilder eingezeichnete Anmerkungen enthalten, werden für die Evaluation Kopien ohne Anmerkungen abgeleitet, ebenfalls per Hash fixiert.",
      ],
    },
    {
      "heading": "Selbst gehostete Inferenz",
      "body": [
        "Die Anwendung läuft auf Vercel, das Modell nicht. Die Inferenz läuft über Ollama auf lokaler Hardware, hinter einem kleinen Gateway, das ein Token prüft, erreichbar über einen Cloudflare-Tunnel. Das Modell ist Qwen2.5-VL 7B, Open-Weight und unter Apache-2.0 lizenziert, die Prüfung selbst kostet also nichts.",
        "An die Stelle der Geldkosten trat Zeit. Auf der CPU dauerte ein neues Foto 119 Sekunden. Die Aktivierung der integrierten GPU über Vulkan senkte den Median auf 41 Sekunden (38 bis 82), und die Begrenzung des Bildes, das das Modell sieht, auf 896 Pixel – die Auflösung, bei der es evaluiert wurde – hielt ein Handyfoto in voller Größe innerhalb des Funktionslimits von 60 Sekunden.",
      ],
    },
    {
      "heading": "Evaluation",
      "body": [
        "An den dreizehn Referenzen ohne Anmerkungen ergeben die rohen Beobachtungen des Modells, durch die Regeln geschickt, 3 richtige, 6 falsche Akzeptanzen, 1 falsche Ablehnung und 3 unklare Ergebnisse. Das reicht nicht, um ein Gerät zu akzeptieren, und das System sagt das, statt es zu verbergen.",
        "Mit Qualifikations-Gate ergibt der letzte Lauf (22. September 2026) 2 richtige Ablehnungen, 0 falsche Urteile und 11 Unclear. Ohne Gate wären sechs beschädigte Router als bestanden durchgegangen, um eine einzige richtige Akzeptanz zu gewinnen. Vier verschlechterte Kontrollfotos (Spiegelung, Unschärfe, ein sehr dunkles und ein leeres Bild) wurden alle vom Qualitäts-Gate gestoppt, bevor sie das Modell erreichten.",
      ],
      "note": "Dreizehn Referenzen sind eine Untergrenze, kein statistischer Beleg, daher wird keine Genauigkeitszahl behauptet. Die Referenzfotos sind Kundenmaterial und werden hier nicht gezeigt.",
    },
    {
      "heading": "Sicherheit und Daten",
      "body": [
        "Die öffentliche Prüfung braucht kein Konto. Sie akzeptiert nur JPEG oder PNG, geprüft anhand der Magic Bytes, bis 4 MB, vom selben Origin, mit Burst- und Stunden-Rate-Limits, die über einen HMAC der Adresse zugeordnet werden. Der Browser verkleinert und kodiert jedes Foto vor dem Upload neu, wodurch EXIF- und Standortdaten entfernt werden.",
        "Fotos werden in PostgreSQL gespeichert und nur über eine admin-geschützte Route ausgeliefert. Admins melden sich mit einem scrypt-gehashten Passwort oder über Google auf einer Allowlist an; Sessions sind HMAC-signierte HttpOnly-Cookies, die nach zwölf Stunden ablaufen, die Rolle wird bei jeder Anfrage neu gelesen, und eine unberechtigte Anfrage erhält einen 404. Row Level Security ist auf jeder Tabelle aktiviert.",
      ],
    },
    {
      "heading": "Tests",
      "body": [
        "247 automatisierte Tests mit Vitest in 16 Dateien, unter Verwendung von PGlite, einem nach WebAssembly kompilierten PostgreSQL, sodass Schema, Trigger und Abfragen ohne Datenbankserver getestet werden. Zwei weitere Tests rufen ein Live-Modell auf und überspringen sich selbst, wenn kein Modell-Endpunkt konfiguriert ist.",
      ],
    },
  ],
  "status": [
    {
      "label": "Öffentlicher Checker und Admin-Bereich",
      "detail": "Auf Vercel deployt, mit PostgreSQL auf Supabase.",
    },
    {
      "label": "Qualitäts-Gate, Regel-Engine, Qualifikations-Gate",
      "detail": "Im deployten Code enthalten und von der Testsuite abgedeckt.",
    },
    {
      "label": "Selbst gehostete Inferenz über das Gateway",
      "detail": "Am 20. und 22. September 2026 auf lokaler Hardware durchgängig verifiziert. Nur verfügbar, solange Inferenzrechner und Tunnel laufen.",
    },
    {
      "label": "Aktives Modell in Produktion",
      "detail": "In der Produktionsdatenbank ist noch kein Modell aktiviert, eine Prüfung in Produktion antwortet derzeit also, dass die KI-Prüfung nicht verfügbar ist.",
    },
    {
      "label": "Einsatz an der Aufbereitungslinie",
      "detail": "Noch nicht an echten Fotos von der Linie eingesetzt; es wurde noch kein echtes Prüffoto mit verifiziertem Urteil evaluiert.",
    },
    {
      "label": "Training und dauerhafter Inferenz-Host",
      "detail": "Versionierung der Datensätze und Modell-Lebenszyklus sind als Gerüst angelegt; Training ist bewusst nicht angebunden, und der Umzug auf einen dedizierten Server hat nicht begonnen.",
    },
  ],
  "limitations": [
    "Das Modell ist für diese Aufgabe schwach: An den Referenzen hat es nie eine Delle oder Klebebandreste gemeldet.",
    "Inferenz ist nur verfügbar, solange der lokale Rechner und der Tunnel laufen, und bearbeitet jeweils nur eine Analyse.",
    "Dreizehn niedrig aufgelöste Referenzen sind eine Untergrenze, kein statistischer Beleg; es wird keine Genauigkeitszahl behauptet.",
    "Das Modell sieht Fotos mit 896 Pixeln an der langen Kante, wodurch kleine Spuren verborgen bleiben können.",
    "Das Repository ist privat. Zugang kann auf Anfrage gewährt werden.",
  ],
  "roadmap": [
    "Ein Modell in Produktion aktivieren und die Inferenz auf einen dedizierten, ständig laufenden Server verlegen.",
    "Echte Werkstattfotos mit Urteilen von einem durch Malaysia's No. 1 E-Waste Recycling Company geschulten Prüfer sammeln und daran neu evaluieren.",
    "Trainieren oder feinabstimmen erst, wenn genügend verifizierte Beispiele pro Urteil vorliegen.",
  ],
  "confidentialNotice": "RPOMS AI ist proprietäre Arbeit für ein Kundenprogramm. Die Referenzfotos von Malaysia's No. 1 E-Waste Recycling Company, an denen es evaluiert wird, sind Kundenmaterial und erscheinen nicht auf dieser Seite.",
  "links": [
    {
      "label": "GitHub-Profil (das RPOMS-AI-Repository ist privat)",
    },
    {
      "label": "Artikel lesen",
    },
  ],
};
