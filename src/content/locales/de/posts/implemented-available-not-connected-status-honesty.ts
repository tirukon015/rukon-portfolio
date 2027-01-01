// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Umgesetzt, verfügbar, nicht angebunden: ehrlicher Status in Projektdokumentation",
  "description": "\"Es liegt im Repository\" und \"es läuft in Produktion\" sind verschiedene Aussagen. Mein Statusmodell mit drei Zuständen, mit echten Zeilen aus meinen Projekten.",
  "tags": [
    "Dokumentation",
    "Projektstatus",
    "Engineering-Praxis",
    "Portfolio",
    "TypeScript",
  ],
  "seoTitle": "Ehrlicher Projektstatus: umgesetzt, gebaut oder live",
  "sections": [
    {
      "heading": "Das Problem: \"fertig\" bedeutet drei verschiedene Dinge",
      "body": [
        "Eine Funktion kann im Code fertig, getestet, gemergt und deployt sein und trotzdem nicht genutzt werden. Sie kann deployt, aber abgeschaltet sein. Sie kann geschrieben, aber nur gegen einen Simulator gelaufen sein. Wenn eine Projektseite, eine README oder ein Lebenslauf all das zu \"gebaut\" oder \"fertig\" zusammenfasst, findet ein technischer Leser, der nachprüft, die Lücke, und danach misstraut er allem anderen auf der Seite.",
        "Dieser Artikel richtet sich an Entwickler, die ihre eigenen Systeme dokumentieren, für ein Portfolio, eine Übergabe oder einen Statusbericht. Er beschreibt das kleine Modell, mit dem ich diese Aussagen auseinanderhalte, mit echten Einträgen aus meinen Projekten.",
      ],
    },
    {
      "heading": "Drei Zustände, definiert durch das, was in Produktion zutrifft",
      "body": [
        "Jedes Projekt auf dieser Website hat eine Statustabelle, und jede Zeile hat einen von drei Zuständen. Der Typ ist bewusst klein, und sein Kommentar enthält die Regel:",
        {
          "caption": "Aus src/content/projects.ts auf dieser Website.",
        },
        {
          "head": [
            "Zustand",
            "Angezeigt als",
            "Bedeutung",
          ],
          "rows": [
            [
              "implemented",
              "Umgesetzt",
              "Live und in Gebrauch. Die Arbeitsregel ist schlicht: Umgesetzt heißt live.",
            ],
            [
              "available",
              "Gebaut, nicht live",
              "Der Code existiert und ist getestet, aber zwischen ihm und dem echten Einsatz steht etwas: eine Sperre, ein Schalter, fehlende Validierung auf Hardware, ein fehlendes Deployment.",
            ],
            [
              "not-connected",
              "Nicht angebunden",
              "Nicht gebaut, nicht verdrahtet oder nicht aktiviert. Gerade darum geht es, diese Zeilen aufzunehmen: Sie markieren die Grenze der Aussage.",
            ],
          ],
        },
        "Das Feld `detail` ist Pflicht. Ein Zustand allein ist nur ein Etikett; das Detail sagt in ein oder zwei Sätzen, die ein Leser überprüfen kann, warum.",
      ],
    },
    {
      "heading": "Echte Zeilen, und warum jede dort steht, wo sie steht",
      "body": [
        "Das Modell zahlt sich erst aus, wenn die Antwort unbequem ist. Dies sind Zeilen von den Live-Projektseiten.",
        {
          "items": [
            "RPOMS, das Betriebsmanagementsystem für eine Linie zur Aufbereitung von Routern: Das Dashboard und der tägliche Produktionsbericht sind umgesetzt und live in Produktion. Die Module für Seriennummernregister, Verpackung, Lieferung und Papiere, Personal und Bestand sind verfügbar: fertig, aber hinter einer Schreibsperre auf Deployment-Ebene zurückgehalten, bis das Programm abgenommen ist, und bis dahin zeigt die Produktion diese Bildschirme als in Entwicklung an. Eine Demo würde sie live aussehen lassen. Sie sind es nicht, und die Tabelle sagt das. Die Sperre selbst ist in [Eine Produktions-Schreibsperre in Next.js-Middleware](/blog/production-write-lock-read-only-mode-nextjs-middleware) beschrieben.",
            "RPOMS AI, ein System zur Fotoinspektion: Der öffentliche Checker und der Admin-Bereich sind umgesetzt. Selbst gehostete Inferenz über das Gateway ist verfügbar: Ende zu Ende auf lokaler Hardware verifiziert, nutzbar nur, solange diese Maschine und der Tunnel laufen. \"Aktives Modell in Produktion\" ist nicht angebunden: In der Produktionsdatenbank ist kein Modell aktiviert, also antwortet eine Prüfung in Produktion, dass die KI-Prüfung nicht verfügbar ist. \"Einsatz an der Aufbereitungslinie\" ist ebenfalls nicht angebunden.",
            "RPOMS Print Engine: Scan-to-Print, die Warteschlange und die Vorlagen sind umgesetzt, einmal mit einem Etikett auf dem echten Drucker verifiziert. Fortlaufendes Drucken auf dem physischen Drucker ist verfügbar, nicht umgesetzt, weil die Durchläufe mit mehreren Etiketten nur gegen den simulierten Drucker gelaufen sind.",
            "SpenDrop, ein iOS-Ausgabentracker: Das optionale Supabase-Backup ist verfügbar, mit dem Hinweis, dass es gegen einen simulierten Server getestet wurde und seine Policies noch nicht auf einem Live-Projekt gelaufen sind.",
            "Die Homepage der E-Waste-Plattform: Eine Zeile ist nicht angebunden, und sie betrifft gar keinen Code. Die Regel für die Berechtigung zur kostenlosen Abholung ist im vom Kunden freigegebenen Text auf zwei Arten formuliert; sie wurde dem Kunden zur Entscheidung vorgelegt und wird bis dahin wie geliefert übernommen.",
            "rukon-link: Benachrichtigungen über neue Kontaktanfragen sind nicht angebunden, mit dem Detail \"Nicht gebaut: Neue Anfragen erscheinen nur im Admin-Posteingang.\"",
          ],
        },
        "Zwei dieser Zeilen tragen den größten Teil des Werts. Die Zeile zu RPOMS AI verhindert, dass ein Leser annimmt, ein deploytes KI-System treffe Entscheidungen an einer Produktionslinie. Die Zeile zur Print Engine verhindert, dass \"getestet\" als \"auf Hardware getestet\" gelesen wird. Die Überlegungen hinter dieser zweiten Unterscheidung stehen in [Testen ohne kostenpflichtige APIs oder Hardware](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie).",
      ],
    },
    {
      "heading": "Ehrlichkeit wirkt in beide Richtungen",
      "body": [
        "Statusdrift ist nicht immer Übertreibung. Als ich im September 2026 die Inhalte dieser Website mit den deployten Projekten abglich, stellte der Eintrag zu ResearchForge das System zu klein dar: Er sagte, es gebe keine Konten, nichts werde gespeichert und keine Datenbank sei angebunden. Der deployte Health-Endpoint meldete Authentifizierung und Bibliothek als aktiviert, also wanderten Konten, Bibliotheken pro Konto und erfasste Herkunftsangaben auf umgesetzt. Derselbe Abgleich fand einen Artikel zur E-Waste-Plattform, der den Build noch als in Arbeit bezeichnete, obwohl er bereits deployt war.",
        "Ein veraltetes \"noch nicht\" ist genauso falsch wie ein verfrühtes \"fertig\", und es kostet beim selben Leser Glaubwürdigkeit. Die Korrektur war in beiden Fällen dieselbe: erneut gegen das laufende System prüfen, nicht gegen das, was die Seite vorher sagte.",
      ],
    },
    {
      "heading": "Drift erschweren",
      "body": [
        "Ein Statusmodell funktioniert nur, wenn seine Aktualisierung Teil der Arbeit ist. Drei Gewohnheiten machen das wahrscheinlich.",
        "Erstens steht der Zustand neben der Beschreibung, die er einordnet. Auf dieser Website liegt die Statustabelle jedes Projekts im selben Objekt wie seine Fallstudie, sodass es umständlich ist, das eine zu bearbeiten, ohne das andere anzusehen.",
        "Zweitens gibt es eine schriftliche Regel. Die Anweisungen für die Arbeit an diesem Repository besagen, dass Statuszustände ehrlich sein müssen und dass umgesetzt live bedeutet, neben \"keine erfundenen Kennzahlen oder Funktionen\". Weil es aufgeschrieben ist, gilt es für jede Änderung, nicht nur für die an einem sorgfältigen Tag.",
        "Drittens gehören Belege ins Detail. \"Am 28 September 2026 in Produktion veröffentlicht, mit grüner CI auf main\" lässt sich überprüfen. \"Produktionsreif\" nicht. Wenn ich für eine Zeile keinen überprüfbaren Satz schreiben kann, steht die Zeile wahrscheinlich im falschen Zustand.",
        "Dieselben drei Zustände würden in einer README, einem Übergabedokument oder einem Wochenbericht funktionieren. Die Bezeichnungen sind weniger wichtig als die Verpflichtung, dass ein Leser für jede Fähigkeit erkennen kann, ob sie läuft, gebaut ist und wartet oder nicht vorhanden ist. Die [Fallstudie zu RPOMS AI](/work/rpoms-ai/case-study) ist das deutlichste Beispiel für eine Seite, deren Wert großteils in dieser Unterscheidung liegt.",
      ],
    },
  ],
};
