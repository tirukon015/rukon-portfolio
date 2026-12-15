// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Architekturgrenzen in einer Next.js-App mit einer Testdatei durchsetzen",
  "description": "Eine Vitest-Datei liest den Quellbaum und schlägt fehl, wenn eine Client-Komponente Server-Code importiert, ein Admin-Handler den Guard auslässt oder eine Minifier-Falle zurückkehrt.",
  "tags": [
    "Next.js",
    "Vitest",
    "Architekturtests",
    "TypeScript",
    "Sicherheit",
    "Testing",
  ],
  "seoTitle": "Import-Grenzen in Next.js mit einem Test durchsetzen",
  "sections": [
    {
      "heading": "Regeln, deren Verletzung unsichtbar bleibt",
      "body": [
        "Dieser Artikel richtet sich an alle, deren Architekturregeln nur in einer README oder in den Köpfen der Reviewer existieren. Manche Regeln scheitern laut, wenn sie verletzt werden. Ein Typfehler stoppt den Build. Andere scheitern still. Eine Client-Komponente, die ein Datenbankmodul importiert, baut und funktioniert womöglich weiterhin, liefert aber Code aus, den sie nicht ausliefern sollte. Eine Admin-Route, die ihre Auth-Prüfung vergisst, funktioniert für einen Admin einwandfrei, und für alle anderen auch.",
        "Als ich diesen Test zu [RPOMS AI](/work/rpoms-ai) hinzufügte, sagte es die Commit-Nachricht direkt: Eine Konvention, die niemand prüft, wird innerhalb eines Monats verletzt. Die Datei ist `src/lib/boundaries.test.ts`. Sie verwendet kein ESLint-Plugin und kein Werkzeug für Abhängigkeitsgraphen. Sie durchläuft `src`, liest jede `.ts`- und `.tsx`-Datei als Text, extrahiert Import-Specifier mit einer Regex und prüft.",
        {
          "caption": "Statische und dynamische Importe, als einfache Strings extrahiert.",
        },
      ],
    },
    {
      "heading": "Die öffentliche Seite bleibt getrennt",
      "body": [
        "Der öffentliche Checker besteht aus drei Dateien: der Seite, der Checker-Komponente und dem Root-Layout. Der Test findet genau diese drei und schlägt fehl, wenn sich die Anzahl ändert, sodass eine Umbenennung die Prüfung nicht unbemerkt aushebeln kann. Dann prüft er, dass keine von ihnen etwas unter `@/lib/` oder einen Admin-Pfad importiert. Die öffentliche Seite kann Datenbank, Auth oder Admin-System nicht einmal versehentlich erreichen, und sie bleibt klein.",
      ],
    },
    {
      "heading": "Client-Komponenten berühren nie Server-Code oder Geheimnisse",
      "body": [
        "Client-Komponenten werden an ihrer ersten Zeile erkannt, der Direktive `\"use client\"`. Es müssen mindestens sechs sein, als Schutz dagegen, dass die Erkennung stillschweigend nichts findet. Für sie gelten zwei Regeln. Keine darf aus einer Liste reiner Server-Module importieren: der Datenbankschicht, dem Umgebungszugriff, den API-Helfern, dem Audit-Logging, der Ermittlung des aktuellen Nutzers, dem Admin-Bootstrap, dem Resolver für das aktive Modell und der Inferenz-Pipeline. Und keine darf überhaupt `process.env` enthalten.",
        "Die zweite Regel ist absichtlich strenger als nötig. Next.js setzt nur `NEXT_PUBLIC_`-Variablen in Client-Bundles ein, andere Lesezugriffe wären also einfach undefined. Aber eine Client-Komponente, die Umgebungsvariablen liest, ist ein Zeichen dafür, dass jemand gleich ein Geheimnis auf die falsche Seite verschiebt. Früh fehlzuschlagen ist günstiger, als es später im Review zu finden.",
      ],
    },
    {
      "heading": "Jeder Admin-Handler beginnt mit dem Guard",
      "body": [
        "Die Admin-API liegt unter `src/app/api/admin/`. Für jede `route.ts` dort findet der Test jeden exportierten Handler `GET`, `POST`, `PUT`, `PATCH` oder `DELETE` und prüft, dass die ersten 400 Zeichen seines Rumpfs genau die Guard-Zeile enthalten:",
        {
          "caption": "Das Muster, das der Test verlangt (jeder Berechtigungsname wird akzeptiert).",
        },
        "Es ist eine textuelle Prüfung und daher streng in Bezug auf die Form. Das ist gewollt: Eine einzige Schreibweise für den Guard bedeutet, dass man im Review nach genau einer Sache sucht. `guard()` lehnt außerdem Cross-Origin-Schreibzugriffe ab und antwortet mit 404 statt 401 oder 403, damit die Admin-API sich nicht selbst verrät. Der Test verlangt außerdem, dass mindestens zwölf Admin-Routen gefunden werden, wiederum damit ein verschobener Ordner ihn nicht in einen Test von nichts verwandelt. Ein [verwandter Artikel](/blog/testing-every-nextjs-api-route-refuses-without-session) zeigt die Laufzeitversion derselben Idee: jede Route ohne Sitzung aufrufen.",
        "Admin-Seiten werden genauso behandelt. Jede Seite unter `src/app/admin/`, außer der Login-Seite, muss in der Route-Gruppe `(panel)` liegen, und das Layout dieser Gruppe muss `await requireAdmin()` aufrufen. Eine neue Admin-Seite, die einen Ordner zu hoch angelegt wird, lässt die Testsuite fehlschlagen.",
      ],
    },
    {
      "heading": "Die öffentliche Antwort verrät nie Interna",
      "body": [
        "Der Prüf-Endpunkt baut seine Antwort in einem einzigen Objektliteral. Der Test schneidet den Quelltext der Route ab diesem Literal heraus und prüft, dass er `trace`, `modelId`, `photoId`, `evidence` oder `clientHash` nicht erwähnt. Das ist grob. Aber es bedeutet, dass das Hinzufügen des internen Reasoning-Trace oder der Modellidentität zur öffentlichen Antwort eine bewusste Handlung sein muss, die auch einen Test ändert. Das passt zur übrigen [Härtung des Uploads](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding).",
      ],
    },
    {
      "heading": "Eine Compiler-Falle als Test festgenagelt",
      "body": [
        "Die letzte Regel ist die spezifischste, und sie stammt aus einem Produktionsausfall. Mit postgres.js führt man Abfragen als Tagged Templates auf einem Client aus. Als Tagged Template auf einem geklammerten await geschrieben, bestand der Code jeden Test, und die laufen über esbuild. Der Produktions-Minifier von Next.js schrieb ihn zu `await await db()` gefolgt vom Template um, wodurch das Template auf das Promise statt auf den Client angewendet wurde, und die Produktion stürzte ab.",
        "Die Lösung war, den Client zuerst an eine Variable zu binden. Der Test stellt sicher, dass das Muster nie zurückkehrt: Er schlägt bei jedem geklammerten `await`-Aufruf fehl, auf den unmittelbar ein Template-Literal folgt, überall in `src`. Wenn ein Fehler eine Form von Code ist und keine einzelne Zeile, ist ein Test, der den Quelltext durchsucht, die günstigste dauerhafte Lösung.",
      ],
    },
    {
      "heading": "Was dieser Ansatz nicht leistet",
      "body": [
        "Text- und Regex-Prüfungen lassen sich durch ungewöhnliche Formatierung täuschen, und sie verstehen keine Re-Exports: Eine Client-Komponente, die ein harmlos wirkendes Modul importiert, das seinerseits die Datenbank importiert, käme durch. Sie prüfen außerdem nur, woran jemand beim Aufschreiben gedacht hat. Die ursprüngliche Version der Datei hatte ein paar Regeln mehr, darunter eine gegen Verweise auf das separate RPOMS-System und eine gegen ML-Bibliotheken im Abhängigkeitsbaum. Die aktuelle Datei konzentriert sich auf die hier aufgeführten Grenzen. Innerhalb dieser Grenzen ist sie schnell, braucht keine Werkzeuge und ist bei jedem Testlauf mitgelaufen. RPOMS AI ist deployt, aber in der Produktion ist kein Modell aktiv, und es wurde nicht an echten Fotos von der Linie eingesetzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
