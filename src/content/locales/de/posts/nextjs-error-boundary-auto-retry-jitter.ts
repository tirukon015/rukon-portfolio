// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Error Boundary, die den Ausfall verstärkte: Backoff mit Jitter",
  "description": "Ein Next.js-error.tsx mit Auto-Retry passt zu einem Wanddisplay, aber nicht, wenn alle offenen Screens im Gleichschritt neu laden. Längere Pausen, Jitter, langsames Intervall.",
  "tags": [
    "Next.js",
    "Fehlerbehandlung",
    "Retry",
    "Jitter",
    "React",
    "Resilienz",
  ],
  "seoTitle": "Retries in Next.js-Error-Boundaries: Jitter ergänzen",
  "sections": [
    {
      "heading": "Ein Screen, vor dem niemand steht",
      "body": [
        "Das Dashboard in RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, läuft tagelang ununterbrochen. Es aktualisiert sich selbst, etwa vierzehnhundert Ladevorgänge am Tag. Bevor seine Error Boundary überhaupt einen Retry machte, blieb es nach einem fehlgeschlagenen Laden auf einer Fehlerseite stehen, bis jemand es bemerkte und den Retry-Button drückte, was bei einem Screen, vor dem niemand steht, Stunden dauern konnte.",
        "Also bekam das `error.tsx` auf Routenebene einen automatischen Retry: ein paar Sekunden warten, `reset()` von Next.js aufrufen und das Rendern erneut versuchen. Die Idee war richtig, das Timing falsch. Dieser Artikel richtet sich an alle, deren Error Boundary selbstständig neu versucht.",
      ],
    },
    {
      "heading": "Die Erholung konkurrierte mit der Erholung",
      "body": [
        "Die erste Version versuchte es nach vier Sekunden erneut. Ein Code-Audit im September 2026 (ERR-05) zeigte auf, was das bedeutete. Eine fehlgeschlagene Admin-Seite sind acht Datenbankabfragen, die keine Antwort bekamen, und ein Retry vier Sekunden später stellt dieselben acht Fragen an eine Datenbank, die bereits in Schwierigkeiten ist. Alle offenen Screens schlugen im selben Moment fehl, also versuchten es alle offenen Screens im selben Moment erneut. Die Last kam in Spitzen, genau während die Datenbank versuchte, sich zu erholen.",
        "Dieser Fehlermodus ist real. Während [eines Vorfalls, bei dem dem Connection-Pooler die Slots ausgingen](/blog/supabase-session-pooler-emaxconnsession-postmortem), war die Fehlerseite das, was die Operatoren sahen, und jeder Retry, den sie machte, war ein weiterer Request für dieselben Lesezugriffe.",
      ],
    },
    {
      "heading": "Drei Änderungen, und keine davon gibt auf",
      "body": [
        {
          "caption": "Aus der Error Boundary von RPOMS.",
        },
        {
          "items": [
            "Eine längere erste Wartezeit. Acht Sekunden statt vier, verdoppelt bis zu einer Obergrenze von einer Minute, weil fast nichts, was eine Seite kaputt macht, innerhalb von vier Sekunden behoben ist.",
            "Jitter von plus oder minus 25 Prozent, damit Screens, die gemeinsam fehlgeschlagen sind, nicht gemeinsam neu versuchen. Der Zufall ist injizierbar, was die Funktion testbar macht.",
            "Ein langsames Intervall statt eines Abbruchs. Die ersten zehn Versuche dauern etwa acht Minuten. Danach ist das Problem nicht vorübergehend, und jede Minute von jedem offenen Screen aus nachzufragen ist reine Last, also pendelt sich die Wartezeit bei fünf Minuten ein.",
          ],
        },
        "Sie hört bewusst nie mit den Retries auf. Eine Boundary, die nach zehn Versuchen aufgibt, ist eine Boundary, die das Wanddisplay tot lässt, bis jemand hingeht, und genau das war das ursprüngliche Problem.",
      ],
    },
    {
      "heading": "Die Anbindung in error.tsx",
      "body": [
        "Die Boundary führt einen Versuchszähler in einer Ref, sodass er hochzählt, solange die Boundary gemountet bleibt, und jeder fehlgeschlagene Versuch länger wartet als der vorige. Ein Intervall von einer Sekunde treibt den auf dem Screen angezeigten Countdown an, und ein Timeout ruft `reset` auf. Beide werden beim Cleanup gelöscht, sodass eine Boundary, die unmountet wird, nichts weiterlaufen lässt. Der manuelle Retry-Button ist weiterhin da, für alle, die gerade davorstehen.",
        {},
        "Eines kann die Boundary nicht: sagen, warum es fehlgeschlagen ist. In Production schickt Next.js dem Browser nur einen Error-Digest, sodass „Datenbank ausgelastet“ und „Bug“ auf dem Screen gleich aussehen. Der Grund steht im Server-Log, und dort sollte man zuerst nachsehen.",
      ],
    },
    {
      "heading": "Die allgemeine Regel",
      "body": [
        "Jeder Client, der automatisch neu versucht, ist Teil der Last auf dem System, auf das er wartet. Exponentielles Backoff verteilt die Versuche eines Clients über die Zeit; Jitter verteilt die Versuche vieler Clients gegeneinander; ein festes Endintervall begrenzt die Kosten eines langen Ausfalls. Für unbeaufsichtigte Screens ist der richtige Endzustand „weiter versuchen, langsam“, nicht „aufgeben“.",
        "Auf der Serverseite bestand die passende Korrektur darin, sicherzustellen, dass abgebrochene Abfragen keine Verbindungen festhalten, beschrieben in [Promise.race-Timeouts brechen keine Abfragen ab](/blog/promise-race-timeout-leaks-postgres-connections). Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
