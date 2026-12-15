// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Abgemeldet und trotzdem 30 Sekunden gültig: Token-Caches auf Serverless",
  "description": "Ein Cache für die Token-Prüfung hielt eine abgemeldete Sitzung bis zu 30 Sekunden gültig. Warum Löschen beim Abmelden auf Serverless nicht hilft und eine kleine Grenze die Lösung war.",
  "tags": [
    "Authentifizierung",
    "Caching",
    "Serverless",
    "Supabase Auth",
    "FastAPI",
    "Sicherheit",
  ],
  "seoTitle": "Cache für Token-Prüfung und verzögerte Abmeldung",
  "sections": [
    {
      "heading": "Das Problem: Eine Anfrage nach dem Abmelden war noch erfolgreich",
      "body": [
        "Wenn Ihre API das Ergebnis der Prüfung eines Access Tokens cacht, wird die Abmeldung erst wirksam, wenn dieser Cache-Eintrag abläuft. Dies ist eine kurze Notiz dazu, wie ich das in [ResearchForge](/work/researchforge) gefunden habe, einem Universitätsprojekt, dessen FastAPI-Backend Supabase-Access-Tokens prüft, und warum die Lösung eine Zahl war und kein Mechanismus.",
        "Jede private Anfrage prüft das Token des Aufrufers bei Supabase Auth. Ein einziges Laden einer Seite löst innerhalb etwa einer Sekunde mehrere API-Aufrufe aus, deshalb hielt das Backend einen kleinen In-Memory-Cache geprüfter Tokens, um diesen Schwall zu einer einzigen Prüfung zusammenzufassen. Das Fenster betrug 30 Sekunden. Ein Live-Test der Abmeldung gegen die Produktion zeigte, was das bedeutete: abmelden, eine Anfrage mit dem alten Token stellen, und die Anfrage war erfolgreich. Auf einem gemeinsam genutzten Computer muss \"abmelden\" auch abmelden heißen.",
        "Der Kommentar über der Konstante hatte behauptet, der Widerruf sei praktisch sofort wirksam. Das war er nicht, und ein Kommentar, dem der Wert widerspricht, ist schlimmer als gar kein Kommentar.",
      ],
    },
    {
      "heading": "Warum Löschen beim Abmelden das nicht behebt",
      "body": [
        "Die verlockende Lösung ist, das Token beim Abmelden aus dem Cache zu löschen. Auf einem einzelnen, dauerhaft laufenden Server würde das funktionieren. Die API läuft aber als Serverless-Funktionen, es kann also mehrere warme Instanzen gleichzeitig geben, jede mit ihrem eigenen In-Memory-Cache. Das Löschen auf der Instanz, die die Abmeldung verarbeitet hat, lässt das Token in den anderen bestehen. Diese Lösung sieht im Code-Review vollständig aus und ist in Produktion eine Race Condition.",
        "Den Cache ganz zu streichen, würde den Widerruf sofort wirksam machen, um den Preis eines Roundtrips zum Auth-Dienst für jeden Aufruf bei jedem Seitenaufruf. Ein gemeinsamer Cache würde ein neues Stück Infrastruktur für den Login eines Universitätsprojekts erfordern. Beides war es hier nicht wert.",
      ],
    },
    {
      "heading": "Die Lösung: eine kleine, gemessene, dokumentierte Grenze",
      "body": [
        "Die Time-to-live sank von 30 Sekunden auf 5. Das deckt den Schwall von Aufrufen beim Laden einer Seite weiterhin ab und begrenzt die Gültigkeit nach dem Abmelden auf ungefähr die Zeit, die man zum Schließen des Tabs braucht. Der Cache ist außerdem auf 512 Einträge begrenzt und wird geleert, wenn er voll ist, denn er ist eine Latenzoptimierung und nie eine Quelle der Wahrheit.",
        {
          "caption": "Aus src/api/auth.py.",
        },
        "Die Grenze wird in einem Test geprüft, damit sie nicht stillschweigend wieder wachsen kann, und sie ist auf der Projektseite als bekannte Einschränkung aufgeführt: Eine widerrufene Sitzung bleibt bis zu etwa fünf Sekunden gültig.",
      ],
    },
    {
      "heading": "Messung am deployten System",
      "body": [
        "Ein Live-Skript meldete sich an, bestätigte, dass eine Bibliotheksanfrage 200 lieferte, meldete sich ab und fragte mit dem alten Token weiter ab:",
        {
          "head": [
            "Zeit nach dem Abmelden",
            "Antwort",
          ],
          "rows": [
            [
              "1.6 s",
              "200, noch akzeptiert",
            ],
            [
              "3.9 s",
              "200, noch akzeptiert",
            ],
            [
              "6.1 s",
              "401, abgelehnt",
            ],
            [
              "8.0 s bis 20.7 s",
              "401 bei jeder Abfrage",
            ],
          ],
          "caption": "Aus den Evaluationsbelegen von ResearchForge.",
        },
        "Ein Detail aus der Evaluation lohnt sich zu wiederholen: Eine frühere Version dieses Live-Tests prüfte, dass das Token unmittelbar nach dem Abmelden abgelehnt wird, und schlug fehl. Falsch war die Assertion, nicht das System, denn laut Dokumentation durfte das System bis zu fünf Sekunden zulassen. Ein Test sollte die Garantie prüfen, die Sie tatsächlich gegeben haben. Der übrige Testansatz steht in [Eine LLM-App testen, ohne eine kostenpflichtige API aufzurufen](/blog/testing-an-llm-app-without-calling-paid-apis), und die Kontoabläufe stehen in der [Fallstudie zu ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu ResearchForge",
    },
  ],
};
