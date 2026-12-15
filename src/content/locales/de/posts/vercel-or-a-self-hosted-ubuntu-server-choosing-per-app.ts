// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vercel oder ein selbst gehosteter Ubuntu-Server? Wie ich das Hosting pro App gewählt habe",
  "description": "Acht deployte Apps, drei Hosting-Formen: Vercel für Seiten und Serverless-APIs, ein eigener Ubuntu-Server für eine zustandsbehaftete API und ein Hybrid für ein Modell.",
  "tags": [
    "Vercel",
    "Self-Hosting",
    "Ubuntu",
    "nginx",
    "systemd",
    "Deployment",
  ],
  "seoTitle": "Vercel oder eigener Ubuntu-Server: Wahl pro App",
  "sections": [
    {
      "heading": "Die Frage stellt sich pro App, nicht pro Entwickler",
      "body": [
        "\"Soll ich Vercel oder meinen eigenen Server nutzen?\" wird meist so gefragt, als gäbe es eine einzige Antwort. Bei den Systemen, die ich deployt habe, gab es drei. Die meisten laufen auf Vercel. Eines läuft auf einem selbst gehosteten Ubuntu-Server mit nginx, systemd und PostgreSQL. Eines ist ein Hybrid: die Web-App auf Vercel, der rechenintensive Teil auf einem Rechner, den ich kontrolliere, erreichbar über einen Tunnel.",
        "Dieser Text richtet sich an Entwickler, die dieselbe Entscheidung für eine konkrete App abwägen. Kein einzelnes Dokument hält eine Regel fest, der ich gefolgt bin; was folgt, ist das Muster, das sichtbar wird, wenn man die Deployments nebeneinanderlegt, mit den Eigenschaften, auf die sich jedes tatsächlich stützt.",
      ],
    },
    {
      "heading": "Was wo läuft",
      "body": [
        {
          "head": [
            "App",
            "Hosting",
            "Worauf sie sich stützt",
          ],
          "rows": [
            [
              "Die Startseite der E-Waste-Plattform (statisch)",
              "Vercel, Vite-Preset",
              "Statische Dateien, langlebiges unveränderliches Caching für gehashte Assets und Schriften, Security-Header aus vercel.json",
            ],
            [
              "Dieses Portfolio",
              "Vercel",
              "Statische Seiten plus einige Route Handler (Kontaktformular, Zugriff auf den Lebenslauf); stündliche Revalidierung für geplante Artikel",
            ],
            [
              "ResearchForge",
              "Vercel, zwei Services in einem Projekt",
              "Ein Next.js-Frontend und ein FastAPI-Backend hinter einem Origin per Rewrites; Supabase für Auth und Postgres",
            ],
            [
              "rukon-link",
              "Vercel",
              "Next.js mit einem verwalteten Supabase-Postgres; Edge-Header von Vercel für Länder- und Städte-Analytics",
            ],
            [
              "DriveKeep Web",
              "Vercel",
              "Eine Next.js-Web-App ohne Anmeldung",
            ],
            [
              "RPOMS",
              "Vercel + Supabase",
              "Serverless Next.js gegen verwaltetes Postgres",
            ],
            [
              "RPOMS AI",
              "Vercel + ein Rechner, den ich kontrolliere",
              "Web-App auf Vercel; das Vision-Modell auf Ollama hinter einem tokengeschützten Gateway und einem HTTPS-Tunnel",
            ],
            [
              "RPOMS Print Engine",
              "Selbst gehostetes Ubuntu",
              "nginx, eine Node-API unter systemd, PostgreSQL auf localhost, Skripte für Deploy, Backup und Wiederherstellung",
            ],
          ],
          "caption": "Entnommen aus der README oder den Deployment-Dokumenten jedes Repositorys. RPOMS AI hat in Produktion kein aktives Modell.",
        },
      ],
    },
    {
      "heading": "Wo Vercel offensichtlich passt",
      "body": [
        "Alles in den Vercel-Zeilen hat eine gemeinsame Form: Request/Response-Arbeit, Zustand in einer verwalteten Datenbank oder gar keiner, und kein Prozess, der zwischen Anfragen am Leben bleiben muss. Dafür nimmt Vercel ganze Kategorien von Arbeit ab: TLS, Deploys aus git, Preview-Deployments pro Branch und ein CDN vor statischer Ausgabe.",
        "Die Seite der E-Waste-Plattform ist der Extremfall. Sie ist ein statischer Build, Hosting bedeutet also nur das Ausliefern von Dateien mit guten Cache-Headern: `vercel.json` gibt `/assets/*` und `/fonts/*` langlebiges unveränderliches Caching, weil Vite diese Dateinamen hasht, und fügt die grundlegenden Security-Header hinzu. ResearchForge ist der interessantere Fall: ein Python-Backend und ein Next.js-Frontend, deployt als zwei Services in einem Vercel-Projekt, wobei Rewrites `/api/*` und `/health` an FastAPI und alles andere an Next.js schicken. Diese Anordnung behandelt [FastAPI und Next.js als zwei Services auf einem Vercel-Origin](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin) ausführlich.",
        "Preview-Deployments sind eine Stärke mit scharfer Kante. Jeder Branch bekommt ein Live-Deployment, und jedes davon führt Ihren Code gegen die Datenbank aus, die seine Umgebungsvariablen nennen. Teilen sich Previews und Produktion eine Datenbank, kann eine Preview die Produktion verändern. Bei RPOMS führte das zu einer Umgebungssperre, die diese Kombination ablehnt, beschrieben in [Eine Storage-Schnittstelle, drei Backends](/blog/one-storage-interface-three-backends).",
      ],
    },
    {
      "heading": "Warum eine App auf einem eigenen Ubuntu-Server lebt",
      "body": [
        "Die RPOMS Print Engine ist eine Browser-App, die Etiketten über Web Bluetooth druckt. Das Drucken selbst berührt nie einen Server. Das optionale Backend ist für eine Flotte von Stationen gedacht: Google-Anmeldung, Geräte-Provisionierung, Autorisierung und Synchronisierung, mit einem PostgreSQL-Store. Es ist seit dem 29. September 2026 unter print.rukon.dev auf einem selbst gehosteten Ubuntu-Server live.",
        "Das Deployment ist klein und explizit. nginx liefert die gebaute PWA aus einem Release-Verzeichnis aus und leitet `/api/` an einen Node-Prozess weiter, der an `127.0.0.1:8787` gebunden ist. PostgreSQL lauscht nur auf localhost, sodass die Datenbank von außerhalb des Rechners nie erreichbar ist. Die API läuft als eigener Benutzer unter einer gehärteten systemd-Unit (`NoNewPrivileges`, `ProtectSystem=strict`, `PrivateTmp`, ein Systemaufruf-Filter, keine Capabilities) und startet bei Fehlern neu. Der Server verweigert in Produktion den Start mit einem `http://`-Origin, einem kurzen Session-Secret, ohne Datenbank-URL, mit unsicheren Cookies oder einer Bindung außerhalb von Loopback.",
        {
          "steps": [
            "Browser fordert https://print.rukon.dev/ an",
            "nginx liefert die statische PWA aus dem aktuellen Release aus",
            "Anfragen an /api/ werden an Node auf 127.0.0.1:8787 weitergeleitet",
            "Node liest und schreibt PostgreSQL auf 127.0.0.1:5432",
          ],
          "caption": "Ein Host, ein Origin. Die Datenbank ist nie exponiert.",
        },
        "Deploys holen den Code, migrieren, bauen und starten die API neu, dann wird die statische Website umgeschaltet, indem ein `current`-Symlink atomar auf ein neues Release-Verzeichnis gesetzt wird; die fünf neuesten Releases bleiben erhalten. Ein nächtliches Backup erstellt einen `pg_dump` im Custom-Format plus die Konfiguration, die zum Neuaufbau des Hosts nötig ist, mit 30 Tagen Aufbewahrung. Ein Wiederherstellungsskript existiert, mit einem Verify-Modus, der in eine Wegwerf-Datenbank wiederherstellt und Zeilen zählt, aber auf diesem Deployment wurde noch keine Wiederherstellung durchgeführt, und ich würde die Backups erst dann als bewährt bezeichnen.",
        "Was man dafür bekommt, ist Kontrolle: einen langlebigen Prozess, eine Datenbank direkt daneben, Header und Rate Limits in nginx und keine Abrechnung pro Aufruf. Der Preis ist, dass all das von mir gewartet werden muss: Betriebssystem-Updates, Zertifikate, Speicherplatz und die Backups selbst.",
      ],
    },
    {
      "heading": "So oder so ein Origin",
      "body": [
        "Die Ubuntu- und die Vercel-Deployments waren sich am Ende in einem Punkt einig: Frontend und API antworten auf demselben Origin. Auf Vercel erreicht ResearchForge das mit Rewrites; auf Ubuntu erreicht es die Print Engine mit einer nginx-location. Der Nutzen ist in beiden Fällen derselbe. Das Frontend ruft die API über einen relativen Pfad auf, der unverändert auf der eigenen Domain, auf einer Plattform-Subdomain und auf jeder Preview-URL funktioniert. Für die eigenen Aufrufe der App ist kein CORS-Preflight zu konfigurieren. Und ein Session-Cookie kann `SameSite=Strict` bleiben, weil es nie Cross-Site gesendet wird. Würde das Frontend stattdessen auf einen absoluten API-Origin zeigen, wäre jeder andere Host ein Cross-Origin-Aufrufer, und `connect-src` in der CSP sowie die erlaubten Origins des Servers müssten angepasst werden.",
      ],
    },
    {
      "heading": "Der Hybrid: wenn die Plattform die Last nicht tragen kann",
      "body": [
        "RPOMS AI brauchte ein mehrere Gigabyte großes Vision-Modell, und das kann Vercel nicht ausführen. Das dokumentierte Setup verzichtet vollständig auf einen kostenpflichtigen GPU-Host (seine Anleitung sagt \"Nothing here costs money\"): Die Web-App bleibt auf Vercel und ruft über Ollama ein kostenloses Open-Source-Modell auf einem Rechner auf, den ich kontrolliere, über ein tokengeschütztes Gateway und einen HTTPS-Tunnel. Die wichtige Designeigenschaft ist das Verhalten bei Ausfall: Solange dieser Rechner oder Tunnel aus ist, funktioniert die Website weiter, Fotos werden weiterhin auf Qualität geprüft und gespeichert, und die Antwort lautet \"menschliche Prüfung erforderlich\". In Produktion ist kein Modell aktiv, dieser Weg ist also gebaut und dokumentiert, aber nicht im täglichen Einsatz. Das Gateway selbst ist in [Ein lokales Ollama über ein Token-Gateway für Vercel erreichbar machen](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) beschrieben.",
      ],
    },
    {
      "heading": "Das Muster als Faustregel",
      "body": [
        {
          "items": [
            "Statische Ausgabe oder Request/Response-APIs mit verwalteter Datenbank: eine Plattform wie Vercel, und die gesparte Zeit in die App stecken.",
            "Ein Prozess, der am Leben bleiben muss, eine Datenbank, die Sie direkt daneben haben wollen, oder Netzwerkregeln, die Sie selbst bestimmen wollen: ein kleiner Server, den Sie selbst administrieren, mit der Betriebsarbeit als Skripte festgehalten.",
            "Eine Last, die die Plattform gar nicht ausführen kann: die Web-Ebene auf der Plattform lassen und den rechenintensiven Teil hinter eine schmale, authentifizierte Schnittstelle legen, die sich abschalten lässt, ohne die Website lahmzulegen.",
            "Egal welcher Host: Frontend und API von einem Origin ausliefern, sofern nichts dagegen spricht.",
          ],
        },
        "Das selbst gehostete Deployment mit seinen nginx- und systemd-Details ist Teil der [Fallstudie zur RPOMS Print Engine](/work/rpoms-print-engine/case-study).",
      ],
    },
  ],
};
