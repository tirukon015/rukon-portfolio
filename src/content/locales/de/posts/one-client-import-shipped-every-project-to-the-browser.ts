// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Client-Import schickte jedes Projekt an den Browser",
  "seoTitle": "Wie ein Client-Import einen ganzen Datensatz auslieferte",
  "description": "Eine Client-Komponente importierte einen kleinen Wert aus einem Content-Modul, und der Bundler lieferte das ganze Modul an jeden Besucher. Ursache und die server-only-Grenze dagegen.",
  "tags": [
    "Next.js",
    "React Server Components",
    "Sicherheit",
    "Bundling",
    "TypeScript",
  ],
  "sections": [
    {
      "heading": "Was ist schiefgelaufen?",
      "body": [
        "Die Seite `/work` dieses Portfolios hat einen Kategoriefilter. Der Filter ist eine Client-Komponente, weil er Zustand hält. Er brauchte die Liste der Kategorien, und die Kategorien lagen in `content/projects.ts`, neben den vollständigen Daten jedes Projekts. Also importierte der Filter einen einzigen Wert aus diesem Modul: `import { projectCategories } from \"@/content/projects\"`.",
        "Dieser eine Wert brachte das ganze Modul mit. Das Modul baut beim Import außerdem die öffentliche Projektliste auf, sodass der Bundler den Rest nicht als ungenutzt verwerfen konnte. Der Browser-Chunk für `/work` enthielt jedes Projekt vollständig: die ausführlichen Texte der Fallstudien, die ursprünglichen Namen, die die Website sonst durch öffentliche Beschreibungen ersetzt, und ein Projekt, das bewusst auf der Website ausgeblendet ist.",
      ],
    },
    {
      "heading": "Warum haben die bestehenden Schutzmaßnahmen es übersehen?",
      "body": [
        "Die Website hatte bereits eine Vertraulichkeitsschicht: einen Projektionsschritt, der jedes Projekt vor dem Rendern in seine öffentliche Form umschreibt, und eine Testsuite, die die gerenderte Ausgabe prüft. Beide funktionierten wie vorgesehen. Die gerenderten Seiten waren sauber.",
        "Das Leck lag nicht im Rendering. Es lag im JavaScript, das an den Browser ausgeliefert wird und das niemand liest, der nicht gezielt danach sucht. Bereinigung beim Rendern ist eine Darstellungsregel, keine Sicherheitsgrenze: Alles, was der Browser herunterlädt, ist öffentlich, ob eine Seite es anzeigt oder nicht.",
      ],
    },
    {
      "heading": "Wie wurde es gefunden?",
      "body": [
        "Indem die Live-Website so gecrawlt wurde, wie es der Browser eines Besuchers tun würde, nicht durch Lesen des Quellcodes. Das Audit lud jede Seite aus der Sitemap und jeden JavaScript-Chunk herunter, auf den diese Seiten verweisen, und durchsuchte alles nach den Begriffen, die die Website privat halten soll. Die Seiten waren sauber; ein Chunk nicht. Auf diesen Chunk wurde nur von `/work` aus verwiesen, und sein Inhalt führte direkt zum Projektmodul.",
      ],
    },
    {
      "heading": "Wie sah die Lösung aus?",
      "body": [
        "Zwei Änderungen: Die eine beseitigt die Ursache, die andere macht es unmöglich, dass sich der Fehler stillschweigend wiederholt.",
        {
          "items": [
            "Die Kategorien in ein eigenes kleines Modul verschieben, `content/project-categories.ts`, das keine Projektdaten enthält. Der Client-Filter importiert von dort.",
            "Jedes Modul, das vollständige Projekt- oder Artikeldaten enthält, mit `import \"server-only\"` am Anfang als server-only markieren. Eine Client-Komponente, die einen Wert aus einem davon importiert, lässt jetzt den Build fehlschlagen, statt die Daten auszuliefern.",
          ],
        },
        {
          "caption": "Die erste Zeile jedes Datenmoduls nach der Korrektur.",
        },
        "Reine Typ-Importe sind in Client-Komponenten weiterhin in Ordnung, weil `import type` vor dem Bundling entfernt wird. Der Filter behält seine Typen und verliert die Daten.",
      ],
    },
    {
      "heading": "Was hat sich nach der Korrektur geändert?",
      "body": [
        "Später bekam der Filter überhaupt keine Projektobjekte mehr. Die Karten auf `/work` werden jetzt auf dem Server gerendert, und der Filter erhält nur den Slug jeder Karte, ihre Kategorien und das fertige Markup. Ein Scan der Browser-Chunks des Production-Builds nach dem Deployment fand in keinem davon Projektdaten oder einen privaten Begriff.",
        "Skripte, die diese Module außerhalb von Next.js importieren, etwa die Vertraulichkeits-Testsuite, brauchen jetzt die Export-Bedingung `react-server` (`tsx --conditions=react-server …`), weil `server-only` überall sonst eine Exception wirft. Das ist die Schutzmaßnahme in Aktion, kein Problem mit ihr.",
      ],
    },
    {
      "heading": "Was ist die allgemeine Lehre?",
      "body": [
        "Im App Router schützt Sie „standardmäßig Server Component“ nur, bis die erste `\"use client\"`-Datei einen Wert importiert. Ab diesem Punkt sind das Modul und alles, was es importiert, Kandidaten für den Browser. Wenn ein Modul Daten enthält, die nie bei einem Besucher ankommen dürfen, sagen Sie das im Code mit `server-only`, und prüfen Sie das ausgelieferte JavaScript, nicht nur das gerenderte HTML.",
        "Der eigene Prüfpfad der Website für diese Änderung ist auf der [Projektseite](/work) zusammengefasst; die Prüfungen, die jetzt bei jedem Push laufen, werden in [Ein Portfolio testen wie eine Production-Anwendung](/blog/testing-a-portfolio-like-a-production-application) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "Alle Projekte",
    },
  ],
};
