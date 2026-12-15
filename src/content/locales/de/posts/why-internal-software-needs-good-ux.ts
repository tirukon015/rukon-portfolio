// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum interne Software gute UX braucht",
  "description": "Interne Tools bekommen weniger Designaufmerksamkeit als öffentliche Produkte, obwohl ihre Nutzer keine andere Wahl haben, als sie zu verwenden.",
  "tags": [
    "UI/UX",
    "Softwareentwicklung",
    "Admin-Systeme",
  ],
  "sections": [
    {
      "heading": "Was bedeutet gute UX bei interner Software?",
      "body": [
        "Gute UX bei interner Software bedeutet, die Tools, mit denen Mitarbeitende den ganzen Tag arbeiten, mit derselben Sorgfalt zu gestalten (klares Layout, sinnvolle Standardwerte, Fehlermeldungen, die sagen, was passiert ist), die ein Unternehmen einem öffentlichen Produkt widmen würde. Der Maßstab ist, ob die Arbeit mit weniger Aufwand korrekt erledigt wird, nicht, wie der Bildschirm aussieht.",
      ],
    },
    {
      "heading": "Warum braucht interne Software gute UX?",
      "body": [
        "Nutzer interner Software können nicht zu einem Wettbewerber wechseln, wenn das Tool verwirrend ist. Das wird meist als Grund gesehen, weniger in sein Design zu investieren, obwohl das Gegenteil richtig wäre: Sie arbeiten jeden Tag damit, also summieren sich Reibungsverluste schnell.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "Jeder Admin-Bildschirm in RPOMS ist auf eine bestimmte Aufgabe in der Halle zugeschnitten (Verpackung, Lieferung, Register), statt ein generisches Formular zu sein, weil die Menschen, die ihn nutzen, genau diese eine Aufgabe immer wieder erledigen. Die Oberfläche sollte zur Aufgabe passen, nicht zu einem Datenbankschema.",
        "Scan-Stationen beantworten jeden Scan mit einem Ton für Erfolg, Duplikat und Fehler, sodass ein Bediener den Blick auf Router und Scanner behalten kann, statt nach jedem Scan auf den Bildschirm zu schauen.",
      ],
    },
    {
      "heading": "Für Hände und Augen gestalten, die schon beschäftigt sind",
      "body": [
        "An einer Scan-Station hält der Bediener einen Router und einen Scanner. Nach jedem Scan auf einen Bildschirm zu schauen, ist der langsame Teil. RPOMS hat akustisches Feedback in sechs Scan-Modulen: Intake, Acceptance, Refining, Packing, Delivery Loading und Dispatch. Eine angenommene Einheit erhält einen Ton, eine abgelehnte, nicht zugeordnete oder doppelte Seriennummer einen anderen. Der Ton wird im Browser synthetisiert und wartet daher nicht auf das Netzwerk.",
        "Einen Bildschirm um einen Scanner herum zu bauen, hat eigene Tücken, beschrieben in [Eine Weboberfläche rund um einen Barcode-Scanner bauen](/blog/barcode-scanner-web-app-scan-paste-and-beep).",
      ],
    },
    {
      "heading": "Das Falsche erschweren und das Bewusste ermöglichen",
      "body": [
        "Ein Verpackungskarton lässt sich nicht um eine Seriennummer schließen, die unbekannt, nicht angenommen oder bereits in einem anderen Karton ist, es sei denn, das Schließen wird bewusst erzwungen. Eine Lieferung kann erst gespeichert werden, wenn die gescannte Ladung der Menge entspricht, für die sie angelegt wurde. Ein Karton, der unter seiner Kapazität geschlossen wurde, wird in der Liste entsprechend gekennzeichnet. Nichts davon blockiert einen Vorgesetzten, der einen echten Grund hat. Es verhindert das Versehen und hinterlässt eine Spur der Ausnahme.",
      ],
    },
    {
      "heading": "Sagen, was falsch ist und wo es sich beheben lässt",
      "body": [
        {
          "items": [
            "Konfigurationsprobleme werden in jedem betroffenen Modul in einer Leiste angezeigt und in einer Liste „Handlungsbedarf“ mit der Lösung daneben.",
            "Eine Seriennummer, die keine Regel erkennt, wird behalten, markiert und oben in der Liste angezeigt, nicht stillschweigend verworfen.",
            "Wenn ein Etikett an den Drucker gesendet wird und die Antwort verloren geht, wird der Status als unbekannt angezeigt und niemals als nicht gespeichert.",
            "Wo ein Fallback unehrlich wäre, bekommt der Bildschirm einen eigenen Wert „konnte nicht gelesen werden“ statt eines leeren Ergebnisses, das wie null aussieht.",
          ],
        },
        "Der gemeinsame Nenner: Die Software rät nie auf eine Weise, die ein Problem vor der Person verbirgt, die es beheben könnte.",
      ],
    },
    {
      "heading": "Wo die interne UX noch unfertig ist",
      "body": [
        "Nur das Dashboard ist übersetzt. Das Admin-Panel gibt es nur auf Englisch, und das Formular für den Tagesbericht ist eine einzige sehr große Komponente. Interne Tools verdienen dieselbe Ehrlichkeit über ihre Lücken wie öffentliche.",
      ],
    },
    {
      "heading": "Wie sieht gute interne UX in der Praxis aus?",
      "body": [
        "Gestalten Sie jeden Bildschirm um die Aufgabe herum, die jemand tatsächlich erledigt, nicht um die zugrunde liegende Datenstruktur.",
        "Zeigen Sie Fehler in dem Moment, in dem sie auftreten, in einer Sprache, die der Nutzer versteht, nicht als generische Fehlermeldung.",
        "Beobachten Sie, wie das Tool im Alltag tatsächlich genutzt wird. Die echte Nutzung offenbart Reibung, die eine Spezifikation nie zeigen wird.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Gute UX in internen Tools ist kein Nice-to-have. Sie macht den Unterschied zwischen einem Tool, mit dem man kämpft, und einem, über das man nicht nachdenken muss.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
