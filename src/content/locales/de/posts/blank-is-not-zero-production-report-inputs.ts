// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Leer ist nicht null: kleine Eingabeentscheidungen, die über die Richtigkeit eines Berichts entscheiden",
  "description": "Drei Bugs aus dem Tagesbericht von RPOMS: ein Ziel von 0, das als nicht gesetzt galt, eine laufende Leistung, die zu einer Zahl zusammenfiel, und ein Mitarbeiter, getrennt durch Groß- und Kleinschreibung.",
  "tags": [
    "Formulare",
    "Dateneingabe",
    "Validierung",
    "TypeScript",
    "Betrieb",
  ],
  "seoTitle": "Leer oder null: Entscheidungen in Berichtsformularen",
  "sections": [
    {
      "heading": "Das Problem: Formulare, die beim Eintragen Bedeutung verlieren",
      "body": [
        "Der Daily Production Report in RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, wird an jedem Arbeitstag ausgefüllt. Er erfasst pro Person, wie viele Router sie angenommen, gereinigt und verpackt hat, und das Speichern bucht im selben Schritt den Bestand ab. Er ist in Produktion, und an den Personalzahlen wird die Leistung der Mitarbeiter gegenüber ihren Zielen gemessen.",
        "Die meisten Bugs, die in diesem Formular wirklich zählten, waren keine Abstürze. Es waren Stellen, an denen das Formular annahm, was jemand meinte, und dann etwas leicht anderes speicherte. Dieser Artikel geht drei davon durch und die allgemeine Regel, die jeder davon gelehrt hat. Er richtet sich an alle, die Eingabebildschirme bauen, deren Zahlen später verwendet werden, um Menschen zu beurteilen oder Bestand zu bewegen.",
      ],
    },
    {
      "heading": "Ein Ziel von 0 ist kein fehlendes Ziel",
      "body": [
        "Jede Abteilung hat ein tägliches Ziel pro Person, und eine Zeile kann es für eine Person an einem Tag überschreiben, etwa wenn jemand für andere Arbeit abgezogen wurde und kein Ziel hat. Der Code, der die Überschreibung anwendete, lautete:",
        {},
        "Der Parser liest ein leeres Feld und \"0\" beide als 0, sodass nach dem Parsen nichts mehr \"niemand hat ein Ziel gesetzt\" von \"das Ziel ist null\" unterscheiden konnte. Ein Mitarbeiter, dem bewusst kein Ziel gegeben wurde, wurde am Wert der Abteilung gemessen und als verfehlend angezeigt, und zwar genau um den Betrag, den niemand von ihm verlangt hatte. Die Summen der Abteilung lagen um denselben Betrag daneben.",
        "Die Korrektur trifft die Entscheidung am Text, bevor er geparst wird:",
        {
          "caption": "src/lib/dashboard.ts. Leer fällt auf den Standard zurück; 0 bleibt; ein negativer Wert wird auf 0 begrenzt.",
        },
        "Die Regel: Wenn leer und null für den Nutzer Verschiedenes bedeuten, halten Sie beides bis zum letztmöglichen Moment getrennt. Beim Parsen in eine Zahl geht diese Unterscheidung meist verloren.",
      ],
    },
    {
      "heading": "Den Rechenweg speichern, nicht nur das Ergebnis",
      "body": [
        "Die Leistung eines Mitarbeiters baut sich über den Tag auf: 56 am Morgen, 10 nach dem Mittagessen, 5 am Ende. Das Feld Output akzeptierte schon immer `56+10+5` und las es als 71. Aber jeder Pfad fasste die Summe so früh wie möglich zusammen. Ein +-Button hängte eine Zahl an und schrieb die Summe zurück. Das auf dem Bildschirm zu beheben reichte nicht: Beim Speichern lief jede Ausgabe durch den Auswerter, und nur die Summe wurde gespeichert, sodass `56+13+5` als `74` abgelegt wurde. Die Summanden überlebten das Tippen und starben genau in dem Moment, in dem sie bleiben mussten.",
        "War die Summe einmal zusammengefasst, ließ sich über einen falschen Eintrag nur streiten, er ließ sich nie finden. Jetzt werden die Summanden so gespeichert, wie sie sind, nur bei den Leerzeichen normalisiert, und jede Zeile hat ein History-Element, das die Summanden mit der Summe darunter auflistet. Jeder Eintrag lässt sich korrigieren oder entfernen, und die Summe folgt.",
        "Es brauchte keine Spalte, keine Tabelle und keine Migration, denn die Summanden sind der String, der schon immer gespeichert wurde. Jeder nachgelagerte Leser läuft weiterhin durch denselben Auswerter und sieht eine Zahl, sodass Dashboard und Mitarbeiterzahlen keinen Unterschied merken konnten. Die Logik zum Bearbeiten der Summanden ist ein Modul ohne Seiteneffekte und ohne React, denn eine laufende Summe, an der Menschen gemessen werden, sollte sich ohne Klicken testen lassen. Ein Betrag von null oder ein unlesbarer Betrag hängt nichts an, sodass ein versehentliches Enter keinen Phantomeintrag erzeugen kann, und die Bearbeitung eines Eintrags, der nicht mehr existiert, bewirkt nichts, statt etwas anzuhängen.",
      ],
    },
    {
      "heading": "Eine Person, egal wie ihr Name getippt wird",
      "body": [
        "Derselbe Mitarbeiter wird an einem Tag \"ALEX\" und am nächsten \"Alex\" geschrieben. Als zwei Namen behandelt, verteilt sich die Leistung einer Person auf zwei Zeilen der Rangliste, und keine sieht richtig aus. Jede Stelle, die einen Namen gruppiert, abgleicht oder auflistet, läuft jetzt durch ein einziges Modul: Der Vergleichsschlüssel schneidet Leerraum ab, wandelt in Kleinbuchstaben um und fasst Leerzeichen zusammen, und angezeigt wird die Schreibweise, unter der der Mitarbeiter am häufigsten erfasst ist, sodass der Bildschirm einen Namen verwendet, den das Büro bereits benutzt, statt einer erfundenen Großschreibung. Dieses Modul teilen sich Server und Admin-Bildschirme, sodass beide Personen auf dieselbe Weise gruppieren.",
        "Der Abgleich über den Namen bleibt ein Kompromiss. Personalzeilen per ID mit Mitarbeitern zu verknüpfen steht im Backlog. Bis dahin ist eine überall verwendete Normalisierungsfunktion die zweitbeste Lösung.",
      ],
    },
    {
      "heading": "Null ist auch nicht \"erster Tag\"",
      "body": [
        "Dieselbe Unterscheidung zeigte sich beim Fortschritt der Chargen. Abgeschlossen ist die bisherige Summe der Charge plus die heutige Verpackung, und Router, die über das Ziel einer Charge hinaus fertig werden, gehen in die nächste Charge über. Ob heute der erste Tag seiner Charge ist, entscheidet sich daran, ob in dieser Charge bereits ein früherer Bericht existiert, nicht daran, ob dessen Wert zufällig null war. Eine Charge, die ihr Ziel verfehlt hat, übergibt nichts, keine Schuld.",
        {},
      ],
    },
    {
      "heading": "Regeln für Eingabeformulare, auf die es ankommt",
      "body": [
        {
          "items": [
            "Stellen Sie \"nicht gesetzt\" explizit dar. Lassen Sie einen Parser leer nicht zu null machen, bevor die Logik gelaufen ist, für die der Unterschied zählt.",
            "Behalten Sie den Rechenweg des Nutzers, wenn er in den Wert passt, den Sie ohnehin speichern. Das kostet nichts und macht jede Zahl überprüfbar.",
            "Finden Sie jeden Pfad, der einen Wert umschreibt (Blur, Submit, Speichern, Import), und testen Sie den gesamten Hin- und Rückweg, nicht nur die Eingabe.",
            "Normalisieren Sie Identitäten wie Namen in einer gemeinsamen Funktion und zeigen Sie die meistverwendete Schreibweise an.",
            "Entscheiden Sie \"erster\" danach, ob etwas existiert, nicht danach, ob eine Zahl null ist.",
          ],
        },
        "Der Server setzt außerdem Grenzen dafür durch, was ein einfacher Admin ändern darf. Charge und Ziel sind eingefroren, nur die zwei jüngsten Tage lassen sich wieder öffnen, bestehende Ausgaben können nur wachsen, Notizen sind nur einmal beschreibbar, und die Zahl der ausgemusterten Geräte lässt sich höchstens zweimal korrigieren. Gleichzeitige Speichervorgänge werden abgelehnt, wenn sie veraltet sind, wie in [Optimistic Concurrency mit einer Revisionsprüfung](/blog/optimistic-concurrency-postgres-upsert-revision-409) beschrieben. Wie aus den gespeicherten Zahlen Bestand wird, steht in [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance). Der Bericht ist Teil von [RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
