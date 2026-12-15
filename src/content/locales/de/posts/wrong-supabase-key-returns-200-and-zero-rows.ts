// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der falsche Supabase-Key scheitert nicht. Er liefert 200 und null Zeilen.",
  "description": "Ein Publishable Key von Supabase im Server-Slot für einen Secret Key: Jeder Lesezugriff gelang ohne Zeilen, das Dashboard zeigte selbstsichere Nullen, der Health-Check meldete alles in Ordnung.",
  "tags": [
    "Supabase",
    "Row Level Security",
    "Konfiguration",
    "Health-Checks",
    "Python",
  ],
  "seoTitle": "Supabase Publishable Key liefert leere Ergebnisse",
  "sections": [
    {
      "heading": "Symptom: eine leere Bibliothek, die nicht leer war",
      "body": [
        "Wenn Ihr Server mit Supabase-Backend für Tabellen, von denen Sie wissen, dass sie Zeilen enthalten, HTTP 200 mit einem leeren Array zurückgibt und Inserts mit 401 fehlschlagen, prüfen Sie zuerst, welcher Key in welcher Umgebungsvariable steht, bevor Sie irgendetwas anderes prüfen. Dies ist eine kurze Notiz dazu, wie das in [ResearchForge](/work/researchforge) passiert ist, einem Universitätsprojekt mit FastAPI-Backend, und warum die Lösung eine Codeänderung war und nicht nur ein neuer Key.",
        "Das deployte Dashboard zeigte „Papers Analysed: 0, Research Gaps: 0, Saved Papers: 0“. Der Health-Endpoint meldete die Bibliothek als verbunden. Es sah aus wie ein neues Deployment ohne Daten. So überstand es zwei Arbeitssitzungen, denn niemand untersucht eine Zahl, die plausibel aussieht.",
      ],
    },
    {
      "heading": "Ursache: ein Browser-Key in einem Server-Slot",
      "body": [
        "Die Umgebungsvariable hieß `SUPABASE_SERVICE_ROLE_KEY` und enthielt einen Key, der mit `sb_publishable_` begann: den öffentlichen, browsersicheren Key von Supabase. Der Name sagte Service Role; der Wert war das genaue Gegenteil davon.",
        "Er schlug nicht fehl, und genau das ist das ganze Problem. Die Tabellen hatten Row-Level-Security-Policies der Form `user_id = auth.uid()`. Mit einem Publishable Key und ohne Benutzer-Token ist `auth.uid()` NULL, also passt keine Zeile. PostgREST beantwortete daher jedes SELECT mit 200 und null Zeilen und lehnte jedes INSERT mit 401 ab. Die Lesezugriffe sind die gefährliche Hälfte: Nichts wirft einen Fehler, also zeigt die Oberfläche „0“ an, als wäre das eine gemessene Tatsache über eine leere Bibliothek, während der Server in Wahrheit seine eigenen Daten nicht sehen konnte.",
        {
          "label": "Das Spiegelbild",
          "text": "Der ResearchForge-Defekt, der am folgenden Tag behoben wurde, war das Gegenteil: Mit einem echten Service-Role-Key wurde jede Policy umgangen, und Nutzer konnten zu viel sehen. Diese Geschichte steht in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert). Hier funktionierten die Policies, und der Key konnte nichts sehen. Beides ist dieselbe Lektion: Mit welchen Zugangsdaten Sie sich verbinden, entscheidet darüber, was Ihre Policies bedeuten.",
        },
      ],
    },
    {
      "heading": "Lösung: den Key-Typ prüfen, bevor eine Anfrage gestellt wird",
      "body": [
        "Den Key zu ersetzen war eine Aktion im Dashboard. Die Codeänderung sorgte dafür, dass sich der Fehler nicht mehr mit Daten verwechseln lässt:",
        {
          "caption": "Vereinfacht aus src/config.py.",
        },
        "Ist `has_database` false, meldet `/health` die Bibliothek als nicht verbunden, die Bibliotheks-Routen antworten mit 503 und nennen die benötigte Art von Key, und im Dashboard erscheint der bereits vorhandene Zustand „Not connected“ statt Nullen. Eine Änderung an der Oberfläche war nicht nötig; sie wusste bereits, wie man „nicht verbunden“ sagt. Man hatte ihr einfach das Falsche mitgeteilt.",
        "Die Prüfung lehnt ein bekanntermaßen falsches Präfix ab. Sie ist bewusst keine Whitelist akzeptierter Formate: Projekte, die vor dem neueren Key-Format von Supabase angelegt wurden, verwenden noch ein Legacy-`service_role`-JWT, und diese zu brechen, um das hier zu beheben, hieße, einen Ausfall gegen einen anderen einzutauschen. 22 Tests decken das ab, unter anderem, dass der Statistik-Endpoint 503 zurückgibt statt einer belastbar aussehenden Null und dass weder der Key noch der Projekt-Host in einer Meldung auftaucht, die einem Nutzer angezeigt wird.",
      ],
    },
    {
      "heading": "Zwei allgemeine Regeln",
      "body": [
        "Ein Health-Check sollte melden, ob die Abhängigkeit nutzbar ist, nicht ob eine Variable gesetzt ist. „Library: true“ neben einem Server, der nichts lesen konnte, war schlimmer als gar kein Health-Check, weil es die Untersuchung von der Ursache weglenkte.",
        "Und ein leeres Ergebnis ist eine Behauptung. „Sie haben keine Paper“ sagt etwas über die Welt aus; ein Deployment, das seine Daten nicht sehen kann, hat kein Recht, das zu behaupten. ResearchForge antwortet mit 503, wenn der Speicher nicht verfügbar ist, und zeigt aus genau diesem Grund „Not connected“ statt 0. Das Backend wurde später so umgebaut, dass es auf Nutzerdaten als angemeldeter Nutzer zugreift statt überhaupt mit einem Server-Key, beschrieben in der [Fallstudie ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
