// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wenn ein Token-Limit pro Minute kleiner ist als eine einzige Anfrage",
  "description": "Ein Free-Tier-Limit von 7.000 Input-Tokens pro Minute und Paper, die 7.920 bis 20.362 Tokens pro Aufruf brauchen. Warum Warten das nicht löst und wie ein Fallback es verbarg.",
  "tags": [
    "LLM",
    "Groq",
    "Rate Limits",
    "Free Tier",
    "AI Engineering",
  ],
  "seoTitle": "Free-Tier-Token-Limit kleiner als eine Anfrage",
  "sections": [
    {
      "heading": "Der Fehler: Anfrage zu groß für Tokens pro Minute",
      "body": [
        "Wenn Sie ganze Dokumente an ein gehostetes Modell in einem Free- oder Einstiegs-Tier schicken und Fehler sehen, die Input-Tokens pro Minute erwähnen, ist dieser Artikel für Sie. Das Limit ist womöglich gar kein Problem der Taktung. Bei [ResearchForge](/work/researchforge), einem Universitätsprojekt, das Forschungspaper analysiert, stellte sich heraus, dass keine noch so lange Wartezeit eine einzelne Anfrage hineinpassen lassen konnte.",
        "Der konfigurierte Primäranbieter war Groq mit qwen3.6-27b. Mit abgeschaltetem Fallback-Anbieter schlug jedes Paper der Evaluierung fehl, und Groqs eigener Fehlertext nannte den Grund: Die Anfrage war für das Modell im On-Demand-Tier der Organisation zu groß, gemessen an einem Limit von 7.000 Input-Tokens pro Minute.",
      ],
    },
    {
      "heading": "Die Zahlen",
      "body": [
        "ResearchForge schickt das ganze Paper als Kontext statt abgerufener Fragmente, also trägt jeder Aufruf den vollständigen Text. Die folgenden Token-Zahlen hat Groq als angefordert für einen Aufruf pro Paper gemeldet:",
        {
          "head": [
            "Paper (arXiv-ID)",
            "Seiten",
            "Angeforderte Input-Tokens",
            "Limit pro Minute",
            "Überschreitung",
          ],
          "rows": [
            [
              "1903.10676",
              "6",
              "7.920",
              "7.000",
              "1,1x",
            ],
            [
              "1706.03762",
              "15",
              "11.745",
              "7.000",
              "1,7x",
            ],
            [
              "2004.04228",
              "13",
              "12.661",
              "7.000",
              "1,8x",
            ],
            [
              "1810.04805",
              "16",
              "18.498",
              "7.000",
              "2,6x",
            ],
            [
              "2005.11401",
              "19",
              "20.362",
              "7.000",
              "2,9x",
            ],
          ],
          "caption": "Aus der Evaluierung von ResearchForge, ausgeführt gegen das produktive System.",
        },
        "Selbst das kürzeste Paper mit sechs Seiten lag darüber. Eine Einschränkung zu dieser Zeile: Ihr Wert stammt aus dem Diagnoselauf, der die Obergrenze zuerst aufdeckte und direkt gegen den Origin der Anwendung lief. Spätere Versuche, ihn neu zu messen, lieferten eine schlichte Rate-Limit-Antwort, weil die wiederholten Tests selbst das Budget pro Minute aufgebraucht hatten; der ursprüngliche Wert wird daher beibehalten statt neu gemessen.",
      ],
    },
    {
      "heading": "Warum das kein Problem der Taktung ist",
      "body": [
        "Ein Kontingent pro Minute erfüllt man normalerweise durch Warten: Aufrufe verteilen, die Retry-Verzögerung beachten, und das Budget füllt sich wieder auf. Diese Überlegung setzt voraus, dass jede Anfrage für sich in das Budget passt. Eine einzelne Anfrage mit 7.920 Tokens passt nie in ein Kontingent von 7.000 Tokens pro Minute, egal wie lange das System wartet, denn das Kontingent wird an genau dieser einen Anfrage gemessen.",
        "Das ändert, was die richtige Reaktion ist. Erneute Versuche sind sinnlos und kosten Zeit. Backoff ist sinnlos. Die einzigen Lösungen sind eine kleinere Anfrage, was für ResearchForge bedeuten würde, den Kontext des ganzen Papers und das abschnittsübergreifende Schlussfolgern aufzugeben, für das es existiert, oder ein Tier bzw. Anbieter, dessen Limit ein ganzes Paper akzeptiert. Es bedeutet auch, dass der Fehler nicht wie ein gewöhnliches 429 behandelt werden sollte, das den Nutzer einlädt, es in einer Minute erneut zu versuchen.",
      ],
    },
    {
      "heading": "Wie ein funktionierender Fallback es verbarg",
      "body": [
        "Mit beiden Anbietern aktiviert und Groq als Primäranbieter wurden alle fünf Paper abgeschlossen. Jedes davon wurde vom Fallback geschrieben, Anthropics claude-opus-5, und die Oberfläche zeigte keinerlei Problem. Der Primäranbieter hatte keine einzige Analyse erzeugt, und bei der Nutzung des Produkts hätte das niemand bemerkt.",
        "Sichtbar war es nur, weil jede gespeicherte Analyse festhält, welcher Anbieter sie tatsächlich erzeugt hat und ob der Fallback verwendet wurde, und die Ergebnisse nach diesem Eintrag gruppiert wurden. Die vollständige Darstellung, wie diese Evaluierung ablief, einschließlich eines CDN, das den Fehlertext verbarg, und eines Caches, der die Messung störte, steht in [Eine LLM-App evaluieren, wenn das eigene System das Ergebnis verbirgt](/blog/evaluating-an-llm-app-when-your-own-system-hides-the-result).",
      ],
    },
    {
      "heading": "Was ich mit dem Befund gemacht habe",
      "body": [
        "Ich habe die Paper nicht in Chunks zerlegt, um unter das Limit zu kommen, denn damit würde ich den Grund für die Architektur opfern, nur um einen Anbieter in seinem Free Tier zu retten. Stattdessen steht das Ergebnis dort, wo Leute es lesen. Die Projektseite führt ResearchForge als faktisch eingleisig: Das Design mit zwei Anbietern funktioniert und der Fallback ist live verifiziert, aber echte Redundanz ist erst erreicht, wenn ein Primäranbieter konfiguriert ist, dessen Limits ein ganzes Paper akzeptieren. Das steht als Konfigurationsänderung auf der Roadmap, nicht als Codeänderung, da der Wechsel des Primäranbieters eine Einstellung des Betreibers ist.",
        "Die allgemeinere Prüfung kostet wenig und lässt sich machen, bevor man irgendetwas baut: Nehmen Sie Ihre größte realistische Eingabe, zählen Sie ihre Tokens und vergleichen Sie sie mit den Limits pro Anfrage und pro Minute des Tiers, das Sie nutzen wollen. Wenn eine Anfrage nicht hineinpasst, rettet sie keine Retry-Strategie.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
