// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wenn der Code vor der Migration ausgeliefert wird: Schema-Stufe für Stufe zurückfallen",
  "description": "Eine Spalte abzufragen, die eine ausstehende Migration erst anlegt, ließ jeden Lesezugriff über PostgREST scheitern. Der Fix fällt eine Migrationsstufe nach der anderen zurück, die Deploy-Reihenfolge ist egal.",
  "tags": [
    "PostgreSQL",
    "PostgREST",
    "Supabase",
    "Migrationen",
    "Deployment",
    "Python",
  ],
  "seoTitle": "Schema-Skew: Code vor den Migrationen deployt",
  "sections": [
    {
      "heading": "Das Problem: Code und Schema ändern sich nicht im selben Moment",
      "body": [
        "Jede Anwendung mit Datenbank hat ein Zeitfenster, in dem Code und Schema nicht übereinstimmen. Die Migration läuft vor dem Deployment oder danach, oder jemand vergisst sie einen Tag lang. Dieser Artikel richtet sich an alle, die über PostgREST aus PostgreSQL lesen, auch mit Supabase, wo dieses Fenster ein ganzes Feature lahmlegen kann. Es geht um eine Regression, die ich in [ResearchForge](/work/researchforge) in Produktion ausgeliefert habe, und um die zwei Fixes, die sie brauchte.",
      ],
    },
    {
      "heading": "Was kaputtging: eine fehlende Spalte ließ jeden Lesezugriff scheitern",
      "body": [
        "Migration 004 fügte der Tabelle `analyses` vier Herkunftsspalten hinzu: `model_provider`, `fallback_used`, `fallback_provider` und `processing_time_ms`. Der Code, der die Forschungsbibliothek liest, wurde so geändert, dass er sie in seiner eingebetteten `analyses(...)`-Ressource abfragt, und deployt. Die Migration war noch nicht gelaufen.",
        "PostgREST lässt eine Spalte, die es nicht findet, nicht einfach weg. Ein Select, das eine fehlende Spalte nennt, lässt den ganzen Request mit PostgreSQL-Fehler 42703, `undefined_column`, scheitern. Jeder Lesezugriff auf die Bibliothek lieferte also einen Fehler, das Backend machte daraus eine 502, und My Papers war für alle Nutzer leer. Vier Metadatenfelder hatten die gesamte Bibliothek lahmgelegt. Entdeckt wurde es in Produktion direkt nach dem Deployment, nicht im Review.",
      ],
    },
    {
      "heading": "Erster Fix: 42703 erkennen und weniger anfordern",
      "body": [
        "Das Repository erkennt jetzt genau diesen Fehler und wirft einen internen `_SchemaBehindError`. Die Lesepfade, also Papers auflisten, ein Paper abrufen und Papers für ein Review abrufen, versuchen es mit der älteren Spaltenliste erneut. Das Speichern lässt die neuen Schlüssel weg und schreibt die Analyse trotzdem, weil die Analyse wichtiger ist als die Metadaten über sie.",
        "Zwei Details verhindern, dass der Fix zu einem neuen Problem wird. Nur 42703 löst den erneuten Versuch aus: Ein anderer 400er schlägt weiterhin fehl, sonst würde ein echter Abfragefehler ewig wiederholt und als gesund gemeldet. Und die Erkenntnis wird in einer Variable auf Modulebene gespeichert, sodass sie einen zusätzlichen Roundtrip pro warmem Serverless-Prozess kostet statt einen pro Request. Sie geht immer nur abwärts, denn eine Spalte kann nicht wieder verschwinden, und ein Cold Start lernt sie neu, sodass ein Deployment nach der Migration die Spalten ohne Eingriff aufgreift.",
      ],
    },
    {
      "heading": "Zweiter Bug: Der Fallback war alles oder nichts",
      "body": [
        "Ein paar Stunden später sollte Migration 005 eine weitere Spalte hinzufügen, `cache_hit`. Bei der Prüfung, ob sich diese Änderung sicher deployen ließ, bevor 005 gelaufen war, zeigte sich ein Fehler im ersten Fix: Er verwarf sämtliche Herkunftsspalten, sobald auch nur eine fehlte.",
        "Die Produktion war genau in dem Zustand, der das offenlegte: 004 angewendet, 005 nicht. Der erste Lesezugriff würde an `cache_hit` scheitern, und der erneute Versuch würde auch die vier Spalten von 004 aufgeben, Spalten, die die Datenbank einwandfrei hatte. Jeder Eintrag in My Papers hätte bis zur Ausführung von 005 sein Provider-Badge verloren. Es wurde abgefangen, bevor es ausgeliefert wurde.",
      ],
    },
    {
      "heading": "Das Design, das blieb: Stufen, die Migrationen entsprechen",
      "body": [
        "Die optionalen Spalten sind nach der Migration gruppiert, die sie eingeführt hat, und ein Fehler führt genau eine Stufe zurück:",
        {
          "caption": "Vereinfacht aus src/db/supabase.py. Die Einbettung fordert die Basisspalten plus die Stufen bis zur aktuellen Ebene an.",
        },
        {
          "head": [
            "Stufe",
            "Angeforderte Spalten",
            "Datenbankzustand, den sie bedient",
          ],
          "rows": [
            [
              "2",
              "Basis, Herkunftsspalten aus 004, cache_hit aus 005",
              "Vollständig migriert",
            ],
            [
              "1",
              "Basis und Herkunftsspalten aus 004",
              "004 angewendet, 005 nicht",
            ],
            [
              "0",
              "Nur Basisspalten",
              "Keine von beiden angewendet",
            ],
          ],
        },
        "Schreibzugriffe folgen derselben Regel. Eine Stufe, die der Datenbank fehlt, wird im Insert weggelassen statt als NULL gesendet, denn PostgREST lehnt auch ein INSERT ab, das eine nicht existierende Spalte nennt, und eine einzige fehlende Spalte würde den ganzen Schreibvorgang scheitern lassen. Lesezugriffe verwenden für diese Felder bereits `.get()`, sodass ihr Fehlen harmlos ist, sobald sie nicht angefordert werden.",
        "Der Regressionstest heißt `test_only_the_MISSING_tier_is_dropped`. Er prüft, dass bei fehlendem `cache_hit` weiterhin `model_provider` angefordert wird, und er schlägt gegen die erste Implementierung fehl.",
      ],
    },
    {
      "heading": "Die Eigenschaft, die man haben will",
      "body": [
        "Mit Stufen kann Code vor oder nach einer Migration ausgeliefert werden, und keine der beiden Reihenfolgen verliert etwas, das die Datenbank tatsächlich hat. Das ist das Ziel, auf das man hin entwerfen sollte, statt auf eine Deploy-Checkliste, die sagt \"zuerst die Migration ausführen\" und sich darauf verlässt, dass ein Mensch daran denkt. Additive Migrationen helfen ebenfalls: Die Migrationen von ResearchForge fügen Tabellen und Spalten hinzu, statt sie zu entfernen, sodass älterer Code gegen ein neueres Schema weiter funktioniert, und dieser Fallback deckt die umgekehrte Richtung ab.",
        "Es ist außerdem ein kleines Beispiel dafür, warum in der Wartung viel echte Ingenieursarbeit steckt, und genau das ist das Argument von [Warum Systemwartung nach dem Deployment zählt](/blog/why-system-maintenance-matters-after-deployment). Der Cache, den Migration 005 eingeführt hat, ist in [LLM-Analysen per Content-Hash cachen](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
