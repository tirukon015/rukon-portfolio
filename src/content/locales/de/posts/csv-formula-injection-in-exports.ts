// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "CSV-Formelinjektion in Exporten: die Lösung mit einem Apostroph",
  "description": "Ein als =HYPERLINK(...) eingegebener Name wird beim Öffnen eines CSV-Exports in Excel ausgeführt. Der kleine Zellschutz von RPOMS für Client und Server und seine Grenzen.",
  "tags": [
    "CSV",
    "Sicherheit",
    "Excel",
    "Formelinjektion",
    "TypeScript",
  ],
  "seoTitle": "CSV-Formelinjektion in Exporten verhindern",
  "sections": [
    {
      "heading": "Ein Export ist eine Datei, die jemand doppelklickt",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe, exportiert das Router-Register als CSV: Seriennummern, Modelle, die Namen der Personen, die jeden Router angenommen haben, Datumsangaben und Kartons. Diese Werte werden in der Halle von Hand eingegeben oder aus den Tabellen anderer Leute importiert, wie in [Gestufter CSV-Import](/blog/staged-csv-import-for-operational-data) beschrieben. Und der Export wird in Excel geöffnet.",
        "Eine Tabellenkalkulation behandelt eine Zelle, die mit `=`, `+`, `-` oder `@` beginnt, als Formel. Ein als `=HYPERLINK(...)` eingegebener Personenname oder eine irgendwoher eingefügte Seriennummer mit führendem `=` wird also ausgeführt, sobald jemand den Export öffnet. Das ist CSV- oder Formelinjektion, und ein Audit zur Launch-Bereitschaft im September 2026 hat sie bei diesen Exporten gemeldet (F-27). Die in der Datenbank gespeicherten Daten sind in Ordnung; die Gefahr liegt ausschließlich darin, wie sie ausgeschrieben werden.",
      ],
    },
    {
      "heading": "Der Schutz",
      "body": [
        {
          "caption": "Aus dem RPOMS-Quellcode, vollständig.",
        },
        "Jede Zelle wird in Anführungszeichen gesetzt, innere Anführungszeichen werden verdoppelt; das deckt Kommas und Zeilenumbrüche in einem Wert ab. Eine Zelle, die mit einem Formelzeichen beginnt, bekommt einen vorangestellten Apostroph, der der Tabellenkalkulation sagt, die Zelle als den Text zu lesen, der sie ist. Der Apostroph ist in der Zelle unsichtbar und fällt weg, wenn die Datei wieder eingelesen wird.",
        "Tabulator und Wagenrücklauf stehen ebenfalls auf der Liste. Ein Wert, der mit einem davon beginnt, kann eine Formel hinter scheinbarem führendem Leerraum einschmuggeln.",
      ],
    },
    {
      "heading": "Was er bewusst in Ruhe lässt",
      "body": [
        "Die naive Variante, alles mit `-` am Anfang zu präfixen, beschädigt Daten: `-5` ist ein Wert, keine Formel, und ein Präfix macht aus einer Zahl Text, der sich nicht mehr summieren lässt. Eine reine Zahl, optional negativ und optional mit Dezimalstellen, behält daher ihr Vorzeichen und bleibt unverändert. Tests halten beide Richtungen fest, zum Beispiel:",
        {
          "head": [
            "Eingabe",
            "Geschrieben als",
            "Warum",
          ],
          "rows": [
            [
              "`=HYPERLINK(\"x\")`",
              "`\"'=HYPERLINK(\"\"x\"\")\"`",
              "Formel entschärft, Anführungszeichen verdoppelt",
            ],
            [
              "`@SUM(A1)`",
              "mit `'` präfixiert",
              "Formelzeichen",
            ],
            [
              "`-5`",
              "`\"-5\"`",
              "eine Zahl mit Vorzeichen bleibt eine Zahl",
            ],
            [
              "eine Seriennummer, ein Datum, ein Name",
              "in Anführungszeichen, sonst unverändert",
              "gewöhnliche Werte werden nicht angetastet",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Ein Schutz für Client und Server",
      "body": [
        "RPOMS kann das Register auf zwei Wegen exportieren: über einen Button, der die CSV im Browser aus dem Bildschirminhalt baut, und über eine Server-Route, die die Datei als Download liefert. Der Schutz hat keinen reinen Server-Import, also nutzen beide dieselbe Funktion. Zwei Implementierungen einer Escaping-Regel werden irgendwann voneinander abweichen, und die falsche wird die sein, die niemand getestet hat.",
        "Im selben Audit-Durchgang wurde auch das druckbare Kartonetikett so angepasst, dass es escapt, was es druckt, aus demselben Grund in einem anderen Format: Der Wert stammt von einem Menschen, und die Ausgabe wird von etwas anderem interpretiert.",
        {
          "items": [
            "Jede CSV-Zelle in Anführungszeichen setzen und innere Anführungszeichen verdoppeln.",
            "Zellen, die mit `=`, `+`, `-`, `@`, Tabulator oder Wagenrücklauf beginnen, einen Apostroph voranstellen.",
            "Reine Zahlen ausnehmen, damit negative Werte numerisch bleiben.",
            "Eine Funktion für jeden Exportpfad verwenden und testen, was sie ändert und was sie in Ruhe lässt.",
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
    {
      "label": "Fallstudie zu LinkNest",
    },
  ],
};
