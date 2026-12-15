// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Nach der indizierten Spalte sortieren: 160 ms auf unter 1 ms bei 250,000 Routern",
  "description": "Die Registry von RPOMS sortierte nach einer Textkopie des Zeitstempels, der Index wurde nie genutzt. Auf einer 250,000-Zeilen-Kopie: ein ORDER BY als Fix, plus ein Lese-Deadline.",
  "tags": [
    "PostgreSQL",
    "Indizes",
    "Abfrage-Performance",
    "EXPLAIN",
    "Paginierung",
    "Next.js",
  ],
  "seoTitle": "Sortieren per Index: 160 ms auf unter 1 ms bei 250,000 Zeilen",
  "sections": [
    {
      "heading": "Eine Registry, gebaut für 2,928 Zeilen, geplant für 250,000",
      "body": [
        "Die Registry in [RPOMS](/work/rpoms) listet jeden angenommenen Router mit Modell, Karton und Daten. Die Produktion enthält 2,928 Router in der Live-Tabelle und 8,332 in einem historischen Archiv; das Archiv des Programms mit KAON- und Huawei-Geräten umfasst 250,000, und das Import-Tooling dafür wurde Mitte Oktober auf einer isolierten Kopie gebaut und im direkten Vergleich gemessen. Bevor dieser Import überhaupt laufen konnte, musste feststehen, dass die Seite, die das Ergebnis listen würde, skaliert, und zwei Vorfälle in derselben Woche sagten, dass sie es nicht tat.",
        "Am 12. Oktober lief die Registry-Seite hinter langsamen Konfigurations-Badges in einen Timeout, und am 18. Oktober überschritten ihre Lesevorgänge für Liste, Summen und Namen erneut die Zeit. Beides wurde behoben, indem die Lesevorgänge unter die Acht-Sekunden-Deadline der Seite begrenzt wurden, sodass die Seite meldet, dass ein Teil nicht geladen werden konnte, statt zu hängen. Das ist das richtige Verhalten für eine langsame Abfrage, aber es ist keine schnelle Abfrage.",
      ],
    },
    {
      "heading": "Die Sortierung, die den Index wegwarf",
      "body": [
        "Die Listenabfrage wählte den Erstellungszeitstempel des Routers zweimal aus: einmal als Spalte und einmal als Text für die Anzeige formatiert. Das ORDER BY nutzte den Text-Alias. PostgreSQL kann ein ORDER BY über einen berechneten Textwert nicht aus einem B-Tree-Index auf dem zugrunde liegenden Zeitstempel bedienen, also las der Planer die passenden Zeilen, formatierte sie und sortierte das Ergebnis im Speicher, bevor er die erste Seite nahm. Bei 2,928 Zeilen kostet das wenig. Bei 250,000 Zeilen auf einer isolierten Kopie kostete es 160 bis 200 ms für die erste Seite, jedes Mal.",
        "Der Fix ist eine Klausel: nach der created_at-Spalte der Tabelle sortieren, die idx_routers_created bereits abdeckt. Der Planer durchläuft jetzt den Index in Reihenfolge und hört nach der Seitengröße auf, weshalb die Abfrage der ersten Seite auf derselben 250,000-Zeilen-Kopie unter eine Millisekunde fällt. Die Zeilen kommen in derselben Reihenfolge wie vorher zurück; eine Sortierung nach dem formatierten Text und eine nach dem Zeitstempel stimmen bei einem ISO-förmigen Format überein, und die Tests prüfen das.",
        {
          "steps": [
            "Vorher: SELECT created_at, to_char(created_at) AS created_text ... ORDER BY created_text",
            "Planer: Index für die Sortierung unbrauchbar; sequenzielles Lesen, Sortierung im Speicher, dann LIMIT",
            "Stattdessen ORDER BY created_at",
            "Planer: Index-Scan in Reihenfolge, stoppt bei LIMIT",
            "Aus 160 bis 200 ms werden unter 1 ms bei 250,000 Zeilen auf einer isolierten Kopie",
          ],
          "caption": "Die Änderung liegt im ORDER BY, nicht im Index.",
        },
      ],
    },
    {
      "heading": "Auf einer Kopie messen, nicht in der Produktion",
      "body": [
        "Nichts davon wurde gegen die Produktion gemessen. Die Zahlen für 250,000 Zeilen stammen von einer isolierten Kopie, die für den Benchmark des historischen Imports gebaut wurde, wo zwei Designs, eine geteilte Tabelle mit Zugehörigkeitsfilter und eine separate Datenbank, mit denselben Abfragen direkt verglichen wurden. Derselbe Aufbau lieferte die Registry-Zeiten vor und nach der ORDER-BY-Änderung, und das macht die beiden Zahlen vergleichbar.",
        "Die Lese-Deadline bleibt. Ein begrenzter Lesevorgang, der meldet, welcher Teil nicht geladen wurde, ist die richtige Antwort auf die Frage, was passiert, wenn eine unerwartete Abfrage langsam ist, und der Index-Fix ist die Antwort auf eine andere Frage, nämlich warum eine erwartete Abfrage langsam war. Das Release mit dem Fix sorgte außerdem dafür, dass die Anwendung es ablehnt, in der Produktion Schemata anzulegen oder zu ändern, sodass der Index, der die Seite bedient, absichtlich von einer Migrationsdatei angelegt wurde und nicht von der Anwendung bei einem Kaltstart.",
        {
          "items": [
            "Nach der Spalte sortieren, die der Index abdeckt; ein daraus berechneter Alias ist für den Planer ein anderer Ausdruck.",
            "Auf einer Kopie mit der Ziel-Zeilenzahl messen, nicht mit der aktuellen.",
            "Die Deadline behalten: eine schnelle Abfrage und ein ehrlicher Timeout sind getrennte Garantien.",
          ],
        },
      ],
    },
  ],
};
