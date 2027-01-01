// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vorschau und Commit aus demselben Plan: exakt umkehrbare Bestandstransfers",
  "description": "In RPOMS plant eine reine Funktion einen Bestandstransfer: Die Vorschau zeigt ihn, der Commit führt sie erneut aus, und ein Storno kehrt den eingefrorenen Plan exakt um.",
  "tags": [
    "Lagerbestand",
    "Reine Funktionen",
    "Transaktionen",
    "TypeScript",
    "Geschäftsregeln",
  ],
  "seoTitle": "Derselbe Plan für Vorschau und Commit, exakt umkehrbar",
  "sections": [
    {
      "heading": "Das Problem: eine Vorschau, die lügt, und ein Undo, das rät",
      "body": [
        "In RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, fordert das Ecommerce-Team Bestand an, und ein Admin überträgt ihn an das Team. Vor der Bestätigung sieht der Admin eine Vorschau: wie viele Router, Ladegeräte und kleine Kartons abgehen und welche Bestandszahlen sich bewegen. Später kann ein Transfer storniert werden, und der Bestand muss zurückkommen.",
        "Beide Schritte haben einen klassischen Fehler. Werden Vorschau und Commit von unterschiedlichem Code berechnet, verspricht der Screen früher oder später das eine, und die Datenbank tut das andere. Wird die Umkehrung aus den heutigen Regeln berechnet statt aus dem, was tatsächlich passiert ist, stellt eine Regeländerung zwischen Transfer und Storno die falschen Mengen wieder her. Dieser Artikel beschreibt die Struktur, die beide Probleme beseitigt, für alle, die eine Operation bauen, die eine Änderung vorab anzeigt und später rückgängig macht.",
      ],
    },
    {
      "heading": "Eine reine Funktion erzeugt den Plan",
      "body": [
        "`planDeduction(request, source, stock)` nimmt die Anfrage, die vom Admin gewählte Bestandsquelle und einen Snapshot des Bestands entgegen und gibt einen `DeductionPlan` zurück. Der Plan enthält die vorzeichenbehafteten Änderungen am Rohbestand, die Schreibvorgänge pro Modell, die Änderung jeder Zahl des verpackten Bestands, ob der Transfer möglich ist und, falls nicht, die Gründe in Worten. Die Funktion liest nichts und schreibt nichts.",
        {
          "steps": [
            "Snapshot des Bestands",
            "planDeduction()",
            "Vorschau rendert den Plan",
            "Admin bestätigt",
            "Transaktion nimmt ihren eigenen Snapshot",
            "Erneut planDeduction()",
            "Plan ausführen",
            "Ausgeführten Plan in der Ereigniszeile einfrieren",
          ],
          "caption": "Dieselbe Funktion läuft zweimal. Der Kopie aus dem Browser wird nie vertraut.",
        },
        "Die Vorschau rendert den Plan. Der Commit akzeptiert nicht den Plan, der im Browser angezeigt wurde. Innerhalb der Transaktion nimmt er seinen eigenen Snapshot und ruft dieselbe Funktion erneut auf, sodass die Vorschau eine Anzeige ist, nie eine Reservierung. Hat sich der Bestand zwischenzeitlich bewegt, sieht der Commit das und lehnt mit den eigenen Problemmeldungen des Plans ab. Weil beide Aufrufe dieselbe reine Funktion verwenden, können sie keine unterschiedliche Arithmetik verwenden.",
        "Der Client sendet außerdem nie Zubehörmengen. Eine Anfrage nennt einen Typ (Router oder Kartons zu je zehn) und eine Menge. Der Server leitet daraus die Anzahl der Router sowie ein Ladegerät und einen kleinen Karton pro Router ab.",
      ],
    },
    {
      "heading": "Die Geschäftsregel ist die Form des Codes",
      "body": [
        "Bestand kann aus drei Quellen kommen, und der Unterschied zwischen ihnen ist die gesamte Regel gegen Doppelzählung:",
        {
          "head": [
            "Quelle",
            "Was sie ist",
            "Was der Plan bewegt",
          ],
          "rows": [
            [
              "Partner Inventory",
              "Unverpackte Router, die in keinem Karton liegen",
              "Ladegeräte und kleine Kartons aus dem Rohbestand. Keine Router: Sie wurden bereits verbraucht, als sie angenommen wurden.",
            ],
            [
              "Partner Storeroom",
              "Verpackter Bestand bei Malaysias Nr. 1 im E-Waste-Recycling",
              "Nur die Zahlen des verpackten Bestands. Alle Rohdeltas sind null.",
            ],
            [
              "Company Storeroom",
              "Verpackter Bestand bei einem etablierten malaysischen Technologieunternehmen",
              "Wie oben, für ein etabliertes malaysisches Technologieunternehmen.",
            ],
          ],
        },
        "Router verlassen den Rohbestand, wenn der Tagesbericht sie als angenommen erfasst. Ladegeräte und kleine Kartons verlassen ihn, wenn Router verpackt werden. Ein unverpackter Router, der aus Partner Inventory übertragen wird, nimmt sein Zubehör also zum ersten Mal mit, während verpackter Bestand beim Verpacken bereits für alles bezahlt hat. Davon noch einmal etwas vom Rohbestand abzuziehen würde dieselbe physische Einheit doppelt zählen.",
        "Der Code drückt das als drei Zweige aus, und die Lager-Zweige haben schlicht keine Rohdeltas: `raw` besteht nur aus Nullen, und `variantWrites` ist leer. Der Executor muss nichts überspringen und hat keine Bedingung, die er falsch herum auswerten könnte, weil das Fehlen im Plan selbst steckt.",
        {
          "caption": "Vereinfacht aus planDeduction() in src/lib/ecommerce.ts.",
        },
        "Jede Quelle hat außerdem eine kurze Erklärung, die auf dem Screen daneben angezeigt wird, weil die Wahl der falschen Quelle der eine Fehler ist, den der Code nicht abfangen kann. Der Planer prüft, was er kann: genügend Ladegeräte und kleine Kartons für Partner Inventory und bei einem Lager genügend Router dieses Modells wie auch insgesamt. Er ordnet ein Ladegerät keiner bestimmten Variante zu, wenn mehr als eine infrage käme, weil nichts in RPOMS eine Ladegerät-Leistung einem Router-Modell zuordnet. Stattdessen reduziert er die Gesamtzahl des Artikels und lässt die Aufschlüsselung unberührt, dieselbe Regel, die der Tagesbericht in [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) verwendet.",
      ],
    },
    {
      "heading": "Einfrieren, was ausgeführt wurde, und dann umkehren",
      "body": [
        "Wenn der Transfer committet wird, wird der ausgeführte Plan in der TRANSFERRED-Ereigniszeile gespeichert. Ein Storno baut seine Umkehrung aus dieser eingefrorenen Kopie, nie durch Neuberechnung nach den aktuellen Regeln:",
        {},
        "Genau das sorgt dafür, dass eine Umkehrung exakt das wiederherstellt, was der Transfer entnommen hat, und nichts sonst. Ein Lager-Transfer hat keine Rohbewegung geschrieben, also schreibt auch seine Umkehrung keine. Ein Partner-Inventory-Transfer hat Ladegeräte und kleine Kartons entnommen, also kommen genau diese zurück, als Ledger-Zeilen, beschriftet mit der Anfragenummer und dem Wort reversal. Ändern sich nächsten Monat die Regeln dafür, was ein Transfer abzieht, machen Stornos älterer Transfers trotzdem rückgängig, was diese Transfers tatsächlich getan haben.",
      ],
    },
    {
      "heading": "Was es bei Nebenläufigkeit ehrlich hält",
      "body": [
        "Zwei Admins, die gegen dasselbe Lager übertragen, könnten jeweils dieselbe Verfügbarkeit lesen und beide committen. Jeder Transfer sperrt daher zuerst eine gemeinsame Zeile, `lock:transfer`, mit `SELECT … FOR UPDATE`, sodass Transfers einer nach dem anderen laufen. RPOMS läuft hinter einem Transaction-Pooler, wo Advisory Locks auf Session-Ebene nicht verfügbar sind, deshalb ist die Sperre eine gewöhnliche Zeile. Nur die übertragene Anfrage zu sperren würde nicht funktionieren, weil zwei verschiedene Anfragen auf denselben Bestand zugreifen. Transfers kommen eine Handvoll Mal pro Woche vor, ihre Serialisierung kostet also nichts Spürbares. Dasselbe Zeilensperren-Idiom vergibt Anfragenummern, beschrieben in [Monatliche Anfragenummern ohne Lücken](/blog/gapless-monthly-request-numbers-in-postgres).",
      ],
    },
    {
      "heading": "Das Muster",
      "body": [
        {
          "items": [
            "Berechnen Sie die Änderung mit einer reinen Funktion als Daten und rendern Sie die Vorschau daraus.",
            "Führen Sie diese Funktion im Commit erneut gegen den eigenen Snapshot der Transaktion aus. Die Vorschau ist keine Reservierung.",
            "Lassen Sie die Struktur des Plans die Regel kodieren. Ein Fall, der eine Zahl nicht bewegen darf, sollte dafür kein Delta haben, nicht ein Flag, das dem Executor sagt, es zu überspringen.",
            "Speichern Sie den ausgeführten Plan und bauen Sie Umkehrungen durch Invertieren dieses gespeicherten Plans, nie aus den aktuellen Regeln.",
            "Leiten Sie Mengen auf dem Server aus dem ab, was der Nutzer tatsächlich entscheidet.",
          ],
        },
        "Das ist Teil des Ecommerce-Moduls von [RPOMS](/work/rpoms), das das Ecommerce-Team seit September 2026 für echte Anfragen nutzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
