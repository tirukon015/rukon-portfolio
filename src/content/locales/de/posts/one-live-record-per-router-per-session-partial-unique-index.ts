// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein aktiver Datensatz pro Router und Session: partielle Unique-Indexe statt Sperren",
  "description": "Ein Scanner kann dieselbe Seriennummer zweimal in Millisekunden senden. Die Refining-Station von RPOMS fängt Duplikate mit einem partiellen Unique-Index ab und druckt nach dem Speicherergebnis.",
  "tags": [
    "PostgreSQL",
    "Partieller Index",
    "Nebenläufigkeit",
    "Idempotenz",
    "Barcode-Scan",
    "Next.js",
  ],
  "seoTitle": "Partielle Unique-Indexe statt Sperren pro Scan in PostgreSQL",
  "sections": [
    {
      "heading": "Die Arbeitsstation und ihre zwei Duplikatprobleme",
      "body": [
        "Die Refining-Arbeitsstation in [RPOMS](/work/rpoms) ist ein Screen, bei dem der Scan an erster Stelle steht. Ein Refiner wählt seinen Namen, einen Prüfer und eine Kategorie und beginnt, Router zu scannen; der erste Scan öffnet eine Session, jeder Scan registriert den Router darin, und die Printing-Seite schickt für jeden gespeicherten Scan ein Etikett an die [Print Engine](/work/rpoms-print-engine). Es wird nichts getippt, also sind die Daten nur so sauber wie die Eingabe des Scanners.",
        "Scanner erzeugen zwei Arten von Duplikaten. Ein USB-Scanner kann dieselbe Seriennummer innerhalb weniger Millisekunden zweimal liefern, wenn der Auslöser prellt oder der Bediener ein Etikett erneut scannt, das nicht gepiept hat. Und zwei Personen können denselben Router scannen, in derselben Session auf zwei Geräten oder in getrennten Sessions. Das Erste muss einmal gespeichert und einmal gedruckt werden; das Zweite muss nach einer ausdrücklich festgelegten Regel behandelt werden, weil sich die naheliegende Regel, es überall zu blockieren, als falsch herausstellte.",
      ],
    },
    {
      "heading": "Der erste Versuch: pro Seriennummer abwechseln",
      "body": [
        "Die erste Korrektur ließ Speichervorgänge mit derselben Seriennummer nacheinander laufen. Jeder Scan nahm eine Zeilensperre auf Basis der Seriennummer für den Tag, sodass ein gleichzeitiges Duplikat auf den ersten Speichervorgang wartete und ihn dann sah. Das war korrekt und auch gemessen, aber es legte eine Sperre auf den Hot Path jedes Scans, um sich gegen einen Fall abzusichern, der ein paar Mal pro Schicht vorkommt. Sperren sagen dem nächsten Engineer außerdem nichts: Die Regel steckt im Code, der sie nimmt, nicht im Schema.",
        "Der Ersatz ist eine Deklaration statt einer Prozedur. Die Scan-Tabelle hat einen Unique-Index auf Session und Seriennummer, per WHERE-Klausel auf Zeilen beschränkt, die nicht entfernt wurden. Ein aktiver Datensatz pro Router und Session ist jetzt eine Tatsache, die die Datenbank durchsetzt, und einen Scan zu entfernen und erneut zu scannen ist erlaubt, weil die entfernte Zeile den Index verlässt.",
        {
          "caption": "Zwei partielle Unique-Indexe tragen die Regeln: ein aktiver Datensatz pro Router und Session und eine offene Session pro Refiner.",
        },
      ],
    },
    {
      "heading": "Was das Speichern festhält und was gedruckt wird",
      "body": [
        "Ein Scan ist ein einziges Statement: den Datensatz einfügen und bei einem Konflikt mit dem Index für aktive Datensätze die Wiederholung am bestehenden Datensatz zählen, statt einen weiteren anzulegen. Die Antwort sagt, was passiert ist. Das ist wichtig, weil die Entscheidung zum Drucken anhand dessen getroffen wird, was das Speichern festgehalten hat, bevor irgendetwas gesendet wird: Ein erster Scan in einer Session wird gespeichert und sein Etikett gesendet; derselbe Router, in derselben Session erneut gescannt, wird gezählt und nicht gesendet, und der Screen zeigt Duplikat, nicht gedruckt.",
        "Die Messung, die es belegt, sind gleichzeitige Scans. Auf PostgreSQL 17 mit zwanzig identischen Scans, die auf einmal in eine Session abgefeuert wurden, existiert genau ein Datensatz, und genau eine Etikettenanfrage geht raus; die anderen neunzehn sind Wiederholungen daran. Ein erneut gesendeter Request wird einmal erfasst, und seine Antwort sendet nichts Neues. Print again und Retry sind neue Requests auf demselben Datensatz, sodass ein Nachdruck nie einen zweiten Datensatz anlegt und jeder Request im Druckverlauf bleibt.",
      ],
    },
    {
      "heading": "Die Regel, die vor dem Release entfernt wurde",
      "body": [
        "Eine frühere Version dieser Arbeit hielt zusätzlich einen Router zurück, der heute bereits in einer anderen Session gescannt worden war, mit einem zweiten Unique-Index dafür. Die Entscheidung des Eigentümers am 17. Oktober war, dass das Drucken eines Router-Etiketts in mehreren Sessions gewollt ist: Ein Router, der später am Tag an die Linie zurückkommt, bekommt ein neues Etikett. Sowohl die Regel als auch ihr Index wurden entfernt, bevor irgendetwas irgendwo angewendet wurde.",
        "Der Geltungsbereich für Duplikate ist daher nur die aktuelle Session. Nichts liest die heutigen Scans, andere Sessions oder das Register, um das Drucken zu blockieren, was auch das Statement des Scans klein hält; die Verknüpfung zum Register ist ein separater, indexierter Lesezugriff. Ein zweiter partieller Index erzwingt eine offene Session pro Refiner, sodass für dieselbe Person keine Session zweimal gestartet werden kann, solange eine noch nicht abgeschlossen ist.",
        {
          "label": "Gemessen",
          "text": "Auf einem PostgreSQL-Prüfstand mit über 3,000 Datensätzen, Production-Builds, abwechselnden Läufen: jede Seite und der Scan selbst im zweiten Lauf innerhalb von 1.4 ms des vorherigen Builds. Auf einem echten B1 Pro: Der erste Scan druckte ein Etikett, und eine Wiederholung in derselben Session sendete keinen Request.",
        },
      ],
    },
  ],
};
