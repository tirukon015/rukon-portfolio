// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein nur anhängendes Audit-Log, das festhält, was gelöscht wurde",
  "description": "Das Audit-Log von RPOMS erfasst aus der signierten Sitzung, wer gehandelt hat, und einen Snapshot dessen, was jede destruktive Aktion entfernt hat. So werden Löschungen wiederherstellbar.",
  "tags": [
    "Audit-Log",
    "PostgreSQL",
    "Datenintegrität",
    "Sicherheit",
    "Datenbankdesign",
  ],
  "seoTitle": "Ein Audit-Log, das Löschungen wiederherstellbar macht",
  "sections": [
    {
      "heading": "Der einzige Beweis einer Löschung war ihr Fehlen",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, erlaubt eine kleine Zahl echter Löschungen. Ein Super-Admin kann einen versehentlich eingereichten Tagesproduktionsbericht entfernen, ein Admin kann einen falsch eingetippten Router löschen oder einen versehentlich gepackten Karton leeren. Bis September 2026 wurde nichts davon erfasst. Ein Code-Audit führte das als SEC-04: kein Akteur, keine Uhrzeit und keine Möglichkeit, eine bewusste Korrektur von einem Versehen zu unterscheiden oder von jemandem, der ein Cookie benutzt, das längst hätte widerrufen sein müssen.",
        "Es ließ sich auch nicht als Erstes beheben. Das Sitzungs-Cookie war damals für jeden Admin dasselbe, es gab also keine Identität, der man etwas hätte zuordnen können. Das Audit-Log kam nach der Überarbeitung der Sitzungen in [Vom konstanten Cookie pro Rolle zu HMAC-signierten, ablaufenden Sitzungen](/blog/hmac-signed-session-cookies-without-a-library). Dieser Artikel richtet sich an alle, die einer Anwendung, in der Menschen Datensätze löschen können, einen Audit-Trail hinzufügen.",
      ],
    },
    {
      "heading": "Wer: aus der Sitzung gelesen, nie aus dem Request",
      "body": [
        "Jeder Eintrag erfasst Rolle und Sitzungs-ID des Akteurs, auf dem Server aus dem signierten Cookie gelesen. Nichts im Request-Body kann behaupten, jemand zu sein. Zwei Rollen teilen sich jeweils ein Passwort, die Rolle allein kann also zwei Admins nicht unterscheiden, die Sitzungs-ID aber schon. Stellt sich je heraus, dass ein Cookie abgeflossen ist, lässt sich jede damit ausgeführte Aktion auflisten.",
        "Jede Zeile hat außerdem Uhrzeit, Aktion, Entität und deren ID, einen Snapshot und ein Detailfeld. Die Aktion ist eine einfache Textspalte mit einer TypeScript-Union darüber, sodass eine neue Aktion keine Migration braucht, und ein älteres Deployment, das die Tabelle liest, sieht einfach Strings, die es noch nicht kannte.",
      ],
    },
    {
      "heading": "Was da war: ein Snapshot vor der Aktion",
      "body": [
        "Die nützlichere Hälfte ist nicht das Wer, sondern das Was. Jede destruktive Aktion trägt einen Snapshot des Datensatzes, wie er vor der Aktion war:",
        {
          "head": [
            "Aktion",
            "Snapshot",
            "Warum es zählt",
          ],
          "rows": [
            [
              "`report.delete`",
              "der gesamte Bericht",
              "die eine Aktion, die einen Tag Produktionsgeschichte entfernen kann",
            ],
            [
              "`router.delete`",
              "die Zeile im Register",
              "Modell, wer ihn angenommen hat, das Datum und sein Karton",
            ],
            [
              "`box.empty`",
              "die enthaltenen Seriennummern",
              "Auspacken löscht die Kartonnummer jedes Routers, welche Router darin waren, stand also nur in den Feldern, die geleert werden",
            ],
            [
              "`box.rename`",
              "alt, neu und die Anzahl",
              "ein Packdatum, das mit einem Karton mitwandert, ändert, auf welchen Tag er abgerechnet wird",
            ],
            [
              "`settings.update`",
              "vorher und nachher",
              "eine Einstellung entscheidet, wie Verpackungskartons vom Bestand abgehen, und verändert damit veröffentlichte Zahlen",
            ],
          ],
        },
        "Spätere Arbeiten erweiterten es auf das Löschen von Mitarbeitern, Bestandskorrekturen, Modellen, Kunden und Seriennummernregeln sowie auf das Löschen einer Lieferung, wobei die gesamte Lieferung erfasst wird. Mit dem Snapshot wird eine Löschung von unumkehrbar zu wiederherstellbar: Ein reines Lese-Skript gibt den Datensatz aus dem Log wieder aus, und ihn über die normalen Bildschirme erneut einzugeben stellt ihn wieder her.",
      ],
    },
    {
      "heading": "Nur anhängend, im strengen Sinn",
      "body": [
        "Das Audit-Modul führt `CREATE TABLE`, `CREATE INDEX` und `INSERT` aus, sonst nichts. Kein Codepfad entfernt eine Audit-Zeile, und keine Migration berührt die Tabelle. Wenn eine Staging-Kopie aus der Produktion aufgefrischt wird, kopiert das Skript das Audit-Log nie mit.",
        "Die beiden Indizes der Tabelle werden bei der ersten Nutzung ganz normal angelegt, was nach einem Bruch der Regel aussieht, die ich anderswo anwende: nie einen Index beim Start der Anwendung zu bauen. Die Regel gibt es, weil ein normales `CREATE INDEX` eine Tabelle sperrt, die andere Abfragen benutzen. Diese Tabelle ist beim Anlegen brandneu und leer, es gibt also nichts, wovon jemand ausgesperrt werden könnte.",
      ],
    },
    {
      "heading": "Es wirft nie einen Fehler, und das ist eine Abwägung",
      "body": [
        {
          "caption": "Die Struktur von recordAudit, vereinfacht.",
        },
        "Könnte ein fehlgeschlagener Audit-Schreibvorgang seine Operation scheitern lassen, könnte ein Aussetzer dieser einen Tabelle einen Super-Admin daran hindern, einen Bericht zu korrigieren: Das Log würde das System wegen seiner eigenen Buchführung in Geiselhaft nehmen. Deshalb wird ein Fehler deutlich in der Serverkonsole protokolliert, die ihrerseits gesammelt wird, und die Operation läuft weiter.",
        {
          "label": "Was das kostet",
          "text": "Weil ein Schreibvorgang fehlschlagen kann, ohne die Aktion zu stoppen, ist das Log eine sehr gute Aufzeichnung dessen, was geschehen ist, aber kein Beweis, dass nichts anderes geschah. Um es maßgeblich zu machen, muss es in derselben Transaktion geschrieben werden wie die Operation, die es beschreibt. Das lohnt sich Pfad für Pfad, und der Code sagt das an der Stelle, an der ein künftiger Leser es sieht.",
        },
        "Ein Pfad funktioniert bereits so. Ein Ecommerce-Bestandstransfer wird ebenfalls hier protokolliert, weil er veröffentlichte Bestandszahlen verschiebt und sich nicht durch Wiederholen rückgängig machen lässt, aber seine maßgebliche Aufzeichnung ist eine eigene Event-Tabelle, die innerhalb der Transaktion des Transfers geschrieben wird. Der allgemeine Log-Eintrag ist die Best-Effort-Kopie an der Stelle, an der ein Bediener ohnehin nachsieht.",
      ],
    },
    {
      "heading": "Wenn Sie eines einbauen",
      "body": [
        {
          "items": [
            "Ordnen Sie Aktionen anhand der eigenen Auswertung der Sitzung durch den Server zu, nie anhand des Payloads.",
            "Erstellen Sie vor einer destruktiven Aktion einen Snapshot des Datensatzes. Erst der Snapshot macht das Log für die Wiederherstellung nützlich, nicht nur für die Schuldfrage.",
            "Machen Sie die Tabelle im Code nur anhängend und halten Sie sie aus Kopien für Tests heraus.",
            "Entscheiden Sie ausdrücklich, ob das Log die Aktion blockieren darf, und schreiben Sie die Entscheidung dort auf, wo sie durchgesetzt wird.",
          ],
        },
        "Das System beschreibt die [RPOMS-Fallstudie](/work/rpoms). Das Audit-Log ist ein Teil des Nachweises, dass ein Release nichts verloren hat, neben den Prüfungen in [Nachweisen, dass ein Release nichts gelöscht hat](/blog/data-preservation-check-before-production-release).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
