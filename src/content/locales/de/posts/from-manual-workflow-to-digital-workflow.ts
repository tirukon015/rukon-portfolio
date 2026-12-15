// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vom manuellen zum digitalen Workflow",
  "description": "Was sich tatsächlich ändert, wenn ein manueller Prozess auf Papier oder in Tabellen zu Software wird, und was sich nicht ändern sollte.",
  "tags": [
    "Automatisierung",
    "Digitale Transformation",
  ],
  "sections": [
    {
      "heading": "Was gehört dazu, einen manuellen Workflow zu digitalisieren?",
      "body": [
        "Es geht um den praktischen Wechsel von einem manuellen Prozess (Tabellen, Papierformulare, mündliche Übergaben) zu einem digitalen und darum, was dieser Übergang tatsächlich braucht, um zu gelingen.",
      ],
    },
    {
      "heading": "Warum einen operativen Workflow digitalisieren?",
      "body": [
        "Einen Workflow schlecht zu digitalisieren ist schlimmer, als ihn manuell zu lassen: Es fügt ein System hinzu, gegen das die Leute ankämpfen müssen, statt eines Prozesses, den sie verstehen. Das Ziel ist nicht Digitalisierung um ihrer selbst willen, sondern das Beseitigen konkreter, echter Reibung.",
      ],
    },
    {
      "heading": "Wie das bei RPOMS funktioniert hat",
      "body": [
        "RPOMS wurde für den Router-Aufbereitungsbetrieb, den ich unterstütze, Modul für Modul gebaut, erst das Register, dann die Verpackung, dann die Lieferung, damit jedes Teil daran gemessen werden konnte, wie die Halle tatsächlich arbeitet, bevor das nächste begonnen wurde. Die Einführung erfolgt ebenfalls gestaffelt, ist aber nicht dasselbe wie die Bauabfolge: Heute ist der Daily Production Report das Modul im täglichen Einsatz, während die Module für Register, Verpackung, Lieferung, Personal und Bestand fertig sind, aber hinter einer Schreibsperre auf Deployment-Ebene liegen, bis das Programm sie freigibt; bis dahin zeigt die Produktion diese Bildschirme als in Entwicklung an. Ein Modul geht live, indem es ausdrücklich benannt wird, nicht zufällig.",
        "Derselbe Ansatz setzt sich mit jedem Release fort. Im November 2026 wanderte die Leistung pro Mitarbeiter aus einer Tabelle heraus: Soll gegenüber erledigter Arbeit pro Mitarbeiter und Arbeitsart, geschrieben in derselben Datenbankanweisung wie das Speichern des Daily Report und deployt hinter einem Schalter, der sich mit seiner Migration einschaltet.",
        "Eine manuelle Unterscheidung musste die Digitalisierung unbeschadet überstehen. In der Halle sind das Abnehmen eines Routers und sein Verpacken verschiedene Aufgaben, erledigt von verschiedenen Personen, also erfasst das System den Verpacker nie als Abnehmer eines Routers, so bequem ein einzelnes Feld auch gewesen wäre. Diese Unterscheidung zu bewahren ist der Unterschied zwischen einem System, das den Prozess abbildet, und einem, das ihn plattdrückt.",
      ],
    },
    {
      "heading": "Wichtige Überlegungen",
      "body": [
        "Zuerst den Prozess so digitalisieren, wie er tatsächlich läuft. Verbessern erst danach, wenn die Software die Realität abbildet.",
        "Wo möglich gestaffelt einführen. Eine Produktionslinie kann nicht anhalten, um ein System auf einen Schlag zu übernehmen.",
        "Die Teile des manuellen Prozesses behalten, die funktioniert haben. Das Ziel ist, Reibung zu beseitigen, nicht standardmäßig alles zu ersetzen. Wie man auswählt, welche Schritte man an Software übergibt, behandelt [Wiederkehrende manuelle Arbeit durch Software ersetzen](/blog/replacing-repetitive-manual-work-with-software).",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Ein erfolgreicher digitaler Workflow sieht aus wie der manuelle, den er ersetzt hat, nur ohne die konkreten Probleme, die ihn unzuverlässig machten.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
