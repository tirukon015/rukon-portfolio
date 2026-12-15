// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Wiederkehrende Handarbeit durch Software ersetzen",
  "description": "Wie man erkennt, ob sich die Automatisierung einer wiederkehrenden manuellen Aufgabe wirklich lohnt, und was man prüfen sollte, bevor man etwas baut.",
  "tags": [
    "Automatisierung",
    "Geschäftssysteme",
  ],
  "sections": [
    {
      "heading": "Was bedeutet es, wiederkehrende Handarbeit durch Software zu ersetzen?",
      "body": [
        "Wiederkehrende Handarbeit durch Software zu ersetzen heißt, die Aufgaben zu finden, die Menschen immer wieder von Hand erledigen (dieselben Daten erneut abtippen, zwei Tabellen abgleichen, dasselbe Dokument wieder und wieder erstellen), und zu entscheiden, welche davon Software übernehmen sollte. Bei der Entscheidung geht es zuerst um Zuverlässigkeit und erst dann um Geschwindigkeit.",
      ],
    },
    {
      "heading": "Warum wiederkehrende operative Arbeit automatisieren?",
      "body": [
        "Nicht jede wiederkehrende Aufgabe lohnt die Automatisierung. Lohnend sind die, bei denen die manuelle Wiederholung zugleich die Fehlerquelle ist: Übertragungsfehler, vergessene Schritte, uneinheitliche Formatierung. Bei diesen Aufgaben bringt Software echte Zuverlässigkeit, nicht nur Tempo.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "RPOMS automatisiert genau diese Art von Wiederholung: Lieferpapiere werden aus einer Vorlage erzeugt, statt jedes Mal von Hand neu gezeichnet zu werden, und Bestand wird automatisch über einen Bericht abgebucht, statt danach eine separate Tabelle zu aktualisieren.",
        "Accessory Links, veröffentlicht am 6. November 2026, hat einen weiteren Tippschritt beseitigt: Jedes Router-Modell ist mit seinem Ladegerät, LAN-Kabel und seinen Kartons verknüpft, und ein Daily Report, der ohne Zubehörzeilen gespeichert wird, bucht diese bei der Variante mit dem größten Restbestand ab.",
      ],
    },
    {
      "heading": "Welche manuellen Aufgaben lohnen die Automatisierung?",
      "body": [
        "Eine manuelle Aufgabe lohnt die Automatisierung, wenn sie häufig vorkommt, Informationen kopiert, ohne Urteilsvermögen hinzuzufügen, Fehler teuer sind und sie einer Regel folgt, die stabil genug ist, um sie aufzuschreiben. Eine Aufgabe ist ein guter Kandidat, wenn die meisten dieser Punkte zutreffen.",
        {
          "items": [
            "Sie fällt jeden Tag oder jede Schicht an, nicht einmal im Quartal.",
            "Sie kopiert Informationen von einem Ort an einen anderen, ohne Urteilsvermögen hinzuzufügen.",
            "Ein Fehler dabei ist teuer oder später schwer zu erkennen.",
            "Die Regel dahinter ist stabil genug, um aufgeschrieben zu werden.",
          ],
        },
        "Die drei folgenden Beispiele stammen alle aus RPOMS, und jedes hat Tippen ersetzt, nicht Denken.",
      ],
    },
    {
      "heading": "Beispiel: Lieferpapiere aus der eigenen Vorlage des Büros",
      "body": [
        "Der Lieferschein wird aus dem eigenen Word-Dokument des Büros mit eingefüllten Angaben erzeugt, nicht neu gezeichnet. Diese Entscheidung hielt das Format bei, das der Kunde bereits erwartet. Sie hatte auch einen Haken: Word teilt eine Textzeile auf mehrere Runs auf, sodass ein Platzhalter an einer Stelle zerteilt und an einer anderen intakt sein kann, und genau deshalb arbeitet der Generator in zwei Durchgängen. Der Tracker exportiert nach Excel im Spaltenlayout, das die Tabelle des Kunden erwartet. Die Technik steht in [Eine Word-Vorlage in Node.js füllen, wenn Word Ihre Platzhalter zerteilt](/blog/fill-a-word-template-in-nodejs-with-jszip).",
      ],
    },
    {
      "heading": "Beispiel: Bestand, der sich selbst abbucht",
      "body": [
        "Die Produktionszahlen des Tages werden einmal erfasst. Das Speichern bucht im selben Schritt Bestand ab: Router nach angenommenen plus ausgemusterten, Ladegeräte und Kabel nach Verpackung. Niemand aktualisiert danach eine zweite Tabelle, und genau dieser Schritt ging früher verloren. Weil der Bestand aus dieser Historie abgeleitet statt gespeichert wird, korrigiert ein korrigierter Bericht auch den Bestand.",
      ],
    },
    {
      "heading": "Beispiel: Seriennummern, die gescannt und nie getippt werden",
      "body": [
        "Eine Lieferung wird durch das Scannen von Kartonnummern zusammengestellt. Die Seriennummern darin kommen aus dem Register und werden nie getippt. Das Modell jedes Routers wird anhand seiner Seriennummer über Regeln erkannt, die als Daten gespeichert sind, sodass ein neues Modell eine Regel braucht und kein Release. Beides beseitigt das Abtippen, die häufigste Ursache für eine falsche Seriennummer auf einem Dokument.",
      ],
    },
    {
      "heading": "Was sollte manuell bleiben?",
      "body": [
        "Entscheidungen. In RPOMS genehmigt oder lehnt ein Admin weiterhin eine Bestandsanforderung ab, nur ein Super Admin kann eine Lieferung annehmen, der etwas an ihrer Ladung fehlt, und ein Karton kann um eine markierte Seriennummer herum nur geschlossen werden, wenn jemand das bewusst erzwingt. Die Software beseitigt das Kopieren und lässt einen Menschen für die Ausnahme verantwortlich.",
      ],
    },
    {
      "heading": "Was sollten Sie prüfen, bevor Sie eine Aufgabe automatisieren?",
      "body": [
        "Automatisieren Sie Aufgaben, bei denen die manuelle Wiederholung zugleich die Stelle ist, an der sich Fehler einschleichen, nicht nur Aufgaben, die bloß lästig sind.",
        "Lassen Sie die automatisierte Version genau das tun, was die manuelle tat, es sei denn, es gibt einen klaren Grund für eine Änderung.",
        "Sorgen Sie für eine Möglichkeit zu sehen, was die Software getan hat und warum, damit sich eine falsche Ausgabe tatsächlich zurückverfolgen lässt.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Die besten Ziele für Automatisierung sind langweilig und fehleranfällig zugleich. Genau bei dieser Kombination verdient Software ihr Geld.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
