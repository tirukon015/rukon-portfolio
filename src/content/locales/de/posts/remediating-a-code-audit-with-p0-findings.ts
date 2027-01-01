// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Code-Audit mit 44 Befunden, sechs davon P0, abarbeiten, ohne Daten zu verlieren",
  "description": "Wie ich ein forensisches Audit eines laufenden Betriebsmanagementsystems abgearbeitet habe: vier Grundursachen hinter 44 Befunden, ein zweiter Durchlauf mit eigenen Regressionen und was ich bewusst ließ.",
  "tags": [
    "Code-Audit",
    "Behebung",
    "PostgreSQL",
    "Sicherheit",
    "Technische Schulden",
    "Next.js",
  ],
  "seoTitle": "Ein Code-Audit mit sechs P0-Befunden beheben",
  "sections": [
    {
      "heading": "Ein Audit eines Systems, das im Einsatz war",
      "body": [
        "Am 3. September 2026 hielt ein rein lesendes forensisches Audit von RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, 44 Befunde in 14 Bereichen fest: 6 mit P0 bewertet, 14 mit P1, 15 mit P2 und 9 mit P3. Sein erster Satz war fair: Das System war sorgfältig gebaut, und was fehlte, war nicht Sorgfalt, sondern Atomarität, ein Status für \"geliefert\" und ein Speichervorgang, der nicht dreißig Roundtrips kostete. Am 23. September folgte ein zweites Audit zur Launch-Bereitschaft.",
        "Das hier ist keine Liste von Fixes. Es geht darum, wie ich sie in einem System abgearbeitet habe, dessen Daily Production Report täglich genutzt wurde und in dem über allem eine Regel stand: Keine Geschäftsdaten dürfen verloren gehen. Wenn Sie gerade ein Audit erhalten haben und überlegen, wo Sie anfangen, ist das der Ansatz, der funktioniert hat.",
      ],
    },
    {
      "heading": "Befunde nach Grundursache gruppieren, nicht nach Abschnitt",
      "body": [
        "Vierundvierzig Befunde lesen sich wie vierundvierzig Aufgaben. Nach Ursache gruppiert waren fast alle vier Muster, und jedes Muster hatte eine Art von Fix:",
        {
          "head": [
            "Muster",
            "Beispiel",
            "Art des Fixes",
          ],
          "rows": [
            [
              "Dem Client wurde vertraut, seine eigene Anfrage zu beschreiben",
              "ein Flag im Request-Body schaltete zwei Schreibschutzmechanismen ab",
              "der Server entscheidet anhand von Belegen, die er selbst prüft",
            ],
            [
              "Fehlen und Fehlschlag waren derselbe Wert",
              "ein Lesezugriff mit Timeout lieferte `[]`, und eine veröffentlichte Zahl schrumpfte auf den heutigen Wert allein",
              "ein fehlgeschlagener Lesezugriff wirft einen Fehler oder liefert einen eigenen Wert",
            ],
            [
              "Eine Operation bestand aus mehreren ungebundenen Anweisungen",
              "beim Packen eines Kartons konnten die Router zugewiesen, das Datum aber nie erfasst werden",
              "kurze Transaktionen oder eine einzige Anweisung",
            ],
            [
              "Arbeit wurde in abgerufenen Zeilen gemessen",
              "bis zu 20.000 Zeilen abrufen, um eine einzige Anzahl zurückzugeben",
              "der Datenbank die Frage stellen: ein Aggregat",
            ],
          ],
        },
        "Die Muster zu sehen veränderte die Arbeit. Statt nur die eine Stelle zu flicken, die das Audit nannte, suchte ich nach jeder anderen Stelle mit derselben Form. Außerdem wurde die Begründung überprüfbar: Jeder Fix ließ sich an einem Prinzip messen, nicht nur an einem Symptom.",
      ],
    },
    {
      "heading": "Zuerst Sicherheit und Integrität, dann Nebenläufigkeit",
      "body": [
        "Der erste Commit nahm sich die vier P0-Befunde einer Form vor: Etwas, das der Client sagte, wurde geglaubt, oder etwas, das sich nicht prüfen ließ, wurde durchgewinkt. Ein Worksheet-Flag im Speicher-Payload gewährt nichts mehr, solange der Server das Worksheet nicht selbst findet. Das Session-Cookie ist keine Konstante pro Rolle mehr. Ein fehlgeschlagener Lesezugriff wird nicht mehr als falsche Chargensumme veröffentlicht. Und die Sperre für den Schema-Aufbau meldet sich nicht mehr als abgeschlossen, bevor sie begonnen hat.",
        "Als Nächstes kam die Nebenläufigkeit. Zwei Admins am selben Tag hatten sich gegenseitig stillschweigend überschrieben; jedes Speichern trägt jetzt die Revision der Zeile, und eine veraltete bekommt eine 409, beschrieben in [Optimistic Concurrency für einen Postgres-Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409). Die einzige destruktive Anweisung in der Codebasis, eine Kartonumbenennung, die die Zielzeile löschte, nachdem sie nur geprüft hatte, dass sie keine Router enthielt, wurde zu einer Transaktion, die ein Ziel mit eigenen Informationen ablehnt. Transaktionen wurden bewusst kurz gehalten, zwei Anweisungen gegen Zeilen mit Schlüssel, weil der Pool zehn Verbindungen hinter einem Transaction-Mode-Pooler hat und eine gehaltene Verbindung ein belegter Slot ist.",
      ],
    },
    {
      "heading": "Gezählt, nicht gestoppt",
      "body": [
        "In der Umgebung, in der die Behebung stattfand, gab es keinen Connection-String zur Datenbank, also lief die App auf ihrem Datei-Store. Eine Stoppuhr gegen einen Datei-Store misst nichts, was zählt, daher wurde die Performance-Arbeit als Zählungen aus dem Code berichtet, mit dem Verfahren daneben, wie man daraus auf einem echten Deployment Zeiten macht:",
        {
          "head": [
            "Pfad",
            "Vorher",
            "Nachher",
          ],
          "rows": [
            [
              "Bericht speichern: Server-Renderings von `/admin`",
              "2",
              "1",
            ],
            [
              "Karton mit 200 Seriennummern und Problemen schließen: Roundtrips",
              "bis zu 402",
              "3",
            ],
            [
              "Nächste Kartonnummer: abgerufene Zeilen",
              "jeder jemals verwendete Karton",
              "1",
            ],
            [
              "20.000 Router importieren",
              "schlägt fehl (Obergrenze für Bind-Parameter)",
              "10 Anweisungen in Blöcken",
            ],
          ],
        },
        "Die ehrliche Einschränkung stand in klaren Worten im Bericht: Nichts aus diesem ersten Durchlauf war gegen ein echtes PostgreSQL ausgeführt worden. Das SQL war geprüft und typgeprüft, aber die Transaktionen und der Konfliktzweig des abgesicherten Upserts waren nicht gelaufen. Diese Einschränkung rächte sich später in Form eines Bugs bei der Zeitstempelgenauigkeit im Schutz, und deshalb testet das Projekt SQL heute gegen ein In-Process-PostgreSQL.",
      ],
    },
    {
      "heading": "Die eigene Behebung so streng prüfen wie das Original",
      "body": [
        "Nach dem ersten Durchlauf habe ich den Branch geprüft, als wäre er von jemand anderem. Dabei kamen sechs Dinge heraus, drei davon von mir:",
        {
          "items": [
            "Ein unvollständiger Fix: Das Packen wurde in der interaktiven Oberfläche atomar gemacht, blieb aber im Massenimport, der dasselbe tut, bei zwei separaten Anweisungen.",
            "Eine Regression genau der Klasse, die der Branch beseitigen sollte: Ein Worksheet mit dem Datum eines anderen Tages wurde abgelehnt, und die Route machte weiter und meldete Erfolg, wobei der Admin eine Zahlenreihe vor sich sah und eine andere gespeichert hatte.",
            "Eine zweite Regression: Das Verschieben eines Einstellungs-Merges in SQL entfernte ein altes `try/catch`, das stillschweigend einen nicht parsebaren Wert repariert hatte. Jetzt fällt es auf genau das zurück, was der alte Pfad lieferte, und loggt es.",
          ],
        },
        "Später fand eine manuelle Prüfung der gebauten App fünf API-Lesezugriffe, die für jeden offen waren, einer davon von mir aus zwei Commits zuvor. Keines davon wäre gefunden worden, wenn ich den Diff mit der Absicht erneut gelesen hätte, ihn freizugeben.",
      ],
    },
    {
      "heading": "Was ich bewusst nicht geändert habe",
      "body": [
        "Das Audit endete mit einer Liste von Dingen, die sich nicht ändern dürfen, und der nützlichste Teil der Behebung war, sie zu respektieren. Der Bestand wird aus der Historie abgeleitet, statt als Saldo gespeichert zu werden, sodass das Bearbeiten oder Löschen eines Tages keine Umkehrbuchung braucht. Ein Lesezugriff auf einen Bericht wirft einen Fehler, statt null zurückzugeben, sodass ein leeres Formular nie über einen echten Tag gespeichert werden kann. Die Schreibsperre in Produktion ist standardmäßig aktiv. Diese Dinge sahen nach Kandidaten für eine Vereinfachung aus und waren tragend.",
        "Zwei Befunde wurden als geschäftliche statt technische Entscheidungen zurückgegeben. Ob \"Ready for Delivery\" sinken sollte, wenn eine Lieferung das Haus verlässt, hängt davon ab, aus welchem Lager der gelieferte Bestand kam, und das wurde nirgends erfasst; zu raten hätte drei veröffentlichte Zahlen gleichzeitig verschoben. Und zwei manuelle Zählungen desselben Bestands stimmten nicht überein; das zu klären erfordert eine Nachzählung, keine Codeänderung. Andere Punkte blieben offen und benannt, etwa eine Vergabe von Kartonnummern, die weiterhin nach dem Muster Prüfen-dann-Handeln arbeitet, jeweils mit dem Grund, warum sie offen blieben.",
        {
          "label": "Wie es endete",
          "text": "Die Behebung, die Fixes aus dem zweiten Audit, die Testsuite, CI und spätere Features wurden am 28. September 2026 als ein verifizierter Branch in Produktion veröffentlicht, mit 958 bestandenen Tests, einem Erhaltungstest über die gesamte Datenbank und einem schriftlichen Release-Plan.",
        },
        "Das System ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben. Der Test, der heute jede Route absichert, ist aus dieser Arbeit entstanden: [Der Test, der jede Next.js-API-Route ohne Session aufruft](/blog/testing-every-nextjs-api-route-refuses-without-session).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
