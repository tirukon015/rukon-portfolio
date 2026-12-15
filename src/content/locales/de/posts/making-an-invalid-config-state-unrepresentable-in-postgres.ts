// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein geprüfter Wert statt zwei Booleans: eine ungültige Konfiguration nicht darstellbar machen",
  "description": "Zwei An/Aus-Flags erlauben einen Zustand ohne korrektes Verhalten: beide aus. Die aktive Menge als ein Wert mit CHECK-Constraint speichern und den Ergebniszustand prüfen.",
  "tags": [
    "PostgreSQL",
    "Datenmodellierung",
    "Validierung",
    "Konfiguration",
    "FastAPI",
  ],
  "seoTitle": "Ungültige Zustände per Postgres-CHECK unmöglich machen",
  "sections": [
    {
      "heading": "Das Problem: zwei Schalter, vier Zustände, einer davon unsinnig",
      "body": [
        "[ResearchForge](/work/researchforge) kann Paper mit zwei KI-Anbietern analysieren, Anthropic und Groq. Der Betreiber wählt, welcher primär ist, der andere wird zum automatischen Fallback, und der Betreiber kann einen Anbieter auch ganz abschalten. Die naheliegende Speicherung für \"ist jeder Anbieter aktiviert\" sind zwei boolesche Einstellungen. Zwei Booleans haben vier Kombinationen, und eine davon, beide aus, hat kein korrektes Verhalten: Jede Analyse würde fehlschlagen. Dies ist eine kurze Designnotiz dazu, diesen Zustand aus der Datenbank herauszuhalten, statt sich darauf zu verlassen, dass der Code daran denkt, ihn zu prüfen.",
      ],
    },
    {
      "heading": "Die Menge speichern und die Menge einschränken",
      "body": [
        "Die Einstellungen des Betreibers liegen in einer Key/Value-Tabelle. Statt zwei boolescher Zeilen gibt es eine Zeile, `enabled_ai_providers`, die die Menge der aktivierten Anbieter enthält, mit einem CHECK-Constraint, der jeden zulässigen Wert aufzählt und keine leere Option hat:",
        {
          "caption": "Aus Migration 006 (mit einer Absicherung umschlossen, sodass erneutes Ausführen sicher ist).",
        },
        "\"Beide aus\" über zwei Zeilen hinweg zu verhindern, bräuchte einen Trigger oder Anwendungscode, an dessen Aufruf jeder Schreiber denken muss. Ein einzelner Wert mit geschlossener Liste macht den schlechten Zustand nicht darstellbar: Die Datenbank verweigert ihn, auch bei einer von Hand bearbeiteten Zeile im Supabase-Dashboard. Der Constraint trägt einen Kommentar, der genau das sagt, sodass die nächste Person, die das Schema liest, weiß, dass die leere Menge absichtlich ausgeschlossen ist.",
        "Der Constraint bezieht sich auf `key`, andere Einstellungen in derselben Tabelle sind also nicht betroffen. Er wurde neben dem früheren Constraint ergänzt, der den primären Anbieter auf zwei Werte begrenzt, statt diesen umzuschreiben; PostgreSQL wendet beide an, sodass keiner den anderen abschwächen kann. Die Migration fügt den Standardwert, beide aktiviert, mit `ON CONFLICT DO NOTHING` ein, sodass ihre Anwendung kein Verhalten ändert und nie die Wahl eines Betreibers überschreibt.",
      ],
    },
    {
      "heading": "Prüfen, was aus der Konfiguration werden würde",
      "body": [
        "Eine Regel umfasst zwei Zeilen, und die Datenbank erzwingt sie nicht: Der primäre Anbieter muss einer der aktivierten sein. Diese Regel lebt in der API, und die Art, wie sie geprüft wird, ist wichtig.",
        "Jedes Feld einzeln zu prüfen, würde eine völlig vernünftige Anfrage ablehnen: \"Mach Claude zum primären Anbieter und schalte Groq ab\". Einzeln betrachtet ist das Abschalten von Groq, solange es primär ist, ungültig. Deshalb berechnet der Endpoint zuerst aus den aktuellen Werten und der Anfrage, was aus der Konfiguration werden würde, und prüft dann die Invarianten gegen diesen Ergebniszustand:",
        {
          "items": [
            "Mindestens ein Anbieter bleibt aktiviert. (Das garantiert bereits der CHECK; die API prüft es trotzdem, damit sie sich erklären kann.)",
            "Der primäre Anbieter ist in der aktivierten Menge. Wenn nicht, nennt die Ablehnung die Lösung: zuerst den anderen Anbieter zum primären machen, dann diesen abschalten.",
          ],
        },
        "Erst dann werden die geänderten Werte geschrieben. Eine ehrliche Einschränkung: Der primäre Anbieter und die aktivierte Menge sind zwei Zeilen, die von zwei getrennten Anfragen geschrieben werden, nicht von einer Transaktion. Ein Fehler zwischen den beiden Schreibvorgängen könnte eine Kombination hinterlassen, die die API abgelehnt hätte, und nichts in der Datenbank verhindert das. Die leere Menge ist unmöglich; diese zweite Regel ist nur so stark wie der Codepfad, der sie schreibt.",
      ],
    },
    {
      "heading": "Auch dort erzwungen, wo es genutzt wird",
      "body": [
        "Dieselbe Idee setzt sich im Code fort, der die Einstellung nutzt. Der Provider-Router wird pro Anfrage aus der aktivierten Menge gebaut, und ein abgeschalteter Anbieter wird nie konstruiert, sodass kein Zweig im Router ihn erreichen kann, weder als primären noch als Fallback. Ein abgeschalteter primärer Anbieter wird als Konfigurationsfehler gemeldet, weil nichts laufen kann. Ein abgeschalteter Fallback ist überhaupt kein Fehler; die Analyse läuft allein auf dem primären Anbieter, und wenn dieser fehlschlägt, erscheint sein eigener Fehler, statt dass die Arbeit stillschweigend zu einem Anbieter wandert, den der Betreiber ausgeschlossen hat.",
        "Ein Test prüft, dass die Anzahl der Aufrufe eines abgeschalteten Anbieters null ist, selbst wenn der primäre mit einem Fehler fehlschlägt, der normalerweise den Fallback auslösen würde. Wie der Fallback selbst abgegrenzt ist, steht in [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
        "Das Muster ist nicht spezifisch für KI-Anbieter. Wenn ein Paar von Flags eine Kombination hat, mit der Ihr System nicht umgehen kann, speichern Sie die Kombination als einen Wert, schränken Sie ihn in der Datenbank ein und prüfen Sie den Ergebniszustand statt jedes einzelnen Felds. Mehr über das System steht in der [Fallstudie zu ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu ResearchForge",
    },
  ],
};
