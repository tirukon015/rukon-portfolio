// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Supabases PostgREST direkt aus FastAPI aufrufen: die Details, die ein Mock nicht verrät",
  "description": "Ein Python-Backend spricht über httpx mit Supabases PostgREST. Sortierung eingebetteter Ressourcen, Zählung im Header, Deletes mit 200, reservierte Zeichen und was Mock-Tests beweisen.",
  "tags": [
    "PostgREST",
    "Supabase",
    "Python",
    "httpx",
    "FastAPI",
    "Testen",
  ],
  "seoTitle": "PostgREST aus Python: Stolperfallen und Tests",
  "sections": [
    {
      "heading": "Warum direkt mit PostgREST sprechen",
      "body": [
        "Supabase stellt PostgreSQL über PostgREST bereit, eine aus dem Schema generierte REST-API. Die offiziellen Client-Bibliotheken kapseln sie, aber in [ResearchForge](/work/researchforge) ruft das FastAPI-Backend sie mit schlichtem `httpx` auf, das ohnehin eine Abhängigkeit war, hinter einer speicherunabhängigen Repository-Schnittstelle. Das hält die Datenschicht klein und explizit, und es bedeutet, dass der Code jede PostgREST-Konvention selbst richtig umsetzen muss. Dies ist eine Liste der Konventionen, auf die es ankam, für alle, die dasselbe aus Python oder einer anderen Sprache tun.",
        "Requests werden als angemeldeter Nutzer gestellt: der Anon-Key des Projekts im Header `apikey` und das Access Token dieser Person in `Authorization`, sodass Row Level Security für jede Abfrage gilt. Schlüssel und Token erscheinen nie in einer Fehlermeldung.",
      ],
    },
    {
      "heading": "Eine eingebettete Ressource sortieren und begrenzen",
      "body": [
        "Die Bibliothek listet Papers mit der jeweils jüngsten Analyse eingebettet auf. Die erste Version setzte die Sortierung in den Select:",
        {},
        "PostgREST sortiert und begrenzt eine eingebettete Ressource mit separaten Query-Parametern, die mit dem Ressourcennamen beginnen, nie innerhalb der Klammern des Selects. Der Select wurde abgelehnt, das Repository bildete den allgemeinen Fehler genau wie vorgesehen auf 502 ab, und My Papers, der Arbeitsbereich und ein Teil des Speicherns schlugen in der Produktion fehl. Die Korrektur:",
        {
          "caption": "Aus src/db/supabase.py, an allen drei Aufrufstellen angewendet, die eine Analyse einbetten.",
        },
        "Die korrigierte Form wurde sowohl gegen die Live-Instanz von PostgREST als auch in Tests geprüft: Der alte Select liefert 400 PGRST100, der neue 200. Drei Regressionstests prüfen die Form der Parameter direkt, denn ein Mock kann keine fehlerhafte Syntax ablehnen, und dieser Fehler hatte die Produktion bereits einmal erreicht.",
      ],
    },
    {
      "heading": "Konventionen, die man leicht falsch macht",
      "body": [
        {
          "head": [
            "Verhalten",
            "Was das Repository tut",
          ],
          "rows": [
            [
              "Eine Gesamtzahl steht nicht im Body",
              "`Prefer: count=exact` senden und die Gesamtzahl aus dem Header `Content-Range` lesen, damit \"12 von 40\" nicht zu wenig meldet, weil nur die Seite gezählt wurde",
            ],
            [
              "Ein DELETE ohne Treffer liefert 200 mit leerer Liste, nicht 404",
              "Ein leeres Ergebnis als nicht gefunden behandeln, sodass das Löschen des Papers eines anderen als \"nicht in Ihrer Bibliothek\" erscheint",
            ],
            [
              ", . : ( ) sind in Filterwerten reserviert",
              "Sie aus der Sucheingabe entfernen, sodass \"et al., 2019\" eine Suche ist und kein Syntaxfehler oder eingeschleuster Filter",
            ],
            [
              "Eine Fremdschlüsselverletzung kommt als 23503 an",
              "Sie auf einen Konflikt abbilden: Das ist das `ON DELETE RESTRICT`, das verhindert, dass ein Paper gelöscht wird, von dem ein gespeicherter Review abhängt",
            ],
            [
              "Eine fehlende Spalte lässt den ganzen Request mit 42703 scheitern",
              "Eine Schema-Stufe zurückgehen und erneut versuchen, nur bei diesem Code",
            ],
          ],
        },
        "Die letzte Zeile hat einen eigenen Artikel, [Wenn der Code vor der Migration ausgeliefert wird](/blog/schema-skew-degrade-one-migration-at-a-time), weil es zwei Anläufe brauchte, sie richtig umzusetzen.",
      ],
    },
    {
      "heading": "Zwei Schreibvorgänge sind keine Transaktion",
      "body": [
        "Ein Paper zu speichern schreibt eine Zeile in `papers` und dann eine in `analyses`, und einen papierübergreifenden Review zu speichern schreibt den Review und dann seine Verknüpfungen zu Papers. Über REST sind das getrennte Requests. Schlägt der zweite fehl, ist der erste bereits erfolgreich, und der Nutzer sieht einen kaputten Bibliothekseintrag: ein Paper ohne Analyse oder einen Review, der keine Papers nennt.",
        "Also gleicht das Repository aus. Schlägt der zweite Schreibvorgang fehl, löscht es den ersten und wirft den Fehler erneut, sodass das Speichern entweder geschah oder nicht. Ehrlicherweise sollte man es beim Namen nennen: ein Best-Effort-Rollback, keine Transaktion. Schlägt das ausgleichende Löschen selbst fehl, wird es als Fehler protokolliert. Für einen Bibliothekseintrag eines einzelnen Nutzers ist dieser Tausch akzeptabel; bei Geld wäre er es nicht, und die Arbeit gehörte stattdessen in eine Datenbankfunktion.",
      ],
    },
    {
      "heading": "Was 37 Mock-Tests beweisen und was nicht",
      "body": [
        "Eine Zeit lang war die Supabase-Schicht nie ausgeführt worden. Die Endpoint-Tests liefen gegen ein In-Memory-Repository, das dieselbe Schnittstelle erfüllte; das bewies die API und ihre Statuscodes, sagte aber nichts darüber, ob diese Schicht korrekte Requests baute oder die Antworten richtig las.",
        "37 Tests schlossen diese Lücke mit `httpx.MockTransport` und lieferten Antworten in der Form, wie PostgREST sie dokumentiert. Sie prüfen die oben genannten Punkte: beide Auth-Header gesetzt und nie preisgegeben, die Zählung aus `Content-Range` gelesen, reservierte Zeichen entfernt, der Rollback bei einem fehlgeschlagenen zweiten Schreibvorgang, 23503 wird zum Konflikt, ein leeres Delete wird zu nicht gefunden, und die Papers eines Reviews kommen in der Auswahlreihenfolge des Nutzers zurück, wobei eine fehlende ID den ganzen Request scheitern lässt.",
        {
          "label": "Die Grenze eines Mocks",
          "text": "Diese Tests beweisen, dass der Code unter dem dokumentierten Verhalten von PostgREST richtig ist. Sie beweisen nicht, dass sich die Live-Datenbank so verhält. Der Fehler bei der eingebetteten Sortierung ist der Beweis: Er erreichte die Produktion, nachdem es diese Tests bereits gab, denn ein Mock liefert, was man ihm sagt, und kann keine Syntax ablehnen, die der echte Server ablehnt.",
        },
        "Diese Lücke zwischen einer getreuen Attrappe und dem echten System ist dieselbe wie in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert), wo Tests Row Level Security durch Stubs ersetzten und daher nicht sehen konnten, dass sie umgangen wurde. Unit-Tests gegen dokumentiertes Verhalten plus eine kurze Live-Prüfung von allem, was eine Attrappe nachahmen muss, ist die Kombination, die sich bewährt hat.",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
