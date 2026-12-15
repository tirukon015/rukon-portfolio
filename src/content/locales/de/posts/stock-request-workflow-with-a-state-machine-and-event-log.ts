// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Portal für Bestandsanfragen mit Zustandsautomat und Ereignisprotokoll",
  "description": "Der Lebenszyklus hinter dem Ecommerce-Portal von RPOMS: eine Übergangstabelle, Endzustände, ein umkehrendes Storno, versionsgeprüfte Änderungen und ein Ereignis pro Schritt.",
  "tags": [
    "Workflow",
    "Zustandsautomat",
    "Audit-Trail",
    "Bestand",
    "TypeScript",
  ],
  "seoTitle": "Workflow für Bestandsanfragen: Zustandsautomat, Events, Storno",
  "sections": [
    {
      "heading": "Das Problem: Anfragen, die den Besitzer wechseln",
      "body": [
        "Neben der Aufbereitungslinie, für die es gebaut wurde, hat RPOMS einen zweiten Nutzer: ein Ecommerce-Team, das Router oder versiegelte Kartons mit je zehn Stück zum Verkaufen braucht. Im September 2026 habe ich ihm ein Anfrageportal gebaut, und seitdem nutzt es dieses für echte Anfragen.",
        "Eine Anfrage ist ein kleiner Workflow, an dem mehrere Hände beteiligt sind: Das Ecommerce-Team stellt sie, ein Admin entscheidet, ein Admin stellt die exakten Router bereit, und Bestand wird bewegt. Fehler werden im Nachhinein korrigiert. Dieser Artikel handelt vom Design des Lebenszyklus darunter: wo Zustände und Übergänge definiert sind, wie Korrekturen funktionieren, ohne die Historie umzuschreiben, und wie jeder Schritt erfasst wird. Er richtet sich an alle, die einen Genehmigungs-Workflow bauen, der physischen Bestand bewegt.",
      ],
    },
    {
      "heading": "Der Ablauf, Schritt für Schritt",
      "body": [
        {
          "steps": [
            "Stellen (Ecommerce)",
            "Genehmigen oder ablehnen (Admin, mit Anmerkung)",
            "Exakte Router per Seriennummer oder Karton bereitstellen",
            "Aus einer gewählten Quelle umbuchen",
            "Stornieren oder bearbeiten, mit Begründung",
          ],
        },
        "Zum Stellen einer Anfrage gehören ein Typ (ROUTER oder BOX), ein Modell, eine Menge, ein Bedarfsdatum und eine Notiz, und zurück kommt eine nummerierte Belegreferenz. Die Nummerierung behandelt [Monatliche Anfragenummern ohne Lücken](/blog/gapless-monthly-request-numbers-in-postgres). Das Portal der Anfragenden ist ein separater, abgeschotteter Build desselben Codes und zeigt ihnen ihre eigenen Anfragen und sonst nichts: keine Bestände und keine Admin-Bildschirme. Sie werden benachrichtigt, wenn eine Anfrage genehmigt, abgelehnt oder umgebucht wird.",
        "Bei der Bereitstellung trifft die Anfrage auf echte Router. Der Admin scannt Seriennummern oder scannt einen Karton, dessen Seriennummern aus dem Register aufgelöst werden. Jeder Router wird vor der Bereitstellung geprüft: Er muss im Register stehen oder durch die Erkennungsregeln identifizierbar sein, das angefragte Modell sein, darf nicht ausgeliefert und nicht bereits umgebucht sein und muss zur gewählten Quelle passen. Eine Umbuchung aus dem Lagerraum etwa lehnt Router ab, die nicht in einem Karton sind. Die Bereitstellung schreibt nur die bereitgestellte Zeile. Nichts wird bis zur Umbuchung abgezogen, und die Umbuchung selbst wird geplant und ausgeführt wie in [Vorschau und Commit aus demselben Plan](/blog/one-pure-function-for-preview-and-commit) beschrieben.",
      ],
    },
    {
      "heading": "Übergänge als Tabelle, nicht als verstreute ifs",
      "body": [
        "Jeder erlaubte Übergang steht in einer einzigen Tabelle. Alles, was nicht aufgeführt ist, wird abgelehnt:",
        {
          "caption": "src/lib/ecommerce.ts.",
        },
        "Ein abgelehnter Übergang bekommt eine Begründung, mit der ein Admin etwas anfangen kann, keinen generischen Fehler. Eine zweite Umbuchung derselben Anfrage meldet, dass der Bestand einmal abgezogen wurde und nicht noch einmal abgezogen wird. Eine Umbuchung einer offenen Anfrage meldet, dass sie zuerst genehmigt werden muss. Die Funktion gibt die Begründung zurück, statt eine Exception zu werfen, sodass jede Route den HTTP-Status selbst festlegt.",
        "REJECTED und TRANSFERRED sind absichtlich Endzustände. Eine irrtümlich erfasste Umbuchung wird nicht korrigiert, indem man die Anfrage auf APPROVED zurücksetzt, denn das würde einen Abzug in der Bestandshistorie hinterlassen, den nichts erklärt. Sie wird so korrigiert, wie RPOMS jeden Bestandsfehler korrigiert: mit einer Ausgleichsbuchung, die beide Datensätze sichtbar lässt.",
      ],
    },
    {
      "heading": "Storno ist ein Soft Delete, der umkehrt",
      "body": [
        "Jede Anfrage, die nicht bereits storniert ist, kann storniert werden, und doppeltes Stornieren ändert nichts. VOIDED ist ein Soft Delete: Die Zeile und ihre Historie bleiben erhalten, und die Anfrage zählt nicht mehr als aktiv. Eine stornierte Umbuchung zählt nicht mehr zu dem, was an Ecommerce gegangen ist, und der entnommene Bestand wird wiederhergestellt, indem der tatsächlich ausgeführte Plan umgekehrt wird, geschrieben als Ledger-Zeilen, die als Stornobuchung gekennzeichnet sind. Die stornierte Anfrage behält ihre Belegnummer, weil der Beleg existiert hat, belegt sie aber nicht mehr für den Monat.",
        "Bearbeitungen sind erlaubt, solange eine Anfrage offen ist, und nach einer Umbuchung über ebendiese Umkehrung. Sowohl ein Storno als auch eine Bearbeitung brauchen eine Begründung. Beide tragen die Version der Anfrage, die der Admin vor sich hatte; hat sich die Anfrage zwischenzeitlich geändert, wird die Aktion abgelehnt mit \"This request was changed by someone else while you were working on it. Reload the page and try again. Nothing was changed.\"",
      ],
    },
    {
      "heading": "Jeder Schritt ist ein Ereignis",
      "body": [
        "Jeder Schritt schreibt eine Zeile in `ecommerce_request_events`: CREATED, APPROVED, REJECTED, TRANSFERRED, EDITED, VOIDED und TRANSFER_REVERSED, mit Ausgangs- und Zielstatus, der Anmerkung sowie Rolle und Session des Handelnden. Das Ereignis einer Umbuchung enthält den eingefrorenen Abzugsplan und die bewegten Seriennummern, sodass die Historie sagt, welche Router gegangen sind, nicht nur wie viele. Eine Bearbeitung erfasst die geänderten Felder. Ereignisse tragen einen Operationsschlüssel mit eindeutigem Index, sodass eine wiederholte Aktion, die bereits festgeschrieben wurde, erkannt wird, statt doppelt erfasst zu werden.",
        "Die Anfrageseite zeigt diese Ereignisse als Zeitleiste. Die Frage \"Wer hat das genehmigt, und wann ist es rausgegangen?\" wird durch Lesen des Datensatzes beantwortet, nicht durch Herumfragen.",
        {
          "head": [
            "Belang",
            "Wo er lebt",
          ],
          "rows": [
            [
              "Welche Übergänge erlaubt sind",
              "Eine Übergangstabelle",
            ],
            [
              "Warum ein Übergang abgelehnt wurde",
              "transitionProblem(), als Text zurückgegeben",
            ],
            [
              "Was passiert ist, durch wen",
              "Eine Ereigniszeile pro Schritt",
            ],
            [
              "Was eine Umbuchung tatsächlich getan hat",
              "Der eingefrorene Plan in ihrem Ereignis",
            ],
            [
              "Eine Umbuchung rückgängig machen",
              "Eine Umkehrung, gebaut aus diesem eingefrorenen Plan",
            ],
            [
              "Gleichzeitige Bearbeitungen",
              "Eine Version, die jede Bearbeitung und jedes Storno mitführt",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Router, die das Register nie gesehen hat",
      "body": [
        "Ein Fall brauchte eine eigene Regel. Router, die direkt aus ausgepacktem Bestand genommen wurden, waren oft nie per Annahme-Scan erfasst worden, standen also nicht im Register, und die Bereitstellung lehnte sie ab und schickte den Admin auf einen anderen Bildschirm. Jetzt wird ein solcher Router als Not registered bereitgestellt, mit dem Modell aus den Erkennungsregeln, und durch die Umbuchung selbst registriert.",
        "Die zugrunde liegende Regel lautet: Ein Router kommt einmal pro Seriennummer ins Register, entweder durch einen Annahme-Scan oder über diesen Weg, und nichts anderes nimmt ihn für diese Seriennummer aus dem Rohbestand. Jeder nicht registrierte Router braucht eine Handled-By-Person, einen aktiven Mitarbeiter. Dieser Name wird getrennt vom annehmenden Mitarbeiter gespeichert, sodass der Tagesbericht ihn nie als angenommene Leistung zählen kann. Die Registrierung ist ein Einfügen-falls-nicht-vorhanden, und nur tatsächlich neu angelegte Zeilen werden dem Bestand belastet. Eine Seriennummer, die das Register einen Moment vorher angenommen hat, kostet nichts.",
      ],
    },
    {
      "heading": "Was sich verallgemeinern lässt",
      "body": [
        {
          "items": [
            "Die erlaubten Übergänge als Daten schreiben und alles andere mit einer Begründung ablehnen, mit der ein Mensch etwas anfangen kann.",
            "Zustände dort zu Endzuständen machen, wo ein Zurückgehen verbergen würde, was passiert ist. Stattdessen mit einer Ausgleichsbuchung korrigieren.",
            "Einen Soft Delete verwenden, der seine Auswirkungen umkehrt, und den Datensatz behalten.",
            "Bei jeder Bearbeitung eine Version mitführen und veraltete ablehnen.",
            "Jeden Schritt als Ereignis mit dem Handelnden und den bewegten Daten erfassen.",
          ],
        },
        "Das Ecommerce-Modul ist Teil von [RPOMS](/work/rpoms) und seit dem 28. September 2026 im Produktions-Release.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
