// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Beweisen, dass ein Release nichts gelöscht hat: Zeilenzähl-Gates und Erhaltungstest",
  "description": "Wie RPOMS belegt, dass ein Release keine Geschäftsdaten verlor: ein Zeilenzähl-Gate, schreibgeschützte Skripte und ein Test, der jede Zeile jeder Tabelle vergleicht.",
  "tags": [
    "PostgreSQL",
    "Migrationen",
    "Datenintegrität",
    "Release Engineering",
    "PGlite",
    "Node.js",
  ],
  "seoTitle": "Beweisen, dass ein Release keine Produktionsdaten verlor",
  "sections": [
    {
      "heading": "„Es gingen keine Daten verloren“ sollte ein Beleg sein, kein Satz",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe, hält die einzige Kopie der Produktionsdaten des Programms. Als ich im September 2026 ein Code-Audit abarbeitete, lautete die Vorgabe, dass keine Geschäftsdaten gelöscht, verschoben, zurückgesetzt oder überschrieben werden durften. „Es gingen keine Daten verloren“ in einen Bericht zu schreiben ist leicht. Dieser Artikel handelt von den Prüfungen, mit denen ich das belegen konnte, vor und nach einem Release und in einem Test, der bei jedem Push läuft.",
        "Er richtet sich an alle, die Schemaänderungen an eine kleine Produktionsdatenbank ausliefern, ohne DBA, ohne Staging-Kopie und ohne verwaltete Backups als Rückfallebene.",
      ],
    },
    {
      "heading": "Zuerst statische Belege: die hinzugefügten Zeilen durchsuchen",
      "body": [
        "Bevor irgendetwas lief, wurde der Diff des Remediation-Branches erstellt und jede hinzugefügte Zeile gegen die Anweisungen geprüft, die Daten zerstören: `TRUNCATE`, `DROP TABLE`, `DROP COLUMN`, `DROP DATABASE`, `DROP SCHEMA` und jedes `ALTER` einer bestehenden Spalte. Keine davon kam vor. Der Branch führte genau ein `DELETE` auf Geschäftsdaten ein, und es war strikt enger als die Anweisung, die es ersetzte.",
        "Auch die bereits vorhandenen Löschvorgänge in der Codebasis wurden geprüft. Alle waren Einzeldatensatz-Operationen, die ein Nutzer hinter einer Berechtigungsprüfung auslöst, etwa wenn ein Super Admin einen Bericht löscht. Keiner war ein Aufräumjob, und keiner lief ungefragt. Jede Schemaänderung war additiv: eine neue Spalte mit konstantem Standardwert, neue Indizes, die in Migrationen nebenläufig erstellt werden, und eine Markierungszeile.",
      ],
    },
    {
      "heading": "Das Gate: Keine geschäftliche Zählung darf sinken",
      "body": [
        "Die Laufzeitprüfung ist ein Skript, das die Zeilenzahl jeder Geschäftstabelle sowie die kritischen Summen erfasst: Werte für erledigt, angenommen, verpackt und ausgesondert, verpackte Router, Lieferungen und die Netto-Bestandskorrektur. Die Tabellen werden aus dem Katalog ermittelt statt aus einer fest codierten Liste, sodass eine später hinzugefügte Tabelle automatisch einbezogen wird.",
        {},
        "Die Regel ist bewusst asymmetrisch. Eine steigende Zählung ist normaler Betrieb, das Lager arbeitet. Eine sinkende Zählung oder eine verschwundene Kennzahl lässt den Vergleich mit einem Exit-Code ungleich null scheitern und nennt, was um wie viel gesunken ist, sodass ein Deployment-Schritt daran anhalten kann. Die Deployment-Checkliste nennt es das Gate: Bei einem Exit-Code ungleich null anhalten, untersuchen und nicht freigeben.",
        "Ein begleitendes Skript gibt jede Tabelle, Spalte, jeden Index und jedes Constraint aus, sodass sich Vorher und Nachher per Diff vergleichen lassen; die einzigen Unterschiede sollten die Spalte und die Indizes sein, die das Release hinzufügen sollte.",
      ],
    },
    {
      "heading": "Ein Erhaltungstest der ganzen Datenbank für jede Schemaänderung",
      "body": [
        "Die Zählungen belegen, dass nichts verschwunden ist. Sie belegen nicht, dass sich nichts verändert hat. Für das Release der Router-Modellkonfiguration tut ein Test das Stärkere, gegen ein PostgreSQL im selben Prozess:",
        {
          "steps": [
            "Das Basisschema aufbauen, dann jede Tabelle, die die App selbst anlegt",
            "Die neue Funktion mit dem eigenen Rollback-Block der Migration entfernen",
            "Jede Tabelle befüllen, einschließlich der kniffligen Fälle",
            "Jede Zeile jeder Tabelle festhalten",
            "Die Änderung per manuell ausgeführter Migration und per Kaltstart der App anwenden",
            "Prüfen, dass jede Tabelle genau die Zeilen enthält, die sie vorher enthielt, Wert für Wert",
          ],
        },
        "Die kniffligen Fälle waren die, bei denen die Änderung etwas falsch machen konnte: zwei Erkennungsregeln für ein Modell, ein Modellname in zwei Schreibweisen, eine Regel, die ein nicht existierendes Modell nennt. Die einzigen erlaubten Unterschiede sind die Änderung selbst: die neuen Spalten (die Regelverknüpfung nur dort befüllt, wo eine Regel genau ein Modell nennt), zwei Indizes, ein Fremdschlüssel und drei Schemamarkierungen. Vor dem Release wurde außerdem gezeigt, dass der Test fehlschlägt, wenn absichtlich ein Schreibvorgang auf den Bestand eingeschleust wird, sodass ein erfolgreicher Lauf etwas bedeutet.",
        "Wie die Datenbank im selben Prozess funktioniert, steht in [Echtes PostgreSQL-SQL in Vitest mit PGlite testen](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Betriebsskripte, die nicht schreiben können und sagen, wohin sie zeigen",
      "body": [
        "Die Skripte, die die Produktion berühren, sind nur dann sicher, wenn sie offensichtlich sicher sind, deshalb folgen sie drei Regeln.",
        {
          "items": [
            "Schreibgeschützt auf Serverebene. Sie enthalten kein `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` oder `ALTER` und öffnen die Verbindung zusätzlich mit `default_transaction_read_only = on`, sodass PostgreSQL selbst einen Schreibvorgang ablehnen würde, selbst wenn später einer hinzukäme.",
            "Sagen, welche Datenbank gleich berührt wird. Jedes Skript gibt vor dem Verbinden `Database: host:port/db` aus, aber nie das Passwort, damit keine Zugangsdaten in einem Terminal, einem Screenshot oder einem Log landen.",
            "Die Konfiguration wie die App laden, nur ohne die gefährliche Datei. Ein zwanzigzeiliger Loader liest `.env.local` und dann `.env` mit der Rangfolge von Next.js, bei der eine bereits in der echten Umgebung gesetzte Variable gewinnt. `.env.production` wird bewusst nicht gelesen, damit ein von Hand ausgeführtes Skript nicht wegen eines Dateinamens unbemerkt die Produktion erreicht.",
          ],
        },
        "Der Loader hat zwanzig Zeilen statt des dotenv-Pakets, aus einem Grund, der allgemein gilt: Auf eine Abhängigkeit, die Geheimnisse liest, verzichtet man lieber. Das Wiederherstellungsskript, das einzige Skript, das schreibt, geht weiter und lehnt jedes Ziel ab, das das Produktionsprojekt nennt.",
      ],
    },
    {
      "heading": "Was das nicht beweist",
      "body": [
        "Als der Remediation-Bericht geschrieben wurde, war in dieser Umgebung kein Connection-String verfügbar, sodass die Zählskripte geprüft und syntaktisch kontrolliert, aber noch nicht gegen die Live-Datenbank ausgeführt worden waren. Der Bericht sagte das und machte ihre Ausführung zu den Schritten eins und neun der Deployment-Checkliste. Ein Gate, das nie gegen echte Daten gelaufen ist, ist ein Plan.",
        "Zählungen und ein Erhaltungstest können außerdem keinen Wert erkennen, den eine korrekt aussehende Funktion in der Produktion aus dem falschen Grund ändert. Sie sind eine Untergrenze und gehören neben ein getestetes Backup und ein Audit-Log destruktiver Aktionen. Das Release, das diese Prüfungen abgesichert haben, ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben, und die Index-Entscheidungen dahinter in [Warum meine App beim Deployment keine Indizes mehr anlegt](/blog/never-create-indexes-from-application-startup).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
