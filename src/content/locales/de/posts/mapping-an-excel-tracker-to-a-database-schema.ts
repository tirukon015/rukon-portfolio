// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Was übrig bleibt, wenn aus einem Excel-Tracker eine Web-App wird",
  "description": "Blätter, Formeln und Makros eines Excel-Bestandstrackers auf die Tabellen des Websystems abgebildet, das ihn ersetzte: was unverändert blieb und was explizit werden musste.",
  "tags": [
    "Excel",
    "Datenbankdesign",
    "Migration",
    "Bestand",
    "Supabase",
    "Interne Tools",
  ],
  "seoTitle": "Einen Excel-Tracker auf eine Web-App-Datenbank abbilden",
  "sections": [
    {
      "heading": "Die Frage, und wessen Arbeit das ist",
      "body": [
        "Wer eine operative Tabelle pflegt, wird irgendwann gefragt, wie sie als Anwendung aussehen würde. Dieser Artikel beantwortet diese Frage für einen echten Fall, indem er den internen Stock Tracker, die Excel-Arbeitsmappe, an der ich ab July 2025 gearbeitet und die ich gepflegt habe, mit dem web-basierten ITMS vergleicht, das ihn 2026 ersetzte.",
        {
          "label": "Urheberschaft",
          "text": "Das web-basierte ITMS wurde von einem anderen Entwickler im Unternehmen konzipiert und gebaut, während ich an anderen Projekten gebunden war. Alles, was unten über seine Tabellen und seinen Code steht, beschreibt dessen Arbeit auf hoher Ebene, so wie ich sie aus der Fehlersuche und Pflege des Systems gemeinsam mit ihm kenne. Mein Anteil ist die Tabelle, und das Wissen um den Prozess, um den herum beide gebaut wurden.",
        },
        "Der Wert des Vergleichs liegt darin, dass er zeigt, welche Ideen der Tabelle wirklich die Domäne waren, weil sie unverändert überlebten, und welche Behelfslösungen für das Medium waren, weil sie verschwanden. Die Projektseite ist [/work/itms](/work/itms).",
      ],
    },
    {
      "heading": "Konzept für Konzept",
      "body": [
        {
          "head": [
            "Im Tracker",
            "Im web-basierten ITMS",
          ],
          "rows": [
            [
              "Verstecktes Ref-Blatt; ein benannter Bereich pro Marke für die Modelle",
              "Referenztabellen für Marken, Modelle, CPUs, Generationen, RAM, Speicher und Quellen; jede Zeile hat eine ID, einen Namen und einen Kurzcode; eine Modellzeile verweist auf ihre Marke",
            ],
            [
              "Eine Zeile auf Receiving plus eine per Formel gezogene Zeile auf Technician für dasselbe Gerät",
              "Ein Gerätedatensatz mit Fremdschlüsseln auf die Referenztabellen, der Modellnummer, Seriennummer, Barcode-SKU, dem Gruppen-SKU-Schlüssel und den später im Prozess ergänzten Attributen",
            ],
            [
              "Seriennummernformel: COUNTIF der Zeilen darüber, Buchstabe nach 99",
              "Dasselbe sichtbare Schema, aber die nächste Seriennummer ist die höchste vorhandene plus eins und wird im Datensatz gespeichert",
            ],
            [
              "Barcode-SKU und Gruppenschlüssel aus TEXTJOIN-Formeln gebaut",
              "Eine gespeicherte SKU-Regel: eine geordnete Liste von Feldern für jeden Identifikator, ohne Trennzeichen verbunden für den Barcode und mit Bindestrichen für den Gruppenschlüssel",
            ],
            [
              "Statusspalte aus den Häkchen der Abteilungen abgeleitet, plus ein Drop-down für Ausnahmen",
              "Ein Status am Gerät mit denselben Stufennamen: Incoming Stock, Hardware Check, Software Check, QC Check, E-Comm, Posted, Sold",
            ],
            [
              "StatusLog-Blatt, von einem VBA-Makro geschrieben, Autor aus der Windows-Anmeldung",
              "Audit-Tabellen mit Feld, altem Wert, neuem Wert, Zeitpunkt und dem angemeldeten Benutzer, für Geräte, Verkäufe und Garantiefälle",
            ],
            [
              "Verkauft-Häkchen, Zeitstempel für das Verkaufsdatum, Drop-down für die Garantiedauer und ein Enddatum per EDATE",
              "Ein separater Verkaufsdatensatz mit seiner Garantiedauer und eine separate Tabelle für Garantiefälle",
            ],
            [
              "Eine Zeile löschen",
              "Eine Papierkorb-Tabelle und -Seite, sodass ein gelöschtes Gerät wiedergefunden werden kann",
            ],
          ],
          "caption": "Zuordnung auf hoher Ebene. Die rechte Spalte ist das Design des anderen Entwicklers.",
        },
      ],
    },
    {
      "heading": "Was überlebte: die Domäne",
      "body": [
        "Die Stufennamen überlebten Wort für Wort, und ebenso beide Identifikatoren. Das ist der stärkste Beleg dafür, dass sie das echte Modell des Betriebs waren und keine Tabellengewohnheiten. Die Abteilungen denken weiterhin in \"QC Check\" und \"Posted\", das Etikett trägt weiterhin eine Barcode-SKU, und der E-Commerce zählt weiterhin nach Gruppenschlüssel. Die Idee, dass die eigene Aktion jeder Abteilung ein Gerät weiterbewegt, ist in [Eine mehrstufige Aufbereitungspipeline in Excel modellieren](/blog/modelling-a-refurbishment-pipeline-in-excel) beschrieben, und sie gilt für das Websystem genauso wie für die Arbeitsmappe.",
        "Sogar das Seriennummernschema überlebte: Auf DE99 folgt weiterhin DEA0. Bereits auf Laptops geklebte Etiketten mussten weiterhin Sinn ergeben, Kontinuität bei den Identifikatoren war also eine Anforderung, keine Vorliebe.",
      ],
    },
    {
      "heading": "Was verschwand: Behelfslösungen für das Medium",
      "body": [
        "Die größte strukturelle Änderung ist der Wegfall des zweiten Blatts. In der Arbeitsmappe existierte dasselbe Gerät zweimal: auf Receiving eingetippt, dann positionsabhängig auf Technician gezogen, wo neben den Formeln weitere Werte eingetippt wurden. In einer Datenbank ist ein Gerät ein einziger Datensatz, der im Lauf des Prozesses Felder hinzugewinnt, es gibt also keine positionsabhängige Übergabe, die aus dem Takt geraten kann.",
        "Die Referenzdaten waren kein Vertrag über Zeichenfolgen mehr. In der Arbeitsmappe wurde eine Modellliste gefunden, indem der Text der Marke mit einem Namen abgeglichen wurde, und das Hinzufügen einer Liste bedeutete den Namens-Manager, wie in [Abhängige Drop-downs mit INDIRECT und benannten Bereichen](/blog/dependent-drop-down-lists-excel-indirect-named-ranges) behandelt. Mit einem Fremdschlüssel vom Modell zur Marke bedeutet das Hinzufügen eines Modells das Einfügen einer Zeile, und ein Tippfehler kann keine Liste verwaisen lassen. Der separate Kurzcode in jeder Referenzzeile ersetzt außerdem das Herausschneiden von SKU-Teilen aus Anzeigenamen per LEFT.",
        "Das Audit-Protokoll hing nicht mehr vom Client ab. Das Protokoll des Trackers existierte nur, solange ein Makro in jemandes Desktop-Excel lief, und es vertraute einer Windows-Anmeldung, was [Jede Statusänderung in Excel mit VBA protokollieren](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) als seine wichtigste Einschränkung behandelt. Im Websystem ist der Autor ein angemeldetes Konto, und der Änderungsdatensatz liegt in der Datenbank neben den Daten.",
      ],
    },
    {
      "heading": "Was explizit werden musste",
      "body": [
        "Eine Tabelle erledigt viel Arbeit stillschweigend, und eine Anwendung muss jedes Stück davon ausformulieren. Die Neuberechnung ist das offensichtliche Beispiel. In Excel ändert eine geänderte Marke sofort die SKU, den Namen und den Gruppenschlüssel. Im Webformular werden diese Werte im Code aus den ausgewählten Feldern und der gespeicherten Regel berechnet und müssen bei jeder Änderung einer Eingabe neu berechnet werden. Dazu gehört auch die Entscheidung, was mit einem Identifikator geschieht, der bereits gedruckt wurde.",
        "Konfiguration wurde zu Daten. Die Zusammensetzung der SKU war früher das, was die Formel sagte, eine Änderung bedeutete also, eine Formel zu bearbeiten und nach unten auszufüllen. Im Websystem ist sie eine gespeicherte Regel und lässt sich ohne Codeänderung ändern. Der Preis ist, dass eine Änderung der Regel nun die danach erzeugten SKUs betrifft, was eine Entscheidung erfordert, die das Ausfüllen einer Formel implizit getroffen hatte.",
        "Identität wurde zur Anforderung. Eine Arbeitsmappe weiß über ihre Nutzer nichts außer einem Anmeldenamen. Eine Webanwendung braucht Konten, Anmeldung, Passwortzurücksetzung und Routenschutz, bevor sie überhaupt irgendetwas tun kann. Das ist echte Arbeit, die die Tabelle nie gebraucht hat.",
      ],
    },
    {
      "heading": "Wofür die Zuordnung nützlich ist",
      "body": [
        "Für alle, die denselben Schritt planen, besteht die praktische Methode darin, jedes Blatt, jede Formel und jedes Makro der Arbeitsmappe aufzulisten und jedes in eine von drei Gruppen einzuordnen: Domäne (Namen und Bedeutungen exakt beibehalten), Behelfslösung (durch eine Struktur ersetzen, die das Problem unmöglich macht) oder implizites Verhalten (aufschreiben, denn die Anwendung erledigt es nicht von selbst). Für den Tracker ergibt das fast genau die Tabelle oben.",
        "Für mich hat sie einen zweiten Nutzen. Wenn sich das web-basierte ITMS falsch verhält, ist das Wissen darum, welches Tabellenverhalten eine Funktion ersetzt hat, oft der schnellste Weg zu verstehen, was die Nutzer von ihr erwarten. Der Etikettendruck ist ein Beispiel. Der Tracker druckte NIIMBOT-Etiketten aus den SKUs, die er erzeugte, und das web-basierte ITMS wird gerade an meine eigene Print Engine angebunden, die denselben Druckertyp ansteuert, und zwar über das Relay, das in [Eine andere Web-App über einen offenen Tab drucken lassen](/blog/cross-app-printing-broadcastchannel-web-locks) beschrieben ist. Diese Integration liegt auf einem Branch und wurde noch nicht gemergt.",
      ],
    },
  ],
};
