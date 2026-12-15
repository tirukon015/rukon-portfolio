// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Performance-Gate, das keinen Fehlalarm mehr schlägt: Mediane und eine Rauschgrenze",
  "description": "Ein Benchmark-Vergleich zwischen Baseline und aktuellem Stand meldete Regressionen bei identischem Code. Mediane aus drei Läufen und das Ignorieren winziger Werte machten das Gate verlässlich.",
  "tags": [
    "Benchmarking",
    "Performance-Tests",
    "CI",
    "Vitest",
    "Git worktree",
    "Regressionstests",
  ],
  "seoTitle": "Stabile Benchmark-Regression-Gates mit Medianen",
  "sections": [
    {
      "heading": "Ein Gate, das bei unverändertem Code fehlschlug",
      "body": [
        "Vor einer großen Überarbeitung der [RPOMS Print Engine](/work/rpoms-print-engine) am 25. September 2026 wurde der letzte Commit davor als Baseline getaggt, mit einer Anforderung: Die Überarbeitung darf den Softwarepfad nicht langsamer machen. Um das zu prüfen, schrieb ich ein Vergleichswerkzeug und ein Regression-Gate. Bei einem erneuten Lauf meldeten Einzelläufe Regressionen in Codepfaden, die in beiden Commits identisch waren.",
        "Wenn Sie in der CI eine Performance-Prüfung haben, die zufällig fehlschlägt und so lange neu gestartet wird, bis sie besteht, erklärt diese Notiz, warum das bei kleinen Zahlen passiert, und die zwei Regeln, die es hier behoben haben.",
      ],
    },
    {
      "heading": "Wie der Vergleich funktioniert",
      "body": [
        "Das Werkzeug checkt den Baseline-Tag in einen temporären Git-Worktree aus, kopiert die aktuelle Benchmark-Testdatei hinein, damit beide Seiten dasselbe messen, und verlinkt das vorhandene `node_modules`, statt neu zu installieren. Unter Windows ist dieser Link eine Directory Junction, die keine besonderen Rechte braucht. Es führt den Benchmark auf der Baseline aus, entfernt den Worktree, führt ihn erneut auf dem Arbeitsverzeichnis aus und schreibt einen Markdown-Bericht mit einem Delta für jede Kennzahl.",
        "Der Benchmark selbst treibt die echte Pipeline an, vom Scan über Erkennung, Vorlage, Rendern und Warteschlange bis zu den Bluetooth-Schreibvorgängen, gegen einen simulierten Drucker, bei 1, 10, 25, 50 und 100 Etiketten. Er erfasst elf Kennzahlen pro Lauf: Start, Scan-Verarbeitung, Erkennung, Vorlagenauflösung, Rendern, Raster, Wartezeit in der Warteschlange, Druckereinrichtung, Zeilenübertragung, gesamte Zykluszeit und Etiketten pro Minute.",
        {
          "label": "Was diese Zahlen sind",
          "text": "Sie messen den Softwarepfad mit einem simulierten Drucker. Etwa 1,500 Etiketten pro Minute bei 100 Etiketten sind eine Obergrenze für unsere Seite, keine Geschwindigkeit, die irgendjemand sehen wird. Der physische Drucker ist weit langsamer, und seine echten Zahlen müssen von der Hardware kommen.",
        },
      ],
    },
    {
      "heading": "Warum kleine Kennzahlen lügen",
      "body": [
        "Mehrere dieser Kennzahlen sind winzig. Ein Etikett zu rendern dauert im warmen Zustand im Schnitt einen Bruchteil einer Millisekunde. Das Raster zu bauen dauert eine bis vier. In dieser Größenordnung wird ein einzelner Lauf von Dingen dominiert, die mit dem Code nichts zu tun haben: JIT-Aufwärmen beim ersten Rendern, Garbage Collection und Timer-Jitter im simulierten Transport.",
        "Der endgültige Bericht zeigt noch, wie das aussieht. Im Lauf mit einem Etikett stieg der Rasterschritt von 2 ms auf der Baseline auf 4 ms im neuen Code. Als Prozentsatz sind das +100%. Als Tatsache sind es zwei Millisekunden bei einer Stichprobe, in einem Schritt, dessen Code sich in keiner relevanten Weise geändert hat. Die Renderzeiten zeigen bei anderen Größen aus demselben Grund +200% und +300%: Die Baseline liegt bei wenigen Hundertstel Millisekunden.",
        "Ein Gate, das Einzelläufe prozentual vergleicht, meldet diese jedes Mal. Und ein Gate, das bei Rauschen fehlschlägt, wird ignoriert, was schlimmer ist, als gar kein Gate zu haben.",
      ],
    },
    {
      "heading": "Zwei Regeln",
      "body": [
        "Die erste Regel: jede Konfiguration dreimal ausführen und Mediane vergleichen. Ein Median aus drei ignoriert einen Ausreißer in jede Richtung, und genau diese Form haben eine GC-Pause oder ein kalter JIT.",
        "Die zweite Regel: Eine Kennzahl gilt nur dann als Regression, wenn alle drei der folgenden Bedingungen erfüllt sind.",
        {
          "caption": "Aus dem Vergleichswerkzeug, zur besseren Lesbarkeit umbenannt.",
        },
        "Der Baseline-Wert muss mindestens 10 ms betragen, damit Kennzahlen, die zu klein für eine verlässliche Messung sind, das Gate nicht scheitern lassen können. Die Änderung muss mehr als 15 Prozent betragen, damit normale Schwankungen bei größeren Zahlen durchgehen. Und sie muss absolut mehr als 5 ms betragen, damit auch eine Änderung von 16 Prozent bei einer Kennzahl von 12 ms, also 2 ms, nicht zählt. Etiketten pro Minute, wo höher besser ist, schlägt bei einem Rückgang von mehr als 15 Prozent fehl.",
        "Mit diesen Regeln bestand der erneute Lauf. Der Gesamtzyklus für 100 Etiketten lag auf der Baseline bei 3,982 ms und nach der Überarbeitung bei 3,968 ms, und jede Gesamtzahl blieb innerhalb von etwa fünf Prozent der Baseline. Das sind die Zahlen, die das Gate schützen soll, und sie sind groß genug, um sie zu messen.",
      ],
    },
    {
      "heading": "Was ich beibehalten würde",
      "body": [
        "Die winzigen Kennzahlen stehen weiterhin im Bericht. Sie sind lesenswert, denn ein Sprung von 2 ms auf 40 ms bei der Rasterzeit wäre einen Blick wert. Sie entscheiden nur nicht über den Build. Das Gate entscheidet anhand dessen, was messbar ist; den Rest liest ein Mensch.",
        "Der Worktree-Trick ist der andere Teil, der sich zu kopieren lohnt. Gegen einen getaggten Commit auf demselben Rechner, im selben Lauf und mit demselben Benchmark-Code zu vergleichen, beseitigt den Großteil der Schwankungen, die entstehen, wenn man gegen eine Zahl vergleicht, die vor Wochen auf anderer Hardware gespeichert wurde.",
        "Nichts davon sagt etwas über den physischen Drucker aus. Ihn zu messen ist eine eigene Aufgabe, mit Zeiten pro Stufe, die aus den eigenen Antworten des Druckers erfasst werden, und wird in einem späteren Artikel über die Instrumentierung der Druckpipeline beschrieben.",
      ],
    },
  ],
};
