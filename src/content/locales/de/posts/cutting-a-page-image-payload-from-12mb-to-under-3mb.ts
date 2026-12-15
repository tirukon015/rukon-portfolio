// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Die Bilddaten einer Seite von 12 MB auf unter 3 MB senken",
  "description": "Performance- und Barrierefreiheits-Durchgang einer Produktiv-Startseite: was wirklich langsam war, was es behob und warum das meiste nicht raffiniert war.",
  "tags": [
    "Leistung",
    "Barrierefreiheit",
    "Bilder",
    "Schriften",
    "Core Web Vitals",
  ],
  "sections": [
    {
      "heading": "Wo das Gewicht lag",
      "body": [
        "Die Startseite der E-Waste-Plattform ist eine einzige lange Seite mit vielen Fotos: Geräte, Sammelszenen, eine Auszeichnungsplakette, Presselogos. So, wie sie aus dem Designtool kam, betrugen die Bilddaten 12.0 MB.",
        "Diese Zahl ist nicht ungewöhnlich und niemandes Schuld. Designtools exportieren in der Qualität, in der der Designer gearbeitet hat, denn das ist für das Design die richtige Voreinstellung. Für ein Handy mit mobilen Daten in Malaysia ist es nur nicht die richtige.",
        "Nach dem Durchgang sind es 2.7 MB. Am Design hat sich nichts geändert. Kein Bild wurde entfernt, beschnitten oder ersetzt.",
      ],
    },
    {
      "heading": "Was es tatsächlich gebracht hat",
      "body": [
        "Das Neukodieren in WebP hat den Großteil erledigt. Fotos und Illustrationen wurden mit einer vernünftigen Qualität konvertiert, die für diese Seite in jeder vom Design verwendeten Größe optisch nicht vom Original zu unterscheiden war.",
        "srcset bei den größten Bildern hat den Rest erledigt. Der Hero-Hintergrund und das Foto des Sammelzentrums sind die beiden Assets, die auf einem großen Bildschirm dominieren und auf einem kleinen massiv überdimensioniert sind; sie bekamen also Breitenvarianten, und der Browser wählt aus.",
        "Das ist die gesamte Bildstrategie. Zwei Techniken, beide älter als die meisten Frameworks, zu denen man greift, angewendet auf die Assets, auf die es tatsächlich ankam, statt gleichmäßig auf alles.",
      ],
    },
    {
      "heading": "Verhindern, dass die Seite springt",
      "body": [
        "Die Datenmenge ist nur die halbe Sache. Die andere Hälfte ist, ob die Seite beim Laden stillhält, und das ist eine eigene Korrektur mit eigenem Mechanismus.",
        "Jedes Bild trägt intrinsische width- und height-Attribute. Der Browser kann so den richtigen Platz reservieren, bevor die Bytes ankommen, und Text springt nicht nach unten, wenn Fotos erscheinen. Das kostet zwei Attribute pro Bild und ist die wertvollste Korrektur für Barrierefreiheit und Bedienbarkeit im ganzen Durchgang, denn eine Seite, die sich beim Lesen unter dem Finger verschiebt, ist wirklich nutzerfeindlich.",
        "Bilder unterhalb des sichtbaren Bereichs werden lazy geladen, und der Hero-Hintergrund ist ausdrücklich mit hoher Priorität markiert, damit die Lazy-Voreinstellung nicht das eine Bild zurückstuft, das sofort auf dem Bildschirm ist.",
      ],
    },
    {
      "heading": "Schriften, selbst gehostet und als Subset",
      "body": [
        "Die Schriften werden als WOFF2-Subsets selbst gehostet, statt von einem Schriftendienst geladen. Zusammen mit den selbst gehosteten Bildern bringt das die Seite auf null Anfragen an Dritte.",
        "Es gibt zwei Gründe, und nur einer davon ist Geschwindigkeit. Erstens ist eine Schriftanfrage an Dritte eine Abhängigkeit von der Verfügbarkeit und dem TLS-Handshake eines anderen, die direkt im Pfad Ihres ersten Renderings liegt. Zweitens ist es eine Anfrage an den Server einer anderen Partei, die die IP-Adresse Ihres Besuchers mitschickt, und für einen malaysischen Verbraucherdienst, der mit alten Geräten und personenbezogenen Daten von Menschen umgeht, ist das eine Diskussion, die man besser gar nicht erst führt.",
        "Die beiden lateinischen Subsets, in denen die Seite tatsächlich rendert, werden vorgeladen. Die übrigen sind deklariert und werden nur geladen, wenn der Inhalt eines Besuchers sie braucht.",
      ],
    },
    {
      "heading": "Barrierefreiheit im selben Durchgang",
      "body": [
        "Performance und Barrierefreiheit wurden zusammen erledigt, denn bei einem statischen Neubau betreffen sie dasselbe Markup, und eine Trennung hieße, alles zweimal zu bearbeiten.",
        "Umgesetzt wurden: ein Skip-Link, die Landmarks main, nav, footer und aside, zugängliche Namen für Abschnitte ohne Überschrift, ein sichtbarer Fokusrahmen an jedem interaktiven Element, aria-expanded und aria-controls an allen Aufklappelementen und Dropdowns, Escape und Fokusfang in beiden Dialogen mit Rückgabe des Fokus an das auslösende Element, per Tastatur bedienbare Navigations-Dropdowns, Unterstreichungen bei Inline-Links, die sich nicht allein durch Farbe unterschieden, und Berücksichtigung von prefers-reduced-motion.",
        "axe-core meldet null Verstöße in fünf Zuständen: Standard, mobil, Menü offen, Dialog offen, Aufklappelement offen. Die Zustände zu testen ist wichtiger, als die Seite zu testen. Fast jeder Barrierefreiheitsfehler, den ich in einer interaktiven Komponente gefunden habe, steckt in einem Zustand, den der automatisierte Durchlauf nie geöffnet hat.",
      ],
    },
    {
      "heading": "Das unspektakuläre Fazit",
      "body": [
        "Nichts davon war raffiniert. WebP, srcset, width- und height-Attribute, Lazy Loading, selbst gehostete Schrift-Subsets, Landmarks und Fokusmanagement. All das ist ein Jahrzehnt alt oder älter und steht in jedem Leitfaden.",
        "Aufschreiben lohnt es sich trotzdem, weil eine 12-MB-Seite meist nicht daher kommt, dass jemand WebP nicht kennt. Sie entsteht bei einer Übergabe, bei der der Performance-Durchgang ausdrücklich niemandes Aufgabe war. Bei diesem Build stand er in der Definition of Done, zusammen mit einer Build-Prüfung, die fehlschlägt, wenn ein Bild seinen Alt-Text oder seine Abmessungen verliert; das ist der Teil, der das auch nach der nächsten Änderung sicherstellt. Diese Prüfung ist in [Eine von Hand gebaute statische Website verifizieren](/blog/verifying-a-static-site-you-built-by-hand) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
