// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Arbeit einmal zählen: Ausgabe nach Menge, Rücknahme pro Seriennummer",
  "description": "Ausgabe nach Menge, Rückgabe pro Seriennummer, Punkte nur auf einer Seite und ein PostgreSQL-Trigger mit Zeilensperre gegen Überrückgaben bei gleichzeitigen Scans.",
  "tags": [
    "PostgreSQL",
    "Datenmodellierung",
    "Trigger",
    "Nebenläufigkeit",
    "Betriebssoftware",
    "Refurbishment",
  ],
  "seoTitle": "Arbeit einmal zählen: Menge raus, Seriennummern zurück",
  "sections": [
    {
      "heading": "Wie sieht der Ablauf in der Halle aus?",
      "body": [
        "An einer Linie für Reinigung und Retest von Routern gibt eine Schichtleitung Router-Chargen an Mitarbeitende aus, diese reinigen sie, und die Schichtleitung nimmt jeden einzelnen mit seiner endgültigen Kategorie zurück. Das [System Router Retest & Distribution](/work/router-retest-distribution) erfasst beide Richtungen, und aus diesen Datensätzen entstehen zwei Tagesberichte: die Reinigungsleistung pro Person (Punkte gegenüber einem Ziel) und die Sortierung (wie viele Router abgeschlossen, geliefert und noch verfügbar sind).",
        "Die erste Version scannte jede Seriennummer sowohl bei der Ausgabe als auch bei der Rückgabe. Der Ablauf wurde dann so umgestaltet, dass die Ausgabe nur eine Menge pro Reinigungsstufe erfasst und das Scannen der Seriennummern erst bei der Rückgabe beginnt.",
      ],
    },
    {
      "heading": "Warum nach Menge ausgeben, aber pro Seriennummer zurücknehmen?",
      "body": [
        "Bei der Ausgabe zählt, wie viele Router welcher Reinigungsstufe eine Person genommen hat; welche einzelnen Geräte es waren, ändert weder die Arbeit noch die Punkte. Bei der Rückgabe zählt die Identität: Jeder Router muss genau einmal registriert, einem Modell zugeordnet, geprüft, kategorisiert und später verpackt und geliefert werden.",
        "Die beiden Richtungen sind daher unterschiedliche Datensätze:",
        {
          "head": [
            "Datensatz",
            "Granularität",
            "Trägt Punkte?",
            "Kerndaten",
          ],
          "rows": [
            [
              "Ausgabe",
              "Eine Zeile pro Mitarbeiter, Stufe und Übermittlung",
              "Ja, bei der Erstellung festgeschrieben",
              "Mitarbeiter, Reinigungsstufe, Menge, Punkte pro Router, Gesamtpunkte, Arbeitsdatum",
            ],
            [
              "Rücknahme",
              "Eine Zeile pro zurückgegebener Seriennummer",
              "Nein, bewusst",
              "Router, erledigt von, geprüft von, endgültige Kategorie, Datumsangaben",
            ],
          ],
          "caption": "Ausgegebene und zurückgegebene Arbeit werden getrennt modelliert.",
        },
        "Eine Schichtleitung kann für dieselbe Person in einer einzigen Übermittlung fünf Router einer Stufe und drei einer anderen eintragen; gespeichert wird eine Zeile pro Stufe, alle Zeilen zusammen, und die Punkte werden sofort gezählt.",
      ],
    },
    {
      "heading": "Wie verhindert das, dass Punkte doppelt gezählt werden?",
      "body": [
        "Die Rücknahmetabelle hat keine Punktespalte. Die Reinigungsleistung wird nur aus Ausgaben berechnet und die Sortierung nur aus Rücknahmen, sodass kein Bericht die Punkte desselben Routers doppelt addieren kann, egal wie die beiden Tabellen später verknüpft werden. Das ist eine strukturelle Garantie und keine Regel im Anwendungscode, die eine künftige Abfrage vergessen könnte.",
        "Die Punkte selbst sind auf dieselbe Weise geschützt. Die Datenbank erzwingt `total_points = quantity × points_per_router` mit einem Check-Constraint, und ein Update-Trigger lehnt jede Änderung an Mitarbeiter, Stufe, Menge, Punkten oder Arbeitsdatum einer Ausgabe ab. Ein falscher Eintrag wird mit Begründung storniert und neu erfasst; die stornierte Zeile bleibt bestehen, zählt nicht mehr, und das Audit-Log hält fest, wer es getan hat.",
      ],
    },
    {
      "heading": "Woher weiß das System, wie viele Router jemand noch hat?",
      "body": [
        "Offene Arbeit wird abgeleitet, nie gespeichert: die an eine Person ausgegebenen Mengen (nur aktive Zeilen) minus die von ihr erledigten Rücknahmen. Eine kleine SQL-Funktion berechnet das, und Zeilen aus dem früheren scanbasierten Ablauf fließen in dieselbe Formel ein, sodass auch die Historie aus der Zeit vor der Umgestaltung aufgeht.",
        {
          "caption": "Offen = ausgegeben − zurückgegeben (vereinfacht: die Produktionsfunktion zählt auch Altzeilen).",
        },
        "Eine gespeicherte Saldospalte wäre schneller zu lesen, kann aber von den Zeilen abweichen, die sie zusammenfasst. Bei einer Handvoll Schichtleitungen und partiellen Indizes auf den aktiven Zeilen ist die abgeleitete Zählung günstig, und sie kann den Datensätzen nicht widersprechen. Dieselbe Überlegung steckt hinter dem [aus einem Ledger abgeleiteten Bestand](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) in RPOMS.",
      ],
    },
    {
      "heading": "Was verhindert, dass zwei Scans mehr zurückgeben als ausgegeben wurde?",
      "body": [
        "Eine Rücknahme wird abgelehnt, wenn der erledigende Mitarbeiter nichts mehr offen hat. Diese Prüfung im Anwendungscode hat eine Race Condition: Zwei Schichtleitungen, die im selben Moment den letzten Router derselben Person scannen, können beide „einer offen“ lesen und beide einfügen. Die Prüfung liegt deshalb in einem `before insert`-Trigger auf der Rücknahmetabelle, und er sperrt zuerst die Zeile des Mitarbeiters:",
        {
          "caption": "Gleichzeitige Rückgaben für dieselbe Person werden durch die Zeilensperre serialisiert.",
        },
        "Die zweite Transaktion wartet auf die Sperre, zählt nach dem Commit der ersten erneut und wird abgelehnt. Derselbe Trigger lehnt einen ausgesonderten Router und einen bereits im Bestand befindlichen Router ab; so wird ein doppelter Scan auch dann erkannt, wenn die Duplikatprüfung des Browsers umgangen wird. Jeder Scan trägt außerdem einen Idempotenzschlüssel mit Unique-Constraint, sodass eine Netzwerkwiederholung desselben Scans keine zweite Rücknahme erzeugen kann.",
      ],
    },
    {
      "heading": "Was ist mit den Daten aus dem alten Ablauf?",
      "body": [
        "Die Umgestaltung hat Tabellen und Spalten hinzugefügt, aber nichts entfernt. Zeilen aus dem scanbasierten Ablauf bleiben als schreibgeschützte Historie: Ihre Punkte zählen weiterhin an ihren ursprünglichen Daten, und ihre abgeschlossenen Router können weiterhin geliefert werden. Wird ein Router, der in einer alten Zuweisung noch offen ist, im neuen Ablauf zurückgenommen, wird die alte Zuweisung geschlossen und mit der neuen Rücknahme verknüpft, sodass der Router einmal gezählt wird.",
        "Löschungen sind auf jeder Tabelle per Trigger blockiert, und Append-only-Tabellen blockieren auch Updates. Die Testsuite wendet die Migrationen der Umgestaltung auf bestehende Daten an; so konnte sich der Kernablauf ändern, ohne einen historischen Datensatz umzuschreiben.",
      ],
    },
    {
      "heading": "Wann lohnt es sich, diese Aufteilung zu übernehmen?",
      "body": [
        {
          "items": [
            "Wenn die Identität eines Gegenstands auf einer Seite einer Übergabe keine Rolle spielt, auf der anderen aber schon: Erfassen Sie jede Seite in der Granularität, die sie tatsächlich hat.",
            "Wenn ein Wert wie Punkte oder Geld zu einem Ereignis gehört, legen Sie ihn nur in die Tabelle dieses Ereignisses, damit ein späterer Join ihn nicht verdoppeln kann.",
            "Wenn eine Invariante mehrere Zeilen umfasst (offene Arbeit darf nicht negativ werden), erzwingen Sie sie in der Datenbank mit einer Sperre auf der Zeile, die die gemeinsame Ressource darstellt, nicht im Anwendungscode, der erst liest und dann schreibt.",
          ],
        },
        "Mehr über das System, seine Scan-Stationen und seine Berichte steht auf der [Projektseite](/work/router-retest-distribution).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt Router Retest & Distribution",
    },
  ],
};
