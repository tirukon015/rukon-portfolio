// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Konfigurationszustand berechnen statt speichern: ein Modell für drei Module",
  "description": "Wie RPOMS drei Definitionen eines Router-Modells zu einem Datensatz vereint hat und fehlerhafte Konfiguration per reiner Funktion statt per Issue-Tabelle meldet.",
  "tags": [
    "Stammdaten",
    "Datenqualität",
    "Konfiguration",
    "TypeScript",
    "PostgreSQL",
  ],
  "seoTitle": "Abgeleitete Konfigurationsprüfungen für geteilte Stammdaten",
  "sections": [
    {
      "heading": "Das Problem: ein Router-Modell, drei Definitionen",
      "body": [
        "In RPOMS, dem Betriebsmanagementsystem, das ich für eine Router-Refurbishment-Linie gebaut habe, wurde ein Router-Modell früher an drei Stellen beschrieben. Das Inventar hatte eine Bestandsvariante mit einem Namen. Das Seriennummernregister hatte Erkennungsregeln, die ein Modell als Text nannten. Das Ecommerce-Modul hatte einen Kurzcode, der auf jede Anfragenummer gedruckt wurde. Nichts verband die drei, also liefen sie auseinander.",
        "Das führte zu einem echten Fehler. Die Erkennungsregeln schrieben ein Modell `TPLink EX230V`, während das Inventar und jede daraus erstellte Anfrage dasselbe Modell `TP-Link EX230V` schrieben. Die Umbuchungsprüfung verglich Namen nur nach Groß-/Kleinschreibung und Leerzeichen, sodass ein Router, den die Regeln korrekt erkannt hatten, für eine Anfrage nach seinem eigenen Modell abgelehnt wurde. Dieser Artikel beschreibt, wie ich die Definitionen zusammengeführt habe und wie das System Konfigurationsprobleme jetzt meldet, bevor sie zu einem falschen Scan führen. Er richtet sich an alle, die Stammdaten pflegen, die mehrere Module lesen.",
      ],
    },
    {
      "heading": "Ein Datensatz und eine Regel für „dasselbe Modell“",
      "body": [
        "Ein Router-Modell ist jetzt eine Zeile im Inventar, und seine ID ist seine Identität. Erkennungsregeln zeigen per ID auf diese Zeile, und der Anfragecode ist in der Zeile selbst gespeichert. Namen sind weiterhin das, was Menschen eintippen, also entscheidet eine gemeinsame Funktion, wann zwei Namen dasselbe Modell meinen:",
        {
          "caption": "src/lib/model-identity.ts.",
        },
        "Der Schlüssel ignoriert Groß-/Kleinschreibung, Leerzeichen und Satzzeichen, sodass `TPLink EX230V`, `TP-Link EX230V` und `tp link ex230v` ein Modell sind, während zwei verschiedene Modellnummern zwei bleiben. Passt ein Name auf mehr als ein Modell, gibt die Funktion nichts zurück, statt zu raten. Fügt jemand einen neuen Modellnamen hinzu, wird er zuerst mit bestehenden Modellen abgeglichen, sodass eine abweichende Schreibweise mit dem bereits vorhandenen Modell verknüpft wird, statt ein zweites anzulegen.",
        "Dieser Schlüssel ist bewusst getrennt von einem älteren Schlüssel, der historische Bestandszeilen gruppiert und Satzzeichen beibehält. Diesen zu erweitern hätte Bestandszeilen zusammengeführt, die schon immer getrennt ausgewiesen wurden. Der neue Schlüssel entscheidet über die Identität für die Konfiguration und ändert nichts daran, wie die Vergangenheit ausgewiesen wird.",
      ],
    },
    {
      "heading": "Der Zustand ist eine reine Funktion der Konfiguration",
      "body": [
        "Die zweite Hälfte besteht darin, zu bemerken, wann die Konfiguration fehlerhaft ist. Der übliche Ansatz ist eine Issue-Tabelle: ein Problem erkennen, eine Zeile schreiben und jemanden sie als erledigt markieren lassen. Diese Tabelle muss dann mit den Daten, die sie beschreibt, synchron gehalten werden, und sie driftet genau so, wie diese Arbeit es verhindern sollte.",
        "RPOMS speichert keine Issues. `computeConfigHealth(variants, rules)` nimmt die Router-Modelle und die Erkennungsregeln und gibt jedes Problem zurück, das es sehen kann. Es läuft bei jeder Anfrage, die es braucht, und ein Issue verschwindet in dem Moment, in dem die verursachende Konfiguration korrigiert ist. Es gibt keinen Button „als erledigt markieren“ und nichts, das der Wahrheit widersprechen kann.",
        {
          "head": [
            "Issue",
            "Bedeutung",
          ],
          "rows": [
            [
              "Doppeltes Modell",
              "Zwei Inventarmodelle sind ein Modell in unterschiedlicher Schreibweise",
            ],
            [
              "Seriennummernpräfix fehlt",
              "Keine Erkennungsregel nennt dieses Modell",
            ],
            [
              "Seriennummernlänge fehlt",
              "Die Regeln des Modells akzeptieren eine Seriennummer beliebiger Länge",
            ],
            [
              "Regel nennt kein bekanntes Modell",
              "Der Modelltext einer Regel passt zu keinem Inventarmodell oder zu mehreren",
            ],
            [
              "Widersprüchliche Regeln",
              "Zwei Regeln mit demselben Präfix und derselben Länge nennen verschiedene Modelle",
            ],
            [
              "Anfragecode unbestätigt / fehlt / ungültig",
              "Der Code ist nur ein Vorschlag, kann nicht sicher vorgeschlagen werden oder hat die falsche Form",
            ],
          ],
          "caption": "Die acht Issue-Codes, gruppiert. Alle sind ausschließlich Konfigurationsprobleme.",
        },
        "Betriebliche Ablehnungen sind bewusst ausgenommen: Eine unbekannte Seriennummer, zu wenig Bestand oder ein voller Monat wird von der Aktion beantwortet, die darauf gestoßen ist, in genau diesem Moment, und wird hier nie zu einem Badge.",
        "Jedes Issue hat eine stabile ID der Form `module:code:subject`, wobei das Subjekt das Modell, die Regel oder die Menge widersprüchlicher Regeln ist. Ein zugrunde liegendes Problem ist eine ID, egal auf wie vielen Bildschirmen es erscheint, und Badges zählen IDs, sodass ein Konflikt zwischen zwei Modellen nicht doppelt gezählt wird. Die Funktion wird mit dem Browser geteilt. Die Bildschirme, auf denen ein Issue behoben wird, führen dieselbe Funktion erneut aus wie das Badge der Navigation, sodass eine Korrektur nicht die Liste leeren und das Badge stehen lassen kann.",
      ],
    },
    {
      "heading": "Wo Issues erscheinen und wer sie behebt",
      "body": [
        "Issues erscheinen in den Konfigurations-Tabs für Super Admins, als einzeiliger Streifen oben in jedem betroffenen Modul, der sagt, wie viele es gibt und wo sie zu beheben sind, und in einer Liste „Handlungsbedarf“ mit der Korrektur neben jedem Eintrag. Der Streifen ist ein Statusbereich, sodass ein Screenreader nach einer Korrektur die neue Anzahl ansagt, ohne den Fokus zu verschieben. Jeder Schreibvorgang in der Konfiguration ist Super Admins vorbehalten.",
        "Anfragecodes folgen einer strengeren Regel als die übrigen Einstellungen, weil sie auf Dokumente gedruckt werden. Ein Code aus der vereinbarten Tabelle oder einer, den ein Super Admin eingetippt und gespeichert hat, gilt als bestätigt. Ein Code, den das Programm aus dem Modellnamen vorgeschlagen hat, gilt erst, wenn ein Super Admin ihn annimmt. Das Ecommerce-Team kann für ein Modell keine Anfrage stellen, bevor sein Code bestätigt ist. Ein Vorschlag, der mit dem Code eines anderen Modells kollidieren würde, wird gar nicht erst angeboten.",
      ],
    },
    {
      "heading": "Die Datenbank ablehnen lassen, was der Bildschirm ablehnen soll",
      "body": [
        "Ein Modell, auf das noch Erkennungsregeln zeigen, darf nicht löschbar sein, sonst würden diese Regeln stillschweigend verwaisen. Der Bildschirm lehnt das ab. Die Datenbank ebenso: Die Verknüpfung von Regel zu Modell ist ein Fremdschlüssel mit `ON DELETE RESTRICT`. Er wurde als `NOT VALID` hinzugefügt und dann validiert, und bestehende Regeln wurden nur dort verknüpft, wo der Modellname der Regel auf genau ein Modell passte. Alles andere blieb unverknüpft und erscheint als Issue, statt geraten zu werden.",
        "Die Schemaänderung war additiv: neue Spalten, die null sein dürfen, ein Index und das Constraint. Vor dem Release baute ein Test eine Datenbank in Produktionsform mit befüllten Tabellen, wandte die Migration an und prüfte, dass jeder vorhandene Wert danach identisch war. Die Funktion ging mit dem Release vom 28. September 2026 in Produktion. Ihre Konfigurationsbildschirme sind Super Admins vorbehalten, und wie beim Register liegen ihre Schreibvorgänge hinter der Schreibsperre der Produktion.",
      ],
    },
    {
      "heading": "Was sich verallgemeinern lässt",
      "body": [
        {
          "items": [
            "Geben Sie geteilten Stammdaten einen Datensatz und eine Identität, und lassen Sie jedes Modul per ID darauf zeigen.",
            "Definieren Sie „dasselbe“ einmal, in einer reinen Funktion, die Browser und Server nutzen, und verweigern Sie die Wahl, wenn es zwei Kandidaten gibt.",
            "Berechnen Sie Datenqualitätsprobleme aus den Daten, statt sie zu speichern. Gespeicherte Issues driften; abgeleitete können das nicht.",
            "Halten Sie Konfigurationsprobleme getrennt von betrieblichen Ablehnungen.",
            "Sichern Sie die Regeln des Bildschirms mit Datenbank-Constraints ab, und füllen Sie nie nachträglich eine Verknüpfung, die Sie raten müssten.",
          ],
        },
        "Die hier validierten Erkennungsregeln sind in [Ein Gerätemodell anhand der Seriennummer erkennen](/blog/serial-number-model-detection-by-prefix-rules) beschrieben, und die Anfragecodes erscheinen in [Monatliche Anfragenummern ohne Lücken](/blog/gapless-monthly-request-numbers-in-postgres). Beides ist Teil von [RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
