// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Was der Umzug selbst gehosteter Inferenz auf einen Server löst und was nicht",
  "description": "Ein Migrationsplan, kein Ergebnis: Warum der Umzug des Modells von RPOMS AI vom Laptop auf einen Server die Verfügbarkeit verbessern würde, nicht die Genauigkeit.",
  "tags": [
    "Selbst gehostete KI",
    "Ollama",
    "Infrastruktur",
    "Planung",
    "Inferenz",
    "Benchmarking",
  ],
  "seoTitle": "Selbst gehostete LLM-Inferenz: planen vor dem Hardwarekauf",
  "sections": [
    {
      "heading": "Der Sog zu neuer Hardware",
      "body": [
        "Dieser Text richtet sich an alle, die ein Modell auf einer Übergangsmaschine betreiben und den Sog zu \"richtiger\" Hardware spüren. [RPOMS AI](/work/rpoms-ai) betreibt sein Vision-Modell, Qwen2.5-VL 7B unter Ollama, auf einem Windows-Laptop mit integrierter Grafik. Die Website auf Vercel erreicht es über ein [Token-Gateway und einen Quick Tunnel](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway). Der vorgesehene dauerhafte Host ist ein dedizierter Server: ein Core i5 der 8. Generation mit 32 GB RAM unter Ubuntu Server, ausschließlich für Inferenz.",
        "Um es klar zu sagen: Dieser Artikel ist ein Plan. Die Migration hat nicht begonnen, und nach den eigenen Bereitschaftskriterien des Projekts ist sie nicht startbereit. Es lohnt sich trotzdem, ihn aufzuschreiben, denn das Durchdenken hat verändert, was der Umzug erreichen soll.",
      ],
    },
    {
      "heading": "Was der Umzug verbessern würde: Verfügbarkeit",
      "body": [
        "Der Laptop hat echte Verfügbarkeitsprobleme. Er muss wach sein, und der Launcher muss laufen. Er wird außerdem als Arbeitsplatzrechner genutzt. Sein Quick Tunnel bekommt bei jedem Neustart eine neue Adresse, die dann in Vercel eingefügt werden muss. Eine Maschine, die immer an ist, nichts anderes tut und einen stabilen benannten Tunnel hält, behebt all das.",
        {
          "caption": "Nur die Maschine ändert sich. Gateway, Regeln, Qualifizierung und Modell-Registry sind auf beiden Hosts derselbe Code.",
        },
      ],
    },
    {
      "heading": "Was er nicht verbessern würde: Genauigkeit",
      "body": [
        "Modell, Prompt und Regeln wären identisch, also wäre auch das, was das Modell sieht, identisch. Genauigkeit ist heute das Hauptproblem. Bei den dreizehn Referenzfotos ergeben die Rohbeobachtungen des Modells 3 korrekte Urteile und 6 fälschliche Freigaben, und nur die Qualifizierungsschranke verhindert, dass das bei irgendjemandem ankommt. Ein Hostwechsel ist keine Lösung für \"zu viele Fotos kommen mit manueller Prüfung zurück\". Das vorab zu sagen verhindert, dass ein Hardwarekauf intern als Qualitätsverbesserung verkauft wird.",
      ],
    },
    {
      "heading": "Geschwindigkeit lässt sich nicht vorhersagen, nur messen",
      "body": [
        "Auf dem Laptop braucht ein neues Foto im Median 41 Sekunden, und die integrierte GPU ist der Engpass. Sie war in 198 von 200 gemessenen Sekunden zu mehr als der Hälfte ausgelastet, während die CPU im Schnitt bei 48 % lag. Mit deaktivierter GPU brauchte dasselbe Foto 119 Sekunden. Die Details stehen in [Qwen2.5-VL 7B auf einer Intel Iris Xe betreiben](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
        "Die Geschwindigkeit des Servers hängt also hauptsächlich davon ab, ob Ollama seine Grafik überhaupt nutzen kann, und andernfalls davon, wie schnell seine CPU ist. Beides lässt sich am Laptop nicht ablesen, und der Plan gibt bewusst keine Schätzung ab. Das ist wegen einer harten Grenze wichtig. Die öffentliche Prüfung ist eine synchrone Anfrage innerhalb einer 60-Sekunden-Function, mit 50 Sekunden für das Modell. Ein Host, der pro neuem Foto länger braucht, würde bei jeder echten Inspektion \"KI nicht verfügbar\" antworten, egal wie genau er wäre. Die [Begrenzung auf 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit) gibt es aus demselben Grund.",
      ],
    },
    {
      "heading": "Vier Kriterien vor der Migration",
      "body": [
        {
          "items": [
            "Die Pipeline arbeitet mit echten Fotos korrekt. Die Begrenzung auf 896 px ist deployt, und ein Telefonfoto in voller Größe wird in Produktion innerhalb des Timeouts analysiert.",
            "Es gibt echte, verifizierte Fotos zur Auswertung. Die dreizehn Referenzen sind niedrig aufgelöste Auszüge aus einer Tabelle, nicht genug, um Hardware oder Modelle zu beurteilen.",
            "Der Server wird mit denselben Werkzeugen an denselben Fotos gebenchmarkt und erfüllt die Latenzanforderung: ein neues Foto durchgängig in unter 50 Sekunden, auch eines mit einer langen Antwort.",
            "Das Modell wird auf dem Server neu qualifiziert. Dasselbe Modell mit demselben Prompt lieferte auf einem Apple M4 und auf dem Vulkan-Backend des Laptops unterschiedliche Ergebnisse, eine Qualifizierung lässt sich also nicht zwischen Maschinen übertragen.",
          ],
        },
        "Laut dokumentiertem Stand sind die Kriterien 1 und 2 nicht erfüllt, und Kriterium 3 wurde noch nicht angegangen. Es wird keine GPU gekauft, bevor der Server gebenchmarkt wurde.",
      ],
    },
    {
      "heading": "Falls sich der Server als zu langsam erweist",
      "body": [
        "Die Optionen sind nach Kosten geordnet, und die Entscheidung fällt erst nach der Messung.",
        {
          "head": [
            "Option",
            "Was sie bringt",
            "Was sie kostet",
          ],
          "rows": [
            [
              "Die Prüfung asynchron machen",
              "Beseitigt die 60-Sekunden-Grenze. Geschwindigkeit bedeutet dann Warten, nicht Scheitern",
              "Eine Queue, einen Status-Endpunkt und eine Polling-Seite",
            ],
            [
              "Ein kleineres Modell",
              "Schnellere Inferenz",
              "Vollständige Neuqualifizierung. Es kann schlechter sein, und das 3B-Qwen2.5-VL steht unter einer nicht kommerziellen Lizenz",
            ],
            [
              "Eine GPU hinzufügen",
              "Reine Geschwindigkeit",
              "Geld, nur durch eine gemessene Anforderung gerechtfertigt",
            ],
          ],
        },
        "Die erste Option ist die interessante. Sie ist die einzige Änderung, die die Geschwindigkeit des Hosts für die Korrektheit bedeutungslos macht. Ob man überhaupt selbst hostet, ist eine verwandte Entscheidung, die für andere Apps in [Vercel oder ein selbst gehosteter Ubuntu-Server](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app) besprochen wird.",
        "Der Laptop bleibt der Fallback, bis der Server alle vier Kriterien erfüllt. Zurückwechseln bedeutet eine geänderte Umgebungsvariable und ein Redeploy. Das Budget liegt heute bei null: Ollama steht unter MIT-Lizenz, Qwen2.5-VL 7B und cloudflared unter Apache-2.0, und ein benannter Cloudflare-Tunnel ist mit einer Domain bei Cloudflare kostenlos. RPOMS AI hat in Produktion kein aktives Modell und wurde nie mit echten Fotos von der Linie eingesetzt. Alles oben ist Vorbereitung für den Zeitpunkt, an dem es so weit ist.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
