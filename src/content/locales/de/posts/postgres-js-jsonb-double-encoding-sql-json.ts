// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js speicherte meine JSON-Arrays als Strings in jsonb",
  "description": "JSON.stringify(x)::jsonb über postgres.js kodiert den Wert doppelt, sodass jsonb einen String statt eines Arrays enthält. Symptom, Fix mit sql.json() und Umgang mit Altdaten.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "jsonb",
    "Node.js",
    "Debugging",
  ],
  "seoTitle": "postgres.js: jsonb doppelt kodiert – sql.json() verwenden",
  "sections": [
    {
      "heading": "Ein Lieferschein voller Klammern und einzelner Ziffern",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, speichert einige Listen als `jsonb`: die Seriennummern in jedem gelieferten Karton, die Adresszeilen eines Lieferorts und welche Lieferungen ein Lieferauftrag abdeckt. Ein frühes Symptom war ein Lieferschein mit einer Spalte aus Klammern und einzelnen Ziffern, wo Seriennummern hätten stehen sollen. Code, der über ein vermeintliches Array iterierte, iterierte über einen String, ein Zeichen pro Zeile.",
        "Die Leseseite wurde schnell defensiv: Ein `jsonb`-Wert, der als Text zurückkommt, wird erneut geparst. Später fand ich einen Weg, auf dem solche Werte auf der Schreibseite entstehen, und es ist ein Verhalten von postgres.js, das man kennen sollte, wenn man `jsonb` aus Node schreibt.",
      ],
    },
    {
      "heading": "JSON.stringify plus ::jsonb kodiert doppelt",
      "body": [
        "Die Schreibzugriffe sahen vernünftig aus:",
        {
          "caption": "Zur Veranschaulichung; die Schreibzugriffe in RPOMS hatten diese Form.",
        },
        "postgres.js serialisiert einen JavaScript-Wert für einen `jsonb`-Parameter selbst. Bekommt es einen String, der bereits JSON enthält, kodiert es diesen String als JSON-String. PostgreSQL speichert dann einen `jsonb`-Wert vom Typ `string`, der den Text eines Arrays enthält, statt des Arrays selbst. Es gibt keinen Fehler. Lesezugriffe in JavaScript erhalten einen String zurück, und alles, was `Array.isArray` prüft oder einen `jsonb`-Operator verwendet, sieht die falsche Form.",
        "Ich bin darauf gestoßen, als ich im September 2026 ein Audit zur Launch-Bereitschaft abarbeitete (daraus wurde Befund F-40), bei den Spalten von `delivery_orders` und `delivery_locations`.",
      ],
    },
    {
      "heading": "Der Fix: den Wert an sql.json() übergeben",
      "body": [
        {
          "caption": "Aus dem Delivery-Store von RPOMS, gekürzt.",
        },
        "`sql.json()` teilt dem Treiber mit, dass der Wert JSON ist und genau einmal kodiert werden soll. Das Array kommt als Array an. Es gibt einen TypeScript-Haken: postgres.js typisiert seine JSON-Werte mit einer Index-Signatur, die ein TypeScript-Interface nie erfüllt, egal wie schlicht seine Felder sind. Statt an jeder Aufrufstelle zu casten, hat der Store einen kleinen Helfer, der das einmal zusichert, mit einem Kommentar, der den Grund erklärt.",
      ],
    },
    {
      "heading": "Leben mit Zeilen, die bereits die falsche Form haben",
      "body": [
        "Die Korrektur der Schreibzugriffe repariert keine Zeilen, die vor der Änderung geschrieben wurden, und sie ohne Not direkt umzuschreiben wollte ich nicht. Die Spalte enthält also zwei Formen, und der Code sagt das auch:",
        {
          "items": [
            "Lesezugriffe akzeptieren beide. Ein Helfer nimmt ein Array oder einen String an, der sich als JSON-Array parsen lässt, und behandelt jeden anderen String als Einzelwert, statt ihn zu verwerfen.",
            "Operatoren, die die `jsonb`-Struktur prüfen, etwa `@>` und `?`, sehen nur korrekt gespeicherte Arrays. Wo eine Abfrage beide Formen treffen muss, fällt die Entscheidung in JavaScript, nachdem jede Kandidatenzeile durch den toleranten Helfer gelesen wurde.",
            "Wird eine solche Zeile zurückgeschrieben, läuft sie durch `sql.json()` und verlässt den Code in der richtigen Form. Zeilen werden umgewandelt, sobald sie angefasst werden.",
          ],
        },
        "Am wichtigsten war das beim Löschen einer Lieferung. Wird eine Lieferung entfernt, wird ihre ID aus jedem Lieferauftrag gestrichen, der sie auflistet, und genau diese Liste war eine der doppelt kodierten Spalten. Eine `jsonb`-Containment-Abfrage hätte die älteren Zeilen also übersehen.",
        {
          "label": "So prüfen Sie Ihre eigene Datenbank",
          "text": "`SELECT jsonb_typeof(col), count(*) FROM t GROUP BY 1;` zeigt, ob eine Spalte, die Arrays enthalten sollte, auch Strings enthält.",
        },
        "Wie bei [dem timestamptz-Mikrosekunden-Bug](/blog/postgres-js-timestamptz-microseconds-lost-in-binding) macht der Treiber hier etwas Vernünftiges mit dem, was er bekommt, und der Fehler liegt in dem, was er bekommen hat. Das System ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
