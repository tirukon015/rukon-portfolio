// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Qualifikations-Gate: aus eigenen Ergebnissen berechnen, was ein Modell entscheiden darf",
  "description": "Statt einem Modell ganz oder gar nicht zu vertrauen, berechnet RPOMS AI je Urteil und Kriterium aus einem Referenzlauf, was das Modell sagen darf. Regeln, Code und Abwägung.",
  "tags": [
    "AI Engineering",
    "Modellevaluierung",
    "KI-Sicherheit",
    "TypeScript",
    "Vision-Modelle",
    "Qwen2.5-VL",
  ],
  "seoTitle": "Ein Qualifikations-Gate für die Urteile eines KI-Modells",
  "sections": [
    {
      "heading": "Vertrauen ist kein einzelner Schalter",
      "body": [
        "Das richtet sich an alle, die ein Modell einsetzen, dessen Genauigkeit je nach Klasse unterschiedlich ist, also an die meisten. Die üblichen Optionen sind, ihm zu vertrauen oder nicht, vielleicht mit einem Konfidenzschwellenwert dazwischen. [RPOMS AI](/work/rpoms-ai) brauchte etwas Feineres. Sein Vision-Modell erkannte einige wenige Schadensarten zuverlässig und war bei der Frage, ob ein Router sauber ist, unzuverlässig, und zwar in eine gefährliche Richtung.",
        "Die Antwort war ein Qualifikations-Gate. Aus einem Lauf über den Referenzsatz berechnet das System, was genau dieses Modell mit genau diesem Prompt entscheiden darf. Was es sich nicht verdient hat, wird UNCLEAR, und die Öffentlichkeit sieht \"manuell prüfen\". Die Gesamtarchitektur und die Ergebnisse stehen in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes). In diesem Artikel geht es darum, wie das Gate selbst funktioniert.",
      ],
    },
    {
      "heading": "Zwei unterschiedliche Hürden für zwei unterschiedliche Urteile",
      "body": [
        "Die beiden Urteile bergen unterschiedliche Risiken und bekommen daher unterschiedliche Regeln. Ein beschädigtes Gerät fälschlich durchzulassen ist der teure Fehler. Ein sauberes fälschlich durchfallen zu lassen kostet einen zweiten Blick.",
        {
          "items": [
            "ACCEPTABLE ist nur erlaubt, wenn das Modell bei den zehn abgelehnten Referenzen keine einzige Fehlannahme gemacht und mindestens zwei der drei angenommenen Referenzen richtig beurteilt hat. Es ist eine Hürde für das gesamte Urteil.",
            "NOT ACCEPTABLE ist pro Ablehnungskriterium erlaubt. Ein Kriterium ist nur zulässig, wenn das Modell es auf mindestens eine der eigenen abgelehnten Referenzen dieses Kriteriums angewendet und nie auf eine angenommene Referenz angewendet hat.",
          ],
        },
        "Die Regel pro Kriterium ist wichtig. \"Das Modell lehnt korrekt ab\" reicht nicht, denn ein Modell kann aus dem falschen Grund zum richtigen Urteil kommen. In einem früheren Lauf wurde eine verbeulte Referenz korrekt abgelehnt, weil das Modell Kratzer darauf meldete. Wenn jede Berechtigung an die eigenen Beispiele des Kriteriums gebunden ist, qualifiziert ein Glückstreffer über ein anderes Kriterium gar nichts.",
      ],
    },
    {
      "heading": "Der Code",
      "body": [
        "Jede Referenz wird zuerst ohne Einschränkungen entschieden, als `UNRESTRICTED`, und jedes Ergebnis wird als korrekt, Fehlannahme, Fehlablehnung oder unklar eingestuft. Die Berechtigungen werden dann aus diesen Zeilen abgelesen:",
        {
          "caption": "Vereinfacht aus src/lib/erth/qualification.ts (Policy-Version qualification-1).",
        },
        "`rows.length === GOLD_REFERENCE.length` ist ein kleiner Schutz mit großer Wirkung. Ein unvollständiger Lauf kann ACCEPTABLE nicht freischalten. Ist eine Referenz nicht gelaufen, wurde das Modell daran nicht gemessen, und das Gate behandelt das als nicht bewiesen.",
        "Die Entscheidungs-Engine wendet das Ergebnis dann an. Eine Ablehnung, deren Kriterium nicht in `rejectCriteria` steht, wird UNCLEAR mit dem Grund `model_not_qualified`. Eine Annahme, wenn `canAccept` false ist, wird auf dieselbe Weise UNCLEAR. Beide erscheinen als AI_UNCERTAIN, einer der [fünf Entscheidungszustände](/blog/four-kinds-of-unclear-decision-states-for-an-ai-check), sodass der Datensatz zeigt, dass das Modell gestoppt wurde, nicht dass die Regeln versagt haben.",
      ],
    },
    {
      "heading": "Berechnet, gespeichert und an den Prompt gebunden",
      "body": [
        "Niemand wählt eine Qualifikation aus. Sie wird aus einem serverseitigen Lauf berechnet und mit dem Evaluierungsdatensatz des Modells gespeichert. Der Browser, der eine Evaluierung auslöst, sagt nur, welche Referenz als nächste laufen soll. Er liefert nie ein Ergebnis. Ein Modell ohne gespeicherte Evaluierung kann nicht freigegeben, im Shadow-Modus betrieben oder aktiviert werden, und bis es evaluiert ist, hat es die leere Qualifikation: kein ACCEPTABLE und keine Ablehnungskriterien.",
        "Der Prompt ist Teil der Identität des Modells. Die Modell-ID, die bei jeder Inspektion erfasst wird, lautet `ollama:qwen2.5vl:7b:prompt-3`. Ändert man den Prompt, ist es ein anderes Modell, das neu qualifiziert werden muss, bevor es irgendetwas entscheiden darf. Deshalb werden kosmetische Änderungen an der Prompt-Datei nicht leichtfertig vorgenommen: Jede Änderung macht die Evaluierung ungültig.",
      ],
    },
    {
      "heading": "Was das Gate mit diesem Modell machte",
      "body": [
        "Für Qwen2.5-VL 7B mit dem ausgelieferten Prompt lautet die berechnete Qualifikation `canAccept: false`, wobei `rejectCriteria` auf mehrere sichtbare Kratzer und einen einzelnen langen sichtbaren Kratzer beschränkt ist. Das waren die beiden Kriterien, die es fehlerfrei angewendet hat. Es darf nie ACCEPTABLE sagen.",
        {
          "head": [
            "Auf den 13 Referenzen (22. Sep. 2026)",
            "Korrekt",
            "Falsch",
            "Unklar",
          ],
          "rows": [
            [
              "Roh: Regeln angewendet, kein Gate",
              "3",
              "7 (6 Fehlannahmen, 1 Fehlablehnung)",
              "3",
            ],
            [
              "Mit Gate: was die Öffentlichkeit sehen würde",
              "2",
              "0",
              "11",
            ],
          ],
        },
        "Der naheliegende Einwand ist, dass elf von dreizehn UNCLEAR nutzlos seien. Die Evaluierung beantwortet das direkt. Acht dieser elf sind Fälle, die das Gate gestoppt hat. Ohne Gate würden daraus sechs Fehlannahmen, also sechs durchgelassene beschädigte Router, plus eine Fehlablehnung und eine korrekte Annahme. Das Gate zu entfernen bringt also eine richtige Antwort um den Preis von sechs durchgelassenen beschädigten Geräten. Die UNCLEARs sind keine Vorsicht um ihrer selbst willen. Jedes markiert eine falsche Beobachtung.",
      ],
    },
    {
      "heading": "Grenzen, die ich nicht verschweigen würde",
      "body": [
        "Dreizehn Beispiele sind viel zu wenige für Statistik. Der Code-Kommentar nennt es \"eine Untergrenze, keine Zertifizierung\", und es wird keine Genauigkeitszahl behauptet. Die Aufgabe des Gates ist enger gefasst: ein Modell, das an den eigenen Beispielen des Kunden sichtbar gescheitert ist, daran zu hindern, für den Kunden zu sprechen. Es zu bestehen beweist wenig. Daran zu scheitern beweist viel.",
        "Das Gate erbt außerdem die Lücken des Referenzsatzes. Es gibt kein verifiziertes Foto eines sauberen Routers und keinen Grenzfall, also ist das reale Verhalten in beide Richtungen unbekannt. RPOMS AI hat in Produktion kein aktives Modell und wurde nie auf echte Fotos von der Linie angewendet. Der nächste Schritt sind echte, verifizierte Inspektionsfotos zur Evaluierung, kein lockereres Gate. Sobald es sie gibt, läuft dasselbe Gate unverändert darauf.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
