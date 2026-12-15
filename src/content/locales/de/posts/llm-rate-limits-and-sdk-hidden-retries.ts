// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Die Retries, die Sie nicht geschrieben haben: LLM-Rate-Limits und versteckte SDK-Retries",
  "description": "Standard-Retries einer Client-Bibliothek machten aus einer limitierten Analyse zwölf Anfragen bei einem Free Tier von zwanzig. Weniger Anfragen, klare Limits und 429 mit Retry-After.",
  "tags": [
    "LLM",
    "Rate-Limits",
    "Retry-After",
    "FastAPI",
    "CORS",
    "Python",
  ],
  "seoTitle": "LLM-429s, versteckte SDK-Retries und Retry-After",
  "sections": [
    {
      "heading": "Das Problem: Ein Rate-Limit, das sich als Bug ausgab",
      "body": [
        "Dieser Artikel richtet sich an alle, die ein gehostetes Modell mit kleinem Kontingent aufrufen und öfter Rate-Limit-Fehler sehen, als ihr Traffic erklären kann. In [ResearchForge](/work/researchforge), einem Universitätsprojekt, das Forschungspaper mit drei Modellaufrufen pro Upload analysiert, war das erste Symptom ein Produktionsfehler mit dem Text \"Unexpected generation failure: Error code: 429\". Es sah nach einem Defekt in der Anwendung aus statt nach einem Kontingent, um das sich ein Betreiber kümmern kann.",
        "Damals war der Anbieter Google Gemini, der inzwischen in ResearchForge zugunsten von Anthropic und Groq ausgemustert wurde. Der Mechanismus ist jedoch allgemein, und die Lösung auch.",
      ],
    },
    {
      "heading": "Zwei Ursachen, keine davon in meinem Code",
      "body": [
        "Die erste Ursache war die Fehlererkennung. Der für diese Aufrufe verwendete Gemini-Client warf Fehler aus einem privaten Modul, dessen Klasse `APIError` eine andere Klasse war als die öffentliche, auf die der Code prüfte. Kein Fehler aus diesem Pfad wurde je erkannt, auch kein abgelehnter API-Schlüssel, der als generischer 502 gemeldet worden wäre statt als der 503, der für \"ein Betreiber muss das Deployment reparieren\" reserviert ist. Die private Klasse zu importieren, hätte das Symptom bis zum nächsten SDK-Release behoben. Stattdessen werden Fehler daran erkannt, was sie sind, an ihrem HTTP-Status, den beide Klassenhierarchien bereitstellen, und Verbindungsfehler werden entlang der `__cause__`-Kette der Exception erkannt.",
        "Die zweite Ursache war schlimmer: Retries gab es bereits, und sie waren das Problem. Diese Client-Schicht wiederholte 408-, 409-, 429- und 5xx-Antworten standardmäßig bis zu dreimal. Eine Analyse besteht aus drei aufeinanderfolgenden Aufrufen, eine einzige limitierte Analyse konnte also zwölf Anfragen gegen ein Free Tier von zwanzig abfeuern und ein vorübergehendes Limit in ein erschöpftes verwandeln. Und die Retries waren blind: Sie lasen den Header `Retry-After`, aber nicht die Wartezeit, die die API tatsächlich in den Body ihrer 429 geschrieben hatte, sodass der Client eine halbe Sekunde schlief, wo die API vierundvierzig verlangt hatte.",
      ],
    },
    {
      "heading": "Die Lösung entfernte Anfragen, statt welche hinzuzufügen",
      "body": [
        {
          "items": [
            "429 wurde vollständig aus der Menge der vom SDK wiederholten Status entfernt. 5xx behielt einen Retry, weil ein vorübergehender Serverfehler mitten in einer Analyse real und behebbar ist und bei Erfolg kein Kontingent kostet.",
            "Ein Rate-Limit wird höchstens einmal wiederholt, und nur mit positivem Grund: Der Anbieter hat eine Wartezeit angegeben, die Wartezeit passt unter eine Obergrenze von 60 Sekunden, und das Wartebudget der Analyse reicht noch dafür. Der Code hat zwei Sendeaufrufe und keine Schleife, \"höchstens einmal\" ist also die Form des Codes und kein Zähler, den jemand falsch setzen kann.",
            "Ein erschöpftes Kontingent wird nie wiederholt. Ein Tageskontingent oder eine Wartezeit, die zu lang zum Aussitzen ist, gilt als verbraucht, denn eine zweite Anfrage gegen ein verbrauchtes Kontingent kann nicht gelingen.",
            "Eine 429 ohne angegebene Wartezeit wird als Rate-Limit unbekannter Dauer gemeldet. Die Wartezeit bleibt leer, statt zu einer Schätzung zu werden, von der die Oberfläche herunterzählen würde.",
          ],
        },
        "Im schlimmsten Fall wurden es pro limitiertem Durchlauf zwei Anfragen statt der vier beim SDK-Standard. Ob andere Client-Bibliotheken standardmäßig wiederholen, sollten Sie für jeden Anbieter prüfen, den Sie nutzen; der Anthropic-Provider in ResearchForge zum Beispiel lässt das eigene, begrenzte Retry-Verhalten jenes SDK bestehen, und sein Code sagt das auch.",
      ],
    },
    {
      "heading": "Ein herstellerneutraler Rate-Limit-Fehler",
      "body": [
        "Die Provider-Schicht wirft für jeden Anbieter eine einzige projekteigene Exception, die die beiden Fakten trägt, die zu unterschiedlichen Empfehlungen führen:",
        {
          "caption": "Vereinfacht aus src/rag/llm/base.py.",
        },
        "Der Groq-Provider füllt sie aus dem Header `retry-after` oder aus den Headern `x-ratelimit-reset-*` von Groq, die etwa als `2m59.56s` geschrieben sind, und markiert das Kontingent nur dann als erschöpft, wenn die Wartezeit über zwei Minuten liegt oder die Meldung ein Tageslimit erwähnt. Die Unterscheidung ist wichtig, denn wer jemandem rät, es in einer Minute erneut zu versuchen, obwohl dessen tägliches Free Tier aufgebraucht ist, verschwendet das wenige verbleibende Kontingent.",
        "Ein Rate-Limit ist auch kein Grund, blind den Anbieter zu wechseln; die separate Regel dafür steht in [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "429 statt 502, und Header, die der Browser tatsächlich lesen kann",
      "body": [
        "Die API beantwortet ein Rate-Limit jetzt mit 429 statt mit 502. Ein 502 sagt, dass der Upstream defekt ist; das ist er nicht, und nur einer der beiden Fälle ist einen Retry wert. Zwei Header tragen die Details, gesetzt nur aus dem, was der Anbieter gesagt hat:",
        {
          "caption": "Aus src/api/analyze.py.",
        },
        "Ein leicht zu übersehendes Detail: Ein Browser verbirgt vor JavaScript jeden Response-Header außerhalb einer kurzen CORS-Safelist, deshalb wurden beide Header zu `expose_headers` der CORS-Middleware von FastAPI hinzugefügt. Ohne das bekäme ein Frontend auf einem anderen Origin eine 429, ohne lesen zu können, wie lange es warten soll.",
      ],
    },
    {
      "heading": "Was der Nutzer sieht",
      "body": [
        "Das Frontend hat eine eigene Fehlerart \"rate limited\", sodass der Text nicht mehr lautet: \"Das ist ein Problem mit dem KI-Dienst\". Ein vorübergehendes Limit zeigt den Countdown, den der Anbieter verlangt hat, und sperrt den Analyse-Button, bis er abgelaufen ist. Ein erschöpftes Kontingent wird klar benannt, ohne Retry anzubieten. Ohne angegebene Wartezeit bleibt der Button aktiv, und der Hinweis bittet um einen einzigen Versuch, weil eine unbegrenzte Sperre den Nutzer festsitzen ließe. Das bereitgestellte PDF überlebt jeden Fehler, sodass nichts erneut hochgeladen werden muss.",
        "Die Analyse-Aktion bekam außerdem einen Schutz gegen parallele Ausführung, gehalten in einem React-Ref. Der Button wird während der Arbeit ausgeblendet, aber das ist eine Folge des Renderns; zwei Klicks im selben React-Batch hätten beide ein State-Flag passiert, und jedes Duplikat kostet drei Modellaufrufe.",
        "Später fand die Evaluation ein Limit, bei dem keine Retry-Strategie hätte helfen können, weil eine einzelne Anfrage größer war als das gesamte Kontingent pro Minute. Dieser Fall ist in der [Fallstudie zu ResearchForge](/work/researchforge/case-study) und in [Wenn ein Token-Limit pro Minute kleiner ist als eine Anfrage](/blog/free-tier-token-limit-smaller-than-one-request) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu ResearchForge",
    },
  ],
};
