// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Node- und PostgreSQL-Dienst selbst hosten mit nginx und systemd auf Ubuntu",
  "description": "Das Deployment hinter print.rukon.dev: ein Origin für PWA und API, eine gehärtete systemd-Unit, atomare Releases, Header-Fallen in nginx und ein Backup-Konzept.",
  "tags": [
    "nginx",
    "systemd",
    "PostgreSQL",
    "Node.js",
    "Ubuntu",
    "Deployment",
    "Backups",
  ],
  "seoTitle": "Node + PostgreSQL selbst hosten mit nginx und systemd",
  "sections": [
    {
      "heading": "Was gehostet wird und warum ein einziger Origin",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) ist eine PWA zum Etikettendruck mit optionalem Backend: Google-Anmeldung, Provisionierung von Arbeitsplätzen und Konfigurationssynchronisation, auf Node.js 24 mit PostgreSQL. Sie ist seit dem 29. September 2026 unter print.rukon.dev live, auf einem selbst gehosteten Ubuntu-Server hinter nginx, mit der API als systemd-Dienst. Warum diese App auf meinem eigenen Server läuft statt auf einer verwalteten Plattform, erkläre ich in [zwischen Vercel und einem selbst gehosteten Ubuntu-Server wählen](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app). Dieser Artikel beschreibt das Wie.",
        "Die zentrale Entscheidung ist ein einziger Origin. nginx liefert die statische App aus und leitet `/api/` per Proxy an den Node-Prozess auf Loopback weiter. PostgreSQL lauscht nur auf localhost.",
        {
          "steps": [
            "https://print.rukon.dev/ -> statische Dateien aus dem aktuellen Release-Verzeichnis",
            "https://print.rukon.dev/api/... -> Node-API auf 127.0.0.1:8787",
            "Node-API -> PostgreSQL auf 127.0.0.1:5432, von keinem Browser aus erreichbar",
          ],
        },
        "Mit einem Origin braucht der Browser kein CORS, das Session-Cookie kann `SameSite=Strict` bleiben, und die Content Security Policy kann `connect-src 'self'` lauten. Zwei Origins hätten bedeutet, alle drei zu lockern.",
      ],
    },
    {
      "heading": "Eine systemd-Unit, die davon ausgeht, dass der Prozess kompromittiert sein könnte",
      "body": [
        "Die API läuft als eigener Systembenutzer `rpoms`, ihre Secrets liegen in einer `.env`-Datei, die nur dieser Benutzer lesen kann (Modus 0600), geladen über `EnvironmentFile`. Die Unit startet den Dienst nach drei Sekunden neu, wenn er abstürzt, und startet nach PostgreSQL. Der Großteil der Datei ist Härtung: Der Prozess muss sein eigenes Verzeichnis lesen und mit Loopback sprechen, sonst nichts.",
        {
          "caption": "Ein Auszug; die Unit schützt außerdem Kernel-Parameter, Module, Control Groups, die Uhr und den Hostnamen.",
        },
        "Das Deploy-Skript muss den Dienst neu starten und läuft als unprivilegierter Benutzer. Statt diesem Benutzer allgemeines sudo zu geben, erlaubt eine sudoers-Zeile genau drei Befehle: `systemctl restart`, `start` und `stop` für genau diese Unit.",
      ],
    },
    {
      "heading": "Bei Fehlkonfiguration den Start verweigern",
      "body": [
        "Ein falsch konfigurierter Server, der trotzdem startet, ist schlimmer als einer, der nicht startet. Mit `NODE_ENV=production` prüft der Server beim Start seine Konfiguration und beendet sich mit einer klaren Meldung, wenn einer dieser Punkte zutrifft:",
        {
          "items": [
            "Der öffentliche Origin ist nicht `https://`.",
            "Das Session-Secret ist kürzer als 32 Zeichen.",
            "Es gibt keine `DATABASE_URL`. Der In-Memory-Store aus der Entwicklung verliert beim Neustart alles.",
            "Sichere Cookies wurden abgeschaltet.",
            "Die Bind-Adresse ist nicht Loopback.",
          ],
        },
        "Jede dieser Einstellungen ist in der Entwicklung legitim und in der Produktion gefährlich, und jede würde sonst stillschweigend scheitern. Der Server pingt außerdem beim Start die Datenbank an, schreibt pro Request eine Zeile ins journald, räumt stündlich abgelaufene Sessions auf und fährt bei SIGTERM sauber herunter.",
      ],
    },
    {
      "heading": "Deployment: migrieren, testen, bauen, Health-Check, Symlink tauschen",
      "body": [
        "Das Deploy-Skript ist so gedacht, dass es gefahrlos erneut ausgeführt werden kann. Es zieht den Branch nur per Fast-Forward und dann:",
        {
          "items": [
            "Installiert die Abhängigkeiten des Servers und wendet Datenbankmigrationen an.",
            "Installiert die Abhängigkeiten der App und führt den Freeze-Test der Etikettenvorlagen separat aus; ein fehlschlagender Test stoppt das Deployment.",
            "Baut Server und App.",
            "Startet die API neu und fragt bis zu zehn Sekunden lang `/api/health` ab; antwortet sie nie, gibt es die letzten 30 Journal-Zeilen aus und schlägt fehl.",
            "Kopiert die gebaute App in ein neues Release-Verzeichnis, benannt nach Commit und Uhrzeit.",
            "Richtet einen temporären Symlink darauf und benennt ihn in einem Schritt über `current` um.",
            "Löscht alle Releases außer den fünf neuesten.",
          ],
        },
        "Die Umbenennung ist wichtig. nginx liefert aus `/var/www/rpoms-print/current` aus. Dateien in ein laufendes Verzeichnis zu kopieren heißt, dass ein Arbeitsplatz, der während des Kopierens lädt, ein neues `index.html` mit alten Assets bekommen kann. `ln -sfn` auf einen temporären Namen, gefolgt von `mv -T`, ersetzt den Symlink atomar, sodass ein Request entweder das alte oder das neue Release sieht. Alte Releases bleiben auf der Platte, ein Rollback heißt also nur, den Symlink zurückzusetzen.",
        "Migrationen sind einfache SQL-Dateien, die ein kleiner Runner in Namensreihenfolge anwendet. Jede Datei läuft in einer Transaktion und wird in einer Tabelle `schema_migrations` vermerkt, sodass sie nur einmal angewendet wird. Die Dateien sind außerdem idempotent geschrieben, sodass eine Datenbank, die vor dieser Tabelle angelegt wurde, sicher auf den aktuellen Stand gebracht wird. Die CI wendet alle Migrationen zweimal gegen einen Postgres-16-Dienst an, um das zu beweisen. Der Freeze-Test, der das Deployment absichert, ist in [ein Etikettendesign in der CI einfrieren](/blog/freezing-label-templates-with-raster-hash-tests) beschrieben.",
      ],
    },
    {
      "heading": "nginx: zwei Fallen, die man kennen sollte",
      "body": [
        "Die erste betrifft Cache-Header für eine PWA. Das Service-Worker-Skript, `index.html`, das Manifest und die Workbox-Runtime müssen bei jedem Laden revalidiert werden, sonst können Arbeitsplätze unbegrenzt auf einer alten Version bleiben. Die gehashten Assets von Vite unter `/assets/` ändern sich nie und werden daher ein Jahr lang als immutable gecacht.",
        "Die zweite übersieht man leicht. In nginx ersetzt ein `add_header` innerhalb eines `location`-Blocks jedes vom Server-Block geerbte `add_header`, statt sie zu ergänzen. In dem Moment, in dem `/sw.js` einen eigenen `Cache-Control`-Header bekam, verlor es also stillschweigend die Content Security Policy, HSTS und jeden anderen Security-Header. Die Lösung ist, die Security-Header in einem Snippet zu halten und es in jeder Location per `include` einzubinden, die eigene Header setzt:",
        {},
        "Ein Unit-Test im Repository prüft, dass jeder Security-Header wortgleich sowohl in der Site-Datei als auch im Snippet vorkommt. Das Header-Set selbst ist Thema eines eigenen Artikels über die Absicherung einer Web-Bluetooth-PWA.",
        "Der Rest der Site ist Routine, aber bewusst gewählt: nur TLS 1.2 und 1.3, Port 80 wird auf HTTPS umgeleitet, Rate-Limits von 10 Requests pro Minute und IP bei Anmeldung und Provisionierung und 60 pro Sekunde für den Rest der API, ein Body-Limit von 6 MB, und weder Dotfiles noch Source Maps werden ausgeliefert. Beim ersten Setup zählt die Reihenfolge, und die Setup-Anleitung wurde entsprechend korrigiert: die systemd-Unit vor dem ersten Deployment installieren und das TLS-Zertifikat ausstellen, bevor die Site aktiviert wird, denn `nginx -t` schlägt bei einem fehlenden Zertifikatspfad fehl.",
      ],
    },
    {
      "heading": "Backups und eine Wiederherstellung, die noch nicht getestet wurde",
      "body": [
        "Ein nächtlicher Cronjob führt ein Backup-Skript als Dienstbenutzer aus. Jedes Backup ist ein datiertes Verzeichnis, mit restriktiver umask angelegt, weil es Secrets enthält, und umfasst:",
        {
          "items": [
            "Einen `pg_dump` der Datenbank im Custom-Format.",
            "Die zentralen Vorlagen und Regeln als reines JSON exportiert, lesbar ohne PostgreSQL.",
            "Die `.env` des Servers, die nginx-Site und die systemd-Unit.",
            "Den deployten Git-Commit.",
            "Eine Datei `SHA256SUMS` über alles.",
          ],
        },
        "Verzeichnisse, die älter als 30 Tage sind, werden gelöscht.",
        "Das Restore-Skript hat zwei Modi. `--verify` prüft die Prüfsummen, legt eine Scratch-Datenbank an, spielt den Dump dort ein, gibt Zeilenzahlen für die Haupttabellen und die Konfigurationsversion aus und löscht die Scratch-Datenbank beim Beenden. Es kann jederzeit gefahrlos laufen, und es ist der einzige ehrliche Weg zu wissen, ob ein Backup brauchbar ist. Deshalb hat die Datenbankrolle auch `CREATEDB`: verify muss die Scratch-Datenbank anlegen. `--restore` ersetzt die echte Datenbank, aber erst, nachdem Sie ihren Namen eingetippt haben. Es stoppt die API, beendet verbleibende Verbindungen, legt die Datenbank neu an, spielt das Backup ein, wendet alle Migrationen erneut an, die neuer als das Backup sind, startet die API und prüft den Health-Status.",
        {
          "label": "Status",
          "text": "Beide Skripte sind geschrieben und geprüft, aber `restore.sh --verify` wurde noch nie auf dem Produktionsserver ausgeführt, die Backups sind also nie als wiederherstellbar nachgewiesen worden. Bis dieser Lauf dokumentiert ist, sind die Backups ein Konzept und keine getestete Wiederherstellung.",
        },
        "Eine Eigenschaft macht eine Server-Wiederherstellung weniger beängstigend als üblich: Die Arbeitsplätze sind local-first. Jeder behält seine eigenen Vorlagen, Regeln, Session und nicht synchronisierte Historie und synchronisiert danach weiter mit dem wiederhergestellten Server. Ein Arbeitsplatz, der nach dem Backup provisioniert wurde, ist der wiederhergestellten Datenbank unbekannt; er meldet sich einmal an und wird erneut provisioniert. Wie die Geräte-Tokens und die Synchronisation funktionieren, behandeln [der Artikel zur Provisionierung](/blog/google-oidc-pkce-device-provisioning-revocable-tokens) und [der Artikel zur Konfliktstrategie](/blog/local-first-sync-conflict-policy-offline-pwa).",
      ],
    },
    {
      "heading": "Health-Status und Ausfälle",
      "body": [
        "`/api/health` liefert die Version, ob der Store PostgreSQL ist, ob die Google-Anmeldung konfiguriert ist, und die Uptime, und gibt 503 zurück, wenn die Datenbank nicht antwortet. Auf genau diesen Endpunkt wartet das Deploy-Skript. Die Logs liegen für die API in journald und für die Edge in zwei nginx-Logdateien.",
        "Ein Ausfall des ganzen Servers stoppt das Drucken nicht. Provisionierte Arbeitsplätze starten aus ihrem Service-Worker-Cache und IndexedDB, drucken und stellen ihre Historie in eine Warteschlange, bis der Server wieder da ist. Für diese App zählt das mehr als jedes der Hosting-Details oben.",
      ],
    },
  ],
};
