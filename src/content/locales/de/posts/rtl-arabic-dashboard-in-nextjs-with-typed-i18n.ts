// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Arabisch (RTL) für ein Next.js-Dashboard, ohne die ganze App zu übersetzen",
  "description": "Das RPOMS-Dashboard auf Arabisch: ein typisiertes Wörterbuch, das den Build scheitern lässt, dir auf einem Wrapper statt <html>, ein LTR-Diagramm und lateinische Ziffern.",
  "tags": [
    "i18n",
    "RTL",
    "Arabisch",
    "Next.js",
    "TypeScript",
    "Dashboard",
  ],
  "seoTitle": "Arabisches RTL-Dashboard in Next.js mit typisiertem i18n",
  "sections": [
    {
      "heading": "Das Problem: Eine Ansicht braucht eine zweite Sprache, der Rest nicht",
      "body": [
        "Das RPOMS-Dashboard, das zeigt, wie die Linie zur Aufbereitung von Routern heute läuft, wird von Menschen gelesen, die nicht alle Englisch lesen. Im Juli 2026 habe ich es zusätzlich auf Arabisch veröffentlicht. Das Admin-Panel, in dem Berichte erfasst und Bestände verwaltet werden, blieb rein englisch. Diese Einschränkung prägte jede der folgenden Entscheidungen: Ich brauchte Arabisch von rechts nach links in einem Teil einer Next.js-App-Router-Anwendung, ohne den Rest umzudrehen, und ohne eine Übersetzung, die unbemerkt veralten konnte.",
        "Dieser Artikel richtet sich an Entwickler, die einem Teil einer Next.js-App eine Sprache mit Leserichtung von rechts nach links hinzufügen. Er behandelt den Typ, der Übersetzungen vollständig hält, wo Locale und Richtung leben, was nicht gespiegelt werden sollte und wie Zahlen formatiert werden.",
      ],
    },
    {
      "heading": "Ein gegen Englisch typisiertes Wörterbuch lässt den Build scheitern",
      "body": [
        "Englisch ist das Quellwörterbuch, deklariert mit `as const`. Ein Mapped Type macht aus seiner Form den Vertrag, den jede andere Sprache erfüllen muss: dieselben Schlüssel, und jedes Blatt ein String.",
        {
          "caption": "src/lib/i18n/dictionaries/en.ts und ar.ts.",
        },
        "Kommt im Englischen ein String hinzu, scheitert der Build, bis die arabische Datei ihn liefert. Eine Sprache kann nicht halb übersetzt bleiben, ohne dass es jemand merkt, und eine halb übersetzte Ansicht ist genau das, was Menschen zurück zum Englischen wechseln und der Übersetzung nicht mehr trauen lässt. Die Liste der Sprachen ist ein einziges Array aus `{ code, label, dir }`, und der Sprachumschalter baut sich daraus selbst, sodass die nächste Sprache (Bangla ist geplant, nicht erledigt) einen Eintrag und eine Wörterbuchdatei bedeutet.",
        "Die Wortstellung ist die andere Falle. Arabisch stellt einen Wert oft an den Anfang, wo Englisch ihn ans Ende setzt. Übersetzte Strings bekommen daher nie Werte in englischer Reihenfolge angeklebt; sie enthalten benannte Platzhalter, `\"{count} used today\"`, und eine kleine `fill()`-Funktion setzt sie ein, sodass jede Übersetzung die Werte dort platziert, wo ihre eigene Grammatik sie haben will.",
      ],
    },
    {
      "heading": "Ein Cookie statt eines URL-Segments, und dir auf einem Wrapper statt auf <html>",
      "body": [
        "Die meisten i18n-Anleitungen für Next.js legen die Locale in die URL: `/en/...` und `/ar/...`. Das hätte jede Admin-Route ohne Nutzen unter ein Locale-Präfix verschoben, solange diese Seiten englisch bleiben. Die Auswahl wird stattdessen in einem Cookie gespeichert, das beim Rendern des Dashboards auf dem Server gelesen wird. Die Seite wird ohnehin pro Request gerendert, also kostet das Lesen eines Cookies nichts. Ein unbekannter oder veralteter Wert fällt auf Englisch zurück, statt einen Fehler auszulösen.",
        "Aus demselben Grund werden `lang` und `dir` auf dem eigenen Wrapper-Element des Dashboards gesetzt, nicht auf `<html>`:",
        {},
        "`dir=\"rtl\"` auf `<html>` hätte auch das Admin-Panel umgedreht und englischen Text von rechts nach links angeordnet. Innerhalb des Dashboards wurden physische Abstandsklassen (linke und rechte Margins und Paddings) durch logische (Start und Ende) ersetzt, sodass sie der Leserichtung folgen.",
        "Der Umschalter schreibt das Cookie direkt im Browser und ruft `router.refresh()` auf. Er ruft bewusst keine API-Route auf. Die Produktion läuft hinter einer Schreibsperre, die jeden Schreibzugriff außer der Anmeldung und dem Tagesbericht ablehnt, und ein Sprachwechsel, der von einem POST abhinge, würde genau dort nicht mehr funktionieren, wo er gebraucht wird.",
      ],
    },
    {
      "heading": "Was nicht gespiegelt werden sollte",
      "body": [
        "Das Layout zu spiegeln ist für Text, Karten und Navigation richtig. Für eine Zeitreihe ist es falsch. Das Diagramm zum Produktionstrend ist in beiden Sprachen fest von links nach rechts ausgerichtet:",
        {},
        "Die Beschriftungen rund um das Diagramm werden trotzdem übersetzt. Eigennamen bleiben ebenfalls in lateinischer Schrift: Der Produktname, die Firmennamen des Programms, Chargennummern und Router-Modelle erscheinen so auf den Papieren und an den Geräten, und eine arabische Wiedergabe würde nicht mehr mit dem übereinstimmen, was der Leser in der Hand hält.",
      ],
    },
    {
      "heading": "Arabischer Text, lateinische Ziffern",
      "body": [
        "Je nach Locale-Daten formatiert `Intl` ein einfaches `ar` möglicherweise mit arabisch-indischen Ziffern. Ich habe mit der Unicode-Erweiterung `nu-latn` ausdrücklich lateinische Ziffern angefordert, damit das Ergebnis nicht davon abhängt:",
        {},
        "Das Dashboard wird neben Seriennummern, Kartonnummern und Lieferpapieren gelesen, alle mit lateinischen Ziffern. Eine Zahl, die zwischen dem Bildschirm und dem Dokument, mit dem sie abgeglichen wird, ihre Form ändert, ist schlechter als eine, die lesbar bleibt. Das ist eine Abwägung für diesen Kontext, keine allgemeine Regel für arabische Oberflächen.",
      ],
    },
    {
      "heading": "Checkliste für eine teilweise RTL-Einführung",
      "body": [
        {
          "items": [
            "Typisieren Sie jede Übersetzung gegen das Quellwörterbuch, damit ein fehlender String den Build scheitern lässt.",
            "Verwenden Sie benannte Platzhalter, nie String-Verkettung in englischer Wortstellung.",
            "Wenn nur ein Teil der App übersetzt ist, halten Sie die Locale aus der URL heraus und beschränken Sie `dir` auf diesen Teil.",
            "Ersetzen Sie im RTL-Bereich physische Abstände durch logische Eigenschaften.",
            "Lassen Sie Zeitachsen und andere von Natur aus gerichtete Diagramme von links nach rechts laufen und übersetzen Sie deren Beschriftungen.",
            "Entscheiden Sie bewusst über Ziffern und Eigennamen, ausgehend von den Dokumenten, mit denen Menschen den Bildschirm abgleichen.",
            "Sorgen Sie dafür, dass der Sprachwechsel ohne Schreibzugriff auf dem Server funktioniert.",
          ],
        },
        "Das Dashboard ist das öffentliche, rein lesende Gesicht von [RPOMS](/work/rpoms) und wird seit Juli 2026 auf Englisch und Arabisch veröffentlicht. Wie die Schreibsperre in Produktion funktioniert, behandelt ein eigener Artikel über den [Read-only-Modus in Next.js-Middleware](/blog/production-write-lock-read-only-mode-nextjs-middleware). Das Admin-Panel ist weiterhin nur auf Englisch, und seine Übersetzung steht im Backlog.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
