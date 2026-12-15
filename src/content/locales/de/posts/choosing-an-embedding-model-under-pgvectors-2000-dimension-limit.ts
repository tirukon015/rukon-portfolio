// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Embedding-Modell wählen unter der Indexgrenze von pgvector bei 2,000 Dimensionen",
  "description": "Ein Entscheidungsprotokoll: wie ResearchForge Embedding-Modell und Dimension nach Indexgrenze, Kosten und Umkehrbarkeit wählte. Entschieden und verdrahtet; nie wurde ein Embedding erzeugt.",
  "tags": [
    "pgvector",
    "Embeddings",
    "PostgreSQL",
    "Supabase",
    "Entscheidungsprotokoll",
    "KI-Engineering",
  ],
  "seoTitle": "pgvector-Grenze von 2,000 Dimensionen und Embedding-Wahl",
  "sections": [
    {
      "heading": "Was das ist und was nicht",
      "body": [
        "Dies ist ein Entscheidungsprotokoll aus [ResearchForge](/work/researchforge), einem Universitätsprojekt, das wissenschaftliche Papers analysiert. Der ursprüngliche Plan sah Retrieval über eine gespeicherte Bibliothek von Papers vor, was Embeddings erfordert, also musste das Embedding-Modell gewählt werden, bevor das Datenbankschema geschrieben wurde. Die Entscheidung fiel, Schema und Provider-Schnittstelle wurden darum herum gebaut, und dann nahm der Produktionspfad einen anderen Weg: Papers werden als Ganzes analysiert, ohne Retrieval-Schritt.",
        {
          "label": "Status",
          "text": "Es wurde nie ein Embedding erzeugt. Der Embedding-Provider baut Requests und ist offline mit Unit-Tests abgedeckt, aber der HTTP-Aufruf ist bewusst nicht implementiert, und nichts schreibt in die Vektortabelle oder liest aus ihr. Was folgt, ist die Begründung, kein gemessenes Ergebnis.",
        },
        "Es lohnt sich trotzdem, es festzuhalten, denn die Vorgabe, die es geprägt hat, trifft jeden, der Vektoren in PostgreSQL ablegt.",
      ],
    },
    {
      "heading": "Die Vorgabe: Indexiert werden können höchstens 2,000 Dimensionen",
      "body": [
        "Der Typ `vector` von pgvector kann mehr Dimensionen speichern, als er indexieren kann. Seine HNSW- und IVFFlat-Indizes unterstützen Vektoren mit bis zu 2,000 Dimensionen. Mehrere verbreitete Embedding-Modelle verwenden standardmäßig 3,072. Wählt man eines davon in der Standardgröße, funktioniert die Spalte, aber die Tabelle kann keinen Index für die approximative Nächste-Nachbarn-Suche haben, und die Ähnlichkeitssuche verkommt zum Durchsuchen jeder Zeile.",
        "Die Dimension ist also kein Detail, das man später feinjustiert. Sie wird beim Anlegen der Tabelle durch den Spaltentyp festgelegt und muss von Anfang an unter der Indexgrenze liegen.",
      ],
    },
    {
      "heading": "Drei Entscheidungen an einem Tag",
      "body": [
        "Die Embedding-Entscheidung, im Plan D6 nummeriert, fiel am 11. August 2026 dreimal, jedes Mal mit Begründung festgehalten und dann ersetzt:",
        {
          "head": [
            "Wahl",
            "Dimensionen",
            "Warum gewählt",
            "Warum ersetzt",
          ],
          "rows": [
            [
              "Google gemini-embedding-2",
              "768",
              "Kostenlose Stufe; normalisiert gekürzte Dimensionen automatisch; 768 lässt sich indexieren und halbiert den Speicher",
              "Die Grenzen der kostenlosen Stufe galten als zu unsicher, um ein Semester darauf zu planen",
            ],
            [
              "OpenAI text-embedding-3-small",
              "1,536",
              "Am besten dokumentiert; 1,536 lässt sich nativ indexieren",
              "Keine kostenlose Stufe; Kosten waren die oberste Priorität des Eigentümers",
            ],
            [
              "Jina jina-embeddings-v3",
              "1,024",
              "Kostenloses Kontingent ohne Karte; getrennte Modi für Passagen und Abfragen für asymmetrisches Retrieval; Eingabe mit 8,192 Tokens",
              "Endgültig, festgeschrieben",
            ],
          ],
          "caption": "Aus der Commit-Historie und Abschnitt F von PROJECT_PLAN.md.",
        },
        "Die erste Wahl dokumentiert auch eine leisere Falle: Das ältere Gemini-Embedding-Modell erforderte eine manuelle Normalisierung, wenn seine Ausgabe unter die volle Größe gekürzt wurde, und wer diesen Schritt auslässt, erhält stillschweigend falsche Ähnlichkeitswerte ohne jede Fehlermeldung. Stillschweigende Fehler waren das wiederkehrende Thema jeder Ablehnung.",
        "Modelle, die standardmäßig 3,072 Dimensionen verwenden, schieden allein an der Indexgrenze aus. Ein lokales Modell schied aus, weil der Plan festhielt, dass es nicht in den Arbeitsspeicher einer kostenlosen Hosting-Stufe passen würde und weil seine kurze Eingabegrenze Chunks stillschweigend abschneiden würde.",
      ],
    },
    {
      "heading": "Auf eine sich ändernde Entscheidung hin entwerfen",
      "body": [
        "Angesichts dessen, wie schnell sich die Wahl geändert hatte, wurden Schema und Code so gebaut, dass sie sich erneut ändern kann, ohne Daten zu beschädigen:",
        {
          "items": [
            "Jede Chunk-Zeile speichert `embedding_model` und `embedding_dimensions` neben dem Vektor, sodass eine teilweise Migration nie stillschweigend Vektoren aus zwei Modellen mischen kann.",
            "Eine anbieterunabhängige Schnittstelle `EmbeddingProvider`, mit den Task-Namen von Jina in einer einzigen Datei, sodass ein Anbieterwechsel eine Konfigurationsänderung plus Neuindexierung ist.",
            "Ein HNSW-Index mit Kosinus-Distanz auf `vector(1024)`, idempotent in der ersten Migration angelegt.",
            "Ein Test, der fehlschlägt, wenn die Spaltendimension der Migration und die konfigurierte Dimension je voneinander abweichen.",
            "29 Offline-Tests für die Schnittstelle, die Modi für Passagen und Abfragen, die Validierung der Dimension, Batching und das Schwärzen des API-Schlüssels, ohne Netzwerkaufruf.",
          ],
        },
      ],
    },
    {
      "heading": "Warum es nie verwendet wurde",
      "body": [
        "Als die Analysefunktion gebaut wurde, stellte sich heraus, dass die gemessenen Papers vollständig in das Kontextfenster des Modells passten, und die Lückenanalyse hängt von Schlussfolgerungen über Abschnitte hinweg ab, die Retrieval auseinanderreißen würde. Deshalb sendet der Analysepfad das ganze Dokument, und die Retrieval-Meilensteine wurden nicht gebaut. Plan und Projektseite sagen das beide, und der Code wird als Gerüst beschrieben, nicht als Funktion. Die Begründung steht in [Der Plan sagte RAG. Die Papers sagten: Schick das Ganze.](/blog/whole-document-context-instead-of-rag-for-paper-analysis), und wie Entscheidungen festgehalten wurden, in [Ein Universitätsprojekt planen wie ein echtes](/blog/planning-a-university-project-like-a-production-system).",
        "Falls Retrieval gebaut wird, für die geplante belegte Beantwortung von Fragen über mehrere Papers, wird die erste Aufgabe sein, den echten API-Aufruf umzusetzen und die Retrieval-Qualität zu messen, denn nichts von alledem wurde gegen eine echte Abfrage getestet.",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
