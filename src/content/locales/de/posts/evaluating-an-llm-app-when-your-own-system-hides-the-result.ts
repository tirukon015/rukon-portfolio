// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine LLM-App evaluieren, wenn das eigene System das Ergebnis verbirgt",
  "description": "Eine produktive LLM-App ohne gelabelte Daten evaluieren und drei Ursachen plausibler, aber falscher Messwerte: ein inhaltsbasierter Cache, ein CDN und ein zu guter Fallback.",
  "tags": [
    "LLM",
    "Evaluierung",
    "Caching",
    "Observability",
    "AI Engineering",
    "Testen",
  ],
  "seoTitle": "LLM-App messen: Fallen bei Cache, CDN und Fallback",
  "sections": [
    {
      "heading": "Das Problem: ein System messen, das darauf ausgelegt ist, sich still zu erholen",
      "body": [
        "Eine gut gebaute LLM-Anwendung verbirgt Fehler vor ihren Nutzern. Sie cacht Ergebnisse, wiederholt Anfragen, weicht auf einen anderen Anbieter aus und zeigt freundliche Fehlermeldungen. Jede dieser Maßnahmen ist im Produktivbetrieb richtig, und jede kann eine Evaluierung lügen lassen. Dieser Artikel richtet sich an alle, die ihr eigenes produktives LLM-Feature messen, und beschreibt drei Stellen, an denen [ResearchForge](/work/researchforge) plausible, aber falsche Zahlen lieferte, und was die tatsächliche Antwort sichtbar machte.",
        "Der Rahmen: ein Universitätsprojekt, das akademische PDFs mit zwei Anbietern hinter einer gemeinsamen Schnittstelle analysiert, Groqs qwen3.6-27b als konfiguriertem Primäranbieter und Anthropics claude-opus-5 als automatischem Fallback. Die Evaluierung lief gegen das produktive System mit fünf frei verfügbaren arXiv-Papern in drei Konfigurationen, insgesamt fünfzehn Live-Uploads.",
      ],
    },
    {
      "heading": "Was man misst, wenn es keine Ground Truth gibt",
      "body": [
        "Accuracy, Precision, Recall und F1 brauchen gelabelte Antworten. Es gibt nicht die eine korrekte Literaturübersicht zu einem Paper, und das Projekt hatte keinen gelabelten Satz korrekter Forschungslücken. Jede Klassifikationsmetrik wäre also eine als Strenge getarnte Erfindung gewesen. Keine wird berichtet.",
        "Was sich ohne Ground Truth beobachten lässt, sagt dennoch viel: ob jeder Lauf abgeschlossen wurde, welcher Anbieter ihn tatsächlich erzeugt hat, ob der Fallback ausgelöst wurde, die Latenz, wie viel Struktur die Ausgabe enthielt und ob ungültige Ausgaben abgewiesen werden. Über die zehn abgeschlossenen Läufe hinweg dauerte eine neue Analyse eines vollständigen Papers im Median 98,8 Sekunden, zwischen 72,6 und 115,2. Auch Ausgabemengen wurden erfasst, etwa im Median neun Forschungslücken pro Paper, mit dem ausdrücklichen Hinweis, dass sie messen, wie viel erzeugt wurde, nicht ob es richtig war.",
        "Ein weiteres ehrliches Ergebnis gehört hierher: Keine der zehn Analysen meldete unzureichende Evidenz. Bei vollständigen, gut strukturierten Papern ist das zu erwarten, bedeutet aber, dass die Evaluierung den Ablehnungspfad nie durchlaufen hat. Diese Schutzmaßnahme wird durch die automatisierte Testsuite verifiziert, nicht durch dieses Korpus.",
      ],
    },
    {
      "heading": "Falle eins: Der Cache beantwortete eine Frage, die ihm niemand gestellt hatte",
      "body": [
        "ResearchForge cacht Analysen anhand eines Hashs des extrahierten Textes eines Papers, bewusst nicht nach Nutzer oder Anbieter, sodass ein zweiter Upload desselben Papers das erste Ergebnis wiederverwendet. Im Produktivbetrieb ist das genau richtig. In einer Evaluierung, die dieselben Paper unter verschiedenen Anbieterkonfigurationen hochlädt, bedeutet es, dass die zweite Konfiguration die Ergebnisse der ersten ausgeliefert bekommen kann.",
        "Das passierte zweimal. Einmal lieferten zwei Paper erfolgreiche Antworten unter einer Konfiguration, die eigentlich einen anderen Anbieter testen sollte. Ein anderes Mal war die Fixture des Cache-Tests selbst noch aus einem früheren Lauf gecacht, sodass der \"erste Upload\" gar kein erster Upload war. Beide Male sahen die Zahlen gut aus.",
        "Keines von beiden war ein Fehler im Cache, der sich wie vorgesehen verhielt. Beides waren Messfehler, behoben, indem die betreffenden Cache-Zeilen vor dem Messen gelöscht wurden. Die allgemeine Lehre ist die, die man sich merken sollte: Eine Optimierung, die die Korrektheit wahrt, kann ein Experiment stillschweigend entwerten. Jede gecachte Antwort trägt ein `cache_hit`-Flag, und eine Evaluierung sollte es prüfen, bevor sie einer Latenz oder einem Anbietervergleich vertraut.",
      ],
    },
    {
      "heading": "Falle zwei: Das CDN ersetzte genau den Fehler, der alles erklärte",
      "body": [
        "Die eigene Domain wird über ein Content Delivery Network ausgeliefert, das den Fehlertext des Origins durch eine kurze generische Meldung ersetzt. Jede fehlgeschlagene Analyse sah deshalb gleich aus und enthielt keine Erklärung, ganz gleich, was tatsächlich schiefgelaufen war.",
        "Dieselben Anfragen direkt an den Origin der Anwendung geschickt, lieferten die echte Meldung des Anbieters. Sie benannte das Limit hinter dem gesamten Evaluierungsergebnis: Das Free Tier des Primäranbieters erlaubt 7.000 Input-Tokens pro Minute, und jedes Paper im Korpus brauchte in einem einzigen Aufruf mehr als das. Ohne den Umweg am CDN vorbei wäre der zentrale Befund ein generischer Fehler geblieben.",
        {
          "label": "Praktische Regel",
          "text": "Wenn Fehler am Edge alle gleich aussehen, reproduzieren Sie sie am Origin, bevor Sie Theorien aufstellen. Ihre Anwendung sagt Ihnen vielleicht genau, was falsch ist, nur einen Hop weiter drinnen.",
        },
      ],
    },
    {
      "heading": "Falle drei: Der Fallback funktionierte so gut, dass er einen toten Anbieter verbarg",
      "body": [
        "Die drei Konfigurationen ergeben nur gemeinsam gelesen Sinn:",
        {
          "head": [
            "Konfiguration",
            "Abgeschlossen",
            "Durch den konfigurierten Primäranbieter",
          ],
          "rows": [
            [
              "Claude primär, beide aktiviert",
              "5 von 5",
              "5 von 5",
            ],
            [
              "Groq primär, beide aktiviert",
              "5 von 5",
              "0 von 5",
            ],
            [
              "Nur Groq, Claude abgeschaltet",
              "0 von 5",
              "0 von 5",
            ],
          ],
          "caption": "Live-Evaluierung des produktiven Systems, fünf Paper pro Konfiguration.",
        },
        "Die zweite Zeile ist die gefährliche. Jedes Paper wurde abgeschlossen, die Oberfläche zeigte keinen Fehler, und ein Nutzer hätte nichts bemerkt, aber keine einzige dieser Analysen stammte von dem Anbieter, den der Betreiber ausgewählt hatte. Der Fallback tat genau, wofür er gebaut war, und machte gerade dadurch, dass er es perfekt tat, einen Anbieter unsichtbar, der kein einziges Paper analysieren konnte. Die dritte Konfiguration kam während der Evaluierung gezielt hinzu, weil die zweite jedes Mal auf den Fallback ausgewichen war und damit den Fallback statt Groq gemessen hatte.",
        "Der Fehler war aus einem einzigen Grund erkennbar: Jede gespeicherte Analyse hält fest, welcher Anbieter und welches Modell sie tatsächlich erzeugt haben und ob der Fallback verwendet wurde, und die Ergebnisse wurden nach diesem Eintrag gruppiert statt nach Konfiguration. Eine Gruppierung nach Konfiguration hätte gemeldet, dass beide Anbieter vergleichbar abschneiden, während zweimal derselbe Anbieter gemessen wurde. Die Fallback-Regeln selbst stehen in [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "Was ich beim nächsten Mal von Anfang an tun würde",
      "body": [
        {
          "items": [
            "Jedes Ergebnis danach gruppieren, was das System als tatsächlich geschehen festgehalten hat, niemals danach, was die Konfiguration verlangt hat.",
            "Alles, was aus dem Gedächtnis antworten kann, vor dem Messen abschalten oder leeren, und das Flag prüfen, das anzeigt, dass es das getan hat.",
            "Eine Konfiguration ohne Sicherheitsnetz laufen lassen, damit die eigene Fehlerrate einer Komponente gemessen wird und nicht die ihres Retters.",
            "Fehler am Origin lesen, nicht durch Schichten hindurch, die sie höflich machen sollen.",
            "Die Gefährdungen der Validität benennen: fünf englischsprachige Paper aus einem Fachgebiet, jedes einmal pro Konfiguration analysiert und von mir statt unabhängig bewertet.",
          ],
        },
        "Das ehrliche Fazit der Evaluierung lautet: ResearchForge ist in der Architektur zweigleisig und in der Wirkung eingleisig, und die Projektseite sagt das auch. Wie der Cache funktioniert, steht in [LLM-Analysen per Content-Hash cachen](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
