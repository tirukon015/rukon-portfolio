// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum Entwickler den physischen Prozess verstehen sollten",
  "description": "Software für einen realen Betrieb gelingt besser, wenn der Entwickler den physischen Prozess dahinter versteht, nicht nur das Datenmodell.",
  "tags": [
    "IT-Systeme",
    "Betrieb",
    "Softwareentwicklung",
  ],
  "sections": [
    {
      "heading": "Was bedeutet es für einen Entwickler, den physischen Prozess zu verstehen?",
      "body": [
        "Den physischen Prozess zu verstehen heißt zu wissen, was in der Halle, für die die Software gebaut wird, tatsächlich passiert: wer welchen Schritt ausführt, in welcher Reihenfolge und was geschieht, wenn etwas nicht passt. Es ist der Unterschied zwischen dem Bauen nach einer Spezifikation, die jemand anderes über einen Prozess geschrieben hat, und dem Bauen, während man selbst direkt in diesen Prozess eingebunden ist.",
      ],
    },
    {
      "heading": "Warum sollten Softwareentwickler den physischen Prozess verstehen?",
      "body": [
        "Eine Spezifikation beschreibt einen Prozess. Die Ausnahmen erfasst sie selten: was passiert, wenn in einem Karton eine Einheit fehlt, was passiert, wenn zwei Personen in verschiedenen Schichten an derselben Station arbeiten. Genau an diesen Ausnahmen scheitert Software, die nach einem Dokument statt nach der Halle entworfen wurde.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "Ich arbeite als IT Systems & Operations Lead an RPOMS und stehe damit auf beiden Seiten: Ich schreibe die Software und bin in den betrieblichen Prozess eingebunden, den sie unterstützt. Regeln wie die, dass ein Packer niemals als Abnehmer eines Routers erfasst werden darf, kamen direkt aus dem Wissen, dass das in der Halle verschiedene Aufgaben sind, nicht aus einem Anforderungsdokument.",
        "Ein Beispiel aus dem November 2026: Ein Router, der an einem Tag abgenommen und später ausgemustert wird, darf den Bestand nur einmal belasten, nicht zweimal. Das Release vom 27. November zählt nur genehmigte Ausmusterungen, und zwar an ihrem Genehmigungstag – eine Regel, die erst Sinn ergibt, wenn man gesehen hat, wie die Halle mit einer ausgemusterten Einheit umgeht.",
      ],
    },
    {
      "heading": "Welche Regeln kommen nur aus der Halle?",
      "body": [
        "Die Regeln, die nur aus der Halle kommen, sind diejenigen, die ein Betrieb bereits befolgt, ohne sie Regeln zu nennen. Sie alle stecken heute in RPOMS, und keine davon wäre in einem Anforderungsdokument aufgetaucht.",
        {
          "items": [
            "Verpackungskartons werden nicht mit einer Aufrundungsfunktion gezählt. Es ist ein Karton pro zehn verpackte Einheiten, plus ein weiterer, sobald der Rest sieben erreicht, denn ein nahezu voller Karton ist bereits geöffnet und versendet, während ein kleinerer Rest mit der Arbeit des nächsten Tages aufgefüllt und sonst doppelt gezählt würde. Siehe [Wenn zwei Tage einen Karton füllen](/blog/counting-shared-packaging-consumption-across-days).",
            "Der Geschäftstag ist der malaysische, nicht der des Servers. Ein deployter Server läuft auf UTC und würde den Tag erst um acht Uhr morgens Ortszeit wechseln – lange genug, damit frühes Verpacken unter dem Vortag abgelegt wird.",
            "Der Kartonbestand wurde mitten im laufenden Betrieb eingeführt, als bereits Tausende Router verpackt waren. Sie mitzuzählen hätte ein Defizit erzeugt, das keine korrekte Wareneingangsbuchung erklären könnte. Deshalb startet der Kartonbestand mit einem Anfangswert zu einem festen Datum, und nur das spätere Verpacken wird gezählt.",
            "Reinigung wird als tägliche Anzahl pro Person erfasst und nicht feiner, weil die Halle sie genau so misst. Es gibt keinen Reinigungsstatus pro Seriennummer, und das System tut auch nicht so, als gäbe es einen.",
            "Der Kunde erwartet die Lieferpapiere bereits in einem bestimmten Format, deshalb wird der Delivery Order in das eigene Word-Dokument des Büros eingefüllt, statt ihn neu zu gestalten.",
            "Ein Techniker, der Router scannt, kann nicht ständig auf einen Bildschirm schauen, deshalb antwortet jeder Scan mit einem Ton.",
          ],
        },
      ],
    },
    {
      "heading": "Warum ist eine Aufbereitungslinie schwerer zu spezifizieren, als es scheint?",
      "body": [
        "Die Geräte kommen in unbekanntem Zustand und in unvorhersehbaren Mengen an, und jedes trägt eine Seriennummer, die das System nicht selbst wählen kann. Manche fallen bei einem späteren Test durch und gehen zur Nacharbeit zurück. RPOMS bildet diese Schleife direkt ab: Ein Router, der in die Nacharbeit geschickt wird, behält seine ursprüngliche Eingangs-Seriennummer, seine Chargenherkunft und seine Testnotizen, während er einen zweiten Durchlauf beginnt. So bleibt die Historie über die Wiederholung hinweg erhalten.",
        "Eine Spezifikation, die nach einem Flussdiagramm geschrieben wurde, zeigt einen Weg durch die Linie. Die Halle hat mehrere, und die Software muss alle abbilden, ohne den Überblick zu verlieren, welche Einheit welche ist.",
      ],
    },
    {
      "heading": "Was gewinnt der Entwickler, wenn er nah an der Arbeit ist?",
      "body": [
        "Vor allem die Fähigkeit, eine echte Anforderung von einer Gewohnheit zu unterscheiden. Wenn dieselbe Person die Software schreibt und mit der Linie arbeitet, die sie unterstützt, kostet eine Frage, für die sonst ein Meeting nötig wäre, eine Minute an der Werkbank. Es verändert auch, was getestet wird: Die Fälle, die es wert sind, geschrieben zu werden, sind die, bei denen man gesehen hat, wie sie schiefgehen, nicht die, die eine Vorlage vorschlägt. Die allgemeinere Begründung dafür steht in [Was ist ein Produktionsmanagementsystem?](/blog/what-is-a-production-management-system).",
      ],
    },
    {
      "heading": "Wie kann ein Entwickler den Prozess lernen?",
      "body": [
        "Fragen Sie, was in den Randfällen passiert, bevor Sie den Normalfall schreiben.",
        "Verbringen Sie, wenn möglich, Zeit mit den Menschen, die den Prozess tatsächlich ausführen, und nicht nur mit denen, die die Anforderungen geschrieben haben.",
        "Behandeln Sie Ausnahmen, mit denen der Betrieb bereits informell umgeht, als echte Anforderungen, nicht als Rauschen.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Den physischen Prozess zu verstehen ersetzt kein gutes Engineering. Es zeigt Ihnen, welche Engineering-Entscheidungen tatsächlich zählen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
    {
      "label": "Meine Erfahrung bei einem etablierten malaysischen Technologieunternehmen",
    },
  ],
};
