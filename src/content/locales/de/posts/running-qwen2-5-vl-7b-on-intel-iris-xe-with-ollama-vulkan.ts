// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Qwen2.5-VL 7B auf Intel Iris Xe mit Ollama und Vulkan: von 119 s auf 41 s",
  "description": "Ein 7B-Vision-Modell auf einem Windows-Laptop ohne dedizierte GPU einrichten: die Iris Xe unter Ollama aktivieren, wohin die Zeit tatsächlich geht und was das GPU-Profil zeigte.",
  "tags": [
    "Ollama",
    "Qwen2.5-VL",
    "Intel Iris Xe",
    "Vulkan",
    "Windows",
    "Selbst gehostete KI",
  ],
  "seoTitle": "Qwen2.5-VL auf Intel Iris Xe mit Ollama und Vulkan",
  "sections": [
    {
      "heading": "Die Einschränkung: ein 7B-Vision-Modell und keine dedizierte GPU",
      "body": [
        "Das richtet sich an alle, die ein offenes Vision-Language-Modell auf einem gewöhnlichen Laptop betreiben wollen, genauer gesagt auf einem mit integrierter Intel-Grafik und ohne NVIDIA-Karte. Das Projekt war [RPOMS AI](/work/rpoms-ai), ein Werkzeug zur Prüfung von Router-Gehäusen, dessen Regel lautet, dass die verpflichtenden KI-Kosten null sind: keine kostenpflichtige API und keine gemietete GPU. Das Modell ist Qwen2.5-VL 7B unter Apache-2.0-Lizenz, ausgeliefert über Ollama. Es läuft auf einem Rechner unter unserer Kontrolle und wird von der Website über einen Tunnel aufgerufen.",
        "Der vorübergehende Inferenz-Host war ein Windows-Laptop mit einem Intel Core i5-1145G7, Intel-Iris-Xe-Grafik und 32 GB RAM. Die erste Messung am 20. September 2026 ergab 119 Sekunden für ein Foto. Das lag daran, dass das Modell vollständig auf der CPU lief.",
      ],
    },
    {
      "heading": "Einrichtung unter Windows ohne Admin-Rechte",
      "body": [
        "Ollama und cloudflared lassen sich beide pro Benutzer über winget installieren. Das Modell ist etwa 6 GB groß.",
        {},
        "Dann kommt die Einstellung, die auf dieser Hardware am meisten zählt. Auf diesem Rechner nutzte Ollama die integrierte GPU standardmäßig nicht, sodass das ganze 7B-Modell auf der i5-CPU lag. Eine einzige Umgebungsvariable ändert das:",
        {
          "caption": "Auf dem Rechner auf Benutzerebene gesetzt und außerdem ausdrücklich an den Ollama-Prozess übergeben, den der Launcher des Projekts startet.",
        },
        "Ist sie gesetzt, führt Ollama das Modell über sein Vulkan-Backend auf der Iris Xe aus. Der Befehl `npm run inference` des Projekts startet Ollama mit dieser Variable, falls Ollama noch nicht läuft, und startet dann das Token-Gateway und den Tunnel. Ein Neustart hängt also nicht davon ab, dass man daran denkt.",
      ],
    },
    {
      "heading": "Woraus sich 41 Sekunden zusammensetzen",
      "body": [
        "Diese Werte wurden am 22. September 2026 mit dem Produktions-Prompt gemessen, mit einem eigenen Benchmark und ohne andere laufende Prozesse. Jeder Wert gilt für ein Foto, das das Modell vorher nicht gesehen hatte, denn jede echte Inspektion ist ein neues Foto.",
        {
          "head": [
            "Phase",
            "Zeit",
          ],
          "rows": [
            [
              "Laden des Modells, nachdem es entladen wurde",
              "6,2 s",
            ],
            [
              "Kodieren des Bildes",
              "26,5 bis 29,5 s (Mittel 27,7 s)",
            ],
            [
              "Erzeugen der Antwort",
              "4,9 bis 5,7 Tokens pro Sekunde",
            ],
            [
              "Ein neues Foto, von Anfang bis Ende",
              "Median 41 s, Bereich 38 bis 82 s",
            ],
            [
              "Nur CPU, iGPU deaktiviert (20. September)",
              "119 s",
            ],
          ],
        },
        "Überraschend war die Aufteilung. Das Kodieren des Bildes, also die Umwandlung von Pixeln durch den Vision-Encoder in Tokens, die das Sprachmodell verarbeiten kann, kostet etwa 28 Sekunden und ist bei gegebener Bildgröße fest. Das Erzeugen der JSON-Antwort ist vergleichsweise günstig, aber nicht fest: Es wächst mit der Länge der Antwort. Das Modell listet dieselbe Art von Defekt manchmal mehrfach auf, statt einmal mit einer Anzahl. Ein Foto, dessen Antwort achtmal einzeln \"scratch\" nannte, dauerte 82 Sekunden. Je stärker der Router beschädigt ist, desto länger die Antwort und desto wahrscheinlicher, dass sie ein Timeout überschreitet.",
      ],
    },
    {
      "heading": "Das GPU-Profil: Die iGPU ist der Engpass",
      "body": [
        "Ich habe die Auslastung über einen Lauf mit zehn Fotos jede Sekunde erfasst. Die integrierte GPU war in 198 von 200 Sekunden zu mehr als 50 % ausgelastet, im Mittel zu 96 %, während die CPU im Mittel bei 48 % lag. Der Prozess llama-server belegte etwa 7,1 GB RAM, in der Spitze 7,4 GB.",
        "Dieses Profil beantwortet die Frage, was man aufrüsten sollte. Schnellerer RAM oder eine bessere CPU würden die Zahl kaum bewegen, weil die Arbeit auf der GPU liegt und die GPU ausgelastet ist. Es bedeutet auch, dass man die Geschwindigkeit eines anderen Rechners nicht von diesem ableiten kann. Ob seine Grafik überhaupt nutzbar ist, entscheidet den Großteil der Antwort, und das muss auf dem Rechner selbst gemessen werden.",
      ],
    },
    {
      "heading": "Einstellungen auf der Request-Seite",
      "body": [
        "Der Provider sendet jede Analyse mit denselben Optionen. Temperature 0 und ein fester Seed machen die Ausgabe reproduzierbar: Die dreizehn Referenzurteile einer Evaluierung vom 22. September stimmten exakt mit dem Lauf vom 20. September überein. Ein als `format` übergebenes JSON Schema beschränkt die Ausgabe, und die Anwendung validiert sie unabhängig davon noch einmal mit Zod.",
        {
          "caption": "Der Body jedes /api/chat-Aufrufs, aus src/lib/vision/provider.ts (Bildvariable umbenannt).",
        },
        "`keep_alive: \"30m\"` bittet Ollama, das Modell nach jedem Aufruf dreißig Minuten im Speicher zu halten, damit eine geschäftige Phase die 6,2 Sekunden Ladezeit nicht wiederholt zahlt. Um es ohne Ablauf zu halten, führen Sie `OLLAMA_KEEP_ALIVE=-1 ollama serve` aus. `num_predict` begrenzt die Länge der Antwort, den einzigen Teil der Kosten, den der Prompt beeinflussen kann.",
        {
          "label": "Hardware ändert Antworten, nicht nur die Geschwindigkeit",
          "text": "Dasselbe Modell mit demselben Prompt lieferte auf einem Apple M4 und auf diesem Vulkan-Setup über die dreizehn Referenzen unterschiedliche Ergebnisse. Die Unterschiede waren klein, aber real. Ein auf einem Rechner qualifiziertes Modell muss daher auf einem anderen neu evaluiert werden, bevor man ihm dort vertraut.",
        },
      ],
    },
    {
      "heading": "Was dieser Host kann und was nicht",
      "body": [
        "Die iGPU zu aktivieren machte den Unterschied zwischen unbrauchbar und grenzwertig. Für einen Web-Request, der innerhalb einer Serverless-Funktion mit 60 Sekunden fertig werden muss, lässt ein Median von 41 Sekunden wenig Spielraum. Es funktionierte erst, als die Pipeline aufhörte, Fotos in voller Größe an das Modell zu senden. Davor brauchte ein Handyfoto mit 1600 px 114 Sekunden, und die Lösung dafür ist eine eigene Geschichte. Der Laptop bedient außerdem nur eine Analyse auf einmal, muss wach sein und ändert bei jedem Neustart seine Quick-Tunnel-Adresse.",
        "Für einen kostenlosen Test-Host war es die richtige Wahl. Der frühere Artikel [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) behandelt, wie das Modell tatsächlich abgeschnitten hat, und der [Artikel zur Entwicklungsumgebung](/blog/building-software-in-cyberjaya-the-development-environment) die anderen Aufgaben des Laptops. Ein Inferenzserver für die Produktion ist er nicht. RPOMS AI hat in Produktion kein aktives Modell und wurde nicht auf echte Fotos von der Linie angewendet. Die Verlagerung der Inferenz auf einen eigenen Rechner ist geplant, aber nicht begonnen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
    {
      "label": "Ein Fotoqualitäts-Gate vor dem Vision-Modell",
    },
  ],
};
