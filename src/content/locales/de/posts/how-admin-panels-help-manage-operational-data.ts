// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wie Admin-Panels bei der Verwaltung operativer Daten helfen",
  "description": "Was ein gut gestaltetes Admin-Panel für ein Produktions- oder Betriebsmanagementsystem über reine CRUD-Bildschirme hinaus tatsächlich leisten muss.",
  "tags": [
    "Admin-Systeme",
    "Softwareentwicklung",
    "Daten",
  ],
  "sections": [
    {
      "heading": "Was ist ein Admin-Panel für operative Daten?",
      "body": [
        "Ein Admin-Panel für ein Betriebsmanagementsystem ist die Oberfläche, über die Mitarbeiter die Daten eingeben, korrigieren und prüfen, die ein physischer Prozess erzeugt: Berichte, Register, Bestand, Lieferungen. Hier werden die Regeln des Betriebs durchgesetzt, und damit entscheidet es, ob man den Daten später trauen kann.",
      ],
    },
    {
      "heading": "Warum braucht ein Betriebsteam ein eigens gebautes Admin-Panel?",
      "body": [
        "Bei einem internen, operativen Tool ist das Admin-Panel kein Nebenfeature, es ist der Großteil des Produkts. Wer es täglich nutzt, beurteilt das gesamte System danach, wie gut es zum tatsächlichen Arbeitsablauf passt, nicht danach, wie das Dashboard aussieht.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "In RPOMS umfasst die Admin-Seite tägliche Produktionsberichte, ein Seriennummernregister, Verpackung, Lieferung, Personal, Bestand und Berichtsverlauf. Jeder Bereich ist auf eine bestimmte Aufgabe in der Halle zugeschnitten, statt ein generischer Dateneingabebildschirm zu sein, denn die Aufgaben selbst sind verschieden.",
        "Zugriff wird pro Person und pro Service gewährt. Im November 2026 erhielt die Zugriffsverwaltung eine Supervisor-Vorlage für den Tagesbetrieb, getrennt von der Grenze, die nur dem Eigentümer vorbehalten ist, wobei Aktionen der einzelnen Person zugeordnet werden statt einer geteilten Rolle.",
      ],
    },
    {
      "heading": "Welche Bildschirme braucht ein Admin-Panel für den Betrieb?",
      "body": [
        "Ein Admin-Panel für den Betrieb braucht einen Bildschirm pro Aufgabe, mit der Regel, von der diese Aufgabe abhängt, direkt im Bildschirm eingebaut. Das sind die Admin-Bildschirme von RPOMS und was jeder von ihnen verweigert.",
        {
          "head": [
            "Bildschirm",
            "Die Aufgabe",
            "Die Regel, die er durchsetzt",
          ],
          "rows": [
            [
              "Daily Production Report",
              "Die Zahlen des Tages einmal eingeben",
              "Speichern aktualisiert das Dashboard und bucht im selben Schritt Bestand ab",
            ],
            [
              "Seriennummernregister",
              "Jeden Router mit Seriennummer, Modell, Abnehmer und Zeit erfassen",
              "Eine Seriennummer, die keine Regel erkennt, wird behalten, markiert und zuerst aufgeführt",
            ],
            [
              "Verpackung",
              "Seriennummern in einen nummerierten Karton scannen",
              "Eine unbekannte, nicht abgenommene oder bereits verpackte Seriennummer wird markiert, und der Karton lässt sich mit ihr nicht schließen, es sei denn, das Schließen wird bewusst erzwungen",
            ],
            [
              "Lieferung",
              "Eine Lieferung durch Scannen von Kartonnummern zusammenstellen",
              "Sie kann erst gespeichert werden, wenn die gescannte Ladung der Menge entspricht, für die sie angelegt wurde",
            ],
            [
              "Bestand",
              "Sehen, was von jedem Artikel und Modell übrig ist",
              "Bestand wird aus Buchungen und Verbrauch abgeleitet, nie als Saldo gespeichert",
            ],
            [
              "Personal",
              "Die Leistung jeder Person mit einem Soll vergleichen",
              "Sollwerte lassen sich pro Abteilung, pro Tag oder für eine Person an einem Tag festlegen",
            ],
            [
              "Berichtsverlauf",
              "Einen früheren Tag finden",
              "Durchsuchbar nach Datum und Charge, als PDF exportierbar",
            ],
          ],
        },
        "Der Lieferbildschirm wird ausführlich beschrieben in [Ein Liefermodul entwerfen: Kartons scannen, nie Seriennummern tippen, einfrieren, was das Haus verlassen hat](/blog/delivery-module-scan-boxes-never-type-serials).",
      ],
    },
    {
      "heading": "Wer darf was ändern?",
      "body": [
        "RPOMS begann mit vier Rollen: Viewer, Ecommerce, Admin und Super Admin, jede mit eigenen Zugangsdaten. Eine Rolle, deren Passwort nicht konfiguriert ist, wird komplett abgeschaltet. Jede Konfigurationsänderung ist ausschließlich dem Super Admin vorbehalten, und nur ein Super Admin kann eine Lieferung annehmen, deren Ladung unvollständig ist.",
        "Der Server verlässt sich bei den Summen nicht auf das Wort eines Admins. Bei einem normalen Admin berechnet er Accepted, Cleaned, Packaged und Completed aus den Personalzeilen neu, friert Charge und Soll ein und lässt eine bestehende Leistung nur wachsen. Ein Berechtigungsmodell, das nur in der Oberfläche existiert, ist eine Empfehlung. Die Prüfungen müssen dort laufen, wo die Daten geschrieben werden.",
        "Eine Einschränkung sollte man benennen: Geteilte Passwort-Logins pro Rolle existieren weiterhin neben den im November 2026 hinzugekommenen namentlichen Konten, und Aktionen über diese Logins werden einer Rolle zugeordnet, nicht einer Person.",
      ],
    },
    {
      "heading": "Wie verhindert ein Admin-Panel, dass sich zwei Personen gegenseitig überschreiben?",
      "body": [
        "Indem jeder Datensatz eine Revision erhält und ein Speichern auf Basis einer veralteten Revision abgelehnt wird. Speicherten zwei Admins denselben Tag, ersetzte früher der zweite stillschweigend den ersten. Jetzt trägt jedes Speichern die Revision der Zeile, und eine veraltete wird mit der Aufforderung abgelehnt, neu zu laden. Dieser Mechanismus wird beschrieben in [Optimistische Nebenläufigkeit für einen Postgres-Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
        "Zwei verwandte Schutzmechanismen stehen daneben. Importe werden gestuft, sodass Probleme sichtbar werden, bevor etwas geschrieben wird, behandelt in [Gestufter CSV-Import](/blog/staged-csv-import-for-operational-data), und destruktive Aktionen werden mit dem vorherigen Zustand protokolliert, behandelt in [Ein Append-only-Audit-Log, das behält, was gelöscht wurde](/blog/audit-log-with-before-snapshots-for-destructive-actions).",
      ],
    },
    {
      "heading": "Was macht ein Admin-Panel passend zur Arbeit?",
      "body": [
        "Jeden Admin-Bildschirm um eine konkrete, echte Aufgabe herum gestalten, nicht nach einem generischen Muster aus Tabelle und Formular.",
        "Wo möglich gegen die Realität validieren. Ein Verpackungsbildschirm kann eine Seriennummer mit dem Register abgleichen, statt einer manuellen Eingabe zu vertrauen.",
        "Fehler früh sichtbar machen. Einen Import zu stufen, damit Duplikate auftauchen, bevor etwas geschrieben wird, ist besser, als sie hinterher zu finden.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Ein gutes Admin-Panel wird daran gemessen, wie wenig Reibung es der Arbeit hinzufügt, die ohnehin erledigt werden muss, nicht daran, wie viel es technisch kann.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
