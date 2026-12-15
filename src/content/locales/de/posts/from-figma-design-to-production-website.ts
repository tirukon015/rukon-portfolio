// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vom Figma-Design zur produktiven Website",
  "description": "Die Schritte zwischen einem fertigen Figma-Design und einer deployten Website: Stack wählen, Design übertragen, Assets, Metadaten, Barrierefreiheit und Verifikation.",
  "tags": [
    "Figma",
    "Webentwicklung",
    "Frontend",
  ],
  "sections": [
    {
      "heading": "Wie führt der Weg von einem Figma-Design zu einer produktiven Website?",
      "body": [
        "Der Weg von einem Figma-Design zu einer produktiven Website ist der Prozess, eine fertige Designdatei in echtes Markup, Styling und Verhalten im Browser zu übersetzen und daraus eine deployte Website zu machen, die schnell, barrierefrei und auffindbar ist. Dieser Artikel geht die Schritte der Reihe nach durch, mit einem konkreten Build als Beispiel.",
      ],
    },
    {
      "heading": "Warum ist die Übergabe vom Design an die Produktion wichtig?",
      "body": [
        "Eine Designdatei ist keine Website. Responsives Verhalten, echte Textlängen, interaktive Zustände und Performance müssen alle während der Entwicklung gebaut und entschieden werden, und ein Design, das fertig aussieht, kann von einer fertigen Website noch weit entfernt sein.",
      ],
    },
    {
      "heading": "Wie das bei einer produktiven Startseite funktioniert hat",
      "body": [
        "Bei der E-Waste-Plattform habe ich die zweite Hälfte dieses Weges übernommen. Der Kunde gab eine Designdatei als final frei, und ich habe daraus die produktive Website gebaut: statisches HTML, CSS und Vanilla JavaScript, gebündelt mit Vite. Dieser Build ist fertig und auf Vercel deployt.",
        "Das Ergebnis war eine statische Seite aus semantischem HTML, CSS und Vanilla JavaScript: etwa 3.7 kB JavaScript, wo das Design-Bundle rund 250 kB mitbrachte, und 2.7 MB Bilder, wo die Quell-Assets 12.0 MB groß waren.",
        "Die Lücke zwischen beidem war größer, als das Design vermuten ließ. Der Nachbau Element für Element brachte vier Fehler zutage, die im Prototyp niemand bemerkt hatte, darunter ein Wrapper, der zu früh schloss und eine Überschrift schwarz auf fast schwarzem Hintergrund rendern ließ. Eine Designdatei kann vollständig aussehen und trotzdem ein Stück von einer Seite entfernt sein, die ein Browser korrekt verarbeitet.",
      ],
    },
    {
      "heading": "Welche Schritte führen von einer Designdatei zu einer deployten Website?",
      "body": [
        "Es sind neun Schritte: verstehen, was die Datei ist, den Stack wählen, das Design übertragen, Verhalten in CSS verlagern, Fehler beheben, Assets optimieren, Metadaten ergänzen, Barrierefreiheit herstellen, dann verifizieren und deployen. In dieser Reihenfolge lief der Build der Startseite der E-Waste-Plattform ab.",
        {
          "items": [
            "Herausfinden, was die Designdatei eigentlich ist. Das freigegebene Design kam als selbstentpackendes Bundle eines Design-Tools, bei dem Schriften, Bilder und Markup zur Laufzeit im Browser entpackt und React von einem CDN geladen wurde. Es führte das Design vor. Ausliefern konnte man es nicht.",
            "Den Stack durch Weglassen wählen, nicht durch Hinzufügen. Eine einzelne statische Seite braucht weder ein Framework noch einen Render-Durchlauf vor dem ersten Paint, also ist der Build statisches HTML, CSS und Vanilla JavaScript, gebündelt mit Vite.",
            "Die Spezifikation unverändert übernehmen. Die Inline-Styles in der freigegebenen Datei waren die Designspezifikation, also blieb das Markup erhalten.",
            "Nur verlagern, was eine statische Datei nicht ausdrücken kann: Hover-Regeln, geöffnete und geschlossene Zustände und die Aufteilung zwischen Desktop und Mobil, die zu einer Media Query wurde, damit das richtige Layout schon im ersten Frame gezeichnet wird.",
            "Beheben, was der Nachbau aufdeckt. Vier echte Fehler kamen beim abschnittsweisen Durcharbeiten der Datei zum Vorschein.",
            "Die Assets optimieren. Bilder wurden nach WebP neu kodiert, mit srcset-Varianten für die größten, was die Datenmenge von 12.0 MB auf 2.7 MB senkte, jedes mit intrinsischer Breite und Höhe, damit beim Laden nichts springt.",
            "Ergänzen, was ein Design nie enthält: Titel und Meta-Description, eine kanonische URL, Open-Graph-Tags, strukturierte Daten, robots.txt und eine Sitemap.",
            "Barrierefreiheit herstellen: Landmarks, sichtbarer Fokus, per Tastatur bedienbare Menüs und Dialoge.",
            "Verifizieren, dann deployen. Ein Post-Build-Skript lässt den Build bei einem fehlenden Asset, einem kaputten Sprunglink innerhalb der Seite oder einem fehlenden Head-Tag scheitern.",
          ],
        },
        "Derselbe Build wird als Fallstudie erzählt in [Einen Design-Tool-Prototyp als produktive Website neu bauen](/blog/rebuilding-a-design-prototype-as-a-production-website).",
      ],
    },
    {
      "heading": "Was enthält eine Designdatei nie?",
      "body": [
        "Alles, was ein Besucher nicht sieht. Der Head-Bereich von Malaysia's No. 1 E-Waste Recycling Company wurde aus dem Nichts aufgebaut: Metadaten, eine kanonische URL, ein vollständiger Satz Open-Graph-Tags und drei Blöcke strukturierter Daten. Nichts davon ist in einem Design sichtbar, und alles davon entscheidet, ob die Seite gefunden wird und wie sie beim Teilen erscheint.",
        "Dasselbe gilt für die Verifikation. Eine von Hand gebaute statische Seite hat keinen Typchecker, also müssen die Garantien als Prüfungen geschrieben werden, die bei jedem Build laufen. Darum geht es in [Eine von Hand gebaute statische Website verifizieren](/blog/verifying-a-static-site-you-built-by-hand).",
      ],
    },
    {
      "heading": "Was kommt nach dem ersten produktiven Build?",
      "body": [
        "Bei der E-Waste-Plattform wurde die statische Seite später als typisierte Next.js-Anwendung neu gebaut. Dieser Neubau existiert und ist noch nicht deployt. Eine fertige Seite auf ein Framework zu übertragen, ohne ihr Aussehen zu ändern, ist eine eigene Aufgabe, beschrieben in [Eine statische Seite ohne visuelle Abweichungen nach Next.js portieren](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
      ],
    },
    {
      "heading": "Worauf sollte man sich bei der Übergabe einstellen?",
      "body": [
        "Wo möglich mit echten Inhalten bauen, nicht mit Lorem ipsum, denn es sind echte Texte und Bilder, die ein Layout tatsächlich sprengen.",
        "Responsive Breakpoints als Designentscheidungen behandeln, nicht als nachträglichen Gedanken, der rein im Code erledigt wird.",
        "Mit Iterationen rechnen. Der erste Build entspricht dem Design selten exakt, und in dieser Lücke findet die eigentliche Verfeinerung statt.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Der Weg von Figma in die Produktion ist eine eigene Fähigkeit, getrennt vom Designen und getrennt vom Programmieren. Hier müssen beide übereinstimmen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
