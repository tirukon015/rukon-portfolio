// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Referenzdaten, die niemand ändern kann: Postgres-Trigger, Hash-Pinning und Append-only-Historie",
  "description": "Schutz der Beispiele, an denen ein KI-System gemessen wird: ein Trigger gegen UPDATE und DELETE, per Test geprüfte SHA-256-Hashes, Append-only-Historie und ihre Grenzen.",
  "tags": [
    "PostgreSQL",
    "Trigger",
    "Datenintegrität",
    "Append-only",
    "Vitest",
    "PGlite",
  ],
  "seoTitle": "Unveränderliche Zeilen in Postgres mit Triggern",
  "sections": [
    {
      "heading": "Warum sich manche Zeilen nie ändern dürfen",
      "body": [
        "Dieser Artikel richtet sich an alle, deren System sich an einem festen Satz von Datensätzen misst: einem Testorakel, einem Referenzsatz, einer Preisliste, auf deren Grundlage ein Vertrag unterschrieben wurde. Wenn diese Datensätze bearbeitet werden können, wird jede Messung, die sich auf sie stützt, unüberprüfbar.",
        "In [RPOMS AI](/work/rpoms-ai) ist der Fixpunkt ein Satz aus dreizehn Referenzfotos, jedes mit dem eigenen Urteil des Kunden. Sie bilden die gesamte schriftliche Grundlage der Abnahmekriterien, und jedes Modell wird an ihnen [qualifiziert](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide). Könnte irgendetwas stillschweigend ein einziges Urteil ändern, ließe sich ein Modell besser aussehen lassen, ohne dass sich das Modell selbst ändert. Deshalb sind sie in Schichten geschützt, und jede Schicht deckt eine andere Fehlerart ab.",
      ],
    },
    {
      "heading": "Schicht eins: ein Trigger, der UPDATE und DELETE verweigert",
      "body": [
        "Die Referenzen liegen in einer Tabelle mit einem `protected`-Flag. Ein Trigger auf Zeilenebene verweigert jedes Update oder Delete einer geschützten Zeile:",
        {
          "caption": "Aus db/migrations/003_surface_checker.sql.",
        },
        "Die Prüfung liest `OLD.protected`, nicht `NEW`. Das schließt das naheliegende Schlupfloch: Man kann eine Zeile nicht erst auf `protected = false` setzen und dann bearbeiten, denn das erste Update ist selbst schon ein Update einer geschützten Zeile. Ungeschützte Zeilen, also Entwürfe für einen möglichen künftigen Referenzsatz, bleiben bearbeitbar. Der Seed-Insert verwendet `ON CONFLICT (item) DO NOTHING`, sodass ein erneutes Ausführen der Migration nie etwas überschreibt.",
        "Dasselbe Muster schützt in seiner einfachsten Form zwei weitere Tabellen. Dataset-Snapshots, also eingefrorene Listen verifizierter Beispiele für die Evaluation, und die Änderungshistorie des Wissens haben beide Trigger, die bei jedem Update oder Delete ohne jede Bedingung einen Fehler auslösen. Für diese Tabellen ist Append-only die ganze Regel.",
      ],
    },
    {
      "heading": "Schicht zwei: im Code festgelegte Hashes, geprüft gegen die Dateien",
      "body": [
        "Ein Datenbank-Trigger schützt die Zeilen, aber die Bilder selbst liegen im Repository. Der SHA-256 jedes Originals ist in `gold-reference.ts` festgelegt, und die Testsuite liest jede Bilddatei von der Festplatte und berechnet ihren Hash. Der Kommentar im Test erklärt, warum: Ein Referenzsatz, der sich unbemerkt austauschen lässt, ist kein Referenzsatz, und ein Kommentar mit dem Wort \"immutable\" schützt gar nichts.",
        "Die Tests prüfen auch die Struktur rund um die Bilder: genau dreizehn Beispiele, lückenlos von 1 bis 13 nummeriert, drei angenommen und zehn abgelehnt, und jede Zeile der Quelltabelle genau einmal zugeordnet. Eine doppelte Zeile ist die Art, wie sich ein Extraktionsfehler versteckt. Die References-Seite für Administratoren prüft die Hashes bei jedem Laden live nach, sodass eine geänderte Datei im laufenden System sichtbar wird und nicht nur in der CI.",
        "In die Originale sind Anmerkungen direkt in die Pixel eingezeichnet, deshalb verwendet die Evaluation abgeleitete Kopien, in denen die Anmerkungen übermalt sind. Auch diese Kopien sind per Hash festgelegt. Die Ableitung ist ein Skript, das sich erneut ausführen lässt, aber seine Ausgabe muss den festgelegten Hashes entsprechen. Niemand kann stillschweigend \"etwas bessere\" Evaluationsbilder neu erzeugen.",
      ],
    },
    {
      "heading": "Schicht drei: kein Codepfad schreibt das Urteil",
      "body": [
        "Der stärkste Schutz ist eine Abwesenheit. Das erwartete Urteil ist die Antwort des Kunden, und es gibt bewusst nirgendwo in der Codebasis eine Funktion, die es schreibt. Keine KI-Vorhersage, keine Aktion eines Prüfers und keine Änderung am Regelwerk kann es verändern. Prüfergebnisse landen in einer separaten Append-only-Prüfhistorie, und auch das eigene Ergebnis der KI zu einer Prüfung wird nie überschrieben.",
        "Dieselbe Denkweise galt, als es zwei Quelldokumente gab: die ursprüngliche Arbeitsmappe und einen HTML-Export davon. Beide sind erfasst, mit einem expliziten Abgleich. Alle dreizehn Urteile stimmten überein, und die Notizen stimmten überein, sobald Leerzeichen normalisiert waren. Die Konfliktliste ist leer, weil beide übereinstimmen, nicht weil niemand nachgesehen hat. Sie existiert, damit eine künftige Abweichung dem Kunden zur Entscheidung vorgelegt wird. Nichts im Code bestimmt einen Gewinner.",
      ],
    },
    {
      "heading": "Trigger gegen eine echte Postgres-Engine testen",
      "body": [
        "Trigger sind leicht auf subtile Weise falsch und unsichtbar, wenn sie fehlen, deshalb werden sie gegen eine echte PostgreSQL-Engine getestet: PGlite, nach WebAssembly kompiliertes Postgres, das innerhalb von Vitest läuft. Die Datenbanktests legen die Referenzen an und prüfen dann, dass ein UPDATE, das ein Urteil ändert, und ein DELETE beide mit der Meldung \"protected\" fehlschlagen. Außerdem prüfen sie, dass Update oder Delete eines Dataset-Snapshots mit \"immutable\" fehlschlägt und dass die Wissenshistorie append-only ist. Der allgemeine Aufbau steht in [Postgres in Vitest mit PGlite testen](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
        "Migrationen werden bei der ersten Datenbanknutzung automatisch angewendet. Sie werden in einer Tabelle `schema_migrations` erfasst und mit `pg_advisory_xact_lock` serialisiert, sodass zwei gleichzeitig startende Instanzen nicht beide dieselbe Datei anwenden können. Dieses Problem behandelt [Schema-Setup beim Kaltstart ohne Race Condition](/blog/schema-setup-on-cold-start-without-a-race).",
      ],
    },
    {
      "heading": "Wogegen das nicht schützt",
      "body": [
        "Das sind Schutzmaßnahmen gegen Anwendungsfehler und unachtsame Änderungen, nicht gegen einen entschlossenen Datenbankeigentümer. Die Anwendung verbindet sich als Tabelleneigentümer, und ein Eigentümer kann einen Trigger löschen. In PostgreSQL feuern Trigger auf Zeilenebene außerdem nicht bei `TRUNCATE`, und die Migrationen fügen dafür keinen eigenen Schutz hinzu. Dort sind die Hash-Tests die letzte Absicherung: Eine geänderte oder fehlende Referenz lässt die Suite fehlschlagen und erscheint auf der References-Seite. Aber sie erkennen Manipulation. Sie verhindern sie nicht.",
        "Für ein kleines internes System ist dieser Kompromiss vertretbar. Das Ziel war, dass die Zahlen, an denen ein Modell gemessen wird, nicht unbemerkt abdriften können. Es ging nicht um Manipulationssicherheit gegenüber den Menschen, die die Datenbank betreiben. RPOMS AI ist deployt, aber kein Modell ist in Produktion aktiv, und es wurde noch nicht auf echte Fotos von der Linie angewendet. Diese Schutzmaßnahmen sichern die Evaluationsgrundlage, also den Teil, der heute in Gebrauch ist.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
