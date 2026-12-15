// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Was ist ein Produktionsmanagementsystem?",
  "description": "Eine klare Erklärung, was Software für Produktionsmanagement tatsächlich tut und warum sie ein anderes Problem löst als eine generische Business-App.",
  "tags": [
    "Produktionssysteme",
    "Betrieb",
  ],
  "sections": [
    {
      "heading": "Was ist ein Produktionsmanagementsystem?",
      "body": [
        "Ein Produktionsmanagementsystem ist Software, die einen physischen Prozess verfolgt, während er stattfindet: Einheiten, die hereinkommen, Phasen durchlaufen und wieder hinausgehen, wobei die Daten mit dem übereinstimmen, was in der Halle tatsächlich zutrifft. Es ist keine generische CRUD-App mit zusätzlichen Feldern. Es ist Software, die direkt einer Abfolge realer, physischer Schritte nachgebildet ist, sodass sich eine Zahl auf einem Dashboard auf das Ereignis zurückführen lässt, das sie erzeugt hat.",
      ],
    },
    {
      "heading": "Warum braucht eine Produktionslinie ein Produktionsmanagementsystem?",
      "body": [
        "Die meiste Business-Software verwaltet Datensätze. Ein Produktionssystem muss einen Zustand verwalten, der sich ständig und physisch ändert: Bestände, die steigen und sinken, Einheiten, die zwischen Phasen wandern, Menschen, die an verschiedenen Stellen verschiedene Aufgaben erledigen. Stimmt das Modell des Prozesses in der Software nicht mit dem realen Prozess überein, verlieren die Daten unbemerkt ihre Vertrauenswürdigkeit, und niemand merkt es, bis ein Bericht nicht aufgeht.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "Ich habe RPOMS konzipiert und gebaut, um eine Produktionslinie zur Aufbereitung von Routern zu betreiben: Annahme, Reinigung, Verpackung und Auslieferung. Die Struktur des Systems folgt direkt diesen Phasen, nicht einer generischen Vorlage, denn eine generische Vorlage hätte die Einschränkungen übersehen, die in dieser Halle tatsächlich zählen (Details in der RPOMS-Fallstudie).",
        "Bis zum 30. November 2026 war diese Struktur auf 62 Seiten und 157 API-Route-Handler angewachsen, rund 173,000 Zeilen TypeScript, mit 3,666 automatisierten Tests, die in CI bestehen.",
      ],
    },
    {
      "heading": "Was verfolgt ein Produktionsmanagementsystem?",
      "body": [
        "Ein Produktionsmanagementsystem verfolgt vier Dinge: jede Einheit anhand ihrer Identität, die Phasen, die sie durchläuft, die dabei verbrauchten Materialien und die Menschen, die die Arbeit erledigen. Die Beziehungen zwischen ihnen zählen mehr als jedes einzelne davon.",
        {
          "items": [
            "Einheiten, nach Identität. In RPOMS wird jeder Router mit Seriennummer und Modell erfasst, dazu wer ihn wann angenommen hat.",
            "Phasen. Annahme, Reinigung, Verpacken in einen nummerierten Karton und Auslieferung sind getrennte Ereignisse, jedes mit eigenem Bildschirm und eigenen Regeln.",
            "Verbrauchsmaterial. Router, Ladegeräte, Kabel und Kartons werden abgebucht, sobald die Arbeit gemeldet wird, nicht nachträglich separat gezählt.",
            "Menschen und Leistung. Die angenommenen, gereinigten und verpackten Zahlen jeder Person werden an einem Ziel gemessen, das sich pro Abteilung, pro Tag oder für eine Person an einem Tag festlegen lässt.",
          ],
        },
        "Auch die Unterlagen sind Teil des Modells. Eine Lieferung entsteht durch das Scannen von Kartonnummern, und der Lieferschein, den der Kunde erhält, wird aus genau diesem Datensatz erzeugt. So kann das Dokument nichts aussagen, was das System nicht weiß.",
      ],
    },
    {
      "heading": "Wie unterscheidet sich ein Produktionsmanagementsystem von einem ERP, einem WMS oder einer Tabelle?",
      "body": [
        "Ein Produktionsmanagementsystem bildet die Ereignisse eines physischen Prozesses ab. Eine ERP- oder WMS-Suite bildet ein ganzes Unternehmen ab, und eine Tabelle bildet gar nichts ab. Die Kategorien überschneiden sich, und die nützliche Unterscheidung ist, was jede als maßgebliche Datenquelle behandelt.",
        {
          "head": [
            "Werkzeug",
            "Maßgebliche Datenquelle",
            "Wo es an einer Produktionslinie nicht ausreicht",
          ],
          "rows": [
            [
              "Geteilte Tabelle",
              "Was auch immer die neueste Kopie sagt",
              "Validiert nicht, hat keinen Audit-Trail und ist keine einzige Quelle mehr, sobald jemand eine private Kopie behält",
            ],
            [
              "Generische Business-App",
              "Datensätze in Tabellen",
              "Verwaltet Datensätze gut, hat aber kein Modell von Phasen, Materialverbrauch oder davon, wer welchen Schritt erledigt hat",
            ],
            [
              "Kommerzielle ERP- oder WMS-Suite",
              "Ein breites, unternehmensweites Modell",
              "Deckt Finanzen, Beschaffung und Personalwesen ab, die eine einzelne Linie nicht braucht, und muss an die realen Regeln der Linie angepasst werden",
            ],
            [
              "Produktionsmanagementsystem",
              "Die Ereignisse eines physischen Prozesses",
              "Bewusst eng: Es erledigt einen Betriebsablauf richtig und sonst nichts",
            ],
          ],
        },
        "RPOMS ähnelt einem WMS/ERP in der Form, nicht im Umfang. Es gibt kein Modul für Finanzen, Beschaffung oder Personalwesen. Was es mit dieser Kategorie teilt, ist die Struktur: ein operatives Datenmodell, aus dem Lager, Produktion, Auslieferung, Personal und Berichtswesen alle lesen. Die Tabellenseite dieses Vergleichs behandelt [Typische Probleme bei der manuellen Produktionsverfolgung mit Tabellen](/blog/common-problems-manual-production-tracking).",
      ],
    },
    {
      "heading": "Warum Aufbereitung ein anderes Problem ist als Fertigung",
      "body": [
        "Die Linie, die RPOMS betreibt, bereitet gebrauchte Router in Chargen auf, jede mit einem Ziel. Die Geräte kommen in unbekanntem Zustand und unvorhersehbarer Menge an, und jedes trägt eine Seriennummer, die das System nicht wählen kann. Ein Fertigungssystem kann seine Eingaben voraussetzen. Ein Aufbereitungssystem muss identifizieren, was auch immer ankommt. Deshalb wird das Modell aus der Seriennummer über [als Daten gespeicherte Präfixregeln](/blog/serial-number-model-detection-by-prefix-rules) erkannt, und deshalb wird eine Seriennummer, die keine Regel erkennt, behalten, markiert und oben in der Liste angezeigt, statt abgelehnt zu werden.",
      ],
    },
    {
      "heading": "Drei Regeln, die das Modell ehrlich halten",
      "body": [
        {
          "items": [
            "In die sichere Richtung scheitern. Ein fehlendes Passwort deaktiviert diese Anmeldung, ein fehlendes Session-Secret stoppt die Anwendung in Produktion, und ein Preview-Deployment, das auf die Produktionsdatenbank zeigt, verweigert die Auslieferung.",
            "Jede Zahl nachvollziehbar halten. Der Bestand wird nie als Saldo gespeichert. Der Restbestand ist das Eingebuchte minus das Verbrauchte, berechnet beim Lesen, sodass sich eine Zahl, die falsch aussieht, bis zu dem Tag zurückverfolgen lässt, der sie erzeugt hat. Die Mechanik steht in [Bestand, den man nie speichert](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
            "Jede Geschäftsregel an genau einer Stelle halten. Die Rechnung, wie viele Verpackungskartons die Tagesleistung verbraucht, liegt in einem einzigen Modul, das Berichtsformular, Lager und Ecommerce-Planer alle aufrufen, sodass sie sich über denselben Tag nicht uneinig sein können.",
          ],
        },
        "Das System ist auch ehrlich darüber, was es nicht abbildet. Die Reinigung wird nur als tägliche Zahl pro Person erfasst. Es gibt keinen Reinigungsstatus pro Seriennummer, und die Software tut nicht so, als gäbe es ihn.",
      ],
    },
    {
      "heading": "Was sollte ein Produktionsmanagementsystem richtig machen?",
      "body": [
        "Die Phasen in der Software sollten den Phasen in der Realität entsprechen, nicht einer idealisierten Version davon.",
        "Einmal eingegebene Daten sollten alles Nachgelagerte aktualisieren (Bestand, Berichte, Dashboards), statt erneut eingegeben werden zu müssen.",
        "Das System sollte Probleme (eine nicht passende Zählung, einen doppelten Scan) dort abfangen, wo sie entstehen, nicht Wochen später in einem Bericht.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Ein Produktionsmanagementsystem verdient seinen Platz, indem es ein genaues, aktuelles Modell eines physischen Prozesses ist, nicht dadurch, dass es mehr Felder hat als eine Tabelle.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
