// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "\"Unklar\" ist nicht eine Antwort: fünf Entscheidungszustände für eine KI-Prüfung",
  "description": "Eine KI-Prüfung, die nicht entscheiden kann, kann aus vier ganz verschiedenen Gründen scheitern. Wie RPOMS AI festhält, welcher es ist, und eine fehlende Zuordnung zum Typfehler macht.",
  "tags": [
    "AI Engineering",
    "TypeScript",
    "Human in the Loop",
    "UX",
    "Fehlerzustände",
    "Entscheidungslogik",
  ],
  "seoTitle": "Entscheidungszustände für eine KI-Prüfung entwerfen",
  "sections": [
    {
      "heading": "Ein Wort für vier verschiedene Fehler",
      "body": [
        "Dieser Artikel richtet sich an alle, die die Ausgabe einer KI-gestützten Prüfung entwerfen, bei der \"Ich weiß es nicht\" eine legitime Antwort ist. [RPOMS AI](/work/rpoms-ai) betrachtet das Foto eines Router-Gehäuses und antwortet mit ACCEPTABLE, NOT ACCEPTABLE oder UNCLEAR. Die meisten Antworten sind UNCLEAR, und das ist so gewollt. Das schwache offene Modell darf nur entscheiden, was es nachweislich entscheiden kann, wie in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) erklärt.",
        "UNCLEAR allein erwies sich als schlechte Antwort, weil es vier Situationen abdeckte, die unterschiedliche Reaktionen erfordern. Das Foto könnte unbrauchbar sein, dann muss es neu aufgenommen werden. Das Modell könnte nicht erreichbar sein, dann ist es unser Problem und nicht das des Nutzers. Das Modell könnte geantwortet haben, aber bei dieser Frage kein Vertrauen genießen. Oder das Modell könnte etwas klar erkannt haben, das die schriftlichen Kriterien nie abdecken. Die letzten beiden sehen auf dem Bildschirm identisch aus und bedeuten Gegensätzliches darüber, was zu beheben ist.",
      ],
    },
    {
      "heading": "Die fünf Zustände",
      "body": [
        "Seit dem 22. September 2026 trägt jede Entscheidung einen von fünf Zuständen:",
        {
          "head": [
            "Zustand",
            "Bedeutung",
            "Wer es beheben kann",
          ],
          "rows": [
            [
              "DECISION_READY",
              "Die Regeln haben ACCEPTABLE oder NOT ACCEPTABLE ergeben",
              "Niemand muss etwas tun",
            ],
            [
              "PHOTO_QUALITY_FAILED",
              "Das Foto lässt sich nicht beurteilen",
              "Die Person, die das Foto aufnimmt",
            ],
            [
              "AI_UNAVAILABLE",
              "Das Modell konnte nicht befragt werden, lieferte nichts Brauchbares, oder keines ist aktiv",
              "Der Betreiber",
            ],
            [
              "AI_UNCERTAIN",
              "Das Modell hat geantwortet, aber man vertraut ihm diese Entscheidung nicht an",
              "Ein besseres Modell",
            ],
            [
              "CLIENT_RULE_INSUFFICIENT",
              "Die Beobachtung ist eindeutig, aber die schriftlichen Kriterien des Kunden decken sie nicht ab",
              "Nur der Kunde, indem er die Kriterien präzisiert",
            ],
          ],
        },
        "Die letzten beiden dürfen nicht vermischt werden. AI_UNCERTAIN ist eine Schwäche des Modells und verbessert sich, wenn das Modell besser wird. CLIENT_RULE_INSUFFICIENT ist eine Lücke in der Quelle. Die Abnahmekriterien beschreiben ihre Kategorien in Worten, nicht in Zahlen, sodass eine Markierung zwischen einem dokumentierten \"klein\" und einem dokumentierten \"lang\" keine Antwort hat. Kein Modell kann diese Lücke schließen. Werden beide getrennt erfasst, zeigt das, ob man Aufwand in das Modell oder in ein Gespräch mit dem Kunden stecken sollte.",
      ],
    },
    {
      "heading": "Den Zustand so ableiten, dass er nicht widersprechen kann",
      "body": [
        "Die Entscheidungslogik lieferte bereits für jeden Pfad einen Reason-Code: `quality_failed`, `surface_partial`, `analysis_unavailable`, `model_not_qualified`, `undocumented_case` und so weiter. Der Zustand wird aus dem Reason-Code in genau einer Tabelle abgeleitet. Sie ist ein `Record`, kein `switch` mit Default:",
        {
          "caption": "Aus src/lib/erth/decide.ts. Ein neuer Reason-Code ohne gewählten Zustand lässt sich nicht kompilieren.",
        },
        "Zwei Details machen das robust. Erstens ist `decide()` der einzige Ausgang aus den Regeln und hängt den Zustand aus dieser Tabelle auf jedem Pfad an, sodass gespeicherter Zustand und gespeicherter Reason-Code einander nicht widersprechen können. Zweitens haben Entscheidungen, die vor Einführung des Zustandsfelds gespeichert wurden, trotzdem einen Reason-Code, sodass beim Zurücklesen ihr Zustand aus derselben Tabelle abgeleitet wird. Eine Datenmigration war nicht nötig.",
      ],
    },
    {
      "heading": "Eine gröbere Zuordnung für die Öffentlichkeit",
      "body": [
        "Ein Mitglied der Öffentlichkeit braucht keine fünf Zustände. Es muss wissen, was als Nächstes zu tun ist. Eine zweite Tabelle fasst die fünf zu vier öffentlichen Zuständen zusammen, und die Seite gestaltet diese:",
        {
          "head": [
            "Entscheidungszustand",
            "Öffentlicher Zustand",
            "Was der Bildschirm anzeigt",
          ],
          "rows": [
            [
              "DECISION_READY",
              "decided",
              "ACCEPTABLE oder NOT ACCEPTABLE",
            ],
            [
              "PHOTO_QUALITY_FAILED",
              "retake",
              "RETAKE PHOTO, mit konkreten Tipps",
            ],
            [
              "AI_UNAVAILABLE",
              "service_unavailable",
              "AI CHECK UNAVAILABLE",
            ],
            [
              "AI_UNCERTAIN und CLIENT_RULE_INSUFFICIENT",
              "needs_human",
              "CHECK MANUALLY",
            ],
          ],
        },
        "Die Unterscheidung, die bis in die öffentliche Ansicht erhalten bleiben muss, ist der Ausfall. Vor dem 20. September kamen drei Situationen als UNCLEAR im selben gelben Kasten an. Ein Serviceausfall sah also aus wie ein schlechtes Foto, und jemand wurde aufgefordert, ein einwandfreies Foto neu aufzunehmen. Ein Ausfall sagt jetzt, wessen Problem es ist.",
      ],
    },
    {
      "heading": "Eine Formulierungsänderung, die zählte",
      "body": [
        "Damit kam eine Verhaltensänderung. Ohne aktives Modell sah die Öffentlichkeit früher \"needs a human check\". Diese Formulierung legte nahe, dass die automatische Prüfung hingeschaut und keine Entscheidung gefunden hatte, obwohl sie gar nicht hingeschaut hatte. Jetzt erscheint AI CHECK UNAVAILABLE, die Meldung für ein Problem auf unserer Seite, bei dem das Foto in Ordnung ist.",
        "Das ist nicht hypothetisch. RPOMS AI hat im Produktivbetrieb kein Modell aktiviert, also nimmt derzeit jedes Live-Foto, das das [Qualitäts-Gate](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) passiert, genau diesen Pfad. Außerdem wurde es noch nie an echten Fotos aus der Linie eingesetzt.",
      ],
    },
    {
      "heading": "Was die Zustände in der Evaluierung zeigten",
      "body": [
        "Bei den dreizehn Referenzfotos waren unter dem Qualifizierungs-Gate elf Antworten UNCLEAR. Die Zustände teilten sie auf: acht AI_UNCERTAIN, zwei CLIENT_RULE_INSUFFICIENT und eine PHOTO_QUALITY_FAILED, bei der das Modell die Oberfläche nur teilweise sichtbar fand. Ohne Zustände waren das einfach \"elf Unklare\", und die natürliche Reaktion ist, irgendetwas zu lockern. Mit Zuständen zeigen die acht auf das Modell und die zwei auf die schriftlichen Kriterien. Keine zeigt auf die Regel-Engine. Dasselbe Prinzip, ein System sagen zu lassen, dass es nicht antworten kann, und warum, zieht sich durch [Ein LLM zugeben lassen, dass das Paper das nicht sagt](/blog/making-an-llm-admit-the-paper-does-not-say).",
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
