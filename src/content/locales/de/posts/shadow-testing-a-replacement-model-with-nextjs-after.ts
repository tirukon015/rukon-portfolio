// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Shadow-Test eines Ersatzmodells mit Next.js after(), ohne dass Nutzer warten",
  "description": "Wie RPOMS AI ein Kandidatenmodell nach dem Senden der Response auf echten Anfragen laufen lässt, Übereinstimmung erfasst und es nie zeigt. Der Lebenszyklus drumherum und seine Grenzen.",
  "tags": [
    "Next.js",
    "after()",
    "Shadow-Tests",
    "MLOps",
    "Modell-Lebenszyklus",
    "PostgreSQL",
  ],
  "seoTitle": "Shadow-Test eines KI-Modells mit Next.js after()",
  "sections": [
    {
      "heading": "Ein neues Modell an echtem Traffic messen, bevor es etwas entscheidet",
      "body": [
        "Dieser Artikel richtet sich an alle, die ein Modell in einem Live-System ersetzen müssen und vorher Belege wollen. Ein fester Referenzdatensatz sagt Ihnen, wie ein Modell bei den Beispielen abschneidet, die Sie hatten. Über die Fotos, die Menschen tatsächlich senden, sagt er nichts. Die übliche Antwort ist ein Shadow-Test: Der Kandidat läuft neben dem Produktionsmodell auf echten Anfragen, seine Antwort wird erfasst, und niemand sieht sie.",
        "[RPOMS AI](/work/rpoms-ai) hat das eingebaut. Eines muss vorab gesagt werden: Es ist nie auf echtem Traffic gelaufen. In der Produktion ist kein Modell aktiv, und das System wurde nicht mit echten Fotos von der Linie genutzt. Was folgt, ist Design und Code so, wie sie gebaut und getestet wurden, keine Ergebnisse.",
      ],
    },
    {
      "heading": "Der Lebenszyklus, in dem ein Shadow steht",
      "body": [
        {
          "steps": [
            "CANDIDATE",
            "EVALUATION",
            "SHADOW",
            "APPROVED",
            "PRODUCTION",
            "RETIRED",
          ],
          "caption": "Nichts bewegt sich von selbst. Jeder Übergang ist eine Aktion eines Administrators.",
        },
        "Ein Modell wird per Name als CANDIDATE registriert, ohne dass etwas gemessen ist. Ein Lauf über den Referenzdatensatz verschiebt es nach EVALUATION und speichert die Evaluierung sowie die daraus berechnete [Qualifikation](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide). Nur ein evaluiertes Modell kann SHADOW, APPROVED oder PRODUCTION werden. Die erlaubten Übergänge sind eine Tabelle, die innerhalb einer Datenbanktransaktion mit gesperrter Zeile des Modells geprüft wird:",
        {
          "caption": "Aus setModelStatus in src/lib/db/repo.ts. Ein Kandidat kann die Evaluierung nicht überspringen, und ein Test beweist das.",
        },
        "Zwei Eindeutigkeitsregeln werden in derselben Transaktion durchgesetzt. Die Aktivierung eines Modells stuft das aktuelle PRODUCTION-Modell auf APPROVED herab. Wird ein Modell zu SHADOW, fällt jeder andere Shadow zurück auf EVALUATION. Ein Shadow zur Zeit bedeutet, dass jeder Vergleich eine eindeutige Bedeutung hat.",
      ],
    },
    {
      "heading": "Den Shadow mit after() ausführen",
      "body": [
        "Der öffentliche Prüf-Endpunkt erledigt seine eigentliche Arbeit, speichert das Ergebnis und baut die Response. Vor dem Zurückgeben plant er den Shadow-Lauf mit `after()` aus `next/server` ein. Dieser Callback läuft, nachdem die Response gesendet wurde, der Nutzer wartet also nie darauf.",
        {
          "caption": "Vereinfacht aus src/app/api/check/route.ts.",
        },
        "Einige Entscheidungen darin sind bewusst. Der Shadow läuft nur, wenn die Prüfung gespeichert wurde, weil ein Vergleich eine Zeile braucht, an die er sich hängen kann, und wenn das Foto die Qualitätsschranke passiert hat, weil es keinen Sinn hat, Inferenz für ein Foto aufzuwenden, das niemand beurteilen könnte. Er läuft durch dieselbe `runPipeline` wie die Produktion, unter der eigenen Qualifikation des Shadow-Modells, sodass zwei vollständige Entscheidungen verglichen werden und nicht zwei rohe Modellausgaben. Ein Fehler im Shadow wird mit dem Fehlernamen protokolliert und geschluckt. Er kann die Response nie beeinflussen, denn die ist bereits weg.",
      ],
    },
    {
      "heading": "Was erfasst wird",
      "body": [
        "Jeder Lauf schreibt eine Zeile in `shadow_comparisons`: die Prüfung, beide Modell-IDs, beide Urteile und ob sie übereinstimmten. Die Admin-Statistiken vergleichen den Shadow auf zwei Arten: mit der Produktion und mit späteren menschlichen Reviews, ausgenommen Reviews, die selbst UNCLEAR waren. Der zweite Vergleich ist der entscheidende. Übereinstimmung mit einem schwachen Produktionsmodell ist kein Qualitätsbeleg. Übereinstimmung mit einem Menschen, der sich das Gerät angesehen hat, schon.",
        "Die öffentliche Response erwähnt den Shadow nie. Es ist getestet, dass der Response-Body des Prüf-Endpunkts keinen Trace, keine Modellidentität, keine Speicher-ID und keinen Client-Hash enthält.",
      ],
    },
    {
      "heading": "Rollback und eine Korrektur meiner eigenen Dokumentation",
      "body": [
        "Ein Rollback ist eine Statusänderung, kein Deployment: das PRODUCTION-Modell auf APPROVED setzen. Das Lebenszyklus-Dokument sagt, die Öffentlichkeit falle dann auf das vorherige Modell zurück. Die Testsuite sagt etwas anderes. Nach der Aktivierung von Modell B, die A auf APPROVED herabstuft, bleibt nach einem Rollback von B überhaupt kein aktives Modell übrig. Die Öffentlichkeit sieht dann \"AI check unavailable\", bis jemand A erneut aktiviert. Das ist sicher, aber ein manueller zweiter Schritt, und der Test ist die zutreffende Beschreibung.",
      ],
    },
    {
      "heading": "Kosten, über die man vor dem Einschalten nachdenken sollte",
      "body": [
        "Arbeit mit `after()` einzuplanen ist nicht kostenlos. Auf Vercel läuft sie trotzdem innerhalb des Aufrufs, begrenzt durch das Laufzeitlimit der Funktion. Die öffentliche Prüfung verbraucht schon den Großteil ihrer 60 Sekunden für einen Modellaufruf, der auf dem aktuellen Host im Median 41 Sekunden dauert.",
        "Das größere Problem ist der Inferenz-Host. Das [Gateway vor Ollama](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) führt immer nur eine Analyse gleichzeitig aus. Eine Shadow-Analyse auf demselben Laptop würde diesen einzigen Slot für weitere gut 40 Sekunden belegen, und die nächste öffentliche Prüfung müsste dahinter warten. Auf diesem Host würde ein Shadow-Modell echte Nutzer Zeit kosten, obwohl sie es nie sehen. Gemessen wurde das nicht, weil es nie gelaufen ist. Ein realistischer Shadow-Test braucht entweder einen zweiten Inferenz-Host oder eine Queue, die Shadows nur ausführt, wenn der Host untätig ist.",
        "Verbesserung entsteht nur aus Beispielen, die ein Administrator verifiziert hat. Nichts wird automatisch gelernt, und kein Weg macht aus einem öffentlichen Upload ein Produktionsmodell. Der Shadow-Mechanismus passt zu dieser Regel: Er sammelt Belege und entscheidet nichts.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
    {
      "label": "Ein Vision-Modell, das nur beobachtet",
    },
  ],
};
