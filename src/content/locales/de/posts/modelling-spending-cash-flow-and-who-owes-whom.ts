// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ausgaben, Cashflow und wer wem was schuldet: geteilte Rechnungen modellieren",
  "description": "Bei einer geteilten Rechnung hat „Wie viel habe ich ausgegeben?“ drei ehrliche Antworten. Die Regeln von SpenDrop für Ausgaben, Cashflow, Erstattungen und Salden.",
  "tags": [
    "Datenmodellierung",
    "Persönliche Finanzen",
    "Swift",
    "SwiftData",
    "Geteilte Ausgaben",
    "Produktdesign",
  ],
  "seoTitle": "Geteilte Ausgaben modellieren: Ausgaben vs. Cashflow",
  "sections": [
    {
      "heading": "Eine Rechnung, drei verschiedene Zahlen",
      "body": [
        "Sie bezahlen RM 30.00 für ein Abendessen zu viert, und jede Person schuldet Ihnen RM 7.50. Wie viel haben Sie ausgegeben? RM 30.00 haben Ihr Konto verlassen. Ihr Anteil am Essen waren RM 7.50. Und drei Personen schulden Ihnen jetzt zusammen RM 22.50. Alle drei Zahlen stimmen, und eine Ausgaben-App, die nur eine davon zeigt oder, schlimmer noch, zwei davon addiert, vermittelt Ihnen ein falsches Bild Ihres Monats.",
        "Version 1.4.0 von [SpenDrop](/work/spendrop) hat aus einem Ausgabenprotokoll ein kleines Modell für persönliche Finanzen gemacht: geteilte Rechnungen, Geldeingänge und -ausgänge, Darlehen und Rückzahlungen, Überweisungen zwischen eigenen Konten und Salden mit den Personen in Ihrem PayBook. Dieser Artikel stellt die verwendeten Definitionen vor und die eine strukturelle Regel dahinter. Er richtet sich an alle, die ein Datenmodell für geteilte Ausgaben, Budgetplanung oder Haushaltsgeld entwerfen.",
      ],
    },
    {
      "heading": "Jede Zahl beantwortet eine Frage",
      "body": [
        "Der Entwurf begann mit einer Tabelle, nicht mit Screens. Jede Zahl, die die App anzeigt, ist genau einmal definiert und beantwortet genau eine Frage:",
        {
          "head": [
            "Begriff",
            "Regel",
          ],
          "rows": [
            [
              "Ausgabenbetrag",
              "Immer die volle Rechnung. Wird durch Aufteilungen oder Erstattungen nie verändert.",
            ],
            [
              "Ausgaben",
              "Der volle Betrag, wenn ich bezahlt habe; mein Anteil, wenn jemand anderes bezahlt hat.",
            ],
            [
              "Abfluss (bei einer Ausgabe)",
              "Der volle Betrag, wenn ich bezahlt habe; nichts, wenn jemand anderes bezahlt hat.",
            ],
            [
              "Money In",
              "Einkommen, erhaltene Darlehen, erhaltene Rückzahlungen, Erstattungen, sonstige Eingänge.",
            ],
            [
              "Money Out",
              "Abfluss für Ausgaben, die ich bezahlt habe, plus vergebene Darlehen, geleistete Rückzahlungen, sonstige Ausgänge.",
            ],
            [
              "Eigene Überweisung",
              "Bewegt Geld zwischen meinen eigenen Konten; nicht enthalten in Ausgaben, Money In, Money Out und Netto.",
            ],
            [
              "Netto-Cashflow",
              "Money In minus Money Out.",
            ],
            [
              "Erstattung",
              "Ein Money In, verknüpft mit der ursprünglichen Ausgabe. Die Bruttoausgaben bleiben unverändert; die Nettoausgaben werden separat angezeigt.",
            ],
            [
              "Saldo pro Person",
              "Pro Währung: Anteile, die andere mir schulden, wenn ich bezahlt habe (+), mein Anteil, wenn sie bezahlt haben (−), Darlehen und Rückzahlungen (±). Positiv heißt, sie schulden mir etwas.",
            ],
          ],
          "caption": "Das Finanzmodell von SpenDrop, aus der Projektdokumentation.",
        },
        "Zwei Regeln in dieser Tabelle leisten den Großteil der Arbeit. Der Ausgabenbetrag ist unantastbar: Er ist das, was auf dem Beleg steht, deshalb ändert er sich nie, und alles andere wird aus ihm und seinen Anteilen abgeleitet. Und Ausgaben und Cashflow sind verschiedene Achsen. Ausgaben betreffen den Verbrauch, also was mich der Monat gekostet hat. Cashflow betrifft das Geld, das sich durch meine Konten bewegt. Der Home-Screen, der Kopf des Transactions-Tabs und der Breakdown-Tab zeigen beides immer getrennt, und nirgends in der App wird das eine zum anderen addiert.",
      ],
    },
    {
      "heading": "Dasselbe Abendessen, von beiden Seiten",
      "body": [
        "Die Testsuite legt das Abendessen-Beispiel von beiden Seiten fest. Wenn ich RM 30.00 bezahlt und durch vier geteilt habe: Ausgaben RM 30.00, Abfluss RM 30.00, mein Anteil RM 7.50, und jede der anderen drei Personen schuldet mir RM 7.50. Hat stattdessen ein Freund bezahlt: Meine Ausgaben betragen RM 7.50, mein Abfluss ist null, und ich schulde diesem Freund RM 7.50. Die Anteile der anderen beiden sind eine Sache zwischen ihnen und dem Zahlenden; die App erfindet keine Schulden zwischen Personen, die nicht ich sind.",
        "Erstattungen werden genauso modelliert. Ein Kauf über RM 100.00 mit einer Erstattung von RM 30.00 bleibt bei RM 100.00 (Bruttoausgaben), erfasst ein damit verknüpftes Money In von RM 30.00 und zeigt Nettoausgaben von RM 70.00. Das Löschen oder Bearbeiten der Erstattung berührt den ursprünglichen Datensatz nie.",
        "Hier ist der Kern der Berechnung. Es ist eine reine Funktion über die übergebenen Datensätze, in ganzzahligen Sen, und sie addiert nie Beträge in verschiedenen Währungen:",
        {
          "caption": "Aus FinancialCalculator.swift, leicht gekürzt.",
        },
        "Die Anteile selbst stammen aus einem Aufteilungsrechner, der in ganzzahligen Sen rechnet und in der Summe immer exakt die Rechnung ergibt; das wird in [RM 10 durch drei teilen](/blog/splitting-a-bill-in-integer-sen-largest-remainder) behandelt. Diese Exaktheit ist es, die einen Saldo von null „ausgeglichen“ bedeuten lässt.",
      ],
    },
    {
      "heading": "Salden berechnen, nie speichern",
      "body": [
        "Die strukturelle Regel lautet: Nichts aus der obigen Tabelle wird gespeichert. Salden, Ausgabensummen, Kontoaktivität und die gemeinsame Transactions-Zeitleiste werden alle aus den zugrunde liegenden Datensätzen berechnet, wenn ein Screen sie braucht.",
        "Gespeicherte Salden driften ab. Jede Bearbeitung, Löschung, Erstattung und Rückzahlung müsste sie korrekt aktualisieren, in jedem Codepfad, für immer, einschließlich der Share Extension, der Shortcuts-Aktion und der Wiederherstellung aus Backups. Ein berechneter Saldo kann den Datensätzen nicht widersprechen, weil er die Datensätze ist. Der Preis ist die Neuberechnung bei jedem Rendern, was die Projektnotizen offen festhalten: Es gibt kein Caching und keine Paginierung, und es wurde kein Benchmark erfasst. Für ein persönliches Ausgabenprotokoll habe ich mich zuerst für Korrektheit entschieden und Performance-Arbeit zurückgestellt, bis sie gemessen ist.",
        "Der Transactions-Tab folgt derselben Regel. Er zeigt Ausgaben und Geldbewegungen in einer Zeitleiste, aber diese Zeitleiste wird bei Bedarf aus den beiden Datensatztypen aufgebaut und nie gespeichert, sodass nichts doppelt gezählt werden kann. Überweisungen erscheinen als „From → To · Not spending“.",
      ],
    },
    {
      "heading": "Konten erfassen Aktivität, keine Salden",
      "body": [
        "Jedes Konto zeigt Recorded In, Recorded Out und Recorded Net, mit dem Hinweis, dass dies kein Kontostand der Bank ist. Das Kontomodell hat bewusst kein Saldo-Feld. SpenDrop weiß nur, was darin erfasst wurde, nicht, was die Bank tatsächlich hält, und ein Feld namens „balance“ würde dazu verleiten, ihm zu vertrauen. Eine Ausgabe, die jemand anderes bezahlt hat, zählt überhaupt nicht gegen mein Konto, weil kein Geld es verlassen hat.",
        "Konten lassen sich umbenennen und archivieren, aber nicht löschen, sodass die Historie erhalten bleibt. Für Personen gilt eine ähnliche Regel: Das Löschen einer Person ist blockiert, solange ihr Saldo nicht null ist, und die App bietet stattdessen „Archive instead“ an. Wird eine ausgeglichene Person gelöscht, bleiben alle ihre Datensätze unter dem Namen erhalten, der mit ihnen gespeichert wurde.",
      ],
    },
    {
      "heading": "Den Normalfall einfach halten",
      "body": [
        "Nichts davon macht die Eingabe einer normalen Ausgabe schwieriger. Das Add-Sheet öffnet sich genau wie zuvor auf Expense; Aufteilen, die Wahl, wer bezahlt hat, und der Wechsel zu Money In oder einer Überweisung erscheinen nur, wenn man sie anfordert. Das Modell ist reichhaltiger, aber der alltägliche Weg ist unverändert.",
        "Diese Definitionen werden vom appeigenen Test-Runner geprüft: Die Suite für Finanzmodelle (46 Prüfungen), Konten sowie Geldeingänge und -ausgänge (10), geteilte Ausgaben (15), PayBook-Salden (11) und die Zeitleiste (12) liefen am 29. September 2026 im iOS-27-Simulator alle erfolgreich durch. SpenDrop ist nur im Simulator verifiziert und nicht im App Store; Beträge sind in RM, und die Regeln pro Währung existieren, damit eine andere Währung später keine Summe verfälschen kann. Die [SpenDrop-Projektseite](/work/spendrop) zeigt, wie diese Teile in den Rest der App passen.",
      ],
    },
  ],
};
