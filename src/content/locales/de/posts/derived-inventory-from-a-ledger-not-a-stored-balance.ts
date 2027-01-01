// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Bestand, den man nie speichert: Inventar aus Ledger und Tagesbericht",
  "description": "Warum RPOMS nie einen Bestandssaldo speichert: Der Rest wird beim Lesen aus Ledger und Tagesbericht berechnet, also brauchen Änderungen keine Stornierung.",
  "tags": [
    "Lagerbestand",
    "Ledger",
    "Datenmodellierung",
    "TypeScript",
    "Betrieb",
  ],
  "seoTitle": "Bestand aus einem Ledger ableiten statt Saldo speichern",
  "sections": [
    {
      "heading": "Das Problem mit einem gespeicherten Saldo",
      "body": [
        "Der naheliegende Weg, Bestand zu führen, ist eine Spalte namens `balance`, von der man abzieht, sobald etwas verbraucht wird. Das funktioniert, bis jemand den Bericht von gestern bearbeitet, einen doppelt erfassten Bericht löscht oder denselben Tag mit einer korrigierten Zahl erneut speichert. Jeder dieser Fälle braucht eine passende Gegenbuchung im Saldo, und an dem Tag, an dem eine Gegenbuchung fehlt, ist die Zahl falsch, und nichts hält fest, warum. Genau so sind die Tabellen, die RPOMS abgelöst hat, auseinandergelaufen.",
        "RPOMS ist das Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe. Es führt Bestände an Routern, Ladegeräten, LAN-Kabeln und zwei Kartongrößen und speichert keinen davon als Saldo. Dieser Artikel erklärt, wie das funktioniert, für alle, die Lagerverwaltung für einen Betrieb entwerfen, in dem die Leute, die Zahlen erfassen, diese im Nachhinein korrigieren.",
      ],
    },
    {
      "heading": "Rest = eingebucht − verbraucht, berechnet beim Lesen",
      "body": [
        "Es gibt zwei Arten von Datensätzen. Das Ledger enthält alles, was Bestand hinzugefügt oder korrigiert hat: eine für ein Modell eingebuchte Charge, den Anfangsbestand, eine manuelle Korrektur und die Zeilen, die eine Ecommerce-Umbuchung schreibt. Der tägliche Produktionsbericht enthält, was die Linie an diesem Tag getan hat. Der Restbestand wird bei jedem Lesen aus beiden berechnet.",
        {
          "head": [
            "Artikel",
            "Verbraucht durch den Bericht eines Tages",
          ],
          "rows": [
            [
              "Router",
              "angenommen + ausgesondert",
            ],
            [
              "Ladegeräte",
              "verpackt",
            ],
            [
              "LAN-Kabel",
              "verpackt",
            ],
            [
              "Kleine Kartons (der eigene Karton des Routers)",
              "verpackt, gezählt ab dem Tag, an dem die Kartonerfassung begann",
            ],
            [
              "Große Versandkartons",
              "eine von einem Super Admin gewählte Methode (siehe unten)",
            ],
          ],
          "caption": "Die Verbrauchsregeln, wie in WORKFLOWS.md und src/lib/inventory.ts.",
        },
        {
          "caption": "Verbrauch pro Bericht. Das gespeicherte Feld für ausgesonderte Router heißt weiterhin rejected.",
        },
        "Die Regel gilt auch auf Modellebene. Das Einbuchen einer Charge erhöht die Eingangssumme dieses Modells und schreibt in derselben Transaktion eine Ledger-Zeile. Was jeder Bericht von jedem Modell verbraucht hat, wird beim Lesen der Zahl abgezogen. Beim Speichern eines Berichts wird nichts zurückgeschrieben. Einen Tag erneut zu speichern, eine Zahl zu korrigieren oder einen Bericht zu löschen braucht daher keine Gegenbuchung: Die Rechnung läuft einfach erneut über das, was die Berichte jetzt sagen.",
      ],
    },
    {
      "heading": "Immer die gesamte Historie und nie eine stille Null",
      "body": [
        "Zwei Regeln halten die Ableitung ehrlich.",
        "Erstens liest sie immer jeden jemals abgelegten Bericht. Nur die letzten 30 oder 90 Tage zu lesen sieht wie eine naheliegende Optimierung aus, lässt aber den Verbrauch außerhalb des Fensters weg, und der Restbestand erscheint zu hoch. Nichts auf dem Bildschirm würde sagen, welche Tage gezählt wurden. Der Code-Kommentar zu `getConsumption()` nennt diese Regel, damit niemand später ein Fenster einbaut.",
        "Zweitens sind „nichts vorhanden“ und „konnte nicht gelesen werden“ verschiedene Antworten. Die Admin-Bildschirme können auf eine leere Liste zurückfallen, aber das veröffentlichte Dashboard verwendet eigene Lesezugriffe, die einen expliziten Wert `UNREAD` zurückgeben. Ein Ledger, das nicht rechtzeitig geantwortet hat, darf nie als Bestandswert null erscheinen, denn null ist eine glaubwürdige Zahl, und Leute würden danach handeln.",
      ],
    },
    {
      "heading": "Einen Tag einem Modell zuordnen, ohne nachzufragen",
      "body": [
        "Artikelsummen und Summen pro Modell müssen übereinstimmen. Anfangs wurde der Verbrauch eines Tages nur dann von einem Modell abgezogen, wenn die Person, die den Bericht ablegte, das Modell angekreuzt hatte. Eines Abends tat das niemand. Die Router-Summe sank um die 92 Einheiten dieses Tages, während das Modell, von dem sie stammten, gleich blieb, sodass Artikelwert und Modellwert nicht mehr übereinstimmten, ohne dass etwas auf dem Bildschirm das zeigte.",
        "Die Lösung war kein strengeres Formular. Hat nur noch ein Modell eines Artikels Bestand, muss der Tag von diesem Modell stammen, also ordnet der Server ihn ohne Nachfrage zu. Bei zwei oder mehr Modellen mit Bestand lässt sich nicht wissen, wie sich der Tag auf sie verteilt hat, und eine Schätzung würde eine Zahl in den Datensatz schreiben, die niemand eingegeben hat; der Bericht muss die Aufteilung also weiterhin angeben, und das Formular weist darauf hin, wenn sie fehlt. Alles, was der Bericht tatsächlich genannt hat, bleibt genau so erhalten: Das füllt nur Lücken und überstimmt nie eine Wahl. Kann die Zuordnung nicht laufen, wird der Bericht trotzdem abgelegt, denn ein nicht zugeordneter Tag lässt sich korrigieren, ein Tag, der sich nicht speichern ließ, nicht.",
        {
          "caption": "Der Kern von autoAttributeAssets().",
        },
      ],
    },
    {
      "heading": "Start im laufenden Betrieb: Anfangswerte und Startdaten",
      "body": [
        "Der Kartonbestand kam ins System, nachdem bereits Tausende Router verpackt worden waren. Diese ganze Historie gegen Kartons zu rechnen hätte am ersten Tag ein riesiges Defizit gezeigt. Der Kartonbestand hat daher einen Anfangswert zu einem Startdatum, dem 28. Juli 2026, und nur das Verpacken ab diesem Datum verringert die Kartons. Es ist dasselbe abgeleitete Modell mit einer Untergrenze: Die Historie vor dem Startdatum ist weiterhin vorhanden und wird für diesen Artikel einfach nicht gezählt.",
        "Große Versandkartons brauchten mehr als das, weil ein großer Karton die Produktion mehrerer Tage aufnimmt. Sie zu zählen, ohne denselben Karton zwei Tagen zu berechnen, erforderte eine eigene Regel, die auf die laufende Summe angewendet wird statt auf jeden Tag für sich.",
      ],
    },
    {
      "heading": "Was abgeleiteter Bestand kostet und warum es sich lohnt",
      "body": [
        "Der Preis ist Arbeit beim Lesen: Jeder Bestandszugriff geht jeden Bericht durch. Ein Betrieb, der einen Bericht pro Tag ablegt, fügt eine Zeile pro Tag hinzu, und jede Zeile wird auf die wenigen Zahlen reduziert, die der Verbrauch braucht, sodass die Kosten langsam wachsen. Der Nutzen ist, dass sich jede Zahl erklären lässt. Wenn eine Zahl falsch aussieht, können Sie die Ledger-Zeilen und Berichte auflisten, die sie erzeugt haben, und den Tag finden, an dem es passiert ist, und genau darum geht es beim Ersetzen einer Tabelle.",
        {
          "items": [
            "Ereignisse speichern, keine Summen. Eingänge und Korrekturen gehören in ein Ledger, und der Verbrauch ergibt sich aus der Erfassung der Arbeit selbst.",
            "Beim Lesen ableiten und nichts zurückschreiben, damit Korrekturen keine Gegenbuchung brauchen.",
            "Die gesamte Historie lesen und einen fehlgeschlagenen Lesezugriff sichtbar machen statt null anzuzeigen.",
            "Nur ergänzen, was sich sicher wissen lässt, und nie eine Aufteilung erfinden.",
            "Ein Startdatum und einen Anfangswert verwenden, wenn Sie mitten im Betrieb beginnen, etwas zu erfassen.",
          ],
        },
        "Die Module für Inventar und Tagesbericht sind Teil der [RPOMS-Fallstudie](/work/rpoms). Der Tagesbericht und seine Bestandsabbuchung sind live in Produktion. Die Bildschirme zur Bestandsverwaltung sind fertig, werden aber hinter der Schreibsperre der Produktion zurückgehalten. Der frühere Artikel zur [manuellen Produktionserfassung](/blog/common-problems-manual-production-tracking) beschreibt die Fehlerbilder von Tabellen, die dieses Design beseitigt.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
    {
      "label": "Commerce Operations Hub (Prototyp)",
    },
  ],
};
