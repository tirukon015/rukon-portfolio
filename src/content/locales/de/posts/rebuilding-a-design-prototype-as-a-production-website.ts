// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Einen Prototyp aus dem Designtool als Produktionswebsite neu bauen",
  "description": "Ein freigegebenes Design kam als selbstentpackendes Bundle, das React von einem CDN lud. Um es auszuliefern, musste fast alles weg, außer dem Teil, der die eigentliche Spezifikation war.",
  "tags": [
    "HTML",
    "CSS",
    "JavaScript",
    "Vite",
    "Leistung",
    "Design to Code",
  ],
  "sections": [
    {
      "heading": "Was tatsächlich ankam",
      "body": [
        "Das Design für die Startseite der E-Waste-Plattform wurde als einzelne Datei freigegeben, und jede frühere Revision wurde für überholt erklärt. Das ist ein gutes Briefing. Es beendet die übliche Diskussion darüber, welche Version aktuell ist, und ersetzt 'baue so etwas Ähnliches' durch 'liefere genau das aus, und zwar korrekt'.",
        "Die Datei war allerdings keine Website. Sie war ein selbstentpackendes Bundle aus einem Designtool: Schriften, Bilder und Markup als Base64 in Script-Blöcken kodiert, zur Laufzeit im Browser entpackt, mit React und Babel von einem CDN und einer Laufzeit, die bei jeder Zustandsänderung Inline-Styles neu renderte. Sie gab das Design originalgetreu wieder. Sie verbrauchte aber auch eine Viertel Megabyte JavaScript und einen vollständigen Renderdurchlauf, bevor irgendetwas erschien.",
        "An diesem Punkt ist die Versuchung echt, die Maschinerie zu behalten. Sie funktioniert schließlich, und sie zu behalten erfordert weniger Nachdenken, als sie zu ersetzen. Aber die Seite ist ein einziges statisches Dokument. Nichts darauf braucht einen Komponentenbaum, einen Compiler im Browser oder eine Style-Engine, die bei Zustandsänderungen neu rechnet.",
      ],
    },
    {
      "heading": "Die Entscheidung war, zu entfernen, nicht hinzuzufügen",
      "body": [
        "Der Neubau lieferte statisches HTML, CSS und Vanilla-JavaScript aus, gebündelt mit Vite. Rund 250 kB Prototyp-JavaScript fielen weg. Wieder hinein kamen 3,7 kB, die nichts anderes tun, als Interaktion zu behandeln: Menüs, Aufklappbereiche, zwei Dialoge.",
        "Über dieses Verhältnis lohnt es sich nachzudenken. Das sichtbare Verhalten der Seite änderte sich überhaupt nicht. Jedes Menü öffnet sich noch, jeder Dialog hält den Fokus noch fest, jeder Aufklappbereich klappt noch auf. Der gesamte Unterschied waren Framework und Laufzeit, die die Seite nie gebraucht hatte und die nur mitgeschleppt wurden, weil sie mitgeliefert waren.",
        "Die andere Hälfte des Entfernens betraf das Netzwerk. Jede Schrift und jedes Bild ist selbst gehostet, sodass die Produktionsseite überhaupt keine Anfragen an Dritte stellt. Eine Seite, die auf ein CDN zugreift, ist eine Seite, deren erster Paint von der Verfügbarkeit und dem TLS-Handshake von jemand anderem abhängt.",
      ],
    },
    {
      "heading": "Die Inline-Styles bewusst behalten",
      "body": [
        "Das Einzige, was ich nicht angefasst habe, waren die rund tausend Inline-Style-Attribute, und das überrascht viele.",
        "In dieser Datei sind die Inline-Styles die Designspezifikation. Jedes Maß, jede Farbe, jedes clamp() steht dort. Es gibt kein separates Stylesheet, das sagt, was das Design ist. Alle davon in semantische Klassennamen umzuschreiben wäre eine große, mechanische und völlig untestbare Transformation gewesen, deren einzige mögliche Ergebnisse 'identisch' und 'subtil falsch' waren.",
        "Also blieb das Markup wortwörtlich erhalten, und nur die Teile, die eine statische Datei wirklich nicht ausdrücken kann, wurden herausgelöst. Das ist eine kleinere, ehrlichere Änderung, und man kann sie Abschnitt für Abschnitt gegen das freigegebene Design prüfen, statt zu hoffen.",
        "Allgemein gesagt: Wenn ein generiertes Artefakt die maßgebliche Quelle für etwas ist, ist seine Umwandlung in eine schönere Darstellung kein Refactoring. Es ist eine Neuspezifikation, und sie braucht dieselbe Prüfung wie das Original.",
      ],
    },
    {
      "heading": "Drei Dinge, die verschoben werden mussten",
      "body": [
        "Hover-Zustände. Der Prototyp drückte sie als eigene Attribute aus, die seine Laufzeit las und anwendete. Eine statische Seite hat keine Laufzeit, also wurden daraus echte CSS-Hover-Regeln. Sie brauchen !important, weil die Elemente, auf die sie zielen, Inline-Styles tragen, und das generierte Stylesheet des Prototyps tat genau dasselbe aus genau demselben Grund.",
        "Offen- und Geschlossen-Zustand. Der Prototyp schaltete Inline-display-Werte per JavaScript um. Daraus wurden das hidden-Attribut plus aria-expanded und eine Klasse, wobei CSS über das Aussehen entscheidet. Das ist eine klare Verbesserung: Der Zustand steht jetzt im Accessibility-Tree statt nur in einer Style-Eigenschaft, sodass ein Screenreader einen zugeklappten Abschnitt von einem aufgeklappten unterscheiden kann.",
        "Die responsive Aufteilung. Der Prototyp berechnete Desktop oder Mobil in JavaScript aus window.innerWidth und renderte entsprechend. Daraus wurde eine Media Query am selben Breakpoint. Das Verhalten ist identisch, das Erlebnis nicht: Das richtige Layout wird jetzt im ersten Frame gezeichnet, statt dass das falsche gezeichnet und dann korrigiert wird, sobald JavaScript läuft.",
        "Alle drei folgen demselben Muster. Jede nimmt eine Entscheidung, die der Prototyp zur Laufzeit in JavaScript traf, und verschiebt sie in eine Deklaration, nach der der Browser handeln kann, bevor irgendein Skript ausgeführt wird.",
      ],
    },
    {
      "heading": "Ein Neubau findet die Bugs, die eine Demo verbirgt",
      "body": [
        "Ein freigegebenes Design Element für Element durchzugehen ist die gründlichste Prüfung, die es je bekommen wird. Dabei tauchten vier Defekte auf, die in Monaten des Betrachtens des Prototyps niemand bemerkt hatte.",
        "Der Seiten-Wrapper wurde zu früh geschlossen, mitten im Dokument. Kein Abschnitt nach dieser Stelle erbte die helle Textfarbe, sodass eine Überschrift schwarz auf fast schwarzem Hintergrund erschien. Im Designtool, das Farben auf seine eigene Weise anwendete, unsichtbar; im Browser eindeutig kaputt.",
        "Ein Dialog enthielt einen iframe, dessen Quelle eine nicht aufgelöste Template-Bindung war, sodass jeder einzelne Seitenaufruf eine URL abrief, die es nicht gab. Sechs Links zeigten auf den Abschnitt, in dem sie sich bereits befanden. Und zwei Grid-Definitionen erzwangen unter 400px horizontales Scrollen.",
        "Keiner davon entstand durch den Neubau. Alle steckten in dem, was abgenommen worden war. Das ist keine Kritik an der Prüfung, sondern liegt in der Natur der Prüfung eines Prototyps: Man prüft, ob er richtig aussieht, und das tat er.",
      ],
    },
    {
      "heading": "Was ich jemandem mit derselben Datei raten würde",
      "body": [
        "Klären Sie, welcher Teil des Artefakts die Spezifikation ist und welcher der Auslieferungsmechanismus. Behalten Sie den ersten exakt bei. Ersetzen Sie den zweiten nach Belieben.",
        "Betrachten Sie 'es funktioniert doch schon' nicht als Grund, die Laufzeit mit auszuliefern. Die Aufgabe eines Prototyps ist es, schnell zu überzeugen; die Aufgabe einer Produktionsseite ist es, für jeden Besucher günstig und korrekt zu sein, auf Dauer. Das sind verschiedene Aufgaben mit verschiedenen richtigen Antworten.",
        "Rechnen Sie damit, Defekte zu finden, und melden Sie sie, statt sie stillschweigend in etwas anderes umzubauen. Jeder der vier hier wurde als Fix mit Begründung gemeldet und nicht in einem Redesign aufgelöst. Die Prüfungen, die diese Fixes absichern, stehen in [Eine von Hand gebaute statische Site verifizieren](/blog/verifying-a-static-site-you-built-by-hand), und die Arbeit an den Bildern in [Die Bildlast einer Seite von 12 MB auf unter 3 MB senken](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
  ],
};
