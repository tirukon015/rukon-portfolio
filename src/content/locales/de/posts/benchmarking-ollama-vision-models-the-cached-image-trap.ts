// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der 21-Sekunden-Benchmark, der falsch war: Ollama verwendet ein kodiertes Bild wieder",
  "description": "Ein Latenzwert für ein Vision-Modell, der nur die Hälfte der echten Kosten zeigte, weil der Benchmark dasselbe Bild zweimal sendete. Wie es auffiel, korrigiert wurde und was ein fairer Benchmark braucht.",
  "tags": [
    "Ollama",
    "Benchmarking",
    "Latenz",
    "Vision-Modelle",
    "Qwen2.5-VL",
  ],
  "seoTitle": "Ollama-Vision-Benchmark: die Falle des gecachten Bildes",
  "sections": [
    {
      "heading": "Eine Zahl, die gut aussah und es nicht war",
      "body": [
        "Diese Notiz richtet sich an alle, die messen, wie lange ein lokales Vision-Modell pro Bild braucht, besonders unter Ollama. Die veröffentlichte Messung für [RPOMS AI](/work/rpoms-ai) besagte einmal, eine warme Analyse dauere auf einem Laptop mit Intel Iris Xe etwa 21 Sekunden und die Bildverarbeitung 264 Millisekunden. Beide Werte waren echte Messungen. Keiner beschrieb eine echte Prüfung.",
        "Beide entstanden, weil dasselbe Bild zweimal gesendet wurde. Der erste Request zahlte für alles. Der zweite stellte fest, dass Ollama den kürzlich verarbeiteten Prompt samt Bild wiederverwendet hatte, übersprang also etwa 27 Sekunden Bildkodierung und zahlte nur für die Generierung. Jede echte Prüfung ist ein neues Foto, also würde keine echte Prüfung je die 21 Sekunden sehen.",
      ],
    },
    {
      "heading": "Wie die ehrlichen Zahlen aussahen",
      "body": [
        "Ein eigener Benchmark am 22. September 2026, mit einem neuen Foto pro Request und sonst nichts auf dem Rechner, ergab die Werte, die jetzt in der Dokumentation stehen. Die vollständige Aufschlüsselung steht in [Qwen2.5-VL 7B auf einer Intel Iris Xe betreiben](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
        {
          "head": [
            "Messung",
            "Ergebnis",
          ],
          "rows": [
            [
              "Bildkodierung, neues Foto",
              "26.5 bis 29.5 s",
            ],
            [
              "Ein neues Foto, durchgehend",
              "Median 41 s, Spanne 38 bis 82 s",
            ],
            [
              "Dasselbe Foto erneut gesendet",
              "5 s",
            ],
          ],
        },
        "Die letzte Zeile bleibt absichtlich in der Tabelle, gekennzeichnet als Cache-Treffer. Es ist eine nützliche Zahl. Landet ein Benchmark-Ergebnis in ihrer Nähe, misst der Benchmark vermutlich den Cache.",
      ],
    },
    {
      "heading": "Dieselbe Falle in einem Evaluationslauf",
      "body": [
        "Die Falle tauchte ein zweites Mal auf, an einer weniger offensichtlichen Stelle. Die wiederholbare Evaluation am 22. September schickte alle dreizehn Referenzfotos durch die Produktionspipeline. Sieben davon waren Minuten zuvor während des Performance-Benchmarks an das Modell gesendet worden und übersprangen deshalb den Großteil der Kodierung. Eines dauerte 6 Sekunden. Hinzu kam, dass Typecheck und Lint des Projekts während der Evaluation auf demselben Rechner liefen und um die CPU konkurrierten.",
        "Ich habe den Bericht nicht bearbeitet, um das zu verbergen. Der generierte Bericht bleibt so, wie er erzeugt wurde, mit einem Abschnitt \"Read this first\" ganz oben. Dort steht, dass die Urteile verlässlich sind und einige Zeiten nicht, die beiden Verzerrungen werden aufgeführt, und für die Latenz wird auf den eigenen Benchmark als maßgebliche Quelle verwiesen. Die Urteile waren nicht betroffen: Das Modell läuft mit Temperatur 0, und sie stimmten exakt mit dem früheren Lauf überein.",
      ],
    },
    {
      "heading": "Ein Wert von einem anderen Rechner trägt denselben Zweifel",
      "body": [
        "Früher im Projekt lief das Modell auf einem Apple M4, und dort wurden etwa 5 Sekunden pro Foto gemeldet. Dieser Wert wurde nie mit neuen Bildern nachgemessen. Deshalb sagt die Dokumentation jetzt offen, dass er denselben Effekt enthalten kann. Er wird nicht als echte Geschwindigkeit des M4 zitiert.",
      ],
    },
    {
      "heading": "Regeln für Benchmarks eines lokalen Vision-Modells",
      "body": [
        {
          "items": [
            "Senden Sie in jedem gemessenen Request ein Bild, das der Server noch nie gesehen hat. Den Prompt zu variieren reicht nicht, wenn sich das Bild wiederholt.",
            "Trennen Sie kalt von warm. Das Modell nach dem Entladen neu zu laden kostete auf diesem Rechner 6.2 s, und das ist etwas anderes als die Kodierungskosten.",
            "Lassen Sie sonst nichts auf dem Rechner laufen. Builds, Linter und Browser-Tabs konkurrieren alle um dieselbe CPU und GPU.",
            "Geben Sie eine Spanne an, nicht nur einen Mittelwert. Der ungünstigste Fall von 82 Sekunden entstand durch eine ungewöhnlich lange Antwort, und genau dieser Fall läuft in den Timeout.",
            "Halten Sie Korrekturen sichtbar. Die Dokumentation sagt, wie der alte Wert lautete und warum er falsch war, damit niemand ihn in einem alten Commit wiederentdeckt und ihm vertraut.",
          ],
        },
        "Die übergeordnete Gewohnheit ist dieselbe, die hinter dem ganzen Projekt steht und in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) beschrieben ist: festhalten, was gemessen wurde, einschließlich der Fehler, denn sonst wiederholt die nächste Person sie.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
