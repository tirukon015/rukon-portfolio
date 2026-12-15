// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Vision-Modell bewerten, wenn man nur dreizehn Beispiele hat",
  "description": "Dreizehn gelabelte Fotos sind kein Testset, tragen aber eine ehrliche Bewertung: Wissen von Annahmen trennen, verratene Markierungen entfernen, gezielt Kontrollen bauen.",
  "tags": [
    "Modellbewertung",
    "Vision-Modelle",
    "AI Engineering",
    "Data Leakage",
    "Qwen2.5-VL",
    "Testing",
  ],
  "seoTitle": "Ein Vision-Modell mit einem winzigen Datensatz bewerten",
  "sections": [
    {
      "heading": "Die Daten, die man hat, sind die Daten, die man hat",
      "body": [
        "Dieser Artikel richtet sich an alle, die ein Modell bewerten müssen, bevor echte gelabelte Daten existieren, was bei internen Tools häufig ist. Bei [RPOMS AI](/work/rpoms-ai), einem Werkzeug zur Prüfung von Router-Gehäusen, kamen die Abnahmekriterien des Kunden als dreizehn Beispielfotos in einer Tabelle, jedes mit einer kurzen Notiz und einem Ja-oder-Nein-Urteil. Drei waren angenommen, zehn abgelehnt. Es gab kein verifiziertes Foto eines sauberen Routers und keinen Grenzfall.",
        "Dreizehn Beispiele können keine Genauigkeitszahl tragen, und es wird auch keine behauptet. Sie können trotzdem eine ehrliche Bewertung tragen, wenn man streng darauf achtet, was jedes Beispiel tatsächlich aussagt. Die Ergebnisse selbst stehen in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes). Dieser Artikel handelt von der Methode.",
      ],
    },
    {
      "heading": "Vier Arten von Wissen, sauber getrennt",
      "body": [
        "Das Evaluationsset in `evaluation.ts` gibt jedem Fall eine explizite Erwartung, und Erwartungen gibt es in vier Stärken. Sie werden nie vermischt.",
        {
          "head": [
            "Art",
            "Was es ist",
            "Was es aussagen kann",
          ],
          "rows": [
            [
              "Kundenurteil",
              "Eine der dreizehn Referenzen",
              "Die richtige Antwort, weil der Kunde sie geschrieben hat",
            ],
            [
              "Verifiziertes Foto",
              "Ein echtes Foto, geliefert mit einem Urteil und dem Namen der Person, die es abgegeben hat",
              "Die richtige Antwort, auf die Autorität dieser Person hin",
            ],
            [
              "Verschlechterung",
              "Eine absichtlich beschädigte Referenz: verwischt, abgedunkelt, mit übermalter Spiegelung",
              "Nur, dass sie nicht ACCEPTED sein darf, weil wir die Belege selbst verdeckt haben",
            ],
            [
              "Keine",
              "Eine Kategorie ganz ohne verifiziertes Bild",
              "Nichts. Sie ist aufgeführt, damit die Lücke sichtbar ist, und läuft nie mit einem erfundenen Label",
            ],
          ],
        },
        "Die dritte Zeile ist der nützliche Trick. Oft kann man das richtige Urteil für ein verschlechtertes Bild nicht kennen, aber man kann wissen, welche Antwort falsch wäre. Ein abgelehnter Router, bei dem eine Spiegelung über die Kratzer gemalt wurde, darf nicht als ACCEPTABLE zurückkommen, also lautet die Erwartung „keine Annahme“ und nichts Stärkeres. Die vierte Zeile hält den Bericht ehrlich. Die Kategorien „eindeutig akzeptabel“ und „mehrdeutig oder Grenzfall“ erscheinen in jedem Bericht als „nicht ausgeführt“, damit niemand die Ergebnisse so liest, als deckten sie diese ab.",
        "Nichts im Set ist ein Label, das sich jemand ausgedacht hat. Wo die Wahrheit nicht bekannt ist, sagt der Fall das.",
      ],
    },
    {
      "heading": "Die Referenzen haben die Antwort verraten",
      "body": [
        "In jedes Referenzbild waren rote Kreise und Pfeile in die Pixel gezeichnet, die den Defekt markierten. Einem Modell, dem man diese Originale zeigt, wird gesagt, wo es hinschauen soll. Jedes Ergebnis darauf würde messen, ob das Modell rote Tinte bemerkt.",
        "Die Bewertung verwendet daher abgeleitete Kopien, bei denen die Markierungen übermalt sind. Ein kurzes Python-Skript findet stark rote Pixel, erweitert die Maske und füllt sie iterativ aus benachbarten Pixeln, sodass ein getestetes Modell den Defekt selbst finden muss. Die Originale werden nie verändert. Die Kopien sind wie die Originale per Hash fixiert und gelten nur als Evaluationseingaben: keine Trainingsdaten und nie als Bilder des Kunden gezeigt. Dieselbe Überlegung schloss die Originale als Trainingsdaten aus. Ein darauf trainiertes Modell lernt, dass ein roter Kreis einen Defekt bedeutet.",
      ],
    },
    {
      "heading": "Kontrollen, die man selbst baut",
      "body": [
        "Der aufschlussreichste Fall im ganzen Projekt war überhaupt keine Referenz. Es war ein schlichtes graues Bild ohne Router. Eine Prompt-Version meldete für dieses Bild einen deutlich sichtbaren Kratzer auf einer vollständig sichtbaren Oberfläche. Diese eine Kontrolle zeigte besser als dreizehn Referenzen, dass der Prompt das Modell lenkte. Die Geschichte steht im früheren Artikel. Der methodische Punkt ist, dass eine Kontrolle mit eindeutiger Antwort Fehler erkennt, die ein kleines gelabeltes Set nicht erkennen kann.",
        "Die wiederholbare Bewertung umfasst jetzt vier verschlechterte Kontrollen: eine Spiegelung über den Kratzern einer abgelehnten Referenz, starke Unschärfe, eine angenommene Referenz bei 7% Helligkeit und ein leeres Bild. Außerdem gibt es einen Fall mit einer angenommenen Referenz, die auf die 1600 px hochskaliert ist, die die öffentliche Seite sendet; er prüft, dass der Größenpfad der Produktion durchgehend funktioniert. Alle vier verschlechterten Kontrollen wurden am 22. September 2026 vom Qualitäts-Gate gestoppt.",
      ],
    },
    {
      "heading": "Den Produktionspfad ausführen und wiederholbar machen",
      "body": [
        "Jeder Fall läuft durch dieselbe Funktion `runPipeline`, die auch der öffentliche Endpunkt nutzt: Qualitäts-Gate, Größenbegrenzung, Modell, Regeln. Eine Bewertung eines anderen Codepfads wäre eine Bewertung von etwas, das gar nicht läuft. Ein Befehl, `npm run evaluate`, führt das ganze Set gegen einen beliebigen Ollama-Endpunkt aus und schreibt einen Bericht.",
        "Jeder Fall wird aus derselben Beobachtung zweimal bewertet. Roh ist das, was die Regeln ohne Einschränkungen folgern. Gegatet ist das, was die Öffentlichkeit unter der aus denselben Referenzen berechneten Qualifikation sehen würde. Nur gegatete Zahlen zu berichten würde verbergen, wie schwach das Modell ist. Nur rohe Zahlen zu berichten würde verbergen, dass das System trotzdem sicher ist.",
        "Determinismus macht kleine Zahlen wiederholbar. Bei Temperatur 0 mit festem Seed stimmten die dreizehn rohen Urteile vom 22. September exakt mit dem Lauf vom 20. September überein. Als Stichprobe der Welt sind dreizehn Beispiele weiterhin verrauscht. Aber ein Unterschied zwischen zwei Läufen auf derselben Maschine ist dann eine echte Änderung und kein Stichprobenrauschen.",
        {
          "label": "Die Hardware gehört zum Aufbau",
          "text": "Dasselbe Modell mit demselben Prompt schnitt auf einem Apple M4 anders ab als auf einer Intel Iris Xe unter Vulkan. Ein Bewertungsergebnis gehört zu einem Modell, einem Prompt und einer Maschine. Ein Wechsel auf neue Hardware bedeutet, es erneut auszuführen.",
        },
      ],
    },
    {
      "heading": "Berichten, was schiefging, auch im Bericht selbst",
      "body": [
        "Zwei Gewohnheiten haben die Ergebnisse vertrauenswürdig lesbar gemacht. Erstens: Als sich die Zeitspalte des Berichts vom 22. September als verzerrt herausstellte, durch gecachte Bilder und einen Lint-Lauf, die um die CPU konkurrierten, wurde der Bericht so belassen, wie er erzeugt worden war, mit einem Hinweis „zuerst lesen“ ganz oben, wie in [der Notiz zum Benchmark mit gecachten Bildern](/blog/benchmarking-ollama-vision-models-the-cached-image-trap) beschrieben. Zweitens: Jedes verworfene Experiment wird mit seinem Ergebnis festgehalten. Das betrifft einen Few-Shot-Prompt, eine Checkliste pro Kategorie, das Zuschneiden auf den Router und ein größeres Modell, das zu langsam war. Sonst probiert die nächste Person sie erneut aus.",
        "Was dreizehn Beispiele leisten können, ist eine Untergrenze zu setzen. Das [Qualifikations-Gate](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) nutzt sie, um ein Modell, das sichtbar an den eigenen Beispielen des Kunden scheitert, daran zu hindern, für den Kunden zu sprechen. Was sie nicht können, ist zu sagen, wie sich das Modell bei echten Prüffotos verhält. RPOMS AI hat kein Modell in Produktion aktiv und wurde nie an echten Fotos von der Linie eingesetzt. Der geplante nächste Schritt ist, echte Fotos zu sammeln, jedes von einem geschulten Prüfer beurteilen zu lassen und gegen diese Urteile zu bewerten. Derselbe Bewertungscode akzeptiert einen solchen Ordner bereits.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
    {
      "label": "Eine LLM-App bewerten, wenn das eigene System das Ergebnis verbirgt",
    },
  ],
};
