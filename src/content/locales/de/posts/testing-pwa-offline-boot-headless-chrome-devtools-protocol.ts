// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Nachweisen, dass eine PWA offline startet: ein Headless-Chrome-Test über das DevTools-Protokoll",
  "description": "Ein automatisierter Test installiert eine PWA mit Produktions-Headern, kappt das Netzwerk auf Protokollebene, lädt neu und prüft, ob die App noch läuft. Nur mit einem WebSocket.",
  "tags": [
    "PWA",
    "Chrome DevTools Protocol",
    "Offline",
    "Testing",
    "Service Worker",
    "CI",
  ],
  "seoTitle": "Automatisierter PWA-Offline-Test mit Chrome DevTools Protocol",
  "sections": [
    {
      "heading": "Warum Offline einen eigenen Test braucht",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) ist ein Arbeitsplatz zum Etikettendruck an einer Produktionslinie, und die Linie darf nicht stillstehen, nur weil das Internet ausfällt. Die Anforderung lautete: Ein Arbeitsplatz, der einmal online geöffnet wurde, startet und druckt bei getrenntem Netzwerk aus dem Cache und mit lokalen Daten. Unit-Tests können beweisen, dass der Druckpfad keine Netzwerkanfrage stellt. Sie können nicht beweisen, dass ein echter Browser die App ohne Netzwerk lädt, denn das hängt davon ab, dass Service Worker, Cache, Build und Response-Header alle zusammenspielen.",
        "Der erste Offline-Lauf zeigte, warum das automatisiert werden muss. Der Service Worker war registriert und die App sah installiert aus, aber der Cache war leer, und ein Neuladen im Offline-Zustand zeigte die Fehlerseite des Browsers. Die Ursache steht im [Artikel über doppelte Workbox-Einträge](/blog/workbox-conflicting-precache-entries-empty-cache). Danach wollte ich einen Test, der beim nächsten Mal laut fehlschlägt. Dieser Artikel beschreibt ihn: ein einzelnes Node-Skript, ohne Playwright, das über das DevTools-Protokoll mit einem Headless-Chromium-Browser spricht.",
      ],
    },
    {
      "heading": "Den Build so ausliefern, wie es die Produktion tut",
      "body": [
        "Ein Test gegen `vite preview` würde das Falsche testen. Die Produktion liefert die App über nginx mit einer strikten Content Security Policy aus, mit einer Permissions-Policy, die Bluetooth nur für den eigenen Origin der App erlaubt, und mit Cache-Headern, die entscheiden, ob ein veralteter Service Worker überlebt. Deshalb startet der Test einen kleinen statischen Node-Server, der das gebaute `dist/` mit genau den Produktions-Headern ausliefert.",
        "Diese Header sind einmal definiert, in einem Modul, das sowohl der statische Server als auch ein Unit-Test importieren. Der Unit-Test liest die nginx-Site-Datei und ihr Header-Snippet und schlägt fehl, sofern nicht jeder Header in beiden wörtlich mit dem Wert aus dem Modul vorkommt. So läuft der Offline-Test gegen dieselbe Policy, die nginx sendet, und eine Header-Änderung kann nicht an einer Stelle landen und an der anderen fehlen.",
        {
          "steps": [
            "App bauen",
            "Statischen Server mit Produktions-Headern starten",
            "Headless Chromium mit Remote-Debugging-Port und frischem Profil starten",
            "WebSocket mit dem Seiten-Target verbinden",
            "Schritte ausführen; dabei durchgehend Konsolen-, Exception- und CSP-Logeinträge sammeln",
          ],
        },
        "Das Skript bevorzugt Brave, wenn es installiert ist, weil die Arbeitsplätze Brave verwenden, und weicht sonst auf Chrome, Chromium oder Edge aus. In CI läuft es unter Headless Chromium als Schritt mit dem Namen \"Production headers and offline boot\".",
      ],
    },
    {
      "heading": "Mit dem Browser sprechen, ohne Framework",
      "body": [
        "Das DevTools-Protokoll ist JSON über einen WebSocket. Jeder Befehl hat eine ID, und die Antwort trägt dieselbe ID. Events kommen über denselben Socket ohne ID an. Eine Promise-Map nach ID ist die gesamte nötige Infrastruktur:",
        {
          "caption": "Aus tools/offline-check.mjs.",
        },
        "Der Message-Handler löst ausstehende Befehle auf und beobachtet während des gesamten Laufs außerdem drei Event-Streams: Logeinträge, die die Content Security Policy erwähnen, nicht abgefangene Exceptions und `console.error`-Aufrufe. Liegt am Ende einer davon vor, schlägt der Test fehl, selbst wenn jeder funktionale Schritt bestanden hat.",
      ],
    },
    {
      "heading": "Die Schritte, der Reihe nach",
      "body": [
        {
          "items": [
            "Die App-Shell abrufen und prüfen, dass jeder Produktions-Header vorhanden ist und `sw.js` mit `Cache-Control: no-cache` ausgeliefert wird.",
            "Die App online laden. Prüfen, dass es ein Secure Context mit der Service-Worker-API ist.",
            "Auf eine aktive Service-Worker-Registrierung warten, mit Polling bis zu zehn Sekunden.",
            "Jeden Cache öffnen und Einträge zählen; `index.html` und das Etikettenlogo müssen im Cache liegen.",
            "Prüfen, dass die lokale IndexedDB-Datenbank existiert, dass sich beim Laden keine Bluetooth-Geräteauswahl geöffnet hat und dass das Scanfeld angezeigt wird.",
            "Das Netzwerk mit `Network.emulateNetworkConditions` auf offline setzen, dann neu laden.",
            "Prüfen, dass die Router-Seite mit ihrem Scanfeld startet und die Offline-Anzeige erscheint.",
            "Die Vorlagenseite öffnen und die Pixel der Vorschau-Canvas lesen: Das eingefrorene Router-Etikett muss aus gecachten Assets gerendert werden und echte Druckfarbe enthalten.",
            "Prüfen, dass im Offline-Zustand kein Netzwerk-Fetch fehlgeschlagen ist und das System-Panel \"Offline Ready: YES\" meldet.",
            "Wieder online gehen, eine weitere Seite öffnen und für den gesamten Lauf null CSP-Verstöße und null nicht abgefangene Fehler verlangen.",
          ],
        },
        "Zwei davon verdienen eine Erklärung. Das Netzwerk über das Protokoll zu kappen, statt den statischen Server zu stoppen, bedeutet, dass der Browser wirklich glaubt, offline zu sein: `navigator.onLine` wird false, und jede Anfrage schlägt fehl wie bei gezogenem Kabel. Und die Pixelprüfung in Schritt 8 beweist, dass Schriften und Logo aus dem Cache kamen. Eine Seite kann offline starten und trotzdem ein Etikett mit fehlenden Bildern zeichnen. Das Zählen dunkler Pixel auf der Canvas fängt das ab. Der Brave-Lauf verzeichnete 31,289 schwarze Punkte.",
      ],
    },
    {
      "heading": "Was er gefunden hat",
      "body": [
        "Die erste Version des Tests fand den leeren Precache. Die Version, die mit Produktions-Headern läuft, fand bei ihrem ersten Lauf etwas anderes: Acht Schriften waren als `data:`-URLs in das Bundle eingebettet worden, und die Produktions-Policy, `font-src 'self'`, blockierte jede davon. Ein Entwicklungsserver ohne Policy hätte das nie gezeigt. Bei einem Etikettendrucker ist das wichtig, weil der Renderer Etikettentext mit mitgelieferten Schriften zeichnet, damit jeder Arbeitsplatz dasselbe Raster erzeugt. Schriften werden jetzt immer als Dateien ausgegeben.",
        {
          "head": [
            "Lauf",
            "Browser",
            "Precache-Einträge",
            "Ergebnis",
          ],
          "rows": [
            [
              "25. Sep. 2026",
              "Headless Chrome",
              "95",
              "Alle Schritte bestanden",
            ],
            [
              "27. Sep. 2026",
              "Headless Brave, Produktions-Header",
              "103",
              "Alle Schritte bestanden; nach der Schriftkorrektur kein CSP-Verstoß",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Was er nicht beweist",
      "body": [
        "Der Test beweist, dass die App offline startet und rendert. Er druckt nicht, weil es weder in CI noch auf dem Rechner, auf dem er lief, einen Drucker gibt. Ein separater Unit-Test ersetzt `fetch` durch eine Funktion, die Aufrufe aufzeichnet und ablehnt, führt dann Scans vollständig durch einen simulierten Drucker und verlangt, dass die Aufrufliste leer ist. Das beweist, dass der Druckpfad keine Netzwerkanfrage stellt. Ein physischer Offline-Lauf, bei dem echte Router an einem Arbeitsplatz mit gezogenem Kabel und angeschlossenem B1 Pro gescannt werden, gehört zur Hardware-Validierung, die noch nicht dokumentiert ist.",
        "Der Aufwand für den gesamten Ansatz ist ein Node-Skript mit etwa hundert Zeilen und keinen Dependencies außer dem Browser. Der Gewinn ist, dass \"funktioniert offline\" eine Prüfung ist, die in CI fehlschlägt, statt einer Eigenschaft, deren Fehlen jemand an der Linie entdeckt.",
      ],
    },
  ],
};
