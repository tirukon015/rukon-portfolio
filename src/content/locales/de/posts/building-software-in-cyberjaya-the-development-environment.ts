// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Software entwickeln in Cyberjaya: die Entwicklungsumgebung hinter der Arbeit",
  "seoTitle": "Software entwickeln in Cyberjaya: die Entwicklungsumgebung",
  "description": "Worauf ein produktives Betriebsmanagementsystem, eine Kunden-Website, ein KI-Assistent und ein Vision-Prüfer gebaut werden, von einem Laptop in Cyberjaya: Rechner, Stack, Hosting und lokale Details.",
  "location": "Cyberjaya, Malaysia",
  "tags": [
    "Cyberjaya",
    "Malaysia",
    "Entwickler-Workflow",
    "Next.js",
    "Vercel",
    "Supabase",
    "Ollama",
  ],
  "sections": [
    {
      "heading": "Von wo aus das geschrieben ist",
      "body": [
        "Ich arbeite in Cyberjaya, Selangor, eine kurze Autofahrt von Kuala Lumpur entfernt. Ich schließe gerade einen B.Sc. in Information Technology an der University of Cyberjaya ab und arbeite bei einem etablierten malaysischen Technologieunternehmen, ebenfalls in Cyberjaya, wo ich die Systemseite eines Programms zur Aufbereitung von Routern leite. Die Projekte auf dieser Website sind hier entstanden: [RPOMS](/work/rpoms), das Betriebsmanagementsystem, auf dem dieses Programm läuft; die produktive Startseite der [National E-Waste Circularity Platform](/work/e-waste-circularity-platform), eines malaysischen E-Schrott-Dienstes mit einer rund um die Uhr geöffneten Annahmestelle in Cyberjaya; [ResearchForge](/work/researchforge), ein KI-Projekt an der Universität; und der KI-Prüfer RPOMS AI.",
        "Manchmal werde ich gefragt, was das in der Praxis braucht, deshalb hier die Umgebung, wie sie tatsächlich ist, mit Zahlen, die vom Rechner abgelesen statt aus dem Gedächtnis zitiert sind. Nichts davon ist exotisch. Das ist zum Teil der Punkt.",
      ],
    },
    {
      "heading": "Der Rechner",
      "body": [
        {
          "head": [
            "Komponente",
            "Was es ist",
          ],
          "rows": [
            [
              "Laptop",
              "Windows 11 Pro",
            ],
            [
              "CPU",
              "Intel Core i5-1145G7 der 11. Generation, 4 Kerne, 8 Threads",
            ],
            [
              "Arbeitsspeicher",
              "32 GB",
            ],
            [
              "Grafik",
              "Intel Iris Xe, integriert; keine dedizierte GPU",
            ],
            [
              "Speicher",
              "512 GB NVMe",
            ],
            [
              "Laufzeit",
              "Node.js 24, npm 12 und Git 2.55",
            ],
            [
              "Editor und Shell",
              "VS Code, Git Bash, WSL verfügbar",
            ],
          ],
          "caption": "Am 24. September 2026 vom Rechner abgelesen.",
        },
        "Ein Apple-M4-MacBook wird für Xcode genutzt, weil eines der Nebenprojekte eine native iOS-App ist, und darauf liefen auch die ersten lokalen Vision-Modelle. Alles im Stack dieser Website lässt sich allein auf dem Windows-Laptop bauen und ausführen.",
        "Die 32 GB zählen mehr als die CPU. Ein Next.js-Dev-Server, ein Browser mit der Website, ein lokales Postgres und, bei einem Projekt, ein 7 GB großes Vision-Modell im Arbeitsspeicher, alles gleichzeitig, ist ein ganz normaler Nachmittag.",
      ],
    },
    {
      "heading": "Der Stack, nach Projekt",
      "body": [
        {
          "items": [
            "Dieses Portfolio: Next.js 16 mit App Router, React 19, TypeScript im Strict-Modus, Tailwind CSS v4. Fünf Laufzeitabhängigkeiten. Inhalte sind typisierte Daten im Repository, kein CMS.",
            "RPOMS: Next.js 15, TypeScript, Tailwind v4, PostgreSQL auf Supabase in der Produktion, MySQL auf cPanel als alternatives Deployment und ein JSON-Dateispeicher für Laptops und Demos. Vitest für die Tests.",
            "RPOMS AI: Next.js 16, PostgreSQL mit PGlite als lokale Datenbank für die Entwicklung, Ollama für das Modell. Zod für jedes Schema, das die Modellausgabe durchläuft.",
            "Die Startseite der E-Schrott-Plattform: statisches HTML, CSS und Vanilla JavaScript, gebündelt mit Vite 7, mit einem Verifizierungsskript nach dem Build.",
            "ResearchForge: Python 3.12 und FastAPI hinter einem Next.js 16-Frontend, beide Dienste in einem Vercel-Projekt hinter einem Origin; Supabase Auth und Postgres mit Row Level Security; pytest und Vitest.",
            "Die RPOMS Print Engine: Vite, React und frameworkfreies TypeScript, das aus Chrome einen Bluetooth-Etikettendrucker steuert, mit 116 Tests, die gegen einen simulierten Drucker laufen.",
          ],
        },
        "Das Muster über alle hinweg: TypeScript vorne, dahinter entweder Next.js Route Handler oder FastAPI, darunter Postgres, deployt auf Vercel, mit der einen Ausnahme einer statischen Website, die nicht mehr als ein statisches Hosting brauchte.",
      ],
    },
    {
      "heading": "Bewusst ohne Datenbank arbeiten",
      "body": [
        "Zwei der Systeme können ganz ohne konfigurierte Datenbank laufen. RPOMS fällt auf einen Ordner mit JSON-Dateien zurück; RPOMS AI betreibt PGlite, ein eingebettetes Postgres, auf einem lokalen Port. Beide Entscheidungen haben denselben Ursprung: ein Laptop im Zug, eine Demo in einem Besprechungsraum mit schlechtem WLAN, der erste Nachmittag einer neuen Person, die keine Zugangsdaten brauchen sollte, um das System laufen zu sehen. Das Backend danach zu wählen, welche Umgebungsvariablen existieren, bedeutet, dass derselbe Build an allen drei Orten läuft, und der [Artikel zum Speicher](/blog/one-storage-interface-three-backends) beschreibt, was das gekostet hat.",
      ],
    },
    {
      "heading": "Ein Vision-Modell auf integrierter Grafik betreiben",
      "body": [
        "Das Anspruchsvollste, was dieser Laptop leistet, ist das Hosten eines Vision-Modells mit 7 Milliarden Parametern für RPOMS AI, denn die Regel des Projekts lautet, dass die zwingenden KI-Kosten null sind. Ollama ignoriert integrierte GPUs standardmäßig, wodurch das ganze Modell mit 119 Sekunden pro Foto auf der CPU lief. Eine Umgebungsvariable aktiviert die Iris Xe über Vulkan, und ein neues Foto sinkt auf einen Median von 41 Sekunden, wobei die GPU 96 Prozent der Zeit ausgelastet ist und der Prozess etwa 7 GB Arbeitsspeicher belegt. Von diesen 41 Sekunden entfallen rund 28 auf die Kodierung des Bildes, weshalb die Pipeline das, was das Modell zu sehen bekommt, an der langen Kante auf 896 px begrenzt.",
        "Das ist langsam, und es ist ehrlich gemessen statt aus dem besten Lauf zitiert. Es reicht aber, um dagegen zu entwickeln und zu evaluieren, und genau dafür ist ein Entwicklungsrechner da. Der vorgesehene dauerhafte Host ist ein dedizierter Server, und die Dokumentation sagt ausdrücklich, dass ein Umzug die Verfügbarkeit ändert, nicht die Genauigkeit. Die Evaluation steht im [Artikel zu RPOMS AI](/blog/a-vision-model-that-only-observes).",
      ],
    },
    {
      "heading": "Hosting und der Weg zum Deployment",
      "body": [
        "Vercel hostet das Portfolio, ResearchForge, RPOMS und RPOMS AI. Produktions- und Preview-Deployments erhalten getrennte Secrets, und RPOMS lässt eine Preview die Produktionsdatenbank überhaupt nicht öffnen. Supabase stellt Postgres und, für ResearchForge, die Authentifizierung bereit. cPanel mit MySQL bleibt ein unterstütztes Deployment für RPOMS für den Fall, dass ein Unternehmen bereits für Shared Hosting bezahlt und das System auf einer eigenen Subdomain haben möchte. Die Deployment-Schritte für beides sind schlichte Textdateien im Repository, so geschrieben, dass auch jemand anderes als ich ihnen folgen kann.",
        "Eines hat mich der Weg über Vercel zweimal gelehrt: Eine geänderte Umgebungsvariable wirkt sich nicht auf ein bereits bestehendes Deployment aus. Erst bearbeiten, dann neu deployen, sonst bleiben die alten Werte aktiv.",
      ],
    },
    {
      "heading": "Die lokalen Details, die im Code gelandet sind",
      "body": [
        "Für malaysische Nutzer und einen malaysischen Betrieb zu bauen hat im Code Spuren hinterlassen, die kein Tutorial je erwähnen würde.",
        {
          "items": [
            "Zeit. Server laufen in UTC und das Lager in UTC+8, deshalb wird [der Geschäftstag in Asia/Kuala_Lumpur bestimmt](/blog/the-business-day-is-not-the-server-day), statt von der Serveruhr abgelesen.",
            "Datumsangaben. Das Büro schreibt sie mit dem Tag zuerst, 24/07/2026, also liest der [CSV-Import](/blog/staged-csv-import-for-operational-data) sie so und nutzt die eindeutigen Werte, um die Konvention zu prüfen.",
            "Bandbreite. Die Startseite der E-Schrott-Plattform begann mit 12 MB an Bildern, und das sind bei mobilen Daten echte Kosten. [Ausgeliefert wurde sie mit 2.7 MB](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb), selbst gehostet und ohne Requests an Dritte.",
            "Sprache. RPOMS veröffentlicht sein Dashboard auf Englisch und Arabisch mit Rechts-nach-links-Darstellung, und seine Übersetzungen sind gegen das Englische typisiert, sodass ein fehlender String den Build scheitern lässt.",
            "Geld. Ein persönlicher iOS-Ausgabentracker, an dem ich arbeite, parst malaysische Beleg- und E-Wallet-Formate, RM 25.90 und MYR 25.90 und den Rest, vollständig auf dem Gerät, denn so sehen lokale Belege aus.",
          ],
        },
      ],
    },
    {
      "heading": "Was es hier nicht gibt",
      "body": [
        "Keine Cloud-Entwicklungsumgebung, keine gemieteten GPUs, kein Monorepo-Tooling, keine Infrastruktur über das hinaus, was eine Hosting-Plattform bietet. Ich habe sie nicht gebraucht. Die interessanten Probleme lagen bei jedem dieser Projekte in der Domäne, den Daten und der Ehrlichkeit des Systems, nicht in der Toolchain, und ein Laptop der Mittelklasse mit genug Arbeitsspeicher hat gereicht, um an allen von Cyberjaya aus zu arbeiten.",
        "Wenn Sie Student oder Berufseinsteiger im Klang Valley sind und sich fragen, was Sie brauchen, um etwas Echtes zu bauen: weniger, als Sie denken, und mehr Arbeitsspeicher, als Sie denken.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
    {
      "label": "Fallstudie National E-Waste Circularity Platform",
    },
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
