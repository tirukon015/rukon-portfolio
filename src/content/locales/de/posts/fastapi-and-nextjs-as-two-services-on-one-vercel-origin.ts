// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "FastAPI und Next.js als zwei Services hinter einem Vercel-Origin betreiben",
  "description": "Ein Vercel-Projekt, ein Next.js-Frontend und ein FastAPI-Backend auf demselben Origin. Das Routing, der behobene CORS-Ausfall, der verschwundene Image-Optimizer und Python-Packaging.",
  "tags": [
    "Vercel",
    "FastAPI",
    "Next.js",
    "Python",
    "Deployment",
    "CORS",
  ],
  "seoTitle": "FastAPI und Next.js auf einem Vercel-Origin",
  "sections": [
    {
      "heading": "Das Problem: ein Python-Backend und ein Next.js-Frontend, ein Deployment",
      "body": [
        "[ResearchForge](/work/researchforge) ist ein Universitätsprojekt, das ich für BIT4543 Artificial Intelligence an der University of Cyberjaya gebaut habe. Ein angemeldeter Nutzer lädt ein akademisches PDF hoch und erhält eine Zusammenfassung, eine Analyse der Forschungslücken und eine Literaturübersicht. Die Analyse-Pipeline ist Python und FastAPI; die Oberfläche ist Next.js 16. Dieser Artikel richtet sich an alle, die diese Kombination auf Vercel betreiben möchten, ohne zwei Projekte, zwei Domains und eine CORS-Konfiguration zu unterhalten, die für jede URL stimmen muss, unter der die App je ausgeliefert wird.",
        "Meine Lösung ist am Ende ein Vercel-Projekt, das zwei Services hinter einem Origin betreibt. Der Weg dahin kostete einen Ausfall, ein fehlendes Logo und einen Packaging-Fehler, und alle drei sollte man kennen, bevor man anfängt.",
      ],
    },
    {
      "heading": "Eine vercel.json, zwei Services, drei Rewrites",
      "body": [
        "Der gesamte Aufbau ist in der Projektkonfiguration deklariert. Der Frontend-Service hat seine Wurzel in `app/`, das Backend im Repository-Root, mit der FastAPI-App als Entrypoint:",
        {
          "caption": "vercel.json aus dem ResearchForge-Repository.",
        },
        "Die Reihenfolge zählt: Der Catch-all steht zuletzt und erhält daher nur, was die beiden Backend-Regeln nicht beansprucht haben. `maxDuration: 300` steht dort, weil eine Analyse drei Modellaufrufe macht und eine bis drei Minuten dauert; ohne diese Einstellung erreicht die Funktion das Standardlimit lange bevor der dritte Aufruf zurückkommt. `excludeFiles` hält Frontend-Quellcode, virtuelle Umgebung, Tests, Dokumentation und Evaluierungsergebnisse aus dem Python-Bundle heraus, da der Backend-Root das gesamte Repository ist.",
        "Die beiden Services rufen sich nie gegenseitig auf. Sie teilen sich einen Origin, und der Browser spricht mit beiden.",
      ],
    },
    {
      "heading": "Warum derselbe Origin die eigene Domain repariert hat und CORS für Previews überflüssig macht",
      "body": [
        "Im ersten Produktiv-Build war `NEXT_PUBLIC_API_BASE_URL` auf die `.vercel.app`-Adresse des Projekts gesetzt, und Next.js fügt `NEXT_PUBLIC_`-Werte beim Build fest in das Bundle ein. Eine Seite, die von der eigenen Domain ausgeliefert wurde, holte `/health` daher von einem anderen Host. Die CORS-Allowlist von FastAPI enthielt die eigene Domain nicht, der Browser blockierte die Antwort, und die Oberfläche meldete \"Backend offline\", ausgerechnet auf der Domain, auf die es ankam, während die `.vercel.app`-URL weiter funktionierte, weil sie zufällig ihr eigener erlaubter Origin war.",
        "Der Fehler war, die API auf einen absoluten Host festzunageln. Das macht jeden anderen Host, die eigene Domain und jede Preview-URL, zu einem Cross-Origin-Aufrufer mit eigenem CORS-Eintrag. Da die Rewrites `/api/*` bereits auf dem Host beantworten, der die Seite ausgeliefert hat, bestand die Lösung darin, überhaupt keinen Host mehr zu nennen:",
        {
          "caption": "Eine leere Basis-URL im Produktiv-Build macht jeden Aufruf zu einem relativen Pfad auf demselben Origin.",
        },
        "Die lokale Entwicklung ist der einzige echte Fall mit zwei Origins, Next.js auf Port 3000 und uvicorn auf 8000; sie wird deshalb über `NODE_ENV` gewählt und nicht über eine Variable, an die jemand denken muss. In Produktion wurde die Variable entfernt. Ein Request auf denselben Origin unterliegt CORS überhaupt nicht, sodass die eigene Domain, die `.vercel.app`-Domain und jedes Preview-Deployment mit einem Build funktionieren, ohne dass pro Umgebung etwas ergänzt werden muss. Die CORS-Allowlist gibt es weiterhin, als explizite Liste und nie `*`, und sie nennt weiterhin die eigene Domain; sie liegt nur nicht mehr auf dem kritischen Pfad.",
      ],
    },
    {
      "heading": "Der Image-Optimizer, der nicht da war",
      "body": [
        "Der nächste Fehler, der nur in Produktion auftrat, war ein fehlendes Logo. Jedes Next.js-`<Image>` zeigte auf `/_next/image`, und bei diesem Routing mit zwei Services wurde diese Anfrage vom Catch-all der Anwendung beantwortet statt vom Optimizer der Plattform; der Browser erhielt also eine 404-HTML-Seite, wo ein Bild hätte sein sollen. Lokal lieferte `next start` den Optimizer normal aus, weshalb der Fehler erst nach dem Deployment auftrat. Das Roh-Asset hatte die ganze Zeit 200 zurückgegeben.",
        "Die Lösung war `images: { unoptimized: true }` in `next.config.mjs`, sodass `<Image>` den schlichten statischen Pfad ausgibt. `width` und `height` reservieren weiterhin den Platz, sodass beim Laden nichts springt. Die Folge ist, dass die Quelldatei unverändert ausgeliefert wird, die Grafik musste also von Hand verkleinert werden: Das Logo im Header ging von 1420 mal 1108 Pixeln und 629 KB auf 192 mal 150 und 22 KB.",
      ],
    },
    {
      "heading": "Python-Packaging, Umgebungsvariablen und Deployments",
      "body": [
        "Drei kleinere Dinge haben Zeit gekostet und sind es wert, festgehalten zu werden:",
        {
          "head": [
            "Symptom",
            "Ursache",
            "Lösung",
          ],
          "rows": [
            [
              "Build schlägt fehl mit \"No `project` table found\"",
              "Vercels Python-Builder nutzt `uv`, das `pyproject.toml` gegenüber `requirements.txt` bevorzugt, wenn beide existieren",
              "`pyproject.toml` eine `[project]`-Tabelle mit den Laufzeitabhängigkeiten und `[tool.uv] package = false` geben, da es sich um eine Anwendung handelt, nicht um eine Bibliothek",
            ],
            [
              "Eine neue Umgebungsvariable hat keine Wirkung",
              "Backend-Werte werden beim Cold Start gelesen; `NEXT_PUBLIC_`-Werte werden beim Build einkompiliert",
              "Nach jeder Änderung neu deployen",
            ],
            [
              "Produktion zeigt nach einem Push alten Code",
              "Das Vercel-Projekt hat keine Git-Integration, ein Push baut also nichts",
              "Mit `vercel deploy --prod` aus einer Arbeitskopie deployen",
            ],
          ],
          "caption": "Aus den Deployment-Notizen im ResearchForge-Repository.",
        },
        "Der letzte Punkt ist eine Projektentscheidung, keine Grenze der Plattform, aber er hat mich zweimal erwischt, bevor er ganz oben im Deployment-Dokument stand. Wenn die Produktion nach einem Push veraltet aussieht, prüfen Sie, ob überhaupt irgendetwas sie bauen sollte.",
      ],
    },
    {
      "heading": "Was dieser Aufbau bringt",
      "body": [
        "Ein Build bedient jede Domain des Projekts. Das Frontend muss nie wissen, wo das Backend liegt. Es gibt einen Satz Umgebungsvariablen und ein Deployment, das man zurückrollen kann. Die Kompromisse: Die Python-Funktion hat für jede Route dasselbe Limit von 300 Sekunden, Next.js-Features, die erwarten, dass die Plattform `/_next/*` übernimmt, müssen geprüft werden, und die Bundle-Regeln des Backends müssen das Frontend explizit ausschließen.",
        "Der Rest des Systems, einschließlich der Frage, wie die Analyse in diese 300 Sekunden passt, steht in der [Fallstudie ResearchForge](/work/researchforge/case-study). Die Provider-Schicht im Backend beschreibt [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
