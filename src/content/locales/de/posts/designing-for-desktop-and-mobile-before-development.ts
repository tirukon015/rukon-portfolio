// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Für Desktop und Mobil gestalten, bevor die Entwicklung beginnt",
  "description": "Responsives Verhalten als Teil der Designphase planen, statt es der Entwicklung als Problem zu überlassen, das sie allein lösen muss.",
  "tags": [
    "UI/UX",
    "Responsive Design",
  ],
  "sections": [
    {
      "heading": "Was bedeutet es, vor der Entwicklung für Desktop und Mobil zu gestalten?",
      "body": [
        "Vor der Entwicklung für Desktop und Mobil zu gestalten bedeutet, als Teil der Designarbeit festzulegen, wie sich ein Layout, seine Schriftgrößen und seine Interaktionen über Bildschirmgrößen hinweg verändern, statt erst auf Breakpoints zu reagieren, wenn die Website gebaut wird.",
      ],
    },
    {
      "heading": "Warum Desktop- und Mobil-Layouts vor der Entwicklung festlegen?",
      "body": [
        "Ein Design, das nur als einzelner Desktop-Frame existiert, überlässt jede mobile Entscheidung demjenigen, der es baut, unter Zeitdruck und ohne den Kontext, den der Designer hatte. Responsives Verhalten vorab zu planen bewahrt diese Absicht.",
      ],
    },
    {
      "heading": "Wie das bei einer Produktiv-Startseite lief",
      "body": [
        "Bei der E-Waste-Plattform definierte das freigegebene Design bereits ein Desktop- und ein Mobil-Layout, getrennt bei 1080px in JavaScript; die Aufgabe des Builds war, diese Absicht originalgetreu zu übertragen, einschließlich der Art, wie der vierstufige Ablauf auf Mobilgeräten zusammenklappt.",
        "Es musste trotzdem geprüft statt angenommen werden. Beim Nachbau des freigegebenen Designs fanden sich zwei Grid-Definitionen, die unter 400px horizontales Scrollen erzwangen, behoben mit einer Mindestspaltenbreite und einer freigegebenen Spaltenspanne; und die Desktop-oder-Mobil-Entscheidung des Prototyps, die er in JavaScript aus der Fensterbreite berechnete, wurde zu einer Media Query am selben Breakpoint, sodass das richtige Layout schon im ersten Frame gezeichnet wird. Ein in der Designphase erstellter responsiver Plan hat beides schnell lösbar gemacht; verschwunden ist es dadurch nicht.",
      ],
    },
    {
      "heading": "Was muss trotzdem im Browser geprüft werden?",
      "body": [
        "Ein responsiver Plan beschreibt die Breiten, die jemand gezeichnet hat. Ein Browser hat jede Breite dazwischen und darunter.",
        {
          "items": [
            "Der schmalste realistische Bildschirm. Bei der E-Waste-Plattform erzwangen zwei Grid-Definitionen unter 400px horizontales Scrollen, eine Breite, die kein Frame im Design abdeckte.",
            "Der erste Frame. Ein per JavaScript gewähltes Layout zeichnet die falsche Version, bis das Skript läuft. Eine Media Query zeichnet sofort die richtige.",
            "Bewegung beim Laden. Jedes Bild auf der Seite der E-Waste-Plattform trägt eine intrinsische Breite und Höhe, damit sich nichts verschiebt, wenn es ankommt.",
            "Beide Themes, wo es zwei gibt. Bei RPOMS bestand ein Release vor der Auslieferung 32 responsive Viewport-Prüfungen von 320 px bis 1280 px im dunklen und im hellen Theme.",
          ],
        },
      ],
    },
    {
      "heading": "Macht frühe Planung des responsiven Verhaltens Tests überflüssig?",
      "body": [
        "Nein. Sie verändert, was ein Fehler kostet. Mit einem Plan ist ein Layout, das bei einer Breite bricht, ein Fehler gegenüber einer vereinbarten Absicht und in Minuten behoben. Ohne Plan beginnt derselbe Bruch eine Diskussion darüber, wie das Layout hätte sein sollen. Die verwandte Entscheidung, ob man überhaupt vor dem Bauen gestaltet, behandelt [Eine Website in Figma gestalten, bevor die Entwicklung beginnt](/blog/designing-a-website-in-figma-before-development).",
      ],
    },
    {
      "heading": "Was sollte ein responsiver Plan festlegen?",
      "body": [
        "Legen Sie früh fest, welche Elemente in jeder Größe zum Kern des Erlebnisses gehören und welche Desktop-Ergänzungen sind.",
        "Testen Sie Schrift und Abstände bei der kleinsten realistischen Breite, nicht nur bei der häufigsten.",
        "Halten Sie den zentralen User Flow (die tatsächlichen Schritte, die jemand geht) über alle Größen gleich, auch wenn sich das Layout drumherum ändert.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Gut gemachtes Responsive Design ist unsichtbar: Die Website ergibt einfach Sinn, in welcher Größe auch immer jemand sie nutzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
