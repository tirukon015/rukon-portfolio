// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Monatliche Anforderungsnummern ohne Lücken: Zähler, Stornos und Wiederholungen in PostgreSQL",
  "description": "Wie RPOMS monatliche Anforderungsnummern lückenlos vergibt: eine gesperrte Zählerzeile, Nummer und Zeile in einer Transaktion, Stornos geben ihre Nummer zurück, sichere Retries.",
  "tags": [
    "PostgreSQL",
    "Idempotenz",
    "Dokumentnummerierung",
    "Transaktionen",
    "TypeScript",
  ],
  "seoTitle": "Lückenlose monatliche Dokumentnummern in PostgreSQL",
  "sections": [
    {
      "heading": "Das Problem: Dokumentnummern, die Menschen als Folge lesen",
      "body": [
        "Wenn das Ecommerce-Team über RPOMS Bestand bei der Aufbereitungslinie anfordert, erhält jede Anforderung eine Dokumentreferenz wie `ECR/2609/R/ABC/07`. Das sind das Präfix, Jahr und Monat (YYMM), R für Router oder B für Kartons, ein drei- oder vierstelliger Modellcode und eine zweistellige laufende Nummer, die jeden Monat neu beginnt. Der Code in diesem Beispiel ist erfunden.",
        "Menschen lesen diese Nummern als fortlaufende Reihe. Wenn 06 und 08 existieren und 07 nicht, fragt jemand, was mit 07 passiert ist. Eine Datenbank-Sequence kann das nicht leisten: Sie wird nie zurückgerollt, ein fehlgeschlagenes Insert verbraucht also eine Nummer. Sie beginnt nicht monatlich neu. Und sie weiß nichts über stornierte Dokumente. Dieser Artikel erklärt, wie RPOMS diese Nummern vergibt, für alle, die lückenlose Dokumentnummern für Menschen brauchen.",
      ],
    },
    {
      "heading": "Der Monat ist malaysisch, nicht UTC",
      "body": [
        "Der Zeitraum ergibt sich aus dem Geschäftstag, nicht aus der Serveruhr. Der Server läuft auf UTC, und der Betrieb arbeitet nach malaysischer Zeit, acht Stunden voraus. Bei einer monatlichen Nummernfolge ist das nicht kosmetisch: Eine Anforderung, die am 1. Oktober um 07:00 erstellt wird, bekäme sonst eine Septembernummer. Dasselbe `businessToday()`, das in RPOMS jedes andere Datum zuordnet, bestimmt den Zeitraum, und die Monatsgrenzen werden mit festem `+08:00`-Offset gebildet, weil Malaysia keine Sommerzeit hat. Das allgemeinere Problem behandelt [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Nummer und Zeile in einer Transaktion",
      "body": [
        "Wird die Nummer außerhalb der Transaktion gewählt, die die Anforderung schreibt, hinterlässt ein Fehler nach der Wahl eine dauerhafte Lücke. Also passiert beides in einer Transaktion. Die erste Anweisung legt die Zählerzeile des Monats, `seq:2609`, an oder sperrt sie. Ein Upsert, dessen Konfliktzweig den bereits vorhandenen Wert neu schreibt, nimmt die Zeilensperre wie ein `SELECT … FOR UPDATE`, in einem einzigen Roundtrip:",
        {},
        "Eine zweite Anforderung für denselben Monat wartet nun hier, bis die erste committet ist. Das Lesen der bereits vergebenen Nummern des Monats muss eine eigene Anweisung sein. Der Snapshot einer Anweisung wird bei ihrem Start erstellt; ein in die Sperranweisung eingebautes Lesen könnte also älter sein als eine Anforderung, die eine konkurrierende Transaktion committet hat, während diese wartete, und dieselbe Nummer erneut vergeben.",
        "Dann wird die Anforderung eingefügt, wobei der Zähler in derselben Anweisung über eine datenverändernde CTE aktualisiert wird. Der Zähler hält jetzt nur noch die zuletzt vergebene Nummer fest, damit die Tabelle sinnvoll lesbar ist; er entscheidet nichts mehr. Ein Rollback an beliebiger Stelle nimmt die Wahl mit zurück. Das monatliche Limit liegt bei 99, und wenn alle 99 von aktiven Anforderungen belegt sind, wird das Insert mit einer Meldung abgelehnt, statt `/100` zu drucken.",
      ],
    },
    {
      "heading": "Eine stornierte Anforderung gibt ihre Nummer zurück",
      "body": [
        "Anforderungen können storniert werden. Die erste Version ließ die stornierte Nummer verbraucht: Wurde 09 storniert, war die nächste Anforderung 10, und der Monat las sich als Reihe mit einem Loch dort, wo eine Stornierung gewesen war. Genau dafür hatte man sie aber überhaupt nummeriert.",
        "Die Regel lautet jetzt: Eine Nummer wird nur von aktiven Anforderungen belegt. Die stornierte Zeile behält ihre Nummer, denn das Dokument wurde erstellt, und die Historie muss das zeigen, aber sie belegt diese Nummer nicht mehr für den Monat. Die nächste Nummer ist die niedrigste freie laufende Nummer, nicht die höchste plus eins. Beides ist gleich, bis etwas storniert wird; danach schließt nur die niedrigste die Lücke. Wird von 09 Nummern die 05 storniert, kommt 05 zurück, keine zweite 10.",
        {
          "caption": "Der Kern von nextRequestSequence(). Verglichen werden laufende Nummern, nicht ganze Nummern, sodass 09 belegt ist, egal welches Modell sie trägt.",
        },
        "Anforderungen, die unter einem älteren Nummernformat erstellt wurden, lassen sich nicht als laufende Nummer lesen, gehören aber trotzdem zum Monat; jede reserviert daher den niedrigsten noch nicht belegten Platz. Elf Anforderungen im älteren Format und sonst nichts bedeuten weiterhin, dass die nächste Nummer 12 ist.",
        "Auch die Datenbank musste sich ändern. `request_number` war über alle Zeilen UNIQUE, was es unmöglich machte, eine neu vergebene Nummer überhaupt zu schreiben. Jetzt ist es ein partieller Unique-Index nur über aktive Zeilen, der die Regel exakt ausdrückt: Eine Nummer kann einmal als VOIDED und einmal aktiv existieren, und zwei aktive Anforderungen können sich weiterhin keine teilen.",
        {
          "caption": "Eine Transaktion, Index zuerst, sodass aktive Nummern nie ohne Eindeutigkeitsschutz sind.",
        },
      ],
    },
    {
      "heading": "Ein Retry liefert die erste Anforderung zurück",
      "body": [
        "Bei einer langsamen Verbindung wird der Absenden-Button zweimal gedrückt, oder der Browser wiederholt die Anfrage nach einem Timeout, und der erste Versuch ist womöglich bereits committet. Ohne Schutz entstehen so zwei Anforderungen mit zwei Nummern.",
        "Das Formular erzeugt einen Idempotenzschlüssel mit `crypto.randomUUID()` und behält ihn, solange der Formularinhalt unverändert bleibt. Erneutes Absenden mit demselben Inhalt schickt denselben Schlüssel. Jede Änderung an einem Feld erzeugt einen neuen Schlüssel, denn das ist eine andere Anforderung. Nach einem Erfolg wird der Schlüssel verworfen.",
        "Der Server behandelt den Schlüssel in zwei Schichten. Bevor er irgendetwas tut, sucht er den Schlüssel und gibt die bestehende Anforderung zurück, falls es eine gibt. Laufen zwei Kopien gleichzeitig an dieser Prüfung vorbei, lässt der partielle Unique-Index `uq_ecr_idempotency` (auf dem Schlüssel, sofern nicht null) genau eine committen. Die andere scheitert mit PostgreSQL-Fehler 23505 an diesem Constraint, ihre Transaktion wird zurückgerollt und nimmt die Nummer mit, und sie gibt die Anforderung zurück, die gewonnen hat.",
        {
          "steps": [
            "Suche nach Schlüssel → gefunden? zurückgeben",
            "Monatszähler sperren",
            "Aktive Nummern lesen",
            "Niedrigste freie laufende Nummer",
            "Anforderung + Ereignis einfügen",
            "23505 auf Schlüssel? Gewinner zurückgeben",
          ],
        },
      ],
    },
    {
      "heading": "Was man daraus mitnehmen sollte",
      "body": [
        {
          "items": [
            "Keine Datenbank-Sequence für Nummern verwenden, die Menschen lesen. Die Nummer innerhalb der Transaktion wählen, die sie verwendet.",
            "Pro Nummerierungszeitraum eine Zeile sperren und bestehende Nummern nach der Sperre in einer eigenen Anweisung lesen.",
            "Festlegen, was eine Stornierung bedeutet. Sollen stornierte Nummern zurückkommen, die niedrigste freie Nummer nehmen und die Eindeutigkeit nur auf aktive Zeilen anwenden.",
            "Retries mit einem vom Client gehaltenen Schlüssel absichern, der sich nur ändert, wenn sich der Inhalt ändert, und mit einem Unique-Index als letzter Absicherung.",
            "Den Zeitraum aus dem Geschäftstag ableiten, nicht aus der Serveruhr.",
          ],
        },
        "Das Anforderungsportal für Ecommerce ist Teil von [RPOMS](/work/rpoms). Das Ecommerce-Team nutzt es seit September 2026 für echte Anforderungen. Dieselbe Idee der Zeilensperre serialisiert Bestandsumbuchungen, und wie ein Speichern sich weigert, eine neuere Version zu überschreiben, behandelt [Optimistische Nebenläufigkeit in PostgreSQL](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
