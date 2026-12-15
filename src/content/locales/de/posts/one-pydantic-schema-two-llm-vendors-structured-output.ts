// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Pydantic-Schema, zwei LLM-Anbieter: natives Parsing vs. JSON-Modus",
  "description": "Dieselben Pydantic-Modelle steuern strukturierte Ausgabe über Anthropics natives Parsing und Groqs JSON-Modus. Zusatzfelder verbieten, Abbrüche erkennen, validieren statt reparieren.",
  "tags": [
    "LLM",
    "Strukturierte Ausgabe",
    "Pydantic",
    "JSON Schema",
    "Anthropic",
    "Groq",
    "Python",
  ],
  "seoTitle": "Strukturierte Ausgabe mit Pydantic über mehrere LLM-Anbieter",
  "sections": [
    {
      "heading": "Das Problem: ein Antwortvertrag, zwei sehr unterschiedliche APIs",
      "body": [
        "[ResearchForge](/work/researchforge) fordert von einem Modell pro Paper drei strukturierte Objekte an: eine Zusammenfassung, eine Analyse der Forschungslücken und eine Literaturübersicht. Diese Aufrufe können an claude-opus-5 von Anthropic oder an qwen3.6-27b bei Groq gehen, und dem Rest der Anwendung muss es egal sein, wer geantwortet hat. Dieser Artikel zeigt die Mechanik, mit der ein Satz Pydantic-Modelle für beide die einzige Quelle der Wahrheit ist, für alle, die strukturierte Ausgabe über mehr als einen Anbieter verdrahten.",
        "Warum die Schemas ausdrückliche Möglichkeiten zum Ablehnen enthalten und warum fehlerhafte Ausgabe verworfen wird, behandelt [Ein LLM dazu bringen, zuzugeben, dass das Paper das nicht sagt](/blog/making-an-llm-admit-the-paper-does-not-say). Hier geht es um das Wie.",
      ],
    },
    {
      "heading": "Strikte Modelle: verbieten, was man nicht angefragt hat",
      "body": [
        "Alle Antwortmodelle teilen eine Konfiguration:",
        {
          "caption": "Aus src/schemas/analysis.py (eine Beschreibung gekürzt).",
        },
        "`extra=\"forbid\"` erfüllt zwei Aufgaben. Es lässt `model_json_schema()` `additionalProperties: false` ausgeben, was strikte Modi für strukturierte Ausgabe erwarten, und es lässt die Validierung eine Antwort ablehnen, die Felder enthält, nach denen niemand gefragt hat. Auch die Feldbeschreibungen sind Teil des Vertrags: Sie landen in dem Schema, das das Modell liest, deshalb sind sie als Anweisungen formuliert.",
      ],
    },
    {
      "heading": "Anthropic: natives, schemagebundenes Parsing",
      "body": [
        "Das Anthropic-SDK kann das Pydantic-Modell direkt übernehmen und eine validierte Instanz zurückgeben:",
        {
          "caption": "Aus src/rag/llm/anthropic_provider.py, Fehlerübersetzung ausgelassen.",
        },
        "Eingeschränkte Generierung beseitigt den häufigsten Fehler, eine Antwort, die Fließtext ist, in Code-Fences steht oder fast gültiges JSON ist. Sie erspart aber nicht den Blick darauf, warum das Modell aufgehört hat. `_check_stop_reason` lehnt zwei Fälle ab, bevor der Ausgabe vertraut wird: `refusal`, wenn das Modell die Verarbeitung des Dokuments abgelehnt hat, und `max_tokens`, wenn die Antwort abgeschnitten wurde, bevor sie fertig war. Eine abgeschnittene Antwort kann trotzdem als erfolgreiche Response ankommen, daher ist die Prüfung des Stop-Grunds nicht optional. Fehlt `parsed_output` oder ist es keine Instanz des angeforderten Modells, wird es erneut validiert statt ihm zu vertrauen.",
      ],
    },
    {
      "heading": "Groq: JSON-Modus, das Schema im Prompt, dann Validierung",
      "body": [
        "Groq bietet eine OpenAI-kompatible API, hier mit `httpx` aufgerufen statt über ein zusätzliches SDK, weil ein einziger Endpunkt keine Abhängigkeit rechtfertigt. Schemagebundene Ausgabe ist dort nicht für jedes Modell verfügbar, also tut der Provider drei Dinge:",
        {
          "steps": [
            "response_format json_object anfordern, damit die Antwort syntaktisch gültiges JSON ist",
            "Das exakte JSON Schema aus model_json_schema() an den System-Prompt anhängen",
            "finish_reason \"length\" als abgeschnitten ablehnen",
            "Parsen, dann output_model.model_validate()",
            "Jeder Fehler wirft LLMResponseError",
          ],
          "caption": "Der strukturierte Pfad für Groq in src/rag/llm/groq_provider.py.",
        },
        "Das Schema wird wörtlich eingefügt, nicht in Prosa beschrieben, weil eine Beschreibung eine zweite Quelle der Wahrheit ist, die sich vom Modell entfernt. Die angehängte Anweisung sagt dem Modell außerdem, die im Schema vorgesehene Art des Ablehnens zu verwenden, eine leere Liste oder das Feld für unzureichende Belege, statt Inhalte zu erfinden.",
        "Ein kleines Zugeständnis: Wenn das Modell ansonsten gültiges JSON in einen Markdown-Code-Fence packt, wird der Fence vor dem Parsen entfernt. Das ist Darstellung, nicht Inhalt. Das JSON darin bleibt unangetastet, und ist es nicht gültig, schlägt der Aufruf trotzdem fehl. Es gibt keine Rettung per Regex, kein Teilobjekt und keine Reparatur eines Beinahe-Treffers, weil eine zusammengeflickte Analyse eine erfundene ist.",
      ],
    },
    {
      "heading": "Nachweisen, dass Keys und Modelle tatsächlich funktionieren",
      "body": [
        "Jeder automatisierte Test läuft gegen einen Fake-Provider, was die Suite kostenlos und deterministisch hält, aber nichts darüber beweist, ob ein konfigurierter Modellname existiert oder ob dieses Modell strukturierte Ausgabe erzeugen kann. Der Katalog von Groq ändert sich, und der Standard-Modellname stammte aus einer Spezifikation, nicht aus der Live-Modellliste.",
        "Deshalb gibt es pro Provider einen Opt-in-Live-Smoke-Test, der übersprungen wird, sofern nicht `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` gesetzt und der Key dieses Providers vorhanden ist, sodass er in der CI nie versehentlich losgehen kann. Jeder ist ein winziger Roundtrip, gezielt durch den strukturierten Pfad, also Anthropics Parsing und Groqs JSON-dann-Validieren, weil ein Modell einen reinen Textaufruf bestehen und trotzdem bei jedem strukturierten scheitern kann. Kein Key wird je ausgegeben; Fehlermeldungen nennen die Umgebungsvariable.",
      ],
    },
    {
      "heading": "Was der restliche Code sieht",
      "body": [
        "Aufrufer rufen `generate_structured(system=..., prompt=..., output_model=Summary)` auf und bekommen ein validiertes `Summary` oder eine projekteigene Exception zurück. SDK-Typen der Anbieter tauchen nur im jeweiligen Modul des Providers auf. Das ermöglicht es einem Router, zwischen Providern zu wählen, wie in [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider) beschrieben, ohne dass der Analysecode etwas über einen der beiden erfährt. Das vollständige System steht in der [ResearchForge-Fallstudie](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
