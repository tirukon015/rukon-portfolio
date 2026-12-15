// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine LLM-App testen, ohne eine kostenpflichtige API aufzurufen",
  "description": "538 Tests für eine LLM-Anwendung, keiner ruft ein kostenpflichtiges Modell auf. FastAPI-Dependency-Overrides, ein Fake-Provider, generierte PDFs, optionale Live-Tests und die Grenzen von Fakes.",
  "tags": [
    "Testing",
    "pytest",
    "FastAPI",
    "LLM",
    "Dependency Injection",
    "Python",
  ],
  "seoTitle": "FastAPI-LLM-Apps offline mit Fakes testen",
  "sections": [
    {
      "heading": "Das Problem: Nicht jeder Testlauf sollte Geld kosten",
      "body": [
        "Eine LLM-Anwendung, die aus ihrer Testsuite heraus eine kostenpflichtige API aufruft, hat drei Probleme: Die Suite kostet Geld, sie ist langsam, und sie ist nicht deterministisch. Ein Fehlschlag kann also an Ihrem Code liegen oder daran, dass das Modell einen anderen Tag hat. [ResearchForge](/work/researchforge), ein Universitätsprojekt, das Forschungsarbeiten mit zwei Modell-Providern analysiert, endete mit 538 erfolgreichen Tests, 522 im Backend mit pytest und 16 im Frontend mit Vitest, und kein einziger davon ruft eine kostenpflichtige Schnittstelle auf. So war das aufgebaut, und hier hat es nicht mehr gereicht.",
      ],
    },
    {
      "heading": "Das Teure zu einer Dependency machen",
      "body": [
        "Der Analyse-Endpunkt erzeugt seinen Modell-Provider nicht selbst. Er erhält ihn, zusammen mit seinen Einstellungen und dem angemeldeten Nutzer, über die Dependency Injection von FastAPI:",
        {
          "caption": "Die Signatur von POST /api/analyze in src/api/analyze.py.",
        },
        "Das ist der praktische Grund, warum der Provider ein Parameter ist. Mit `app.dependency_overrides` von FastAPI lässt sich dann jede dieser Dependencies für die Dauer eines Tests ersetzen, und der Endpunkt führt seinen echten Code gegen einen Fake aus:",
        {
          "caption": "Aus tests/test_analysis.py. Settings(_env_file=None) hält die echte .env eines Entwicklers aus den Tests heraus.",
        },
        "`sign_in_as` überschreibt `require_user` auf dieselbe Weise, sodass Pipeline-Tests keine Tokens fälschen müssen, während die Authentifizierungstests den Override entfernen und prüfen, dass jede private Route eine anonyme Anfrage ablehnt.",
      ],
    },
    {
      "heading": "Ein Fake, der aufzeichnet, was von ihm verlangt wurde",
      "body": [
        "`FakeLLMProvider` implementiert dieselbe Schnittstelle wie die echten Provider. Er gibt gültige Instanzen des angeforderten Pydantic-Modells zurück, zeichnet auf, welche Modelle angefordert wurden, und kann angewiesen werden, beliebige Fehler zu werfen. Damit lässt sich Verhalten prüfen, nicht nur Ausgabe: dass genau drei strukturierte Aufrufe in der richtigen Reihenfolge erfolgten, dass ein langes Paper die Chunk-Digest-Aufrufe auslöst, dass ein Rate-Limit-Fehler zu einem 429 mit den richtigen Headern wird und dass ein Validierungsfehler zu einem 502 wird, ohne dass etwas gecacht wird.",
        "Auch die Eingaben werden generiert. Statt echte Paper zu committen oder eine Bibliothek zum Erstellen von PDFs als Dependency aufzunehmen, erzeugt ein kleines Testmodul minimale, aber gültige PDF-Bytes: Text-PDFs, ein PDF mit leerer Textebene als Ersatz für einen Scan und lange mehrseitige PDFs für den Chunking-Pfad. Es sind synthetische Fixtures, die nie als Forschungsdaten ausgegeben werden.",
        "Die Datenbankschicht wird an ihrer eigenen Grenze genauso behandelt: Endpunkt-Tests laufen gegen ein In-Memory-Repository, das die Storage-Schnittstelle erfüllt, und die PostgREST-Implementierung wird mit `httpx.MockTransport` getestet, beschrieben in [PostgREST von Supabase direkt aus FastAPI aufrufen](/blog/calling-postgrest-from-python-what-mocks-miss).",
      ],
    },
    {
      "heading": "Wohin die Tests gingen, und zwar mit Absicht",
      "body": [
        {
          "head": [
            "Modul",
            "Tests",
            "Schützt",
          ],
          "rows": [
            [
              "Authentifizierung",
              "61",
              "Token-Prüfung, Ablauf, ungültige Anmeldedaten",
            ],
            [
              "LLM-Provider",
              "49",
              "Provider-Verhalten, Fehlerübersetzung, Validierung",
            ],
            [
              "Repository",
              "48",
              "Jeden Datenbank-Zugriffspfad",
            ],
            [
              "Rate Limiting",
              "42",
              "Erkennung von Rate Limits und Retry-Disziplin",
            ],
            [
              "Provider-Router",
              "36",
              "Primär- und Fallback-Routing, Whitelist wiederholbarer Fehler",
            ],
          ],
          "caption": "Die fünf größten Backend-Testmodule.",
        },
        "Die Verteilung ist nicht gleichmäßig, und das war auch nicht beabsichtigt. Die Authentifizierung ist das größte Modul, weil ein stiller Fehler dort nach meiner Einschätzung am meisten kostet. Die Suite wuchs von 9 Tests beim ersten Commit, und die Anzahl wurde in jeder Commit-Nachricht festgehalten. So war leicht zu sehen, wann eine Änderung ohne Tests kam.",
      ],
    },
    {
      "heading": "Live-Tests, nur auf ausdrücklichen Wunsch",
      "body": [
        "Fakes können Ihnen nicht sagen, ob die konfigurierten API-Keys gültig sind oder ob ein Modellname noch existiert. Das decken fünf Live-Provider-Tests ab, und sie werden übersprungen, sofern nicht `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` gesetzt und der passende Key vorhanden ist. In CI können sie also nicht versehentlich laufen. Jeder ist ein winziger Roundtrip durch den Structured-Output-Pfad, denn dort scheitert ein Modell am häufigsten, auch wenn ein einfacher Aufruf funktioniert. Die Structured-Output-Seite steht in [Ein Pydantic-Schema, zwei LLM-Anbieter](/blog/one-pydantic-schema-two-llm-vendors-structured-output).",
      ],
    },
    {
      "heading": "Wo Fakes nicht mehr die Wahrheit sagen",
      "body": [
        "Der wichtigste Fehler in ResearchForge bestand jeden dieser Tests. Die Ownership-Tests bildeten Row Level Security mit einem Stub nach, und das echte Backend verband sich mit einem Key, der sie umging. Der Stub bestätigte also eine Annahme, die falsch war. Gefunden wurde der Fehler durch die Anmeldung mit einem zweiten echten Konto, und die Geschichte steht in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert).",
        "Die Suite ist deshalb eine von drei Ebenen, die getrennt bleiben, weil jede bestehen kann, während eine andere scheitert: Unit-Tests gegen Fakes, Live-Skripte, die Szenarien mit zwei echten Konten gegen das deployte System ausführen, und eine kleine Zahl optionaler Provider-Aufrufe. Offline-Tests machen den Code günstig änderbar. Sie machen eine Garantie nicht wahr, wenn die Garantie in einem System liegt, das die Tests ersetzen.",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
