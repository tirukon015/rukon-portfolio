// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine statische Seite nach Next.js portieren, ohne optische Abweichungen",
  "description": "Eine fertige Seite in Next.js 16 und Tailwind 4 identisch nachbauen: die Fallen bei Font-Fallback, Bildoptimierer und Klassenkonflikten und wie Abweichungen geprüft wurden.",
  "tags": [
    "Next.js",
    "Tailwind CSS",
    "next/font",
    "next/image",
    "Visuelle QA",
    "TypeScript",
  ],
  "seoTitle": "Statische Website ohne optische Abweichung nach Next.js",
  "sections": [
    {
      "heading": "Das Ziel: die Technologie ändern, nicht das Ergebnis",
      "body": [
        "Die Startseite der E-Waste-Plattform, für einen malaysischen Sammeldienst für Elektroschrott, existierte bereits als fertiges, abgenommenes Design. Die deployte Version ist eine statische Seite, HTML, CSS und ein paar Kilobyte Vanilla-JavaScript, gebündelt mit Vite. Anschließend habe ich dieselbe Seite als Next.js-16-App-Router-Anwendung mit React 19, striktem TypeScript und Tailwind CSS 4 neu gebaut: 21 Abschnittskomponenten, alle Texte als typisierte Daten und strukturierte Daten in einem eigenen Modul.",
        "Die Vorgabe, die ich mir für den Nachbau setzte, war eine originalgetreue Portierung. Gleiches Design, gleiche Texte, gleiche Assets, gleiches Verhalten. Jedes verschobene Pixel war ein Defekt, sofern es keine bewusste Korrektur war. Dieser Artikel richtet sich an alle, die eine von Hand gebaute oder exportierte Seite in ein Framework überführen und feststellen, dass die Defaults des Frameworks nicht neutral sind: Sie verändern Schriften, Bilder und Layout auf kleine Weisen, die sich summieren.",
        {
          "label": "Status, klar gesagt",
          "text": "Dieser Nachbau ist lokal. Er ist nicht deployt, und seine Arbeit ist über das anfängliche Grundgerüst hinaus nicht committet. Er wurde aus der Designdatei v13 nachgebaut, während die vom Kunden abgenommene finale Version v14 ist, die die deployte statische Seite umsetzt. Bevor diese Version die Live-Seite ersetzen könnte, müsste sie mit v14 abgeglichen werden. Nichts im Folgenden beschreibt Verhalten in Production.",
        },
      ],
    },
    {
      "heading": "Standardmäßig Server Components, Client-Code nur, wo interagiert wird",
      "body": [
        "Fast die gesamte Seite ist statischer Inhalt, also ist jeder Abschnitt eine Server Component, die zu HTML vorgerendert wird. Client Components gibt es nur dort, wo Interaktion sie braucht: der fixierte Header mit seinen Dropdowns, das mobile Menü, der Buchungsdialog mit seinem Context-Provider und den Buttons sowie ein Disclosure-Baustein, den die Ein-/Ausblenden-Schalter verwenden. Damit bleibt der erste Paint identisch mit einer statischen Seite, und das Layout wartet nie auf die Hydration.",
        "Die Design-Tokens wurden aus dem Original in einen einzigen Tailwind-`@theme`-Block übernommen: jede Farbe, die Schriften und ein struktureller Breakpoint. Das Original wechselt das Layout bei genau einer Breite, 1080px, also definiert der Nachbau `--breakpoint-nav: 67.5rem` und verwendet ihn für die Desktop-Navigation, das mobile Menü und den Sticky-Call-to-Action auf schmalen Bildschirmen. Alles andere bleibt fließend, mit denselben `clamp()`-Werten wie im Original.",
      ],
    },
    {
      "heading": "Falle eins: die Fallback-Metriken von next/font",
      "body": [
        "`next/font` verbessert die Layoutstabilität, indem es eine metrisch angepasste Fallback-Schrift erzeugt, sodass Text in der Fallback-Schrift ungefähr denselben Platz einnimmt wie die Webfont. Das ist meist erwünscht. Hier war es eine sichtbare Änderung: Die Schriftdateien sind Latin-Subsets, und Zeichen außerhalb des Subsets, zum Beispiel der Pfeil „→“, fallen auf den Fallback zurück. Im Original fielen sie auf die Systemschrift zurück. Mit `next/font` fielen sie auf ein metrisch angepasstes Arial zurück und sahen anders aus.",
        {
          "caption": "Aus app/layout.tsx. Dieselbe Option ist bei allen drei Schriftfamilien gesetzt.",
        },
        "`adjustFontFallback` abzuschalten stellt das Fallback-Verhalten des Originals wieder her. Der Kompromiss ist real: Man verliert den Schutz vor Layoutverschiebungen, den die Anpassung beim Schriftwechsel bietet. Für eine Portierung, deren Ziel die Übereinstimmung mit einem abgenommenen Design ist, hat die Übereinstimmung gewonnen.",
      ],
    },
    {
      "heading": "Falle zwei: next/image und winzige Logos",
      "body": [
        "Die Reihe mit Kundenlogos rendert kleine Bilddateien in ihrer intrinsischen Größe, begrenzt durch eine maximale Höhe. Über den Bildoptimierer gab das erzeugte `srcset` die intrinsische Größe dieser sehr kleinen Dateien falsch an, und die Logos wurden kleiner gerendert als im Original. Die Lösung war, sie `unoptimized` auszuliefern, mit einem Kommentar, der den Grund nennt, damit niemand es für ein Versehen hält und entfernt.",
        "Die größeren Fotos sind der umgekehrte Fall und profitieren vom Optimierer. Die Gewichtsarbeit an der Originalseite, WebP und responsive Varianten, wird in [Die Bildlast einer Seite von 12 MB auf unter 3 MB senken](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb) behandelt. Die Lehre ist nicht „next/image meiden“, sondern „jede Bildklasse mit dem Original vergleichen“, weil die Wahl des Optimierers für Fotos richtig und für diese Logos falsch ist.",
      ],
    },
    {
      "heading": "Falle drei: Utility-Klassen, die sich bekämpfen",
      "body": [
        "Zwei kleinere Abweichungen kamen von Tailwind selbst. Ein Call-to-Action im Header trug sowohl eine `hidden`-Utility als auch eine `inline-flex`-Utility, und der Konflikt zwischen ihnen führte dazu, dass er auf Mobilgeräten erschien, wo das Original ihn ausblendete. Und die Reihenfolge der CSS-Filterfunktionen auf einigen Elementen entsprach nicht der des Originals, was das Ergebnis verändert, weil Filter nacheinander angewendet werden. Beides wurde durch Vergleich gefunden, nicht durch Lesen des Codes, und das ist das Argument für den nächsten Abschnitt.",
      ],
    },
    {
      "heading": "Wie geprüft wurde, und die eine bewusste Änderung",
      "body": [
        "Die visuelle QA verglich den Nachbau mit dem Original bei fünf Breiten: 390, 834, 1280, 1440 und 2560px. Das festgehaltene Ergebnis sind identische Abschnittshöhen bei jeder Breite und keine Positionsunterschiede auf Mobilgeräten. Abschnittshöhen sind eine grobe, aber wirksame Prüfung: Hat jeder Abschnitt bei jeder Breite dieselbe Höhe wie im Original, kann sich die meiste Abweichung nirgends verstecken, und die verbleibenden, etwa ein falsches Glyph, sind die Art, nach der man dann mit dem Auge sucht.",
        "Genau ein optischer Unterschied war beabsichtigt. In der Originaldatei beendete ein verirrtes schließendes Tag den Seiten-Wrapper zu früh, sodass Überschriften nach einem Abschnitt keine helle Textfarbe erbten und schwarz auf fast schwarzem Hintergrund gerendert wurden, praktisch unsichtbar. Der Nachbau zeigt sie in der vorgesehenen Farbe. Derselbe Defekt und die anderen, die ein Nachbau typischerweise aufdeckt, werden in [Einen Designtool-Prototyp als Production-Website neu bauen](/blog/rebuilding-a-design-prototype-as-a-production-website) beschrieben.",
        "Der Nachbau ergänzt außerdem Dinge, die dem Original fehlten, ohne das Aussehen zu verändern: ein `lang`-Attribut, einen Skip-Link, sichtbare Fokusringe, Schließen mit Escape, Fokus-Trapping und -Wiederherstellung in Dialogen, semantische Landmarks und ein Favicon aus dem Loader-Glyph des Design-Bundles. Die URL des Buchungsformulars wird aus einer optionalen Umgebungsvariable gelesen und nur akzeptiert, wenn sie sich als `http`- oder `https`-URL parsen lässt; andernfalls listet der Dialog die Kontaktwege auf, wie es das Original standardmäßig tut. Die strukturierten Daten für Organization und FAQPage wurden unverändert übernommen; wie dieses Markup aufgebaut ist, steht in [Strukturierte Daten für ein lokales Recyclingunternehmen](/blog/structured-data-for-a-local-recycling-business).",
      ],
    },
    {
      "heading": "Eine kurze Checkliste für eine originalgetreue Portierung",
      "body": [
        {
          "items": [
            "Legen Sie vorab fest, dass Abweichungen Defekte sind, und benennen Sie jede bewusste Korrektur.",
            "Übernehmen Sie Tokens und Breakpoints exakt; „räumen“ Sie sie nicht in die Defaults des Frameworks auf.",
            "Prüfen Sie das Fallback-Verhalten der Schriften für Zeichen außerhalb Ihrer Subsets.",
            "Vergleichen Sie jede Bildklasse nach dem Optimierer, besonders kleine Bilder mit fester Größe.",
            "Suchen Sie nach Konflikten zwischen Utility-Klassen bei Elementen, deren Sichtbarkeit sich zwischen Breakpoints ändert.",
            "Vergleichen Sie mit dem Original bei mehreren Breiten anhand einer messbaren Prüfung wie Abschnittshöhen, dann mit dem Auge.",
          ],
        },
        "Das Projekt, einschließlich der Frage, welcher Build deployt ist und welcher nicht, wird auf der [Projektseite der National E-Waste Circularity Platform](/work/e-waste-circularity-platform) beschrieben.",
      ],
    },
  ],
};
