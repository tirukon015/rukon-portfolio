// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Typische Probleme der manuellen Produktionserfassung in Tabellen",
  "description": "Woran tabellenbasierte Produktionserfassung in der Praxis scheitert, welches Signal zeigt, dass es Zeit für einen Wechsel ist, und was ein Ersatz beseitigen muss.",
  "tags": [
    "Produktionssysteme",
    "Betrieb",
    "Tabellenkalkulation",
  ],
  "sections": [
    {
      "heading": "Worum es geht",
      "body": [
        "Ein Überblick über die konkreten Fehlerbilder, die auftreten, wenn eine Tabelle einen laufenden Produktionsprozess statt eines statischen Datensatzes abbilden soll, und über den Punkt, an dem ein manueller, tabellenbasierter Prozess nicht mehr zuverlässig genug ist, um einen physischen Betrieb darauf zu stützen.",
        "Eine gemeinsame Tabelle funktioniert, solange ein oder zwei Personen sie sorgfältig pflegen. Sie hört auf zu funktionieren, sobald mehrere Personen, mehrere Stationen und echte Folgen falscher Zahlen im Spiel sind: ein Bestand, der nicht zu dem passt, was im Regal liegt, eine Lieferung, die nicht zu dem passt, was gescannt wurde, ein Bericht, der schon veraltet war, als ihn jemand las.",
      ],
    },
    {
      "heading": "Warum das wichtig ist",
      "body": [
        "Einzeln betrachtet lassen sich diese Probleme leicht abtun. Hier ein doppelter Eintrag, dort eine veraltete Kopie. Aber sie summieren sich, und wenn sie sichtbar werden, hat der Betrieb meist schon eine Entscheidung auf Basis falscher Zahlen getroffen.",
      ],
    },
    {
      "heading": "Die vier Fehlerbilder",
      "body": [
        {
          "items": [
            "Keine Validierung. Eine Tabelle akzeptiert alles, was eingetippt wird, auch Zahlen, die nicht dem tatsächlichen Geschehen entsprechen, und Seriennummern, die nie angenommen wurden.",
            "Keine einzige verlässliche Datenquelle. Mehrere Kopien laufen auseinander, und niemand weiß genau, welche aktuell ist.",
            "Kein Audit-Trail. Sobald etwas falsch aussieht, ist selten klar, wer was wann geändert hat.",
            "Verzögerte Sichtbarkeit. Probleme tauchen erst in einer wöchentlichen Besprechung auf, lange nachdem sie in der Halle passiert sind.",
          ],
        },
      ],
    },
    {
      "heading": "Das Warnsignal",
      "body": [
        "Achten Sie auf den Moment, in dem Leute anfangen, sicherheitshalber eigene private Kopien einer gemeinsamen Tabelle zu führen. Das ist meist das Zeichen. Eine private Kopie ist ein Misstrauensvotum gegen die gemeinsame, und sobald es zwei Kopien gibt, kann die Tabelle die Frage, welche Zahl stimmt, nicht mehr beantworten.",
        "Deshalb hängt die Entscheidung, von Tabellen wegzugehen, auch weniger von der Größe ab, als es scheint. Ein kleiner Betrieb mit drei Personen kann diese Grenze überschreiten; ein großer mit disziplinierten Gewohnheiten kann lange auf der richtigen Seite bleiben. Entscheidend ist, ob man den Zahlen noch trauen kann.",
      ],
    },
    {
      "heading": "Was der Ersatz beseitigen muss",
      "body": [
        "Vor RPOMS lief das Router-Refurbishment-Programm, an dem ich arbeite, auf Tabellen. Das System, das sie abgelöst hat, ist bewusst um genau diese Fehlerbilder herum gebaut und nicht um ein generisches Dateneingabemuster.",
        {
          "items": [
            "Validierung bei der Eingabe: Eine Seriennummer wird gegen konfigurierbare Erkennungsregeln geprüft, und eine Verpackungsmaske prüft sie gegen das Register, statt einem eingetippten Wert zu vertrauen.",
            "Ein Datensatz pro Einheit, wobei der Bestand aus der vollständigen Historie von Korrekturen und Verbrauch abgeleitet wird, statt als laufende Summe gespeichert zu werden, die unbemerkt abweichen kann.",
            "Importe werden vor dem Schreiben zwischengespeichert, sodass Duplikate für eine Entscheidung Zeile für Zeile angezeigt werden, statt erst hinterher aufzufallen. Die Details stehen in [Gestufter CSV-Import für Betriebsdaten](/blog/staged-csv-import-for-operational-data).",
            "Eine Lieferung lässt sich nur speichern, wenn die gescannte Ladung der Menge entspricht, für die sie angelegt wurde, sodass die Abweichung an der Tür auffällt und nicht erst in einem Bericht.",
            "Zahlen werden einmal erfasst, und Dashboard sowie Bestandsabbuchung werden im selben Schritt aktualisiert, sodass die Zahlen zeigen, was passiert, und nicht, was zuletzt eingetippt wurde.",
          ],
        },
        "Ein digitales System muss nicht komplex sein, um sich zu lohnen. Es muss die konkreten Fehlerbilder einer Tabelle beseitigen, und es funktioniert nur, wenn es dazu passt, wie der Betrieb tatsächlich läuft, nicht umgekehrt.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Das sind keine Gründe, Tabellen grundsätzlich abzulehnen. Es sind die Gründe, warum ein laufender, physischer Prozess einer Tabelle meist entwächst, und der Moment, in dem das geschieht, zeigt sich im Verhalten, bevor er sich in den Zahlen zeigt.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
