// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum meine App beim Deployment keine Indexe mehr anlegt",
  "description": "Ein einfaches CREATE INDEX beim Schema-Aufbau im Cold Start sperrt eine belebte Tabelle als Nebeneffekt eines Deployments. Indexe in CONCURRENTLY-Migrationen.",
  "tags": [
    "PostgreSQL",
    "Indexe",
    "Migrationen",
    "Sperren",
    "Deployment",
  ],
  "seoTitle": "Lassen Sie Ihre App beim Deployment keine Indexe anlegen",
  "sections": [
    {
      "heading": "Eine Preview, die ich nicht deployt habe",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, legt sein PostgreSQL-Schema bei einem Cold Start selbst an, instanzübergreifend nur einmal beansprucht, wie in [Schema-Aufbau beim Cold Start](/blog/schema-setup-on-cold-start-without-a-race) beschrieben. Im September 2026 fügte ein Remediation-Branch zwei Indexe hinzu, nach denen die Abfragen bereits verlangten: einen funktionalen Index auf `lower(trim(person))` für den Personenfilter und einen partiellen Index auf der Spalte mit dem Packdatum der Kartontabelle, die keinen hatte, obwohl sie auf drei Seiten gelesen wird.",
        "Der naheliegende Ort dafür war der Aufbau beim Cold Start, direkt neben den Tabellen. Bevor ich eine Preview deployte, prüfte ich die Umgebungsvariablen und fand einen einzigen Datenbank-Connection-String, der sowohl Preview als auch Production abdeckte. Eine Preview hätte sich mit der Live-Datenbank verbunden und diese Änderungen bei ihrem ersten Request angewendet, zu welcher Uhrzeit auch immer, während im Lager gearbeitet wurde. Also wurde die Preview nicht deployt. Beim Durchdenken der Gründe zeigte sich, dass das Problem weit über die Preview hinausreichte.",
      ],
    },
    {
      "heading": "Was CREATE INDEX tatsächlich sperrt",
      "body": [
        "Ein einfaches `CREATE INDEX` blockiert Schreibzugriffe auf die Tabelle, solange der Aufbau dauert. Bei einer kleinen Tabelle sind das Millisekunden. Beim Router-Register, das Zehntausende Zeilen haben kann, dauert es lange genug, dass sich jeder Scan auf dem Pack-Screen dahinter anstellt. Und bei einem Aufbau im Cold Start geschieht das als unangekündigter Nebeneffekt eines Code-Deployments, beim späteren Production-Deployment genauso wie bei einer Preview.",
        "`CREATE INDEX CONCURRENTLY` baut den Index, ohne Schreibzugriffe auszusperren, um den Preis von zwei Durchläufen über die Tabelle und einer Regel: Es kann nicht innerhalb eines Transaktionsblocks laufen. Damit passt es schlecht in Startcode einer Anwendung und gut in eine Migration, die ein Operator bewusst ausführt.",
      ],
    },
    {
      "heading": "Indexe wandern in Migrationen; die App behält ein ADD COLUMN",
      "body": [
        "Die Änderung war im Code einfach und in der Wirkung strikt. Die beiden Indexe verließen den Aufbau beim Cold Start und existieren jetzt nur noch in einer Migrationsdatei, die sie anlegt und sonst nichts tut:",
        {
          "caption": "Gekürzt aus dem Header und den Statements der RPOMS-Migration.",
        },
        "Die Datei schreibt vor, sie über die direkte Verbindung statt über den Transaction-Pooler auszuführen, weil ein Pooler im Transaktionsmodus Statements so umhüllen kann, dass `CONCURRENTLY` ausgehebelt wird. Für eine neue oder leere Datenbank, bei der das Sperren nichts kostet, lässt eine Opt-in-Variable die App die Indexe selbst anlegen. Auf der gemeinsam genutzten Datenbank darf sie nicht gesetzt sein.",
        "Eine Sache erledigt die Anwendung beim Start noch: Sie fügt eine neue Spalte `delivered_at` mit einem konstanten Default hinzu. Seit PostgreSQL 11 ist `ADD COLUMN ... DEFAULT` mit einer Konstante eine reine Metadatenänderung, ohne Neuschreiben der Tabelle und mit einer Sperre im Mikrosekundenbereich. Dass die App das übernimmt, garantiert, dass die Spalte existiert, bevor der Code läuft, der in sie schreibt.",
      ],
    },
    {
      "heading": "Eine Migration, die so nie hätte laufen können",
      "body": [
        "Beim Umbau kam ein echter Fehler zutage. Die Migration für den Zustellstatus enthielt ihren Index als einfaches `CREATE INDEX` innerhalb des Blocks `BEGIN ... COMMIT`, wo `CONCURRENTLY` nicht einmal zulässig ist. Spalte und Backfill bilden jetzt die Transaktion, und der Index wird nach dem `COMMIT` nebenläufig aufgebaut.",
        {
          "steps": [
            "BEGIN",
            "ADD COLUMN IF NOT EXISTS (nur Metadaten)",
            "Backfill, abgesichert, sodass nur Lücken gefüllt werden",
            "COMMIT",
            "CREATE INDEX CONCURRENTLY IF NOT EXISTS (ohne Schreibsperre)",
            "Lesende Verifikationsabfragen",
          ],
        },
        "Dieselbe Datei enthält einen Constraint, der ausformuliert, aber bewusst nicht angewendet ist. Das Audit hatte ergeben, dass nichts verhinderte, dass derselbe Karton auf zwei Lieferaufträgen erscheint, und ein Unique-Index ist die richtige Lösung. Wenn die Live-Daten aber bereits ein solches Paar enthalten, schlägt das Anlegen fehl, und es zu erzwingen hieße, einen von zwei echten Lieferdatensätzen zu löschen. Deshalb enthält die Datei zuerst eine lesende Prüfabfrage und den Constraint auskommentiert, damit er nur angewendet wird, wenn die Prüfung keine Zeilen zurückgibt.",
      ],
    },
    {
      "heading": "Der Nebeneffekt: Die Stamps hörten auf, sich zu bekämpfen",
      "body": [
        "Der Schema-Stamp des Registers war für die beiden Indexe angehoben worden. Ohne sie entsprach der Aufbau genau dem, was der vorherige Stamp bereits beschrieb, also ging der Stamp wieder zurück. Damit entfiel jeder Grund, dass sich ein Branch-Deployment und ein Production-Deployment gegenseitig immer wieder neu aufbauen, solange beide liefen. Der Liefer-Stamp hat sich sehr wohl bewegt, weil sich dieser Aufbau tatsächlich geändert hat; auf einer Datenbank, die schon beim alten Stamp steht, besteht der erneute Lauf aus einer Handvoll `IF NOT EXISTS`-No-ops plus der einen reinen Metadaten-Spalte.",
        "Unterm Strich: Das Deployment dieses Branches hat genau eine Schemaänderung ausgeführt. Nichts anderes hat die Datenbank berührt, bis ein Operator bewusst eine Migration ausführte.",
      ],
    },
    {
      "heading": "Wo die Grenze jetzt verläuft",
      "body": [
        "Das ist eine Regel für große, stark genutzte Tabellen, kein Verbot des Wortes `INDEX` im Startcode. Spätere additive Schritte legen sehr wohl Indexe beim Cold Start an, auf kleinen Konfigurationstabellen wie Router-Modellen und Seriennummernregeln, wo der Aufbau sofort erledigt ist. Der Release-Plan für diese Schritte listet jedes Statement auf, das ein erster Cold Start gegen Production ausführt, und welche bestehenden Zeilen es gegebenenfalls schreibt.",
        {
          "items": [
            "Bauen Sie nie einen Index auf einer großen Live-Tabelle aus dem Anwendungsstart heraus. Legen Sie ihn in eine Migration mit `CONCURRENTLY`.",
            "Führen Sie nebenläufige Index-Builds über eine direkte Verbindung aus, außerhalb jedes Transaktionsblocks.",
            "Ein reines Metadaten-`ADD COLUMN` mit konstantem Default kann gefahrlos mit dem Code ausgeliefert werden.",
            "Schreiben Sie einen Constraint, den die Daten verletzen könnten, als Prüfabfrage plus auskommentiertes Statement, nicht als blindes `ALTER`.",
          ],
        },
        "Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
