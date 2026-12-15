// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum jedes echte Foto in den Timeout lief: Vision-Eingaben auf 896 px begrenzen, damit sie in eine 60-Sekunden-Funktion passen",
  "description": "Handyfotos in voller Größe erhielten vom Vision-Modell von RPOMS AI nie eine Antwort. Die Kodierung wuchs schneller als die Pixelzahl; eine Begrenzung senkte 114 s auf 38 s.",
  "tags": [
    "Vision-Modelle",
    "Qwen2.5-VL",
    "Latenz",
    "Vercel Functions",
    "Bildverarbeitung",
    "Timeouts",
  ],
  "seoTitle": "Bildgröße eines Vision-Modells vs. Serverless-Timeout",
  "sections": [
    {
      "heading": "Der Bug: Jedes echte Foto war \"KI nicht verfügbar\"",
      "body": [
        "Dies richtet sich an alle, die ein Vision-Language-Modell aus einem Request mit harter Zeitgrenze aufrufen, etwa aus einer Serverless-Funktion. [RPOMS AI](/work/rpoms-ai) führt seine öffentliche Prüfung in einer Vercel-Funktion mit `maxDuration = 60` aus. Darin hatte der Modellaufruf an ein selbst gehostetes Qwen2.5-VL 7B einen Timeout von 45 Sekunden.",
        "Bis zum 22. September 2026 übergab die Pipeline das hochgeladene Foto unverändert an das Modell. Die öffentliche Seite verkleinert Fotos im Browser auf höchstens 1600 px an der langen Kante. Ein Foto dieser Größe brauchte etwa 114 Sekunden für die Analyse, sodass jedes echte Handyfoto in voller Größe in den Timeout lief und mit \"KI nicht verfügbar\" beantwortet wurde, ohne je beurteilt zu werden.",
        "Niemand bemerkte es, weil jede erfolgreiche Analyse bis dahin die dreizehn Referenzbilder verwendet hatte, die aus einer Tabelle extrahiert wurden und klein sind. Die Tests bestanden, die Referenz-Evaluation lief, und der Pfad, den echte Nutzer nehmen würden, war kein einziges Mal erfolgreich gewesen.",
      ],
    },
    {
      "heading": "Die Kodierungskosten wachsen schneller als die Pixelzahl",
      "body": [
        "Ich habe denselben Inhalt in zwei Größen auf dem Windows-Inferenzhost gemessen (Intel Iris Xe über Vulkan):",
        {
          "head": [
            "Bild",
            "Pixel",
            "Bild-Tokens",
            "Kodierung",
            "Gesamt",
          ],
          "rows": [
            [
              "Referenzfoto wie extrahiert",
              "356k",
              "1,454",
              "27 s",
              "38 s",
            ],
            [
              "Derselbe Inhalt mit 1600 px",
              "2,366k",
              "3,421",
              "97 s",
              "114 s",
            ],
          ],
        },
        "Die Token-Zahl stieg etwa um das 2,4-Fache, die Kodierungszeit aber um etwa das 3,6-Fache. Auf einer integrierten GPU, die bereits ausgelastet ist, dominiert die Bildkodierung die Kosten jedes Requests. Die Bildgröße ist also der wichtigste Hebel für die Latenz, den man hat.",
      ],
    },
    {
      "heading": "896 px wählen, und warum diese Zahl",
      "body": [
        "Die Korrektur begrenzt, was das Modell zu sehen bekommt, auf 896 px an der langen Kante. Die Zahl war aus drei Gründen nicht willkürlich.",
        {
          "items": [
            "Es ist der Maßstab, in dem das Modell evaluiert wurde. Die dreizehn Referenzen reichen von 422 bis 921 px an der langen Kante, und 896 liegt knapp unter der größten. Zwölf der dreizehn passieren die Begrenzung unverändert, sodass die Evaluation, die das Modell qualifiziert hat, weiterhin beschreibt, was das Modell in der Produktion sieht.",
            "Es ist 32 × 28. Qwen2.5-VL arbeitet mit 28-Pixel-Patches, sodass die begrenzte Kante auf dem Token-Raster landet.",
            "Es passt ins Zeitbudget. Ein nie zuvor gesehenes Foto mit 1365 × 1600, begrenzt auf 764 × 896, ergab 1,450 Tokens, brauchte 27.2 s für die Kodierung und 10.3 s für die Generierung und war nach 38.2 s fertig.",
          ],
        },
        {
          "caption": "Aus src/lib/analysis/encode.ts. Ein Test stellt sicher, dass zwölf der dreizehn Referenzen das Modell Byte für Byte erreichen.",
        },
        "Der Byte-für-Byte-Zweig ist wichtiger, als er aussieht. Würde jedes Bild neu kodiert, änderten sich selbst die Referenzen leicht, und die an ihnen gemessene Qualifikation beschriebe eine andere Eingabe. Kleine Bilder unverändert durchzureichen hält das Evaluierte identisch mit dem, was läuft.",
      ],
    },
    {
      "heading": "Der Timeout, und warum er nicht einfach wachsen kann",
      "body": [
        "Mit der Begrenzung braucht ein neues Foto im Median 41 Sekunden, und das erste Foto nach dem Entladen des Modells kostet etwa 6 Sekunden mehr. Ein Timeout von 45 Sekunden ließ daher gewöhnliche Requests am Rand der Verteilung scheitern, also wurde er auf 50 Sekunden erhöht. Weiter geht es nicht. Die Funktion hat insgesamt 60 Sekunden, und sie leistet Datenbankarbeit auf beiden Seiten des Modellaufrufs: eine Rate-Limit-Zählung davor und das Speichern der Prüfung und des Fotos danach.",
        "Selbst mit 50 Sekunden werden es manche Fotos nicht schaffen. Eine Antwort, die lang ausfällt, etwa bei einem Foto, dessen Antwort achtmal \"scratch\" auflistete und 82 Sekunden dauerte, überschreitet die Grenze weiterhin. Sie wird als nicht verfügbar gemeldet. Es wird nicht geraten. Die am stärksten beschädigten Router laufen am ehesten in diese Grenze. Das ist als bekannte Einschränkung festgehalten, nicht versteckt.",
      ],
    },
    {
      "heading": "Was die Begrenzung kostet",
      "body": [
        "Es steht im Code-Kommentar, und ich wiederhole es hier: Ein Foto mit 1600 px verliert die Hälfte seiner linearen Auflösung, bevor das Modell es sieht, und ein schwacher, haarfeiner Kratzer kann dabei verschwinden. Die Alternative war keine schärfere Antwort. Sie war gar keine Antwort.",
        "Die Korrektur löste zudem das Zeitproblem, ohne die Genauigkeit zu lösen. In derselben Evaluation kam die Kopie einer abgenommenen Referenz in voller Größe innerhalb des Timeouts zurück, aber das Modell hielt die Oberfläche nur für teilweise sichtbar, also lautete die Antwort \"neu aufnehmen\". Die Zeit liegt jetzt im Budget. Ob das Modell gut genug sieht, ist eine andere Frage, behandelt in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes).",
        "Gespeicherte Fotos werden gesondert behandelt. Die Kopie für die Prüfung durch Administratoren wird mit bis zu 1600 px neu kodiert, sodass ein menschlicher Prüfer weiterhin das größere Bild erhält.",
      ],
    },
    {
      "heading": "Wenn die Begrenzung nicht reicht",
      "body": [
        "Die strukturelle Lösung wäre, die Inferenz nicht mehr synchron auszuführen: das Foto annehmen, sofort antworten und die Seite nach einem Ergebnis pollen lassen. Das beseitigt die 60-Sekunden-Grenze vollständig, um den Preis einer Warteschlange und eines Status-Endpoints. Es ist als erste Option festgehalten, falls ein künftiger Host langsamer ist als dieser. Gebaut wurde es nicht.",
        "Derzeit hat RPOMS AI kein Modell in Produktion aktiv und wurde nicht an echten Fotos von der Linie eingesetzt, diese Korrektur ist also auf dem Entwicklungshost verifiziert, nicht unter echtem Traffic. Die Messmethode hinter diesen Zahlen steht in [der Notiz zum Benchmark mit gecachten Bildern](/blog/benchmarking-ollama-vision-models-the-cached-image-trap), der Host selbst in [Qwen2.5-VL 7B auf einer Intel Iris Xe betreiben](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
