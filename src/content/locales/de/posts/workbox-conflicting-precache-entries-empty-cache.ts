// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Service Worker aktiv, Cache leer: ein Workbox-Bug mit doppelten Einträgen",
  "description": "Eine Offline-PWA registrierte ihren Service Worker, cachte nichts und scheiterte lautlos. Ursache: eine Datei, die includeAssets von vite-plugin-pwa doppelt im Precache-Manifest führte.",
  "tags": [
    "Workbox",
    "vite-plugin-pwa",
    "Service Worker",
    "PWA",
    "Offline",
    "Debugging",
  ],
  "seoTitle": "Workbox add-to-cache-list-conflicting-entries beheben",
  "sections": [
    {
      "heading": "Das Symptom: registriert, aktiv und offline nutzlos",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) muss bei getrenntem Netzwerk starten und drucken können. Sie ist eine Vite- und React-App, und der Offline-Teil kommt von `vite-plugin-pwa`, das einen Workbox-Service-Worker erzeugt, der den gesamten Build vorab cacht: den App-Code, die gebündelten Schriften, die der Etiketten-Renderer braucht, und das Logo, das auf jedes Etikett gedruckt wird.",
        "Der erste automatisierte Offline-Test schlug auf verwirrende Weise fehl. Der Service Worker war registriert und aktiv. Jede Prüfung, die man normalerweise in den DevTools ansieht, meldete die PWA als installiert. Aber der Cache enthielt null Einträge, und ein Neuladen bei getrenntem Netzwerk zeigte Chromes eigene Offline-Fehlerseite statt der App. Wenn Sie genau diese Kombination sehen, ist diese Notiz für Sie.",
      ],
    },
    {
      "heading": "Den Fehler finden, den niemand ausgab",
      "body": [
        "Die Konsole der Seite zeigte nichts Hilfreiches, weil die Fehler eines Service Workers in seinem eigenen Kontext protokolliert werden, nicht in dem der Seite. Der Test steuerte Headless Chrome über das DevTools-Protokoll, also bestand der nächste Schritt darin, sich mit dem Service-Worker-Target selbst statt mit dem Seiten-Target zu verbinden und dessen Log zu lesen. Das legte den eigentlichen Fehler offen, aus dem Precache-Installer von Workbox:",
        {},
        "Der beanstandete Eintrag war das Vorlagen-Logo. Workbox lehnt eine Precache-Liste ab, die widersprüchliche Einträge für dieselbe URL enthält, und in diesem Fall findet das Precaching nicht statt. Nichts auf der Seite wies darauf hin.",
      ],
    },
    {
      "heading": "Die Ursache: dieselbe Datei doppelt aufgeführt",
      "body": [
        "In `vite-plugin-pwa` entscheiden zwei Optionen, was ins Precache-Manifest kommt. `workbox.globPatterns` trifft Dateien im Build-Output. `includeAssets` fügt Dateien aus `public/` explizit hinzu. Dateien in `public/` werden von Vite in den Build-Output kopiert, also erfasst ein Glob, der auf `png` und andere Endungen passt, sie bereits. Sie zusätzlich in `includeAssets` aufzuführen, bringt sie doppelt ins Manifest.",
        {
          "caption": "Die korrigierte Konfiguration, gekürzt. Der Kommentar ist die Korrektur: includeAssets ist entfernt.",
        },
        "Die Lösung bestand darin, `includeAssets` zu löschen und den Glob alles abdecken zu lassen. Der nächste Build cachte 95 Dateien vorab, und beim Offline-Neuladen startete die App. Der Rest der App, der [Web-Bluetooth-Druckpfad](/blog/printing-labels-from-the-browser-over-web-bluetooth), brauchte keine Änderung: Er hatte das Netzwerk nie berührt. Die Anzahl stieg auf 99 und später, als die App wuchs, auf über hundert, und der Offline-Test prüft sie bei jedem Lauf.",
        "Die umgebende Konfiguration ist für den Offline-Betrieb ebenfalls wichtig. `navigateFallback` liefert offline bei jeder Navigation die App-Shell aus. Die Deny-Liste hält zwei Pfade aus diesem Fallback heraus: `/api/`, das immer den echten Server erreichen muss, und eine statische Relay-Seite unter ihrem eigenen Pfad, die als sie selbst ausgeliefert werden muss, statt durch die App-Shell ersetzt zu werden.",
      ],
    },
    {
      "heading": "Was Sie statt „ist der Worker aktiv“ prüfen sollten",
      "body": [
        "Die Lektion, die ich mir notierte, war kurz: Prüfen Sie, was der Worker gecacht hat, nicht, ob er sich registriert hat. Registrierung und Aktivierung sagen Ihnen, dass das Worker-Skript gelaufen ist. Sie sagen nichts darüber, ob der Install-Schritt seine Aufgabe erfüllt hat. Ein Worker mit leerem Precache besteht jede Registrierungsprüfung.",
        {
          "items": [
            "Zählen Sie nach dem ersten Online-Laden die Cache-Einträge, mit `caches.keys()` und dem `keys()` jedes Caches, und prüfen Sie auf ein Minimum.",
            "Prüfen Sie die konkreten Dateien, ohne die ein Offline-Start nicht auskommt: `index.html` und jedes Asset, das Ihr erster Bildschirm darstellt.",
            "Wenn etwas nicht stimmt, lesen Sie die Konsole des Service Workers selbst, nicht die der Seite.",
            "Trennen Sie dann das Netzwerk und laden Sie neu. Das ist der einzige Test, der einen Offline-Start beweist.",
          ],
        },
        "Der Offline-Test der Print Engine erledigt das meiste davon inzwischen bei jedem Lauf: Er meldet die Anzahl der gecachten Einträge, schlägt fehl, wenn `index.html` und das Vorlagen-Logo nicht im Cache sind, trennt dann das Netzwerk auf Protokollebene, lädt neu und prüft, dass die App startet und ein Etikett aus dem Cache rendert.",
        "Eine verwandte Falle tauchte später im selben Build auf. Die Content Security Policy der Produktion erlaubt nur Schriften vom eigenen Origin der App, und Vite bettet kleine Assets standardmäßig als `data:`-URLs ein. Der erste Offline-Lauf mit den Produktions-Headern fand acht so eingebettete Schriften, jede davon von der Policy blockiert. Die Build-Konfiguration bettet Schriftdateien jetzt nie ein. Es ist dieselbe Art von Bug: ein Standardwert, der in der Entwicklung funktioniert und den Offline-Pfad mit Produktions-Headern stillschweigend kaputtmacht.",
      ],
    },
  ],
};
