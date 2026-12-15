// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte",
  "description": "Automatisches Failover zwischen Modellanbietern ist leicht gebaut und leicht falsch gebaut. Die meisten Fehler sollten es nie auslösen.",
  "tags": [
    "LLM",
    "AI Engineering",
    "Architektur",
    "Zuverlässigkeit",
    "Python",
  ],
  "sections": [
    {
      "heading": "Zuerst die Abstraktion",
      "body": [
        "ResearchForge, das Universitätsprojekt, aus dem dies stammt, generiert über eine Provider-Schnittstelle statt über ein Anbieter-SDK. Der Analyse-Service hängt von der Schnittstelle ab und nie von einem Anbieter, das SDK jedes Anbieters wird nur innerhalb seines eigenen Provider-Moduls importiert, und der konkrete Provider wird von einer Factory mit einem lokalen Import erzeugt. Ein neuer Anbieter zwingt also nie jeden Aufrufer, jedes SDK zu importieren.",
        "Der praktische Nutzen ist klein und beständig: Den primären Anbieter zu wechseln ist eine Umgebungsvariable, einen Anbieter hinzuzufügen ist eine neue Datei. Der größere Nutzen ist, dass der Rest der Codebasis nie erfährt, mit welchem Modell er spricht, sodass keine Eigenheit eines Anbieters in die Analyselogik durchsickern und unbemerkt tragend werden kann.",
      ],
    },
    {
      "heading": "Beim Fallback macht man leicht etwas falsch",
      "body": [
        "Mit zwei Providern hinter einer Schnittstelle ist automatisches Failover etwa fünfzehn Zeilen lang. Den Fehler abfangen, den anderen versuchen, zurückgeben, wer auch immer antwortet. Diese Version ist schlechter, als gar keinen Fallback zu haben.",
        "Der Grund ist, dass die meisten Fehler nicht anbieterspezifisch sind. Ein PDF, das die Validierung nicht besteht, besteht sie auch beim anderen Anbieter nicht. Eine Antwort, die an der Schema-Validierung scheitert, scheitert sehr wahrscheinlich erneut. Ein fehlender API-Key ist ein Deployment-Problem, und der Versuch beim zweiten Anbieter macht aus einem klaren Konfigurationsfehler einen verwirrenden.",
        "In jedem dieser Fälle verbraucht ein blinder Fallback das Kontingent eines zweiten Anbieters, verdoppelt die Wartezeit des Nutzers und liefert am Ende denselben Fehler. Er verwandelt ein schnelles, klares Scheitern in ein langsames, undurchsichtiges.",
      ],
    },
    {
      "heading": "Die Regel, die übrig blieb",
      "body": [
        "Der Fallback greift einmal pro Analyse, und nur bei einem Rate Limit oder einem vorübergehenden Ausfall des Providers.",
        "Diese beiden bilden die gesamte legitime Kategorie: Zustände, die tatsächlich diesen Anbieter in diesem Moment betreffen und bei denen ein anderer Anbieter plausibel ein anderes Ergebnis liefert. Alles andere scheitert sofort mit dem echten Grund.",
        "Auch das \"einmal pro Analyse\" ist wichtig. Nicht einmal pro Modellaufruf, sondern einmal pro Analyse. Drei aufeinanderfolgende Aufrufe mit jeweils eigenem Fallback ergeben eine Anfrage, die fünfmal zwischen Anbietern hin- und herspringen kann, bevor sie scheitert, und es gilt eine Obergrenze von 300 Sekunden pro Function.",
      ],
    },
    {
      "heading": "Fehler müssen unterscheidbar sein, um behandelt zu werden",
      "body": [
        "Nichts davon lässt sich ausdrücken, wenn die Fehlertypen nicht von vornherein unterscheidbar sind. Deshalb werden Anbieter-Exceptions an der Provider-Grenze in projekteigene Typen verpackt.",
        "Ein fehlender API-Key wird gezielt von anderen Fehlern getrennt, weil er ein Problem des Betreibers ist und kein Fehler des Nutzers, und er wird auf einen anderen Statuscode abgebildet. Die Statuscodes sind so gewählt, dass das Frontend die Fälle ohne Parsen des Meldungstexts unterscheiden kann: zu groß, unbrauchbares PDF, unbrauchbare Modellantwort, keine Anmeldedaten konfiguriert. Nichts Erwartbares liefert einen 500.",
        "Was man hier vermeiden sollte, ist das Parsen von Fehlerstrings der Anbieter, um den Kontrollfluss zu steuern. Diese Strings sind keine API, sie ändern sich ohne Ankündigung, und eine Fallback-Regel, die auf Substring-Abgleich beruht, versagt auf die schlimmstmögliche Weise offen, genau dann, wenn der Anbieter ohnehin einen schlechten Tag hat.",
      ],
    },
    {
      "heading": "Festhalten, was tatsächlich geantwortet hat",
      "body": [
        "Jede gespeicherte Analyse hält fest, welcher Provider und welches Modell sie tatsächlich erzeugt haben, ob der Fallback verwendet wurde und wie lange der Aufruf gedauert hat.",
        "Das ist, wie sich herausstellt, das Feature, das ich am wenigsten entfernen wollen würde. Ohne es hat eine Ausgabe, die seltsam aussieht, keine Erklärung, und \"Welches Modell hat das geschrieben?\" ist eine Woche später nicht mehr zu beantworten. Mit ihm ist die Frage eine Spalte.",
        "Es macht den Fallback außerdem beobachtbar statt unsichtbar. Ein stilles Failover ist von gar keinem Failover nicht zu unterscheiden, bis die Rechnung kommt oder die Qualität sich eine Woche lang verschiebt und niemand sagen kann, warum.",
      ],
    },
    {
      "heading": "Die allgemeine Form",
      "body": [
        "Wiederholen Sie bei Zuständen, die den Anbieter betreffen. Scheitern Sie schnell bei Zuständen, die die Anfrage betreffen. Verpacken Sie Anbieterfehler in eigene Typen, damit Sie beides unterscheiden können. Begrenzen Sie die Wiederholung auf der Ebene der Nutzeraktion, nicht des einzelnen Aufrufs. Halten Sie fest, was geantwortet hat.",
        "Nichts davon ist spezifisch für Sprachmodelle. Es ist gewöhnliches Reliability Engineering, und der einzige Grund, es für LLM-Provider eigens zu sagen, ist, dass die Kosten einer unnötigen Wiederholung ungewöhnlich hoch und ungewöhnlich leicht zu übersehen sind. Die andere Hälfte des Vertrauens in die Ausgabe, ein Modell dazu zu bringen, zu sagen, wenn die Quelle eine Aussage nicht stützt, steht in [Ein LLM zugeben lassen, dass das Paper das nicht sagt](/blog/making-an-llm-admit-the-paper-does-not-say).",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
