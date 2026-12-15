// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein gehostetes Liquid-Shop-Theme lokal mit LiquidJS ansehen",
  "description": "Eine Shop-Plattform bot nur Theme-Export und Upload-Button. Wie ein Express- und LiquidJS-Server mit 330 Zeilen die Plattform ersetzte und welcher Bug an der Vorschau lag.",
  "tags": [
    "Liquid",
    "LiquidJS",
    "E-Commerce",
    "Theme-Entwicklung",
    "Express",
    "Frontend",
  ],
  "seoTitle": "Liquid-Theme eines gehosteten Shops lokal mit LiquidJS testen",
  "sections": [
    {
      "heading": "Das Problem: ein Theme, das man erst nach dem Hochladen sieht",
      "body": [
        "Der Onlineshop meines Arbeitgebers läuft auf einer gehosteten Commerce-Plattform. Ihre Themes sind in Liquid geschrieben, derselben Template-Sprache, die Shopify verwendet, aber mit eigenen Tags, Filtern und Objekten der Plattform. Ich sollte einen Teil der Storefront neu gestalten: den Footer, der eine Vertrauensleiste, fünf Linkspalten, Zahlungslogos, Vertriebskanäle und eine Zeile mit rechtlichen Angaben tragen und auf dem Smartphone trotzdem sauber zusammenklappen musste.",
        "Der Ablauf der Plattform für eine Theme-Änderung lautet: Theme als Zip exportieren, bearbeiten, wieder zippen, hochladen und ansehen. Es gibt keinen lokalen Entwicklungsserver und kein Kommandozeilenwerkzeug. Für einen Footer, der Dutzende kleiner Anpassungen an vier Breakpoints brauchte, war ein Zyklus von Minuten pro Änderung nicht praktikabel, und jeder Upload war eine Änderung an der Live-Theme-Bibliothek eines Shops, der echte Bestellungen annimmt.",
        "Bevor ich das Design anfasste, baute ich deshalb das fehlende Stück: einen lokalen Server, der das exportierte Theme gut genug rendert, um an einem Abschnitt mit Sicherheit arbeiten zu können.",
      ],
    },
    {
      "heading": "Die Plattform mit LiquidJS ersetzen",
      "body": [
        "[LiquidJS](https://liquidjs.com) ist eine JavaScript-Implementierung von Liquid. Sie beherrscht die Standardsprache und akzeptiert eigene Tags und Filter, und genau das braucht ein Plattformdialekt. Der Server besteht aus Express plus einer LiquidJS-Engine, die auf die Ordner des exportierten Themes zeigt:",
        {
          "caption": "Bewusst nicht strikt: Ein Objekt, das die Vorschau nicht liefert, wird leer gerendert, statt die Seite anzuhalten.",
        },
        "Den strikten Modus abzuschalten war die Entscheidung, die das Projekt klein hielt. Ein echtes Theme referenziert Hunderte Plattformobjekte. Im strikten Modus muss jedes davon existieren, bevor die erste Seite rendert. Ohne ihn rendert die Seite sofort, mit Lücken, und ich musste nur die Lücken füllen, die für den Footer zählten.",
      ],
    },
    {
      "heading": "Was tat die Plattform, das nicht in den Theme-Dateien steht?",
      "body": [
        "Ein Theme-Export ist nur die halbe Storefront. Die andere Hälfte ist Verhalten, das die Plattform zur Renderzeit beisteuert, und jedes Teil zeigte sich in der ersten Vorschau als etwas Kaputtes. Am Ende fielen die Ersatzteile in vier Gruppen:",
        {
          "head": [
            "Plattformfunktion",
            "Was die Vorschau tut",
          ],
          "rows": [
            [
              "App- und Sicherheits-Tags, die Plattform-Markup einfügen",
              "Als eigene Tags registriert, die nichts oder ein Platzhalter-Token ausgeben",
            ],
            [
              "Der `schema`-Block am Ende jeder Section-Datei",
              "Vor dem Rendern entfernt: Er ist Editor-Konfiguration, kein Markup",
            ],
            [
              "Das `section`-Tag",
              "Liest die Datei der Section und rendert sie mit den gespeicherten Einstellungen und Blöcken dieser Section aus der Einstellungsdatei des Themes",
            ],
            [
              "Filter für Assets, Stylesheets, Skripte und Farben",
              "Kleine Funktionen: Asset-URLs zeigen auf einen statischen Ordner, der Farbfilter übernimmt die Hex-Arithmetik, auf die sich die CSS-Variablen des Themes verlassen",
            ],
            [
              "Übersetzungen",
              "Der Filter gibt den Schlüssel unverändert zurück",
            ],
            [
              "Shop, Menüs und Zahlungsarten",
              "Ein kurzes, von Hand geschriebenes Kontextobjekt mit derselben Form",
            ],
          ],
          "caption": "Alles, was der lokale Server nachahmt. Die Liste ist kurz, weil nur der Footer stimmen musste.",
        },
        "Die Einstellungsdatei verdient eine Anmerkung. Der Theme-Editor der Plattform speichert jede Entscheidung eines Händlers (Farben, welche Links angezeigt werden, die Reihenfolge der Blöcke) in einer JSON-Datei im Theme. Die Vorschau liest diese Datei bei jedem Rendern einer Section neu ein, sodass sich eine Einstellung, die man von Hand ändert und dann den Browser neu lädt, wie eine Änderung im Editor verhält.",
      ],
    },
    {
      "heading": "Die weiße Lücke, die kein Bug im Theme war",
      "body": [
        "Die erste ganzseitige Vorschau zeigte den neuen Footer am unteren Bildschirmrand unter einer großen leeren weißen Fläche. Es sah aus wie ein Layout-Bug im Footer-CSS.",
        "Es war die Vorschau. Das Homepage-Template des Themes enthält fast nichts außer einem Ausgabe-Tag, das die Plattform mit den Sections füllt, die der Händler im Editor angeordnet hat. Mein Server wusste das nicht, also war `<main>` leer. Der Body des Themes ist ein Grid, dessen mittlere Zeile den gesamten freien Platz einnimmt, und der Footer ist am Ende seiner Zeile ausgerichtet. Eine leere Seite heftete den Footer also an den unteren Rand, ohne etwas darüber.",
        "Der Fix bestand darin, nachzubauen, was die Plattform tut: die geordnete Liste der Section-IDs aus der Einstellungsdatei lesen, den Typ jeder Section nachschlagen, die passende Section-Datei mit ihren eigenen Einstellungen rendern und die Ergebnisse zusammenfügen.",
        {
          "caption": "Die Sections der Homepage so rendern, wie es die Plattform tut, gekürzt und leicht vereinfacht. Eine fehlschlagende Section hinterlässt einen Kommentar, und der Rest der Seite rendert trotzdem.",
        },
        "Mit sechs echten Sections darüber saß der Footer dort, wo er auch im Live-Shop sitzt. Die Lektion war konkret und lohnt sich zu behalten: Wenn eine Vorschau eine Nachahmung ist, hat ein visueller Bug zwei mögliche Verursacher, und ich sollte zuerst die Nachahmung ausschließen.",
      ],
    },
    {
      "heading": "Eine Datei nur mit dem Footer für die Freigabe",
      "body": [
        "Die Personen, die den Footer freigaben, brauchten keinen lokalen Server. Sie brauchten etwas, das sie auf dem Smartphone öffnen konnten. Ein zweites kleines Modul nimmt eine beliebige gerenderte Seite, schneidet das Markup des Footers und seinen Style-Block heraus, bettet das Stylesheet inline ein und lädt optional jedes externe Bild, um es als Data-URI einzubetten. Das Ergebnis ist eine eigenständige HTML-Datei, die nur den Footer enthält, als Anhang verschickt werden kann und offline genauso aussieht.",
        "Die Live-Route und die exportierte Datei nutzen dieselbe Funktion, also ist das, was geprüft wurde, auch das, was das Theme rendert.",
      ],
    },
    {
      "heading": "Innerhalb der Grenzen der Plattform arbeiten",
      "body": [
        "Zwei Einschränkungen kamen von der Plattform und prägten den Footer stärker als das Design.",
        "Das Liquid der Plattform kann nicht abfragen, ob eine Seite existiert. Ein Footer-Link auf eine Hilfeseite, die noch nicht veröffentlicht ist, ist in einem Live-Shop ein toter Link. Die erste Version des Footers löste das, indem jeder solche Link hinter einer Checkbox im Theme-Editor lag, standardmäßig aus, sodass ein Link erst erschien, wenn jemand bestätigt hatte, dass die Seite veröffentlicht ist. Ein paar Tage später wurde der Footer in sein heutiges Layout umgebaut, und diese Schalter verschwanden mit dem alten.",
        "Das Logo des Shops wird von einem Host ausgeliefert, der Hotlinking von Bildern verweigern kann. Das Bild-Tag hat einen Fallback: Schlägt das Laden fehl, wechselt es auf eine im Theme eingebettete Kopie.",
        "Der Footer gibt außerdem strukturierte Daten für den Shop aus. Sie enthalten nur Fakten, die ich bestätigen konnte (Name, Adresse, Kontakt, Kanäle). Bewertungen, Öffnungszeiten und eine Preisspanne fehlen bewusst, mit einem Kommentar im Template, der das sagt, denn strukturierte Daten, bei denen eine Suchmaschine Unstimmigkeiten findet, sind schlechter als gar keine.",
      ],
    },
    {
      "heading": "Was das ist und was nicht",
      "body": [
        {
          "items": [
            "Es ist eine neu gestaltete Section samt Stylesheet innerhalb eines Anbieter-Themes. Alles andere im Theme ist unveränderter Code des Anbieters.",
            "Die Vorschau ist eine Annäherung. Produkt-, Kollektions- und Warenkorbseiten rendern mit Platzhalterinhalten; nur das Layout und der Footer sind verlässlich.",
            "Es gibt keine automatisierten Tests. Geprüft wurde per Augenschein an jedem Breakpoint und mit einer abschließenden Kontrolle auf der Plattform selbst, die der einzige echte Test bleibt.",
            "Die eigenen Skripte der Plattform gibt es lokal nicht, also ist alles, was sie steuern (der Warenkorb, die Währungsauswahl), in der Vorschau funktionslos.",
            "Theme und Shop gehören meinem Arbeitgeber, daher ist das Repository privat, und hier wird der Shop nicht genannt.",
          ],
        },
        "Derselbe Shop ist Gegenstand einer größeren Arbeit in der Designphase, eines Prototyps der operativen Seite, die hinter einer solchen Storefront stehen würde: [Commerce Operations Hub](/work/commerce-operations-hub).",
      ],
    },
  ],
  "related": [
    {
      "label": "Commerce Operations Hub (Prototyp)",
    },
  ],
};
