// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Etikettendesign in der CI einfrieren, indem man sein gerendertes Raster hasht",
  "description": "Ein Vitest-Test, der das JSON jeder Etikettenvorlage und ihr exaktes 1-Bit-Druckraster hasht, sodass jede Änderung, die einen gedruckten Punkt verschiebt, Build und Deploy scheitern lässt.",
  "tags": [
    "Vitest",
    "Snapshot-Tests",
    "Regressionstests",
    "CI",
    "Etikettendruck",
    "TypeScript",
  ],
  "seoTitle": "Etikettenvorlagen mit Raster-Hash-Tests einfrieren",
  "sections": [
    {
      "heading": "Die Anforderung: Das physische Etikett darf sich nicht bewegen",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) druckt Router- und Kartonetiketten auf einem 50 × 30 mm Thermodrucker. Das Design des Router-Etiketts stand fest, bevor die Engine existierte: Es entsprach den Etiketten, die bereits an der Linie verwendet wurden. Jede spätere Änderung, ein neuer Vorlageneditor, ein neu geschriebener Renderer, ein zweites Etikettenmodul, kam mit derselben Vorgabe: Die gedruckte Ausgabe darf sich nicht ändern.",
        "\"Vorsichtig sein\" ist keine Kontrolle. Ein Renderer ist genau die Art Code, bei der ein harmlos wirkendes Refactoring, eine geänderte Rundung, eine anders geladene Schrift, eine hinzugefügte Standard-Property, einen Barcode um einen Punkt nach rechts verschiebt. Im Code-Review sieht das niemand. Also wurde aus der Vorgabe ein Test. Dieser Artikel beschreibt ihn für alle, die eine pixelgenaue Garantie für generierte Ausgaben brauchen, ob Etiketten oder etwas anderes.",
      ],
    },
    {
      "heading": "Was der Test hasht",
      "body": [
        "Für jede eingebaute Vorlage rendert der Test die Vorlage mit ihren eigenen gespeicherten Beispieldaten durch den echten Renderer und hält dann vier Dinge fest:",
        {
          "head": [
            "Festgehalten",
            "Erkennt",
          ],
          "rows": [
            [
              "SHA-256 des Vorlagen-JSON, ohne createdAt und updatedAt",
              "Jede Änderung am Design selbst",
            ],
            [
              "SHA-256 der Bytes des Druckrasters",
              "Jede Änderung an dem, was der Drucker erhalten würde",
            ],
            [
              "Breite und Höhe des Rasters",
              "Eine Änderung an Geometrie oder Druckkopf, mit klarerer Meldung",
            ],
            [
              "Jedes Element als id:type@x,y w×h",
              "Ein verschobenes oder in der Größe geändertes Element, lesbar im Diff des Fehlschlags",
            ],
          ],
        },
        "Entscheidend ist der Raster-Hash. Er wird über die finale 1-Bit-Bitmap gebildet, also genau die Bytes, die in Zeilenpakete aufgeteilt und per Bluetooth gesendet werden, nicht über ein Vorschaubild. Nur auf dieser Ebene ist \"das Etikett hat sich nicht geändert\" eine präzise Aussage. Wie dieses Raster aus einer Vorlage in Millimetern entsteht, beschreibt [Etiketten für einen 576-Punkt-Druckkopf rastern](/blog/rendering-labels-for-a-576-dot-thermal-printhead).",
        "Die anderen Einträge sind für die Person da, die einen Fehlschlag liest. Eine bloße Hash-Abweichung sagt, dass sich etwas geändert hat. Die Elementliste sagt, welches Element sich bewegt hat, und der JSON-Hash sagt, ob die Vorlage oder der Renderer verantwortlich ist.",
        {
          "caption": "Aus tests/templateRegression.test.ts.",
        },
        "Ein zweiter, viel schlichterer Test legt die Struktur der Router-Vorlage namentlich fest: genau fünf Elemente in der Reihenfolge Logo, Linie, Modell, Barcode und Seriennummer, wobei der Modelltext an `{{MODEL}}` und sowohl der Barcode als auch der Seriennummerntext an `{{SERIAL}}` gebunden sind. Er ist bewusst redundant zum Hash. Wird die Baseline je unachtsam neu erzeugt, schlägt dieser Test trotzdem bei der wichtigsten Änderung fehl: einem Barcode, der die Seriennummer nicht mehr kodiert.",
      ],
    },
    {
      "heading": "Rendern in Node, mit denselben Schriften",
      "body": [
        "Der Test läuft in Vitest unter Node, nicht im Browser. Der Renderer braucht nur ein Canvas, also übergibt ihm der Test eine Umgebung auf Basis von `@napi-rs/canvas` und registriert dieselben Roboto-Schriftdateien, die der Browser-Build mitliefert, damit die Textmetriken übereinstimmen. Das ist möglich, weil der Renderer das DOM nie direkt anfasst: Er erhält seine Canvas-Factory und seinen Bildlader als injizierte Umgebung.",
        {
          "label": "Eine Grenze, die man benennen sollte",
          "text": "Der Hash friert ein, was das Node-Canvas erzeugt. Das Canvas des Browsers ist eine andere Implementierung und könnte Text vor dem Schwellenwert grundsätzlich anders glätten. Der Test garantiert, dass mein Code die Ausgabe nicht verändert hat; er beweist nicht, dass Node und Browser Punkt für Punkt übereinstimmen. Die Browserseite wird abgedeckt, indem die eingefrorene Vorlage beim Offline-Test in einem echten Headless-Browser gerendert wird, was prüft, dass das Etikett Druckpunkte enthält, nicht, dass sein Hash übereinstimmt.",
        },
      ],
    },
    {
      "heading": "Eine neue Baseline muss eine bewusste Handlung sein",
      "body": [
        "Die Baseline ist eine JSON-Datei mit Hashes, die im Repository committet ist. Existiert sie nicht, schreibt der Test sie und besteht. Um eine echte Designänderung zu übernehmen, löscht man die Datei und führt den Test erneut aus. Das ist absichtlich umständlich. Es kann nicht als Nebeneffekt einer Massenaktualisierung von Snapshots passieren, und die gelöschte und neu erzeugte Datei erscheint im Diff.",
        "Zwei weitere Schutzmechanismen verhindern, dass eine Baseline-Änderung unbemerkt durchrutscht:",
        {
          "items": [
            "Die CI führt nach der Testsuite `git diff --exit-code` auf der Baseline-Datei und dem Ordner `templates/` aus. Haben die Tests eines von beiden verändert, schlägt der Job fehl.",
            "Das Deploy-Skript führt den Freeze-Test separat aus, bevor es die App baut. Ein Server kann nicht mit einer Etikettenänderung aktualisiert werden, die der Test ablehnt.",
          ],
        },
      ],
    },
    {
      "heading": "Features hinzufügen, ohne die eingefrorenen Etiketten zu bewegen",
      "body": [
        "Der Freeze hat geprägt, wie neue Renderer-Features geschrieben wurden. Als ein zweites Etikettenmodul Text brauchte, der nach einem Bindestrich oder an einem Leerzeichen umbricht, wurde der Umbruch zu einer optionalen Property von Textelementen. Vorlagen, die sie nicht setzen, nehmen den alten Codepfad, sodass die vier eingefrorenen Vorlagen exakt wie zuvor rendern und sich ihre Hashes nicht änderten. Das neue Modul erhielt außerdem einen eigenen Vorlagenspeicher und eine eigene eingebaute Vorlage außerhalb der eingefrorenen Liste, und der Import einer seiner Vorlagen in den Speicher für Router-Etiketten wird verweigert.",
        "Dieses neue Etikett hat einen eigenen Test in anderem Stil. Er liest den QR-Code aus dem Druckraster zurück und vergleicht ihn Modul für Modul mit der Kodierung des exakten Eingabewerts. Bei einem Etikett mit wechselndem Inhalt ist die Prüfung, dass die Ausgabe zu den richtigen Daten dekodiert, nützlicher als das Einfrieren eines einzelnen Beispiels.",
      ],
    },
    {
      "heading": "Ein Bug, den der Freeze-Test in sich selbst fand",
      "body": [
        "Am 27. September 2026 schlug der Freeze-Test auf einem Windows-Rechner fehl, ohne dass sich irgendeine Vorlage geändert hatte. Der Fixture-Pfad war mit `new URL(...).pathname` gebildet worden, was unter Windows etwas wie `/C:/Users/...` mit Leerzeichen als `%20` ergibt. Node konnte diesen Pfad nicht öffnen, also fand der Test seine eigene Baseline nicht. Derselbe Fehler steckte im Migrations-Runner der Datenbank. Die Lösung war an beiden Stellen `fileURLToPath`. Die Hashes blieben unverändert, und der Test besteht jetzt unter Windows, macOS und Linux.",
        "Es erinnert daran, dass auch ein Schutztest Code ist. Ein Freeze-Test, der aus dem falschen Grund fehlschlägt, bringt Leuten bei, die Baseline zu löschen, und genau das soll er verhindern.",
      ],
    },
  ],
};
