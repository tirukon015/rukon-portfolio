// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Antworten in falscher Reihenfolge bei Filtern: nur der neueste Request darf schreiben",
  "description": "Filter, die bei Änderung greifen, lösen mehrere Fetches aus, und der langsame breite kommt oft zuletzt. Ein Ticket pro Request in einem React-Ref hält den Bildschirm aktuell.",
  "tags": [
    "React",
    "Race Conditions",
    "Fetch",
    "Next.js",
    "Frontend",
  ],
  "seoTitle": "In React verhindern, dass alte Fetches neue Ergebnisse überschreiben",
  "sections": [
    {
      "heading": "Nichts sah falsch aus, und die Liste gehörte zum falschen Filter",
      "body": [
        "Das Router-Register in RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Router-Aufbereitung gebaut habe, listet angenommene Router mit Filtern für Seriennummer, Modell, Person und Datum. Die Filter greifen bei jeder Änderung statt über einen Absenden-Button, sodass das Eintippen einer Seriennummer oder das Durchklicken eines Dropdowns für jeden Schritt einen Request sendet. Mehrere sind gleichzeitig unterwegs, und sie kommen nicht in der Reihenfolge zurück, in der sie gesendet wurden.",
        "Schlimmer noch, die Reihenfolge ist in die falsche Richtung verzerrt. Eine breite frühe Abfrage, etwa eine Teil-Seriennummer aus zwei Zeichen, ist gerade deshalb langsam, weil sie auf vieles passt. Die enge Abfrage danach ist schnell. Das breite Ergebnis landet also tendenziell nach dem engen und überschreibt die Liste, die Gesamtzahl, die Seitengröße und die hervorgehobene Seriennummer mit Ergebnissen für einen Filter, über den der Admin längst hinaus ist. Nichts sieht kaputt aus. Der Bildschirm zeigt einfach die Antwort auf eine ältere Frage.",
        "Ein Code-Audit im September 2026 führte das als FE-02. Diese Notiz richtet sich an alle, deren Suchfeld oder Filterleiste bei jeder Änderung einen Fetch auslöst.",
      ],
    },
    {
      "heading": "Ein Ticket pro Request",
      "body": [
        "Die Lösung ist ein Zähler in einem Ref. Jeder Request zieht vor dem Senden die nächste Nummer, und eine Response darf nur dann auf den Bildschirm schreiben, wenn ihre Nummer noch die neueste ist:",
        {
          "caption": "Aus dem Panel für angenommene Router in RPOMS.",
        },
        "Ein Ref statt State, weil die Prüfung den aktuellen Wert in dem Moment sehen muss, in dem die Response ankommt, nicht den Wert, der beim Erstellen des Callbacks erfasst wurde, und weil das Hochzählen kein Rendern auslösen darf.",
        "Die Prüfung erfolgt zweimal: nachdem die Response geparst ist und bevor irgendein State gesetzt wird, und noch einmal im Fehlerpfad. Ein Fehler eines überholten Requests ist nicht der Fehler des aktuellen Filters, und für eine Abfrage, auf die niemand mehr wartet, einen Fehler-Toast anzuzeigen, wäre eine eigene kleine Lüge.",
      ],
    },
    {
      "heading": "Warum nicht AbortController?",
      "body": [
        "Den früheren Fetch abzubrechen ist die andere übliche Antwort, und sie funktioniert. Ich habe mich stattdessen entschieden, späte Antworten zu lesen und zu verwerfen. Der Request ist bereits bezahlt, der Server beendet die Abfrage ohnehin, und ein Abbruch mitten im Flug bringt bei einer Liste dieser Größe nichts. Das Ticket ist außerdem einfacher richtig umzusetzen: Es deckt mit einem Vergleich jeden State ab, den die Response setzen würde, und es gibt keine Exception eines abgebrochenen Fetches, die man von einem echten Netzwerkfehler unterscheiden müsste.",
        "Wo eine Komponente Daten in einem Effect lädt, nutzte die Codebasis bereits das andere Standardmuster, ein `cancelled`-Flag, das im Cleanup des Effects gesetzt wird. Das deckt ab, dass eine Komponente unmountet oder sich ihre Eingaben ändern. Das Ticket deckt etwas ab, was das Cleanup nicht kann: mehrere sich überlappende Aufrufe desselben Callbacks, während die Komponente gemountet bleibt.",
      ],
    },
    {
      "heading": "Verwandte Kosten auf denselben Bildschirmen",
      "body": [
        "Dasselbe Audit fand ein leiseres Frontend-Problem im Formular für den Tagesbericht: Eine Sekundenuhr lebte innerhalb der Formularkomponente, sodass jeder Tick das ganze Formular neu renderte, jede Personalzeile eingeschlossen, nichts davon memoisiert. Die Lösung war, die Uhr in eine eigene kleine Komponente auszulagern, sodass der Tick die Uhr neu rendert und sonst nichts. Beim Tippen im Formular ging es von einer Reconciliation des ganzen Formulars pro Sekunde auf keine.",
        {
          "items": [
            "Wenn ein Fetch pro Tastendruck oder Änderung ausgelöst wird, gehen Sie davon aus, dass Responses in falscher Reihenfolge ankommen.",
            "Geben Sie jedem Request ein Ticket aus einem Ref und lassen Sie nur den neuesten State schreiben, einschließlich des Fehler-States.",
            "Verwenden Sie ein Cleanup-Flag für Unmounts und ein Ticket für überlappende Aufrufe; sie lösen unterschiedliche Probleme.",
          ],
        },
        "Das Register wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben, und warum kleine Oberflächenfehler wie dieser in einem Betrieb zählen, steht in [Warum interne Software gute UX braucht](/blog/why-internal-software-needs-good-ux).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
