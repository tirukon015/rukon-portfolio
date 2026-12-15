// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der Plan sagte RAG. Die Paper sagten: Schick das Ganze.",
  "description": "ResearchForge war als Retrieval-Pipeline geplant. Gemessene Paper passen vollständig ins Kontextfenster, also wird der Volltext gesendet und nur ein wirklich übergroßes Dokument aufgeteilt.",
  "tags": [
    "LLM",
    "RAG",
    "Chunking",
    "Long Context",
    "Python",
    "AI Engineering",
  ],
  "seoTitle": "Wann man nicht chunken sollte: ganze Paper als LLM-Kontext",
  "sections": [
    {
      "heading": "Sollte man ein Paper in Chunks teilen, bevor man ein Modell dazu befragt?",
      "body": [
        "Wenn Sie ein LLM-Feature über Dokumenten bauen, lautet der Standardrat, sie in Chunks zu teilen, die Chunks einzubetten und die relevanten abzurufen. Das ist Retrieval-Augmented Generation, und für einen großen Korpus ist es die richtige Antwort. Für die Analyse jeweils eines einzelnen Dokuments kann es die falsche Antwort sein, und eine teure. So bin ich bei [ResearchForge](/work/researchforge) zu diesem Schluss gekommen, einem Universitätsprojekt, das ein wissenschaftliches Paper liest und eine Zusammenfassung, eine Analyse von Forschungslücken und ein Literaturreview schreibt.",
        "Der Projektplan, geschrieben im August 2026, bevor es irgendein Feature gab, war ein RAG-Plan. Er hatte Meilensteine für Chunking und Embedding, Retrieval und Q&A sowie eine Datenbanktabelle für Vektor-Chunks. Das ausgelieferte System macht für die Analyse nichts davon. Es sendet das ganze Paper. Der Plan trägt jetzt einen Vermerk, dass der Produktionspfad eine im Volltext verankerte Generierung ist und nicht als RAG beschrieben werden darf, denn genau das ist er.",
      ],
    },
    {
      "heading": "Was eine Lückenanalyse tatsächlich braucht",
      "body": [
        "Eine Forschungslücke ist oft eine Beziehung zwischen zwei weit auseinanderliegenden Teilen eines Papers: eine in Abschnitt sechs eingeräumte Einschränkung, die eine Behauptung aus Abschnitt drei untergräbt. Ein Retriever, der die fünf Chunks liefert, die einer Frage am ähnlichsten sind, legt dem Modell nicht zuverlässig beide vor, weil keiner der beiden Chunks für sich der Frage ähnelt. Abschnittsübergreifendes Schlussfolgern ist genau das, was Chunking zerstört, und genau davon hängt die Lückenanalyse ab.",
        "Das als Fallback konfigurierte Modell, Anthropics claude-opus-5, hat ein Kontextfenster von 1,000,000 Tokens. Ein typisches Paper ist ein kleiner Bruchteil davon. Die Arbeitsannahme wurde also: Wenn das Paper passt, schick alles.",
      ],
    },
    {
      "heading": "Die Messung, die es entschied",
      "body": [
        "Der Evaluationskorpus aus fünf Papern, der auf dem deployten System verwendet wurde, lieferte die Zahlen. Jedes Paper wurde am Stück analysiert, ohne dass etwas abgeschnitten wurde:",
        {
          "head": [
            "Paper (arXiv-ID)",
            "Seiten",
            "Extrahierte Zeichen",
            "Chunks",
          ],
          "rows": [
            [
              "1903.10676",
              "6",
              "23,767",
              "1",
            ],
            [
              "1706.03762",
              "15",
              "39,489",
              "1",
            ],
            [
              "2004.04228",
              "13",
              "46,601",
              "1",
            ],
            [
              "1810.04805",
              "16",
              "63,578",
              "1",
            ],
            [
              "2005.11401",
              "19",
              "69,097",
              "1",
            ],
          ],
          "caption": "Extraktionsergebnisse aus dem ResearchForge-Evaluationskorpus: fünf frei verfügbare Paper.",
        },
        "Das größte lag unter 70,000 Zeichen. Der Wechsel zum Chunking ist bei 400,000 Zeichen angesetzt, grob 100,000 Tokens bei den üblichen vier Zeichen pro Token, ein bewusst konservativer Bruchteil des Fensters. Zeichen statt Tokens, weil das Zählen von Zeichen keine Tokenizer-Dependency braucht.",
        "Kontext mit dem ganzen Paper hat eigene echte Kosten, und sie zeigten sich in derselben Evaluation: Jeder Aufruf trägt das ganze Paper, und genau das brachte jede Anfrage über das Token-Kontingent pro Minute eines Providers. Das ist ein Kapazitätsproblem, kein Grund, das abschnittsübergreifende Schlussfolgern aufzugeben, und es ist als Einschränkung festgehalten, statt durch Chunking gelöst.",
      ],
    },
    {
      "heading": "Bedingtes Chunking für das Dokument, das wirklich nicht passt",
      "body": [
        "Chunking existiert weiterhin, als Map-Schritt, der nur oberhalb der Schwelle läuft. Jeder Chunk wird separat zusammengefasst, und die Zusammenfassungen werden anstelle des Papers aneinandergehängt; dann laufen dieselben drei Analyseaufrufe darüber. Der übliche Pfad bleibt unberührt: `chunk_text` gibt den Text unverändert zurück, wenn er passt, sodass der Aufrufer nie einen Sonderfall behandeln muss.",
        {
          "steps": [
            "Text extrahieren und bereinigen",
            "Länger als 400,000 Zeichen?",
            "Nein: das ganze Paper analysieren",
            "Ja: in Chunks von 40,000 Zeichen mit 2,000 Überlappung teilen",
            "Jeden Chunk zusammenfassen",
            "Die zusammengefügten Zusammenfassungen analysieren",
          ],
          "caption": "Der Pfad für lange Paper in src/services/analysis.py.",
        },
        "Wo ein Chunk endet, ist wichtiger als seine Größe. Einen Satz an einem festen Offset zu halbieren ist der Weg, auf dem Chunking Bedeutung zerstört. Deshalb sucht die Grenzsuche vom idealen Ende rückwärts, innerhalb der letzten 20 Prozent des Chunks, zuerst nach einem Absatzumbruch, dann nach einem Satzende, und akzeptiert erst danach den harten Offset:",
        {
          "caption": "Aus src/ingestion/chunking.py.",
        },
        "Der nächste Chunk beginnt am tatsächlichen Schnitt minus der Überlappung, nicht am geplanten, sodass die Überlappung echt bleibt, wenn die Grenze nach hinten gewandert ist. Eine Überlappung, die gleich groß oder größer als die Chunk-Größe ist, wird direkt abgelehnt, weil dann jeder Schritt nach vorn null oder negativ wäre und die Schleife nie endete.",
      ],
    },
    {
      "heading": "Ein Benennungsdetail, das Hunderte Aufrufe verhinderte",
      "body": [
        "Das Retrieval-Design aus dem Plan hatte eigene Chunking-Einstellungen, `CHUNK_SIZE` und `CHUNK_OVERLAP`, für Embeddings auf etwa tausend Zeichen ausgelegt. Die Analyse-Einstellungen heißen bewusst stattdessen `long_paper_chunk_size` und `long_paper_chunk_overlap`. Hätte eine Einstellung beide Chunker gesteuert, hätte ein Analyse-Chunk von tausend Zeichen für einen einzigen Upload Hunderte Modellaufrufe ausgelöst. Zwei verschiedene Aufgaben, zwei verschiedene Namen.",
      ],
    },
    {
      "heading": "Was nicht gebaut wurde, klar gesagt",
      "body": [
        "Das Retrieval-Gerüst aus dem Plan liegt noch im Repository: eine Embedding-Provider-Schnittstelle, eine Jina-Implementierung, die Anfragen aufbaut, aber bewusst keinen HTTP-Aufruf macht, und eine Tabelle für Vektor-Chunks. Nichts ruft irgendetwas davon auf, und sowohl die Fallstudie als auch die Schnittstelle sagen das. Verankertes Beantworten von Fragen über mehrere Paper hinweg, wo Retrieval seinen Platz wirklich verdienen würde, ist geplant und nicht begonnen.",
        "Der allgemeine Punkt ist nicht, dass RAG falsch ist. Er ist, dass die Entscheidung aus der Größe der Dokumente kommen sollte, die man tatsächlich hat, und aus der Art des Schlussfolgerns, die die Aufgabe braucht, gemessen, statt aus dem Architekturdiagramm, das alle zuerst zeichnen. Wie die drei Aufrufe verankert bleiben, sobald das Modell das ganze Paper hat, steht in [Ein LLM zugeben lassen, dass das Paper das nicht sagt](/blog/making-an-llm-admit-the-paper-does-not-say), und das Deployment, in dem sie laufen, in [FastAPI und Next.js als zwei Services hinter einem Vercel-Origin betreiben](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin).",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
