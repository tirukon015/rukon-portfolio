// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Liefermodul entwerfen: Kartons scannen, nie Seriennummern tippen",
  "description": "Das Liefermodul von RPOMS: gescannte Kartons statt getippter Seriennummern, eine Ladung, die zur Menge passen muss, und ein Snapshot dessen, was hinausging.",
  "tags": [
    "Lager",
    "Lieferung",
    "Datenintegrität",
    "Transaktionen",
    "Betrieb",
  ],
  "seoTitle": "Ein Liefermodul mit Karton-Scans und Snapshots entwerfen",
  "sections": [
    {
      "heading": "Das Problem: Was genau hat das Gebäude verlassen?",
      "body": [
        "Bei der Lieferung trifft ein Betriebsmanagementsystem auf den Kunden. Sobald ein Lkw abgefahren ist, muss die Frage „Welche Router waren in dieser Lieferung?“ genau eine Antwort haben, und die muss zu den Papieren passen, die der Kunde unterschrieben hat. In einer Tabelle wird diese Antwort von Hand eingetippt, nach Augenmaß gezählt und später spurlos bearbeitet.",
        "RPOMS ist das Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe. Dieser Artikel beschreibt, wie sein Liefermodul so entworfen ist, dass der Datensatz einer Lieferung gezählt und nicht nur beabsichtigt ist und sich hinterher nicht unbemerkt ändern kann. Er richtet sich an alle, die Versand- oder Lieferprüfungen für physische Waren mit Seriennummern entwerfen.",
      ],
    },
    {
      "heading": "Kartons scannen; die Seriennummern kommen aus dem Register",
      "body": [
        "Router werden vor der Lieferung in nummerierte Kartons verpackt, und der Inhalt jedes Kartons steht durch den Scan beim Verpacken bereits im Seriennummernregister. Eine Lieferung wird daher durch das Scannen von Kartonnummern zusammengestellt, nie von Router-Seriennummern. Die Seriennummern in jedem Karton kommen aus dem Register und werden nie eingetippt.",
        {
          "steps": [
            "Kundenstandort wählen",
            "CUSTOMER und SHIP TO werden ausgefüllt",
            "DO-Nummer wird vorgeschlagen",
            "Menge wählen",
            "Kartons scannen",
            "Ladung passt? Speichern",
            "Eine Transaktion schreibt alles",
          ],
          "caption": "Eine Lieferung zusammenstellen, wie umgesetzt.",
        },
        "Ein Karton, der nicht im Register steht, wird abgelehnt, und derselbe Karton kann nicht zweimal gescannt werden. Der Bediener wählt beim Scannen außerdem die Gehäusefarbe, weil der Tracker des Kunden das Modell mit seiner Farbe ausweist. Das gehört zur Lieferung, nicht zum Register.",
        "Die Wahl des Kundenstandorts füllt die Blöcke CUSTOMER und SHIP TO aus gespeicherten Daten und zeigt sie an, bevor ein Karton gescannt wird, sodass eine Adresse geprüft wird, bevor die Papiere erstellt werden, und nicht danach. Kunden werden als Daten geführt, ein neuer braucht also kein Release. Das Korrigieren von Kundendaten ist eingeschränkt; für alle anderen ist der Block schreibgeschützt und nennt, wessen Berechtigung nötig ist.",
      ],
    },
    {
      "heading": "Eine Ladung muss zur Menge passen, für die sie angelegt wurde",
      "body": [
        "Jede Lieferung wird für eine Menge angelegt: eine der Standardgrößen (250, 500, 750, 1,000 oder 1,250) oder ein eingeschränkt verfügbarer benutzerdefinierter Wert. Während Kartons gescannt werden, zählt der Bildschirm dagegen, zum Beispiel „20 von 250, 230 fehlen“, und Speichern bleibt deaktiviert, bis die Zählung der Menge entspricht.",
        "Das Ausblenden des Buttons ist nicht das, was die Regel durchsetzt. Der Server wendet dieselbe Prüfung an, und eine zu kleine oder zu große Ladung wird nur von einem Super Admin gespeichert. Für andere Rollen wird die Überschreibung nicht deaktiviert angezeigt, sondern gar nicht gerendert. Die Menge wird mit der Lieferung gespeichert, sodass der Lieferschein und sein Tracker die Zahl tragen, gegen die die Ladung geprüft wurde, und die Zahl auf den Papieren eine ist, die tatsächlich gezählt wurde.",
        {
          "label": "Warum beides",
          "text": "Ein deaktivierter Button verhindert ehrliche Fehler. Eine serverseitige Prüfung verhindert alles andere, einschließlich eines alten Browser-Tabs, eines Skripts und eines künftigen Bildschirms, der die Regel vergisst.",
        },
      ],
    },
    {
      "heading": "Einmal speichern, in einer Transaktion",
      "body": [
        "Beim Speichern werden die Lieferung, ihre Kartons und der Lieferstatus jedes Routers in einer Transaktion geschrieben. Entweder existiert die ganze Lieferung oder nichts davon. Eine teilweise gespeicherte Lieferung, mit erfassten Kartons, aber nicht markierten Routern, würde das Register behaupten lassen, die Router lägen noch im Regal.",
        "Der Lieferstatus selbst kam erst spät dazu. Ursprünglich kannte das Register drei Zustände für einen Router: nicht vorhanden, angenommen und verpackt. Nichts hielt fest, dass ein verpackter Router das Haus verlassen hatte. Eine Spalte `delivered_at` erfasst das jetzt, geschrieben von dieser Transaktion, und bestehende Zeilen wurden als unbekannt belassen, statt sie umzudeuten.",
      ],
    },
    {
      "heading": "Seriennummern als Snapshot speichern, nicht referenzieren",
      "body": [
        "Jeder gelieferte Karton speichert eine Kopie der Seriennummern, die er im Moment der Lieferung enthielt, keinen Verweis auf das Register. Diese Entscheidung ist der Kern des Designs. Wird ein Router später im Register bearbeitet, umgepackt oder entfernt, ändert sich der Datensatz dessen, was das Gebäude tatsächlich verlassen hat, nicht. Ein Verweis würde das heutige Register die Lieferung vom letzten Monat umschreiben lassen.",
        "Aus demselben Grund wird eine gespeicherte Lieferung nie teilweise bearbeitet. Eine Lieferung bleibt entweder so bestehen, wie sie gespeichert wurde, oder wird ganz entfernt. Das Entfernen ist nur einem Super Admin erlaubt, weil es einen Fehleintrag korrigiert und kein routinemäßiges Aufräumen ist. Alles, was sie berührt hat, wird in einer Transaktion rückgängig gemacht: Ein Router, den sie als geliefert markiert hat, wird zurückgesetzt, sofern ihn keine andere Lieferung noch enthält, und jeder Lieferschein, der sie aufgeführt hat, führt sie nicht mehr auf. Bevor das umgesetzt war, ließ eine gelöschte Lieferung ihre Router für immer als geliefert markiert und ihre ID verwaist in den Papieren zurück. Das Verschieben einer Lieferung zu einem anderen Kunden ist auf dieselbe Weise eingeschränkt, weil der Standort angibt, wohin die Ware physisch ging.",
      ],
    },
    {
      "heading": "Die Papiere folgen aus dem Datensatz",
      "body": [
        "Lieferscheine werden pro Monat nummeriert, `DO{YY}/ORG{MM}{NNN}`, und die nächste Nummer wird aus der höchsten in diesem Monat bereits verwendeten vorgeschlagen, sodass eine von Hand eingegebene Nummer nie wiederverwendet wird. Ein Lieferschein kann eine oder mehrere Lieferungen an einen Kunden abdecken, mit nach Modell und Farbe gruppierten Positionen. Sobald er als geliefert markiert ist, ist er endgültig und nicht mehr bearbeitbar.",
        "Der Lieferschein selbst wird aus der eigenen Word-Vorlage des Büros erzeugt, der Tracker als Excel-Datei im Spaltenlayout des Kunden. Beides ist in [Eine Word-Vorlage in Node.js befüllen](/blog/fill-a-word-template-in-nodejs-with-jszip) beschrieben. Die Lieferhistorie listet jede Lieferung mit ihren Kartons und Seriennummern, und Dokument und Tracker sind von jeder Zeile aus einen Klick entfernt.",
      ],
    },
    {
      "heading": "Designregeln, die sich lohnen",
      "body": [
        {
          "items": [
            "Die größte bereits erfasste Einheit scannen (den Karton) und die Details aus dem Datensatz ziehen.",
            "Die erwartete Menge zum Teil der Lieferung machen und das Speichern blockieren, bis die Zählung passt, auf dem Server ebenso wie auf dem Bildschirm.",
            "Die Lieferung und die Zustandsänderung jeder Einheit in einer Transaktion schreiben.",
            "Einen Snapshot dessen speichern, was geliefert wurde. Die Historie sollte nicht von Live-Datensätzen abhängen, die sich ändern können.",
            "Entfernen erlauben, keine Teilbearbeitungen, und beim Entfernen alles rückgängig machen, was der Datensatz berührt hat.",
          ],
        },
        "Die Scan-Seite dieser Bildschirme behandelt [Eine Web-Oberfläche rund um einen Barcode-Scanner bauen](/blog/barcode-scanner-web-app-scan-paste-and-beep). Das Liefermodul ist Teil von [RPOMS](/work/rpoms). Es ist fertig, und die Screenshots auf der Projektseite stammen aus einem Lauf mit synthetischen Daten, aber in der Produktion wird es hinter der Schreibsperre zurückgehalten, während das Programm die Abnahme durchläuft.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
