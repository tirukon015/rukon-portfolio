// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Theme-spezifische Logos ohne Flackern: CSS wählen lassen, nicht useTheme()",
  "description": "Ein Logo mit deckend weißem Hintergrund wurde im dunklen Theme zum weißen Block. Der Wechsel per CSS über data-theme statt useTheme() behob es ab dem ersten Frame.",
  "tags": [
    "Next.js",
    "Dark Mode",
    "next-themes",
    "CSS",
    "Barrierefreiheit",
    "Server Components",
  ],
  "seoTitle": "Logo-Wechsel im Dark Mode ohne Hydration-Flackern",
  "sections": [
    {
      "heading": "Das Problem: ein Logo, das nur in einem Theme funktioniert",
      "body": [
        "Diese Website hat ein dunkles und ein helles Theme. Projekt-Wortmarken erscheinen auf Karten und Projektseiten, und einige der gelieferten Logodateien haben einen deckenden statt eines transparenten Hintergrunds. Die RPOMS-Marke ist dunkles Artwork auf Weiß. Im hellen Theme sah sie gut aus. Im dunklen Theme wurde sie als weißes Rechteck dargestellt. Nichts in der Datei konnte das beheben, denn der Hintergrund ist Teil des Bildes.",
        "Die Antwort ist eine zweite Datei pro Theme. Interessant ist, wie man zwischen ihnen wählt, ohne dass die Seite zuerst die falsche zeigt. Diese Notiz richtet sich an alle mit theme-spezifischen Bildern in einer Next.js-App, die `next-themes` verwendet.",
      ],
    },
    {
      "heading": "Warum useTheme() hier das falsche Werkzeug ist",
      "body": [
        "Der naheliegende Ansatz ist eine Client-Komponente, die `useTheme()` liest und das eine oder das andere `<Image>` rendert. Das hat zwei Kosten. Das Theme ist auf dem Server nicht bekannt, also muss das erste Rendering raten, und das richtige Bild erscheint erst, nachdem der Provider im Browser gemountet ist: ein sichtbares Flackern für alle, deren Theme vom geratenen abweicht. Und die Karte mit dem Logo muss nur für diese Entscheidung zur Client-Komponente werden.",
        "Dabei ist das Theme schon vor dem ersten Paint bekannt. `next-themes` ist mit `attribute=\"data-theme\"` konfiguriert, setzt also `data-theme` auf dem Root-Element über ein kleines Inline-Skript, bevor die Seite gerendert wird. Alles, was CSS über dieses Attribut selektieren kann, ist ab dem ersten Frame korrekt. (Dasselbe Problem mit Standardwerten auf Layout-Ebene zeigt sich auch bei Metadaten; siehe [Open-Graph-Metadaten in Next.js ersetzen, statt zusammenzuführen](/blog/nextjs-opengraph-metadata-replaces-not-merges).)",
      ],
    },
    {
      "heading": "Die Lösung: beide rendern, CSS eines ausblenden lassen",
      "body": [
        "Der Bildeintrag jedes Projekts kann neben `src` ein optionales `srcDark` enthalten. Die Marken von RPOMS und der Print Engine nutzen das. Ist es vorhanden, rendert `ProjectMark` beide Bilder mit Klassen, die angeben, zu welchem Theme sie gehören:",
        {
          "caption": "Vereinfacht aus src/components/ui/project-mark.tsx.",
        },
        "Das CSS behandelt Dunkel als Basis-Theme, sodass die dunkle Variante standardmäßig erscheint und die helle Variante gezielt aktiviert wird:",
        {
          "caption": "Aus src/app/globals.css.",
        },
        "Die Komponente bleibt eine Server-Komponente, die richtige Marke wird im ersten Frame gezeichnet, und es gibt keinen Hydration-Mismatch, weil der Server für beide Themes identisches Markup rendert. Ein Projekt ohne `srcDark` rendert wie bisher ein einzelnes Bild.",
      ],
    },
    {
      "heading": "Barrierefreiheit: ein Logo angesagt, nicht zwei",
      "body": [
        "Beide Bilder tragen denselben Alt-Text, der doppelt vorgelesen würde, wenn beide sichtbar wären. Das sind sie nicht: `display: none` entfernt ein Element sowohl aus dem Accessibility Tree als auch aus dem Layout, sodass ein Screenreader in jedem Theme genau eine Wortmarke ansagt. Das ist ein Grund, mit `display: none` auszublenden statt mit Opacity oder einer Positionierung außerhalb des Bildschirms, bei denen die versteckte Kopie weiterhin angesagt würde.",
      ],
    },
    {
      "heading": "Der Kompromiss, und wann man das Muster nutzt",
      "body": [
        "Der Preis ist, dass beide Dateien im HTML stehen und jede davon heruntergeladen werden kann. Bei kleinen Wortmarken ist das unerheblich. Bei großen Fotos, die sich je nach Theme unterscheiden, würde ich stattdessen zu einem `<picture>`-Element mit einer `prefers-color-scheme`-Media-Query greifen und in Kauf nehmen, dass es der Systemeinstellung folgt statt der Wahl des Nutzers auf der Website.",
        "Für Logos und Icons ist das Muster günstig und robust: Wenn die Information vor dem Paint bereits auf dem Root-Element steht, selektieren Sie sie in CSS, statt sie nach der Hydration in JavaScript zu lesen. Die Systeme hinter diesen beiden Marken sind [RPOMS](/work/rpoms) und die [RPOMS Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
};
