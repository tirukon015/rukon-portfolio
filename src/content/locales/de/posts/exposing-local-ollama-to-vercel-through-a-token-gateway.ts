// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Lokales Ollama für eine Vercel-App freigeben: ein Token-Gateway mit 90 Zeilen und ein Cloudflare Quick Tunnel",
  "description": "Ollama hat keine Authentifizierung, sein Port darf also nie ins Internet zeigen. Das kleine Node-Gateway von RPOMS AI davor, der Tunnel und die Diagnose jedes Hops.",
  "tags": [
    "Ollama",
    "Cloudflare Tunnel",
    "Vercel",
    "Node.js",
    "Sicherheit",
    "Self-hosted AI",
  ],
  "seoTitle": "Lokales Ollama sicher für Vercel freigeben",
  "sections": [
    {
      "heading": "Das Problem: Die Website läuft auf Vercel, das Modell auf einem Laptop",
      "body": [
        "Dieser Artikel richtet sich an alle, die aus einer gehosteten Web-App ein Modell auf eigener Hardware aufrufen möchten. [RPOMS AI](/work/rpoms-ai) ist eine Next.js-App auf Vercel. Ihr Vision-Modell, Qwen2.5-VL 7B unter Ollama, kann dort nicht laufen: Vercel-Funktionen können kein Modell mit mehreren Gigabyte halten, und die Regel des Projekts lautet: null verpflichtende KI-Kosten. Also läuft das Modell auf einem Rechner, den wir kontrollieren, und die Website ruft es über HTTPS auf.",
        "Der naheliegende Schritt wäre, Ollamas Port 11434 per Tunnel ins Internet zu legen. Das wäre ein Fehler. Ollama hat keine Authentifizierung, ein offener Port verschenkt also GPU-Zeit und jedes Modell auf dem Rechner an jeden, der die Adresse findet. Das Design setzt ein kleines Gateway davor und lässt den Tunnel nur auf das Gateway zeigen.",
        {
          "steps": [
            "Browser",
            "Vercel-Funktion",
            "Cloudflare Quick Tunnel (HTTPS)",
            "Gateway auf 127.0.0.1:8787 (Token)",
            "Ollama auf 127.0.0.1:11434",
            "qwen2.5vl:7b",
          ],
        },
      ],
    },
    {
      "heading": "Was das Gateway erlaubt, und sonst nichts",
      "body": [
        "Das Gateway ist eine einzige Node-Datei mit weniger als neunzig Zeilen und ohne Abhängigkeiten außer Node selbst. Es bindet an 127.0.0.1, der einzige Weg von außen hinein ist also der Tunnel. Für jede Anfrage tut es Folgendes, in dieser Reihenfolge:",
        {
          "items": [
            "Prüft `Authorization: Bearer <token>` mit einem Vergleich in konstanter Zeit und antwortet andernfalls mit 401. Es startet gar nicht erst, wenn das Token kürzer als 32 Zeichen ist.",
            "Leitet genau zwei Routen weiter: `GET /api/tags` und `POST /api/chat`. Alles andere erhält 404. Modelle zu pullen, zu löschen oder anzulegen ist schlicht nicht erreichbar.",
            "Erlaubt nur die in `ALLOWED_MODELS` genannten Modelle. Eine Chat-Anfrage für ein anderes Modell erhält 403, und selbst die Tag-Liste wird gefiltert, sodass der Aufrufer nicht erfahren kann, was sonst noch installiert ist.",
            "Begrenzt den Request-Body auf 8 MB und erzwingt `stream: false`.",
            "Führt Chat-Anfragen nacheinander aus.",
          ],
        },
        {
          "caption": "Token-Prüfung und eine Warteschlange für jeweils eine Anfrage, aus scripts/inference-gateway.mjs (String-Verkettung vereinfacht).",
        },
        "Die serielle Warteschlange ist Absicht. Der Host ist ein Laptop mit integrierter GPU, die bereits mit einer Analyse ausgelastet ist. Zwei parallel würden beide langsamer werden und beide das Timeout verpassen. Durch das Einreihen kann wenigstens die erste fertig werden. Der Preis ist dokumentiert: Schicken zwei Personen gleichzeitig etwas ab, wartet die zweite etwa 40 Sekunden auf die erste und läuft meist in ein Timeout.",
      ],
    },
    {
      "heading": "Der Tunnel und das Token",
      "body": [
        "Der Tunnel ist ein Cloudflare Quick Tunnel aus `cloudflared`, kostenlos und ohne Konto: `cloudflared tunnel --url http://127.0.0.1:8787`. Er gibt eine zufällige HTTPS-Adresse aus, die sich bei jedem Neustart ändert. Ein Named Tunnel würde eine stabile Adresse liefern, braucht aber eine Domain bei Cloudflare; er ist daher das geplante Upgrade, nicht der aktuelle Aufbau.",
        "Ein einziger Befehl, `npm run inference`, startet alles, was noch nicht läuft: Ollama, dann das Gateway, dann den Tunnel. Anschließend gibt er die beiden Werte aus, die in Vercel eingetragen werden: die Endpoint-URL und das Token. Das Token wird einmalig aus 32 zufälligen Bytes erzeugt und in einer von Git ignorierten Datei mit Modus 0600 gespeichert. Nach einem Neustart ändert sich also nur die Adresse, und das Token in Vercel bleibt gültig.",
        "Die Anwendung setzt dieselbe Regel von ihrer Seite durch. Ein Vision-Endpoint, der nicht localhost ist, wird ignoriert, sofern er nicht HTTPS nutzt und ein Token konfiguriert ist:",
        {
          "caption": "Aus src/lib/env.ts. Ohne Endpoint funktioniert die Website weiterhin: Fotos werden auf Qualität geprüft, gespeichert und mit dem Hinweis auf eine manuelle Prüfung beantwortet.",
        },
      ],
    },
    {
      "heading": "Diagnose: Welcher Hop ist ausgefallen?",
      "body": [
        "Drei Hops können ausfallen, und jeder braucht eine andere Lösung. \"KI offline\" als einzelner roter Punkt schickt einen zum falschen. Die Diagnose des Providers wertet die Antwort auf ein einzelnes `GET /api/tags` über das Gateway aus:",
        {
          "head": [
            "Was zurückkommt",
            "Was es bedeutet",
            "Was zu tun ist",
          ],
          "rows": [
            [
              "Keine Antwort oder Timeout",
              "Tunnel oder Rechner ist aus",
              "Rechner aufwecken, Tunnel neu starten, URL aktualisieren",
            ],
            [
              "401 oder 403",
              "Gateway läuft, Token stimmt nicht überein",
              "Token-Datei in Vercel übernehmen und neu deployen",
            ],
            [
              "502",
              "Gateway läuft, Ollama nicht",
              "Ollama starten",
            ],
            [
              "200 ohne das Modell",
              "Ollama läuft, Modell nicht gepullt",
              "ollama pull ausführen",
            ],
            [
              "200 mit dem Modell",
              "Alle drei Hops in Ordnung",
              "Nichts",
            ],
          ],
        },
        "Das Gateway unterscheidet diese Fälle bereits auf Protokollebene und gibt 502 zurück, wenn es Ollama nicht erreicht. Die Admin-Seite liest sie einfach ab und zeigt die Detailzeile an, ohne jemals das Token einzuschließen.",
      ],
    },
    {
      "heading": "Wie es geprüft wurde",
      "body": [
        "Am 20. September 2026 lieferten Tests gegen den Live-Tunnel folgende Ergebnisse. Kein Token: 401. Ein falsches Token: 401. Das richtige Token: 200, mit ausschließlich dem erlaubten Modell in der Liste. Ein Pfad, den das Gateway nicht weiterleitet: 401, weil die Token-Prüfung zuerst kommt. Port 11434 war aus dem Internet nicht erreichbar. Eine echte Prüfung lief dann Ende-zu-Ende durch Browser, Vercel-Funktion, Tunnel, Gateway und Ollama.",
        "Die Grenzen sind der ehrliche Teil. Inferenz gibt es nur, solange der Laptop wach ist und der Befehl läuft. Die Adresse ändert sich bei einem Neustart. Es läuft jeweils nur eine Analyse. RPOMS AI hat im Produktivbetrieb kein Modell aktiviert und wurde noch nicht an echten Fotos aus der Linie eingesetzt; über diesen Pfad lief bisher also nur Testverkehr. Zur Geschwindigkeit des Hosts hinter dem Gateway siehe [Qwen2.5-VL 7B auf einer Intel Iris Xe betreiben](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan). Warum ein Foto in voller Größe begrenzt werden musste, um ins Zeitbudget zu passen, steht im [Artikel über 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
    {
      "label": "Ein Vision-Modell, das nur beobachtet",
    },
  ],
};
