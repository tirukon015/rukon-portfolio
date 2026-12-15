// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Website in Figma gestalten, bevor die Entwicklung beginnt",
  "description": "Warum es den Build verändert, die Designarbeit zuerst in Figma zu erledigen, statt im Browser zu gestalten.",
  "tags": [
    "Figma",
    "UI/UX",
    "Design",
  ],
  "sections": [
    {
      "heading": "Was bedeutet es, eine Website vor der Entwicklung in Figma zu gestalten?",
      "body": [
        "Eine Website vor der Entwicklung in Figma zu gestalten bedeutet, dass Layout, Typografie, Komponenten und User Flow vollständig ausgearbeitet und prüfbar sind, bevor eine Zeile Code geschrieben wird. Dieser Artikel handelt von der Entscheidung, so zu arbeiten, und davon, was sie klärt. Der Build selbst ist in [Vom Figma-Design zur Produktiv-Website](/blog/from-figma-design-to-production-website) beschrieben.",
      ],
    },
    {
      "heading": "Warum eine Website in Figma gestalten, bevor man Code schreibt?",
      "body": [
        "Wer direkt im Code gestaltet, zementiert frühe Entscheidungen oft nur deshalb, weil sie schon gebaut sind. Zuerst in Figma zu arbeiten hält alles leicht änderbar, Layout und Typografie, Abstände, ganze Abläufe, bevor es teuer wird, etwas davon anzufassen.",
      ],
    },
    {
      "heading": "Wie das bei einer Produktiv-Startseite lief",
      "body": [
        "Bei der E-Waste-Plattform wurde das Design als eine einzige Datei ausgearbeitet und freigegeben, bevor der Build begann, und mein Teil begann mit dieser freigegebenen Datei. Dass Seitenstruktur, visuelle Richtung und der User Flow von der Gerätewahl bis zur Auszahlung vorab feststanden, hat einen originalgetreuen Build erst möglich gemacht.",
        "Die freigegebene Datei war präzise genug, um direkt danach zu bauen, und der Build hielt seine Versprechen messbar: Die ausgelieferte Seite senkte JavaScript von etwa 250 kB auf 3.7 kB und Bilder von 12.0 MB auf 2.7 MB, ohne etwas an dem zu ändern, was der Kunde freigegeben hatte.",
        "Aus dieser Vorarbeit entstand dann der Produktiv-Build. Der Kunde gab eine Designdatei als endgültig frei, und die Website wurde daraus als statisches HTML, CSS und Vanilla-JavaScript gebaut. Das Durcharbeiten des freigegebenen Designs Element für Element brachte vier Fehler zutage, die der Prototyp unbemerkt mitgeschleppt hatte, darunter ein zu früh geschlossenes Wrapper-Element, das eine Überschrift schwarz auf fast schwarzem Hintergrund zurückließ. Design-first hat diese Fehler nicht verhindert; es hat aber dafür gesorgt, dass jeder davon an einer Referenz gefunden wurde, auf die sich alle bereits geeinigt hatten, statt darüber zu streiten.",
      ],
    },
    {
      "heading": "Was sollte vor Beginn des Builds feststehen?",
      "body": [
        "Fünf Dinge sollten vor Beginn des Builds feststehen: die Seitenstruktur, die visuelle Richtung, der User Flow, das responsive Verhalten und der Satz an Komponenten.",
        {
          "items": [
            "Seitenstruktur: welche Abschnitte es gibt und in welcher Reihenfolge.",
            "Visuelle Richtung: Schrift, Abstände und Farbe als System, nicht pro Bildschirm.",
            "Der User Flow. Bei der E-Waste-Plattform war das der Weg von der Gerätewahl bis zur Auszahlung.",
            "Wie sich das Layout zwischen Desktop und Mobil verändert, behandelt in [Für Desktop und Mobil gestalten, bevor die Entwicklung beginnt](/blog/designing-for-desktop-and-mobile-before-development).",
            "Welche wiederkehrenden Elemente eine einzige Komponente sind, behandelt in [Figma-Komponenten in wiederverwendbaren Code übersetzen](/blog/translating-figma-components-into-reusable-code).",
          ],
        },
        "Alles, was hier offen bleibt, entscheidet später derjenige, der baut, meist unter größerem Zeitdruck und mit weniger Kontext.",
      ],
    },
    {
      "heading": "Was ändert ein freigegebenes Design am Auftrag?",
      "body": [
        "Bei der E-Waste-Plattform entschied der Kunde, dass eine Designdatei endgültig war und alle früheren Fassungen überholt waren. Das machte den Auftrag ungewöhnlich präzise: nicht „bau etwas in dieser Art“, sondern „liefere genau das aus, und zwar korrekt“.",
        "Ein festgeschriebenes Design ist eine echte Einschränkung. Eine lange Liste von Anforderungen an Inhalt, Suche und Barrierefreiheit zu erfüllen ist einfach, wenn man Abschnitte hinzufügen darf. Sie innerhalb eines Designs zu erfüllen, das niemand ändern darf, ist ein anderes Problem, und es existiert nur, weil das Design zuerst vereinbart wurde.",
      ],
    },
    {
      "heading": "Was kann Ihnen eine Designdatei nicht sagen?",
      "body": [
        "Ob die Seite funktioniert. Der abschnittsweise Nachbau des freigegebenen Designs „Malaysia's No. 1 E-Waste Recycling Company“ brachte vier Fehler zutage, die der Prototyp unbemerkt mitgeschleppt hatte: ein zu früh geschlossener Wrapper, ein Dialog, der eine nicht existierende URL lud, sechs Links, die auf den Abschnitt zeigten, in dem sie sich bereits befanden, und zwei Grids, die unter 400px horizontales Scrollen erzwangen. Ein Design-Review findet so etwas nicht, denn es sind Eigenschaften des Markups, nicht des Bildes. Design-first legt das Ziel fest. Es ersetzt nicht die Verifikation des Builds.",
      ],
    },
    {
      "heading": "Was sollte ein Design-first-Prozess umfassen?",
      "body": [
        "Arbeiten Sie den gesamten User Flow in Figma durch, nicht nur einzelne Bildschirme für sich.",
        "Legen Sie Schrift, Abstände und Farbe früh als System fest, damit die Entwicklung später nicht über Konsistenz rätseln muss.",
        "Behandeln Sie die Figma-Datei während des Builds als maßgebliche Quelle, und halten Sie sie aktuell, wenn sich Entscheidungen ändern.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Design-first ist nicht langsamer. Es verlegt die teuren Entscheidungen nach vorn, wo sie sich noch günstig ändern lassen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
