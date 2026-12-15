// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Uniprojekt wie ein echtes planen: Meilensteine, Risiken und ein Entscheidungslog",
  "description": "Der erste Commit von ResearchForge hatte keinen Code: einen Plan mit Meilensteinen, Risikoregister, Definition of Done und nummerierten Entscheidungen. Was das brachte und wo er irrte.",
  "tags": [
    "Projektplanung",
    "Uniprojekt",
    "Entscheidungslog",
    "Risikomanagement",
    "Dokumentation",
  ],
  "seoTitle": "Ein Software-Uniprojekt wie Production planen",
  "sections": [
    {
      "heading": "Für wen dieser Artikel ist",
      "body": [
        "Wenn Sie ein Abschluss- oder Kursprojekt in Software beginnen und möchten, dass es als funktionierendes, deploytes System endet statt als Demo, die einmal auf Ihrem Laptop lief, sind die Planungsgewohnheiten wichtiger als das Framework. [ResearchForge](/work/researchforge) war mein Projekt für BIT4543 Artificial Intelligence an der University of Cyberjaya: ein KI-Assistent, der Forschungspaper analysiert und den ich von einem leeren Repository bis zu einer deployten Anwendung mit Konten und gespeicherten Nutzerdaten gebracht habe. So sah die Planung aus, einschließlich der Teile, in denen der Plan falschlag.",
      ],
    },
    {
      "heading": "Der erste Commit hatte keinen Code",
      "body": [
        "Der erste Commit am 11. August 2026 legte die vom Kurs verlangte Ordnerstruktur an, eine Datei mit Arbeitsregeln, ein README, eine Vorlage für Umgebungsvariablen nur mit Platzhaltern, eine `.gitignore`, geprüft darauf, dass sie Secrets und PDFs ausschließt, eine geplante Abhängigkeitsliste noch ohne festgelegte Versionen, eine MIT-Lizenz und `PROJECT_PLAN.md`. Seine Nachricht endet mit: kein Anwendungscode, kein KI-Anbieter, keine Datenbank und keine Fake-Daten.",
        "Der Plan ist in vier Teile gegliedert, und diese Struktur würde ich wiederverwenden:",
        {
          "head": [
            "Abschnitte",
            "Beantwortet",
          ],
          "rows": [
            [
              "A bis D",
              "Was gebaut wird: Überblick, Anforderungen der Universität, Kernfunktionen, optionale Funktionen",
            ],
            [
              "E bis K",
              "Wie: Architektur, Stack, Datenstrategie, Pipeline, Vorschläge für Datenbank, API und Frontend",
            ],
            [
              "L bis P",
              "Wie es belegt und ausgeliefert wird: Tests, KI-Evaluation, Sicherheit, Deployment, GitHub-Strategie",
            ],
            [
              "Q bis S",
              "Reihenfolge der Arbeit und was schiefgehen kann: Roadmap, Risiken, Definition of Done",
            ],
          ],
        },
        "Alles, was als „Entscheidung nötig“ markiert war, war ausdrücklich offen, und dafür wurde kein Code geschrieben, bis es entschieden war.",
      ],
    },
    {
      "heading": "Meilensteine, die mit Belegen enden",
      "body": [
        "Die Roadmap hatte dreizehn Meilensteine, 0 bis 12, vom Setup bis zur Evaluation. Jeder war so definiert, dass er mit einem Test, einem Commit und einem Halt zur Überprüfung endete, bevor der nächste begann. Meilenstein 1 wurde am selben Tag wie der Plan abgeschlossen: Python 3.12.10 installiert und verifiziert, eine FastAPI-App, die auf `GET /health` antwortet, neun bestandene Tests, Lint sauber.",
        "Der nützliche Teil war, was der Meilensteinbericht einräumte. Er hielt eine Prüfung fest, die nicht durchgeführt wurde, eine Neuinstallation von Grund auf in eine Wegwerf-Virtual-Environment, sodass die Reproduzierbarkeit auf einem zweiten Rechner als unbelegt festgehalten wurde, statt sie vorauszusetzen. Aufzuschreiben, was man nicht verifiziert hat, ist eine kleine Gewohnheit, die sich spätestens dann bezahlt macht, wenn jemand anderes das Repository klont.",
        "Alle Meilensteine teilten außerdem eine globale Definition of Done: läuft aus einem sauberen Checkout, tatsächlich getestet mit gezeigter Ausgabe, keine Secrets committet, keine fest kodierten absoluten Pfade, keine Fake-Daten oder erfundenen Ergebnisse, Doku aktualisiert, mit klarer Nachricht committet und eine klare Aussage darüber, was funktioniert und was nicht.",
      ],
    },
    {
      "heading": "Ein Risikoregister, das man tatsächlich abarbeitet",
      "body": [
        "Der Plan listete zwölf Risiken mit Wahrscheinlichkeit, Auswirkung und Gegenmaßnahme. Zwei wurden am ersten Tag geschlossen, und beide sind banal, und genau darum geht es: Das auf dem Rechner installierte Python war zu alt für die KI-Bibliotheken, und der Name des Projektordners enthielt Leerzeichen und Klammern. Der Ordner wurde umbenannt, bevor es eine Virtual Environment oder Tooling gab, sodass später keine absoluten Pfade repariert werden mussten.",
        "Andere prägten den Build direkt. Halluzinationen in akademischen Ausgaben wurden als kritisch eingestuft, und die Gegenmaßnahme wurde zum Grounding-Design. Unsaubere PDFs, Scans und zweispaltige Layouts wurden als wahrscheinlich eingestuft, und die Gegenmaßnahme, „nahezu leere Extraktion erkennen und lautstark fehlschlagen“, ist fast wörtlich das, was der Ingestion-Code tut. Ein committetes Secret wurde als kritisch eingestuft, mit einer `.gitignore` ab dem ersten Commit.",
      ],
    },
    {
      "heading": "Entscheidungen als nummerierte, umkehrbare Einträge",
      "body": [
        "Technische Entscheidungen wurden als nummerierte Einträge mit Begründung, Alternativen und den Bedingungen für ihre Umkehrbarkeit festgehalten, statt stillschweigend im Code getroffen zu werden. Das Log zeigt auch, wie sich Entscheidungen ändern, und genau dafür ist ein Entscheidungslog da:",
        {
          "items": [
            "Das Embedding-Modell (D6) wurde am selben Tag dreimal entschieden, während Kosten und Rahmenbedingungen neu geprüft wurden, und endete fest bei Jina mit 1,024 Dimensionen. Es ist dokumentiert, und es wurde nie ein Embedding erzeugt, weil Retrieval nie gebaut wurde.",
            "Der Anbieter des Sprachmodells (D5) blieb bis zum 2. September hinter einem Interface offen, wurde auf Google Gemini festgelegt und zwei Tage später durch Anthropic und Groq ersetzt, als sich die Limits des kostenlosen Gemini-Kontingents als unbrauchbar erwiesen. Weil der Analysecode nur vom Interface abhing, änderten sich Pipeline, API und Frontend nicht.",
            "Die PDF-Bibliothek blieb formal unentschieden, bis ein Benchmark vorliegt, mit pypdf als Arbeits-Default, teils wegen der Lizenzierung gewählt.",
          ],
        },
      ],
    },
    {
      "heading": "Wo der Plan falschlag, und das auch sagen",
      "body": [
        "Der Plan war ein Retrieval-Augmented-Generation-Design, mit Meilensteinen für Chunking, Embeddings, Retrieval und Q&A. Das ausgelieferte System schickt ganze Paper an das Modell und hat keinen Retrieval-Schritt, weil die gemessenen Paper ins Kontextfenster passen und die Lückenanalyse abschnittsübergreifendes Schließen braucht; die Begründung steht in [Der Plan sagte RAG. Die Paper sagten: Schick das Ganze.](/blog/whole-document-context-instead-of-rag-for-paper-analysis). Der Plan wurde nicht stillschweigend angepasst. Seine Fortschrittstabelle markiert Retrieval, Q&A und Export als nicht gebaut, und ein Hinweis sagt, dass der Production-Pfad nicht als RAG beschrieben werden darf.",
        "Dieselbe Regel galt für die Dokumentation allgemein. Die Doku wurde aus dem Code neu geschrieben statt aus dem Plan, und spätere Korrekturdurchgänge fanden trotzdem noch Aussagen, die schlicht falsch waren: Live-Endpunkte, die als nicht implementiert aufgeführt waren, und eine als nicht verbunden beschriebene Datenbank, die tatsächlich live war. Dokumentation, die Absichten beschreibt, als wären sie Funktionen, ist schlimmer als keine.",
        "Die Aufgabe eines Plans ist nicht, recht zu haben. Sie ist, jede Abweichung davon sichtbar und bewusst zu machen. Das deployte Ergebnis und was es noch nicht kann, steht in der [ResearchForge-Fallstudie](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
