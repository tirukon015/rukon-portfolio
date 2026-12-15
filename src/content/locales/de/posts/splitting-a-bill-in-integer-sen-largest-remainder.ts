// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "RM 10 durch drei teilen: ganzzahlige Sen und das Largest-Remainder-Verfahren",
  "description": "Geldbeträge als Gleitkommazahlen driften, naive Aufteilungen verlieren einen Sen. Ganzzahlige Sen an einer Grenze und Largest Remainder, damit die Anteile immer aufgehen.",
  "tags": [
    "Swift",
    "Geld",
    "Rundung",
    "Rechnungen teilen",
    "Ganzzahlarithmetik",
    "Tests",
  ],
  "seoTitle": "Rechnungen in Swift exakt teilen mit ganzzahligen Cents",
  "sections": [
    {
      "heading": "Drei Personen, RM 10 und ein Sen, der verschwindet",
      "body": [
        "Version 1.4.0 von [SpenDrop](/work/spendrop), meinem iOS-Ausgabentracker, brachte geteilte Rechnungen. Sie zahlen RM 10.00 für drei Personen, die App hält fest, was jede Person schuldet, und später zeigt ein Saldo, wer wem etwas schuldet. Die Rechnung wirkt trivial, bis man sie durchführt: RM 10.00 geteilt durch drei ergibt RM 3.333…, gerundet RM 3.33 pro Person, und dreimal RM 3.33 sind RM 9.99. Ein Sen ist verschwunden, und jeder Saldo, der auf diesen Anteilen aufbaut, ist jetzt ein wenig falsch.",
        "Gleitkommazahlen machen es schlimmer. Das bestehende `Expense.amount` der App war ein `Double`, und `0.1 + 0.2` ist in binärer Gleitkommadarstellung nicht `0.3`. Die Summe vieler solcher Werte driftet, und ein Vergleich auf Gleichheit ist unzuverlässig.",
        "Dieser Artikel richtet sich an alle, die Geldlogik in Swift oder einer anderen Sprache schreiben: wie man Beträge exakt hält und wie man eine Summe so aufteilt, dass die Teile immer wieder genau die Summe ergeben.",
      ],
    },
    {
      "heading": "Einmal umrechnen, an einer einzigen Grenze",
      "body": [
        "Den gespeicherten `Double` zu ändern hätte eine Datenmigration für jeden bestehenden Datensatz bedeutet, also behielt das Modell ihn. Stattdessen arbeitet die gesamte neue Finanzlogik mit ganzzahligen Sen (kleinsten Währungseinheiten), und es gibt genau eine Stelle, an der aus einem `Double` oder einem eingetippten String eine Ganzzahl wird:",
        {
          "caption": "Aus Money.swift. Die Rückumwandlung in einen Double dient nur der Anzeige.",
        },
        "Eingetippter Text läuft nie durch einen `Double`, sondern durch `Decimal`, das \"100.99\" exakt darstellt. Die Tests legen die Grenzfälle fest: 100.99 wird zu 10099, `0.1 + 0.2` wird zu 30, 19.999 wird zu 2000, und \"RM 1,234.5\" wird zu 123450. Die Regel für den Rest der Codebasis steht im Kopfkommentar der Datei: hier umrechnen, nie mit improvisierter Mathematik.",
      ],
    },
    {
      "heading": "Das Largest-Remainder-Verfahren",
      "body": [
        "Ganzzahlig zu teilen ist einfach, wenn man akzeptiert, dass nicht alle Anteile gleich sind. Das Largest-Remainder-Verfahren (manchmal Hamilton-Verfahren genannt) erledigt das in zwei Schritten: Jeder bekommt seinen exakten Anteil abgerundet, dann werden die übrigen Sen einzeln an die Personen verteilt, deren exakter Anteil den größten Nachkommaanteil hatte.",
        "SpenDrop verwendet dieselbe Funktion für gleiche Aufteilungen (jedes Gewicht ist 1) und für Aufteilungen nach Teilen (Gewichte von 1 bis 99):",
        {
          "caption": "Aus SplitCalculator.swift. Nur Ganzzahldivision und Modulo; nirgends Gleitkommazahlen.",
        },
        "Der Rest wird als Ganzzahl berechnet, `(total × weight) mod weightSum`, sodass der Vergleich von \"Nachkommaanteilen\" nie einen Bruch beinhaltet. Die Sortierung ist deterministisch, dieselbe Rechnung wird also immer gleich aufgeteilt.",
      ],
    },
    {
      "heading": "Wer den zusätzlichen Sen bekommt",
      "body": [
        "Bei gleichen Gewichten ist jeder Rest gleich, also entscheidet der Tie-Break alles. Die Regel ist eine Produktentscheidung: Wenn ich bezahlt habe, gehen übrige Sen zuerst an mich, sodass ein Freund nie gebeten wird, einen Sen mehr als seinen Anteil zurückzuzahlen. Hat jemand anders bezahlt, gehen sie in Listenreihenfolge. Die Tests zeigen beides:",
        {
          "head": [
            "Aufteilung",
            "Ergebnis (Sen)",
            "Grund",
          ],
          "rows": [
            [
              "RM 30.00 gleichmäßig, 4 Personen",
              "750, 750, 750, 750",
              "geht genau auf",
            ],
            [
              "RM 10.00 gleichmäßig, 3 Personen, ich habe bezahlt (ich bin Zweiter)",
              "333, 334, 333",
              "der eine übrige Sen geht an mich",
            ],
            [
              "Dasselbe, jemand anders hat bezahlt",
              "334, 333, 333",
              "Rest in Listenreihenfolge",
            ],
            [
              "RM 100.00 gleichmäßig, 7 Personen, ich habe bezahlt",
              "1429 ×4, 1428 ×3",
              "4 übrige Sen: zuerst ich, dann Listenreihenfolge; Summe genau 10000",
            ],
            [
              "RM 30.00 nach Teilen 1 / 1 / 2 / 1",
              "600, 600, 1200, 600",
              "geht genau auf",
            ],
            [
              "RM 10.00 nach Teilen 1 / 2",
              "333, 667",
              "der größere Rest bekommt den Sen",
            ],
          ],
          "caption": "Fälle aus der Phase-2-Testsuite der App.",
        },
      ],
    },
    {
      "heading": "Exakte Beträge: die Differenz melden, nie korrigieren",
      "body": [
        "Bei der dritten Aufteilungsmethode tippen Sie den Betrag jeder Person ein. Hier verhält sich die App anders: Ergeben die Beträge nicht die Summe, schlägt die Berechnung mit der vorzeichenbehafteten Differenz fehl, und der Editor zeigt sie an (\"RM 2.00 left to assign\"). Er passt nie den Anteil von jemandem an, damit es aufgeht, denn eine stillschweigend angepasste Zahl ist eine falsche Zahl, die der Nutzer nicht gewählt hat. Ein Anteil von RM 0 für mich ist erlaubt; ein negativer Anteil, ein fehlender Betrag, weniger als zwei Personen, kein \"Me\" oder zwei \"Me\" sind alles Validierungsfehler.",
        "Salden werden dann aus diesen Anteilen berechnet, wenn sie angezeigt werden, und nie gespeichert. Weil jeder Anteil eine Ganzzahl ist und jede Aufteilung exakt aufgeht, ist der Saldo einer Person eine Summe von Ganzzahlen und lässt sich zuverlässig mit null vergleichen, und genau das sorgt dafür, dass \"beglichen\" auch beglichen bedeutet. Wie Ausgaben, Cashflow und Salden auf Basis der Anteile definiert sind, behandelt der Artikel über die Modellierung geteilter Rechnungen.",
      ],
    },
    {
      "heading": "Erkenntnisse",
      "body": [
        {
          "items": [
            "Einen einzigen Umrechnungspunkt in ganzzahlige kleinste Einheiten festlegen und jeden anderen Weg dort hindurchführen.",
            "Nutzereingaben mit einem Dezimaltyp parsen, nicht mit einer binären Gleitkommazahl.",
            "Mit Abrundung plus größten Resten aufteilen und den Tie-Break zu einer ausdrücklichen, getesteten Produktregel machen.",
            "Wenn vom Nutzer eingegebene Teile nicht zur Summe passen, die Differenz melden, statt anzupassen.",
          ],
        },
        "Der Split-Rechner ist reines Swift ohne SwiftData-Abhängigkeit, weshalb er im In-App-Test-Runner der App erschöpfend getestet werden konnte; die Suites für Phase 2 und Phase 4 liefen am 29. September 2026 im iOS-27-Simulator erfolgreich durch. SpenDrop ist im Simulator verifiziert und nicht im App Store. Der Rest des Releases 1.4.0, einschließlich der sicheren Änderung des Datenmodells, steht in [SwiftData-Migrationen, die keine Daten verlieren können](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
  ],
};
