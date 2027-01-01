// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Weboberfläche für einen Barcodescanner: Enter-Tasten, Excel-Einfügungen und ein Piepton, der die Seite einfror",
  "description": "Wie die Scan-Bildschirme von RPOMS mit einem Barcodescanner umgehen: Scans mit Enter, eingefügte Excel-Spalten, eine gebündelte Abfrage und ein Piepton, der nicht mehr blockiert.",
  "tags": [
    "Barcodescanner",
    "Web Audio",
    "React",
    "Leistung",
    "TypeScript",
    "Betrieb",
  ],
  "seoTitle": "Web-App mit Barcodescanner: Scans, Einfügen und Pieptöne",
  "sections": [
    {
      "heading": "Das Problem: ein Bildschirm, gesteuert vom Scanner statt von der Maus",
      "body": [
        "Die Bildschirme Registry und Pack in RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, werden mit einem Handscanner bedient. Der Bediener scannt einen Router nach dem anderen, manchmal Hunderte in einer Sitzung, und schaut nur dann auf den Bildschirm, wenn er einen Ton macht. Das verändert, worin die Webseite gut sein muss: Eingaben schnell annehmen, jeden Scan sofort prüfen und einen blockierten Scan unübersehbar machen.",
        "Dieser Artikel behandelt die Teile davon, die nicht offensichtlich waren: wie ein Scanner Eingaben tatsächlich liefert, was passiert, wenn jemand stattdessen eine Spalte aus Excel einfügt, wie man viele Seriennummern ohne viele Requests prüft, und einen Piepton, der die Seite einfror. Er richtet sich an Entwickler, die scangesteuerte Bildschirme im Browser bauen.",
      ],
    },
    {
      "heading": "Ein Scanner ist eine Tastatur, die Enter drückt",
      "body": [
        "Ein typischer Handscanner im Tastaturmodus verhält sich wie eine Tastatur. Er tippt die Zeichen des Barcodes in das Feld, das den Fokus hat, und sendet dann Enter. Ein Paste-Event löst er nie aus. Das Scanfeld ist also ein gewöhnliches Eingabefeld, und ein Scan ist abgeschlossen, wenn Enter ankommt. Der Wert wird überall gleich normalisiert, wobei Leerraum entfernt wird, den der Scanner anhängt, bevor er anhand der Regeln zur Modellerkennung klassifiziert wird, die [Das Gerätemodell aus der Seriennummer erkennen](/blog/serial-number-model-detection-by-prefix-rules) beschreibt.",
        "Die Registry hat einen Rapid-Modus für lange Sitzungen. Jeder Scan wird unter dem Feld gestapelt und auf dem Bildschirm geprüft, aber gespeichert wird erst, wenn der Bediener Finish drückt, was den ganzen Stapel in einem Request sendet. Der Bediener erhält Rückmeldung zu jedem Scan, der Server einen einzigen Schreibvorgang.",
      ],
    },
    {
      "heading": "Eine Spalte aus Excel einfügen",
      "body": [
        "Bediener haben auch Listen von Seriennummern in Tabellen und fügen eine Spalte in das Scanfeld ein. Der Browser würde die gesamte Zwischenablage als einen langen String in ein einziges Eingabefeld setzen. RPOMS behandelt diesen Fall gesondert, und nur diesen Fall.",
        {
          "caption": "src/lib/serial-paste.ts. MAX_PASTE_SERIALS ist 100.",
        },
        "Excel trennt Zeilen mit CRLF und Zellen mit Tabs und beendet eine Kopie mit einem Zeilenumbruch, also wird nach beidem getrennt und Leeres verworfen. Auch Zeichen mit Nullbreite werden entfernt. Das Einfügen von null oder einer Seriennummer bleibt dem Browser überlassen und verhält sich damit genau wie ein Scan. Zwei bis 100 Seriennummern werden nach denselben Regeln wie ein Scan beurteilt, in derselben Reihenfolge: Modellerkennung, dann Duplikate gegen die Registry, die aktuelle Sitzung und frühere Einträge derselben Einfügung. Der Bildschirm aktualisiert sich einmal statt 100-mal. Mehr als 100 werden direkt abgelehnt, mit einem Hinweis auf den CSV-Import, der die gestufte Prüfung bietet, die eine große Liste verdient.",
      ],
    },
    {
      "heading": "Eine Abfrage für viele Seriennummern",
      "body": [
        "Eine eingefügte Liste und alle Scans, die wegen eines Netzwerkausfalls nicht geprüft werden konnten, brauchen die Antwort der Registry: Ist diese Seriennummer bereits angenommen, steckt sie in einem Karton? Eine Anfrage pro Seriennummer wären 100 Requests. Stattdessen geht die Liste in einem reinen Prüfmodus an die bestehende Import-Route, die die ganze Liste mit einem Statement über den Seriennummernschlüssel beantwortet. Wiederholte Seriennummern werden nur einmal abgefragt, und eine leere Liste löst gar keinen Request aus.",
        "Der Fehlerfall zählt genauso wie der Erfolgsfall. Kommt die Abfrage nicht zurück, wird jede betroffene Seriennummer als ungeprüft markiert. Sie wird nie als nicht angenommen angezeigt, denn das würde dem Bediener etwas Falsches über einen echten Router sagen.",
      ],
    },
    {
      "heading": "Ein Scan-Cache, der in die Seite passt",
      "body": [
        "Der Pack-Bildschirm prüft jeden Scan sofort, weil die Seite mit einem Cache aller angenommenen Router ankommt, die noch in keinem Karton sind, und das können Tausende Zeilen sein. Als Liste von `{ serial, model }`-Objekten wiederholte jede Zeile beide Schlüsselnamen und einen Modellnamen, den fast jede andere Zeile teilte, und das machte den Großteil der Bytes aus. Der Cache sendet jetzt jeden Modellnamen einmal, und jede Seriennummer verweist per Index auf ihr Modell.",
        {},
        "Der Inhalt besteht aus genau denselben Zeilen in derselben Reihenfolge; nur die Kodierung hat sich geändert. Im Client wird er zu einer Map von Seriennummernschlüssel zu Modell entpackt.",
      ],
    },
    {
      "heading": "Der Piepton, der die Seite einfror",
      "body": [
        "Ein blockierter Scan (ein Duplikat, eine ungültige Seriennummer oder ein voller Karton) löst einen kurzen Piepton aus, weil der Bediener auf den Router schaut, nicht auf den Bildschirm. Die erste Version erzeugte für jeden Piepton einen neuen `AudioContext` und schloss ihn danach. Einen Kontext zu erzeugen öffnet das Audiogerät, und wenn das Gerät in den Ruhezustand gegangen war, wurden dabei über 200 ms blockierter Main Thread gemessen. Ein markierter Scan konnte den Bildschirm genau in dem Moment einfrieren, in dem der Bediener eine Reaktion brauchte.",
        "Jetzt gibt es einen Kontext für die ganze Seite, einmal erzeugt und wiederverwendet, sodass jeder Piepton nur noch einen Oszillator und einen Gain-Knoten einplant. Der Kontext wird beim ersten Tastendruck oder Zeigerklick auf der Seite in einer Leerlaufphase geöffnet, sodass seine einmaligen Kosten nie auf einen Piepton fallen. Diese erste Interaktion erfüllt auch die Autoplay-Regel des Browsers. Pieptöne, die weniger als 120 ms auseinanderliegen, werden zusammengefasst, sodass eine Einfügung, die mehrere Zeilen markiert, einmal piept statt zu stottern.",
        {
          "caption": "Vereinfacht aus src/lib/beep.ts.",
        },
        "Wo kein Audio verfügbar ist, tut der Piepton nichts, und die visuelle Markierung übermittelt die Meldung allein.",
      ],
    },
    {
      "heading": "Grenzen, die die physische Arbeit schützen",
      "body": [
        "Der Pack-Bildschirm setzt außerdem Grenzen durch, die wegen der Kartons existieren, nicht wegen der Software. Eine Einfügung muss in das passen, was im aktuellen Karton noch frei ist; sie wird nie auf mehrere Kartons aufgeteilt und beginnt nie den nächsten. Das automatische Schließen greift nur, wenn ein Karton genau seine Kapazität enthält, nie darunter und nie darüber, und nur wenn nichts mehr geprüft wird. Eine Packsitzung schließt höchstens zehn Kartons. Jede Regel ist eine kleine Funktion ohne Seiteneffekte, sodass Bildschirm, Route und Tests alle dieselbe Frage stellen.",
        "Scangesteuerte Bildschirme sind der Ort, an dem das Argument aus [Warum interne Software gute UX braucht](/blog/why-internal-software-needs-good-ux) konkret wird. Die Module Registry und Pack sind Teil von [RPOMS](/work/rpoms); sie sind fertig, werden aber hinter der Schreibsperre der Produktion gehalten, während das Programm die Freigabe durchläuft.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
