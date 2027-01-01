// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Schema-Setup beim Cold Start: eine Anweisung, ein Gewinner und ein Building-Sentinel",
  "description": "Serverless-Instanzen, die Tabellen bei der ersten Nutzung anlegen, konkurrieren und halten exklusive Sperren. Wie RPOMS den Schema-Aufbau mit einer SQL-Anweisung beansprucht, und der Bug der ersten Version.",
  "tags": [
    "PostgreSQL",
    "Serverless",
    "Schema-Migrationen",
    "Vercel",
    "Nebenläufigkeit",
    "Supabase",
  ],
  "seoTitle": "Schema-Setup nur einmal über Serverless-Instanzen hinweg",
  "sections": [
    {
      "heading": "Warum Cold Starts die Site hängen ließen",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, legt seine PostgreSQL-Tabellen bei der ersten Nutzung an statt über einen separaten Migrationsschritt. Die Abwägungen dieser Entscheidung stehen in [Ein Storage-Interface, drei Backends](/blog/one-storage-interface-three-backends). In diesem Artikel geht es um eine Folge, die jede Serverless-App trifft, die dasselbe tut.",
        "Ursprünglich führte jeder Cold Start das gesamte Setup erneut aus: rund fünfundvierzig Anweisungen, jede ein Roundtrip, mehrere davon `ALTER TABLE`, das eine exklusive Sperre nimmt. Zwei Besucher, die auf eine untätige Site treffen, starten zwei Instanzen, beide führen dieselben sperrenden Anweisungen aus, und sie warten aufeinander. Eine Seite in zwei Tabs zu öffnen war langsamer als in einem. Wenn Sie beim Start auf Vercel oder einer anderen Plattform, die Instanzen skaliert, `CREATE TABLE IF NOT EXISTS` und Verwandtes ausführen, ist das für Sie.",
      ],
    },
    {
      "heading": "Ein Stempel pro Store",
      "body": [
        "Der erste Fix bestand darin, sich zu merken, was bereits gebaut war. Eine kleine Tabelle, `rpoms_schema`, hält pro Store eine Zeile mit einem Stempel. Erhöhen Sie den Stempel, wann immer sich die Setup-Anweisungen ändern (und nehmen Sie einen Fingerabdruck etwaiger Seed-Daten auf, damit eine Datenänderung bemerkt wird, ohne dass jemand daran denken muss, eine Zahl hochzusetzen). Ein Cold Start gegen eine Datenbank, die bereits auf dem aktuellen Stempel steht, ist dann ein einziges `SELECT`, und die sperrende Arbeit fällt nur an, wenn sich das Schema wirklich geändert hat.",
        "Das reichte nicht. Ändert sich ein Stempel, entscheidet jede Instanz, die einen Cold Start hat, bevor die erste fertig ist, dass das Setup veraltet ist, und führt es ebenfalls aus. Die zweite wartet auf die Sperren der ersten, die dritte auf die der zweiten.",
      ],
    },
    {
      "heading": "Den Aufbau mit einer Anweisung beanspruchen",
      "body": [
        "Also wird zuerst das Recht zum Aufbau beansprucht, in einer Anweisung, die nur ein Aufrufer gewinnen kann. Der Marker wird nur verschoben, wenn er nicht bereits aktuell ist, und nur der Aufrufer, dessen Anweisung eine Zeile zurückgibt, macht die Arbeit:",
        {
          "caption": "Aus dem Schema-Marker von RPOMS. $building ist der Stempel plus das Suffix \" :building\".",
        },
        "Warum kein Advisory Lock, die Lehrbuchantwort? Die Produktion verbindet sich über einen Transaction-Mode-Pooler. Alles, was über mehrere Anweisungen gehalten wird, ein Advisory Lock oder eine Session-Variable, kann auf einer anderen Backend-Verbindung landen und stillschweigend gar nicht greifen. Eine einzelne Anweisung ist atomar, egal auf welcher Verbindung sie läuft.",
      ],
    },
    {
      "heading": "Der Bug: Der Anspruch meldete \"gebaut\", bevor es so war",
      "body": [
        "Die erste Version des Anspruchs setzte den Marker direkt auf den neuen Stempel und führte dann den Aufbau aus. Jede andere Instanz fragt, ob der Marker dem aktuellen Stempel entspricht, also wurde allen anderen ab dem Moment des Anspruchs gesagt, das Schema sei bereit, während die `ALTER`s des Gewinners noch liefen. Die Warteschleife, die sie zurückhalten sollte, konnte nie greifen, weil ihre erste Prüfung bestanden wurde. Bei einem Deployment, das einen Stempel erhöhte, fragte jede Instanz außer einer Spalten ab, die es noch nicht gab.",
        "Ein Code-Audit im September 2026 führte das als DB-05, und der Fix brauchte weder eine neue Spalte noch eine zusätzliche Anweisung. Der Anspruch schreibt einen Sentinel, den Stempel plus \" :building\", der bewusst nicht der Stempel ist. Alle anderen sehen weiterhin \"nicht aktuell\", bis der Gewinner fertig ist und den echten Wert schreibt:",
        {
          "steps": [
            "Marker aktuell? Zurückkehren",
            "Anspruch versuchen: Marker wird zu \"stamp :building\"",
            "Gewonnen: Aufbau ausführen, dann den echten Stempel schreiben",
            "Aufbau hat geworfen: Marker zurücksetzen, erneut werfen",
            "Verloren: alle 150 ms abfragen, bis zu 20-mal, dann weitermachen",
          ],
        },
      ],
    },
    {
      "heading": "Einen mitten im Aufbau beendeten Prozess überstehen",
      "body": [
        "Der Fehlerpfad setzt den Marker zurück, damit der nächste Cold Start es erneut versucht. Ein Prozess, der hart beendet wird, etwa eine Funktion, die mitten im Aufbau eingefroren und zurückgeholt wird, erreicht diesen Pfad aber nie. Er würde den Sentinel hinterlassen, ohne dass ihn jemand beanspruchen könnte. Dafür gibt es die Altersbedingung im Anspruch: Nach zwei Minuten gilt ein Building-Anspruch als aufgegeben und kann übernommen werden. Zwei Minuten sind weit länger als ein Aufbau mit rund fünfundvierzig Anweisungen und kurz genug, dass sich ein Deployment ohne Eingriff erholt.",
        "Die Verlierer warten, aber nicht ewig. Kurz zu warten ist richtig, weil eine Spalte, die der Aufbau hinzufügt, genau die sein kann, die ihre Abfrage gleich verwendet. Unbegrenzt zu warten ist falsch, weil ein fehlgeschlagener Aufbau dann jede Seite mit sich reißen würde. Sie fragen also etwa drei Sekunden lang ab und machen dann weiter.",
      ],
    },
    {
      "heading": "Die Regel, die daraus bleibt",
      "body": [
        "Stempel machen noch etwas sichtbar: Zwei Codeversionen mit unterschiedlichen Stempeln, die auf eine Datenbank zeigen, bauen immer wieder übereinander. RPOMS hatte einmal Produktion, einen Preview-Alias und einen separaten Ecommerce-Build alle auf derselben Datenbank, und eine Stempelerhöhung auf einem Branch änderte beim ersten Request das Schema der Produktion. Daraus gingen zwei Änderungen hervor. Indizes werden überhaupt nicht mehr von der Anwendung angelegt, weil ein einfaches `CREATE INDEX` beim Cold Start dasselbe Sperrproblem in größerem Maßstab ist, und Previews wird die Produktionsdatenbank verweigert.",
        {
          "items": [
            "Halten Sie pro Store fest, was gebaut wurde, und lassen Sie einen Cold Start gegen eine aktuelle Datenbank nur einen Lesezugriff kosten.",
            "Beanspruchen Sie den Aufbau in einer einzigen bedingten Anweisung; vermeiden Sie sessionbezogene Sperren hinter einem Transaction Pooler.",
            "Schreiben Sie einen Building-Sentinel, nicht den endgültigen Stempel, bis der Aufbau zurückkehrt.",
            "Lassen Sie einen aufgegebenen Anspruch ablaufen, und lassen Sie Wartende aufgeben, statt zu hängen.",
            "Lassen Sie nie zwei Branches mit unterschiedlichen Stempeln gegen eine Datenbank laufen.",
          ],
        },
        "Das System ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
