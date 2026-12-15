// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine handgebaute statische Website verifizieren",
  "description": "Handgeschriebenes HTML hat keinen Typechecker und keinen Test-Runner. Bei einem Produktions-Build habe ich die Garantien stattdessen selbst geschrieben, als Post-Build-Skript.",
  "tags": [
    "HTML",
    "Build-Tooling",
    "Qualität",
    "Barrierefreiheit",
    "SEO",
  ],
  "sections": [
    {
      "heading": "Die Lücke, die niemand erwähnt",
      "body": [
        "Für eine einzelne Seite statisches HTML, CSS und reines JavaScript zu wählen ist meist die richtige Entscheidung. Es ist schnell, es hat keine nennenswerte Angriffsfläche durch Dependencies, und es lässt sich auch in fünf Jahren noch bauen.",
        "Was man aufgibt, wird meist nicht laut gesagt: jedes Sicherheitsnetz. Es gibt keinen Typechecker, der Ihnen sagt, dass ein Verweis falsch ist. Keinen Komponententest, der eine kaputte Prop findet. Kein Framework, das bemerkt, dass das Ziel Ihres Links nicht existiert. Ein Tippfehler in einem href ist einfach ein String, der zufällig falsch ist, und nichts in der Toolchain hat eine Meinung dazu.",
        "Bei einer Seite mit tausend Zeilen Markup und Dutzenden interner Anker ist das kein theoretisches Risiko. Deshalb wurden die Garantien bei der Startseite der E-Waste-Plattform von Hand geschrieben, als Skript, das bei jedem Build läuft und ihn scheitern lässt. Der Build selbst ist in [Einen Prototyp aus einem Designtool als Produktionswebsite neu bauen](/blog/rebuilding-a-design-prototype-as-a-production-website) beschrieben.",
      ],
    },
    {
      "heading": "Was es nicht ausliefern lässt",
      "body": [
        "Ein referenziertes Asset, das nicht in der Build-Ausgabe liegt. Der häufigste Fehler in einem statischen Build ist ein Pfad, der im Quellbaum stimmte und nach dem Bundling falsch ist, und er erzeugt ein kaputtes Bild statt eines Fehlers.",
        "Ein seiteninterner Link oder ein aria-controls-Attribut, das auf eine nicht existierende ID zeigt. Beide gehören zur selben Fehlerklasse, und beide sind still: Der Link tut nichts, oder das Bedienelement kündigt eine Beziehung zu einem Element an, das es nicht gibt.",
        "Ein fehlendes Pflicht-Tag im Head. Canonical, Description, Open Graph, Viewport. Leicht hinzuzufügen, leicht bei einer Bearbeitung zu verlieren und unsichtbar, bis weiter hinten schon etwas schiefgelaufen ist.",
        "JSON-LD, das sich nicht parsen lässt. Strukturierte Daten sind der eine Teil einer Seite, den ausschließlich Maschinen lesen, das heißt, ein Mensch wird nie bemerken, dass sie kaputt sind. Sie beim Build zu parsen kostet nichts und schließt diese Lücke vollständig.",
        "Ein Bild ohne alt-Attribut oder ohne intrinsische Breite und Höhe. Das Erste ist ein Barrierefreiheitsfehler, das Zweite ein Layout Shift, und beides geht bei einer hektischen Bearbeitung leicht verloren.",
        "Mehr oder weniger als genau eine h1.",
      ],
    },
    {
      "heading": "Die Prüfung, die am meisten zählte",
      "body": [
        "Die letzte Regel ist die, die ich behalten würde, wenn ich nur eine behalten dürfte: Der Build schlägt fehl, wenn irgendein Prototyp-Artefakt in die Ausgabe gelangt. Ein nicht aufgelöstes Template-Binding, ein generierter Klassenname aus dem Designtool, eine rohe interne Kennung.",
        "Das ist gerade deshalb wichtig, weil die Seite aus einem Export eines Designtools neu gebaut wurde. Artefakte aus einer solchen Quelle sehen nicht wie Fehler aus. Sie sehen wie Inhalt aus. Ein verirrtes Binding erscheint als wörtliche geschweifte Klammern mitten in einem Satz, und wenn es in einem Abschnitt landet, zu dem beim Review niemand scrollt, wird es ausgeliefert und bleibt ausgeliefert.",
        "Die allgemeine Regel lohnt sich zu benennen: Automatisieren sollte man die Prüfungen, deren Fehlschlag unsichtbar ist. Ein kaputtes Layout findet die erste Person, die hinschaut, in fünf Minuten. Ein fehlendes Canonical-Tag, ein nicht parsbarer Schema-Block, ein durchgerutschtes Template-Binding in Abschnitt achtzehn: Die können unbegrenzt in Produktion bleiben, weil nichts an der Seite auf sie hinweist.",
      ],
    },
    {
      "heading": "Warum es im Build läuft und nicht in CI",
      "body": [
        "Die Prüfung ist direkt in den Build-Befehl eingebunden, statt als separater Pipeline-Schritt zu existieren. Das ist Absicht. Eine Verifikation, deren Ausführung man vergessen kann, wird man irgendwann vergessen, und der Moment, in dem man sie am dringendsten braucht, ist der, in dem man es eilig hat.",
        "Die Kopplung an den Build bedeutet auch, dass sie die lokale Vorschau und das Deployment gleichermaßen schützt, ohne Konfiguration auf der Hosting-Plattform. Es gibt einen Befehl, der entweder ein deploybares Verzeichnis erzeugt oder mit einer Begründung fehlschlägt, und keinen Zustand dazwischen.",
      ],
    },
    {
      "heading": "Das Ganze im Kleinen",
      "body": [
        "Das sind vielleicht ein paar hundert Zeilen Node. Es ist kein Framework und will auch keines sein. Es parst das gebaute HTML, prüft eine Handvoll Zusicherungen und beendet sich mit einem Exit-Code ungleich null und einer Meldung, die das fehlerhafte Element nennt.",
        "Wenn Sie eine handgebaute Seite ausliefern, beginnen Sie mit drei Prüfungen: Jeder interne Anker wird aufgelöst, jedes Bild hat einen Alt-Text, und jeder JSON-LD-Block lässt sich parsen. Diese drei decken den Großteil dessen ab, was tatsächlich schiefgeht, und sie kosten einen Nachmittag.",
        "Es geht nicht um die konkrete Liste. Es geht darum, dass bei einem Projekt ohne Typsystem die Invarianten, die Ihnen wichtig sind, trotzdem existieren. Sie sind nur nicht aufgeschrieben, und nicht aufgeschriebene Invarianten sind die, die brechen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
