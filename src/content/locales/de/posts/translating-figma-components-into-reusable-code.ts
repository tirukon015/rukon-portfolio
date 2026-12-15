// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Figma-Komponenten in wiederverwendbaren Code übersetzen",
  "description": "Wie Designkomponenten in Figma auf wiederverwendbare UI-Komponenten im Code abgebildet werden, und wo diese Zuordnung schwieriger ist, als sie aussieht.",
  "tags": [
    "Figma",
    "Webentwicklung",
    "Komponenten",
  ],
  "sections": [
    {
      "heading": "Was gehört dazu, Figma-Komponenten in wiederverwendbaren Code zu übersetzen?",
      "body": [
        "Figma-Komponenten in wiederverwendbaren Code zu übersetzen heißt zu entscheiden, welche wiederkehrenden Teile eines Designs (ein Button, eine Karte, ein Formularfeld) zu einer Code-Komponente mit Varianten werden und welche sich nur ähneln. Die beiden Arten von Komponenten sehen oberflächlich ähnlich aus, aber die saubere Übertragung der einen in die andere erfordert echte Entscheidungen über Varianten, Zustände und Struktur.",
      ],
    },
    {
      "heading": "Warum Designkomponenten bewusst in Code-Komponenten übersetzen?",
      "body": [
        "Eine Umsetzung eins zu eins, Bildschirm für Bildschirm, erzeugt duplizierten, inkonsistenten Code. Zu erkennen, welche Teile tatsächlich dieselbe Komponente in verschiedenen Zuständen sind und welche sich nur ähneln, hält eine Codebasis wartbar, während eine Website wächst.",
      ],
    },
    {
      "heading": "Wie das auf einer produktiven Startseite funktionierte",
      "body": [
        "Bei der E-Waste-Plattform kam das Design als freigegebene Datei, also musste die Absicht hinter jeder Komponente aus der Datei selbst gelesen werden, bevor entschieden wurde, was eine wiederverwendbare Komponente mit Varianten sein sollte und was zwei tatsächlich verschiedene. Das ist das praktische Argument dafür, Design und Umsetzung nah beieinander zu halten, egal wer in Figma den Stift führt: Wer eine Komponente in Code übersetzt, sollte wissen, warum sie so aussieht, wie sie aussieht.",
        "Bei der E-Waste-Plattform war die Übersetzung ungewöhnlich, weil das freigegebene Design mit eigenen Inline-Styles als Spezifikation geliefert wurde. Statt tausend Style-Attribute in ein Klassensystem umzuschreiben und Abweichungen zu riskieren, blieb das Markup erhalten, und nur was eine statische Seite nicht ausdrücken kann, wanderte ins CSS: Hover-Zustände, offener und geschlossener Zustand sowie die Aufteilung zwischen Desktop und Mobil. Das Denken in Komponenten galt trotzdem. Es entschied, welche wiederkehrenden Muster eine gemeinsame Regel bekamen und welche sich nur ähnelten.",
      ],
    },
    {
      "heading": "Wo unterscheiden sich Designkomponenten und Code-Komponenten am stärksten?",
      "body": [
        "Beim Zustand. Ein Designwerkzeug zeigt eine Komponente in jedem Zustand als eigenes Bild. Im Code ist Zustand Verhalten, und er muss an einer Stelle liegen, die ein Browser versteht. Drei Übersetzungen bei Malaysia's No. 1 E-Waste Recycling Company zeigen das Muster.",
        {
          "head": [
            "Im Prototyp",
            "Auf der Produktionsseite",
          ],
          "rows": [
            [
              "Hover-Attribute, die von der Laufzeitumgebung des Prototyps interpretiert werden",
              "Echte CSS-Hover-Regeln",
            ],
            [
              "Offener und geschlossener Zustand durch Umschreiben von Inline-display ausgedrückt",
              "Das hidden-Attribut, aria-expanded und eine Klasse, wobei CSS über das Aussehen entscheidet",
            ],
            [
              "Desktop oder Mobil in JavaScript aus der Fensterbreite berechnet",
              "Eine Media Query am selben Breakpoint",
            ],
          ],
        },
        "In jedem Fall blieb das Aussehen gleich, und der Mechanismus wechselte zu einem, der funktioniert, ohne dass zuerst ein Skript läuft, und den assistive Technologien lesen können.",
      ],
    },
    {
      "heading": "Was ändert sich, wenn dasselbe Design in ein Komponenten-Framework wandert?",
      "body": [
        "Nach der statischen Umsetzung habe ich die Seite der E-Waste-Plattform als typisierte Next.js-Anwendung neu gebaut: 21 Abschnittskomponenten und ein Buchungsdialog mit Fokusverwaltung. Dieser Neubau ist noch nicht deployt. Die Komponentengrenzen folgen den Abschnitten der Seite.",
        "Die statische Umsetzung und die Framework-Umsetzung beantworten die Frage bewusst unterschiedlich. Auf der statischen Seite wurde gemeinsames Aussehen zu gemeinsamen CSS-Regeln. In der Framework-Version wurde es zu gemeinsamen Komponenten. Das Design hat sich dazwischen nicht verändert. Wie man verhindert, dass es sich verändert, behandelt [Eine statische Seite ohne visuelle Abweichung nach Next.js portieren](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
      ],
    },
    {
      "heading": "Wie entscheidet man, was eine Komponente wird?",
      "body": [
        "Suchen Sie nach wiederkehrenden Mustern über Bildschirme hinweg, bevor Sie jeden Bildschirm einzeln bauen.",
        "Halten Sie die Zustände einer Komponente (Standard, Hover, deaktiviert, Fehler) als Varianten einer Sache fest, nicht als separate Einzelelemente.",
        "Benennen Sie Komponenten in Designdatei und Codebasis einheitlich, damit sich beide leicht gegenseitig zuordnen lassen.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Das Ziel ist nicht, Figma Pixel für Pixel nachzubilden. Es geht darum, ein Komponentensystem zu bauen, das zusammenhält, während die Website über ihre erste Version hinauswächst.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
