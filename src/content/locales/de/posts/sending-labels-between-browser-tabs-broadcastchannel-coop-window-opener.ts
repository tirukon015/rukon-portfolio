// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Etiketten von einer Web-App an einen anderen Tab: BroadcastChannel, COOP, window.opener",
  "description": "Wie RPOMS ein Router-Etikett an den Print-Engine-Tab mit dem Bluetooth-Drucker sendet: warum kein verstecktes iframe, welcher Header weg musste und was eine verlorene Antwort sagt.",
  "tags": [
    "BroadcastChannel",
    "Cross-Origin-Opener-Policy",
    "window.opener",
    "Web Bluetooth",
    "postMessage",
    "Browser-Sicherheit",
  ],
  "seoTitle": "Tab-übergreifend: BroadcastChannel, COOP und window.opener",
  "sections": [
    {
      "heading": "Zwei Apps, ein Drucker, ein Tab, dem er gehört",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) steuert einen NIIMBOT B1 Pro über Web Bluetooth. Eine Bluetooth-Session gehört genau einem Browser-Tab, also kann nur der Tab drucken, der den Drucker verbunden hat. [RPOMS](/work/rpoms) läuft auf einer anderen Site, rpoms.internal-domain.com, und seine neue Druckseite muss nach jedem gespeicherten Scan ein Etikett drucken. RPOMS muss daher jedes Etikett an den Print-Engine-Tab übergeben, der den Drucker hält, und eine wahrheitsgemäße Antwort zurückbekommen.",
        "Die Print Engine hatte bereits ein Relay für das Inventarsystem des Technologieunternehmens: eine kleine Seite auf dem Origin der Engine, die die Anfrage auf einem BroadcastChannel veröffentlicht, und der offene Engine-Tab antwortet. Die Anbindung von RPOMS folgt demselben Muster mit einem strengeren Protokoll, und beim Bauen habe ich drei Dinge darüber gelernt, wie Browser Seiten partitionieren und isolieren.",
      ],
    },
    {
      "heading": "Warum ein verstecktes iframe den Tab nie erreichen kann",
      "body": [
        "Das naheliegende Design war ein verstecktes iframe der Print Engine in der RPOMS-Seite, sodass RPOMS daran posten und der Frame an den Engine-Tab broadcasten könnte. Über Site-Grenzen hinweg kann das nicht funktionieren. Chrome, Firefox und Safari partitionieren BroadcastChannel nach Top-Level-Site: Ein in rpoms.internal-domain.com eingebetteter Frame von print.rukon.dev bekommt seinen eigenen leeren Channel und erreicht nie einen print.rukon.dev-Tab. Die Storage Access API ändert daran nichts; Chrome kann für Cookies gewährten Speicherzugriff melden, während der Channel partitioniert bleibt.",
        "Ein Frame funktioniert nur, wenn beide Apps dieselbe Site sind, und com.my ist ein Public Suffix, also würde print.rpoms.internal-domain.com unter rpoms.internal-domain.com infrage kommen, print.rukon.dev dagegen nie. Das Hosting dafür ist geschrieben (ein nginx-Snippet mit einer frame-ancestors-Liste und ohne X-Frame-Options), aber nicht deployt, daher ist der Frame deaktiviert. Lädt ein Frame trotzdem cross-site, vergleicht die Link-Seite die Origins, öffnet keinen Channel und beantwortet jeden Druck mit ok false und dem Grund embedded. Nichts wird stillschweigend gedruckt.",
      ],
    },
    {
      "heading": "Die Fenster-Variante und der Header, der sie kaputt macht",
      "body": [
        "Die unterstützte Variante ist ein Fenster. RPOMS öffnet die Link-Seite der Engine mit window.open und hält sie offen. Diese Seite ist ein Top-Level-Dokument auf dem eigenen Origin der Print Engine und damit First-Party: Sie teilt Speicherpartition und BroadcastChannel mit dem Engine-Tab, egal auf welcher Site RPOMS läuft. Nachrichten fließen von RPOMS zum Link über postMessage, vom Link zum Engine-Tab über den Channel und zurück.",
        "Der erste Live-Test am 19. Oktober druckte nichts und zeigte Open this from RPOMS. Die Ursache war Cross-Origin-Opener-Policy same-origin, ein Härtungs-Header, den die Engine auf jeder Seite sendet. Ein Dokument mit dieser Policy, das von einem anderen Origin geöffnet wird, landet in einer neuen Browsing-Context-Gruppe, und sein window.opener wird null, sodass der Link RPOMS nie antworten kann. Die Lösung war, die Link-Seite und später auch den Einstiegspfad des Tabs mit den Headern der App ohne COOP auszuliefern, während jeder andere Pfad ihn behält. Framing bleibt auf dieser Seite verboten, und die Content Security Policy ist unverändert; aufgegeben wird nur die Opener-Isolation auf einer Seite, die keine Session-Daten hält und selbst nichts druckt.",
        {
          "label": "Geprüft, nicht angenommen",
          "text": "RPOMS darf das Fenster nicht mit noopener öffnen, und die eigene Seite von RPOMS darf ebenfalls nicht COOP same-origin senden (same-origin-allow-popups ist in Ordnung). Der Service Worker beantwortet den Link-Pfad nie, sodass der Tab seine Header immer von nginx bekommt und nie eine gecachte Shell mit COOP.",
        },
      ],
    },
    {
      "heading": "Vom Link-Fenster zum Engine-Tab selbst",
      "body": [
        "Die Fenster-Variante funktionierte, öffnete aber pro Session eine kurzlebige Seite. Der nächste Schritt ließ den von RPOMS geöffneten Print-Engine-Tab RPOMS direkt antworten: Der Print-Engine-Button öffnet die Engine als normalen Tab unter einem eigenen Einstiegspfad oder findet den zuvor geöffneten Tab, ohne ihn neu zu laden. Dieser Tab spricht das Link-Protokoll über window.opener und reicht jedes Etikett über den Router-Relay-Channel an den Tab weiter, der gerade den Drucker hält. Er meldet ready beim Start und immer dann, wenn der Bediener ihn verlässt, sodass eine neu geladene RPOMS-Seite ihn wiederfindet.",
        "Das Review der ersten Version fand vier Mängel, die festgehalten werden sollten. Vercel-Preview-Hostnamen waren als Origins akzeptiert worden, und Vercel-Hostnamen werden nach dem Prinzip \"wer zuerst kommt\" vergeben, sodass ein solches Muster auf die Seite von jedermann passen konnte; die Produktion akzeptiert jetzt nur rpoms.internal-domain.com und dessen Subdomains, und Loopback-Origins nur, wenn die Engine selbst über Loopback ausgeliefert wird. COOP war überall entfernt worden; er ist jetzt auf jedem Pfad zurück außer dem Tab-Einstieg. Die Lifecycle-Behandlung ließ überlappende Pings zu; jetzt läuft immer nur ein Ping, jeder Timer wird beim Schließen gelöscht, und bei pagehide wird jedes noch wartende Etikett mit not confirmed beantwortet und RPOMS mitgeteilt, dass keine Engine verbunden ist. Und der Tab-Link wurde ein eigener Chunk, der nur geladen wird, wenn der Tab am Einstiegspfad einen Opener hat: 201 Bytes roh zusätzlich zum initialen Laden statt 3,334.",
      ],
    },
    {
      "heading": "Was eine verlorene Antwort sagen darf",
      "body": [
        "Die härteste Regel des Protokolls betrifft das Schweigen. RPOMS sendet das Etikett, sobald das eigene Speichern geantwortet hat, und die Antwort der Engine kommt womöglich nie an: Der Tab schließt vielleicht gerade, der Drucker ist mitten in einem Auftrag, der Link ist auf einen anderen Tab umgezogen. Das frühere Verhalten von RPOMS markierte einen solchen Scan als nicht gespeichert, was falsch war, denn das Speichern war bereits festgeschrieben. Eine verlorene Antwort ist jetzt status unknown, und eine späte Antwort eines Engine-Tabs, mit dem die Seite zuvor verbunden war, erreicht ihr Etikett auch dann noch, wenn inzwischen ein anderer Tab der Link geworden ist.",
        "Nachdrucke folgen derselben Ehrlichkeit. Print again in RPOMS sendet ein Nachdruck-Flag, mit dem derselbe Scan zweimal gesendet werden kann, aber es setzt nie die eigene Duplikat-Policy der Engine außer Kraft, weil der Link nicht authentifizieren kann, wer fragt. Unter einer Block-Policy wartet das Etikett auf der Router-Seite der Engine mit einem Hinweis, dass RPOMS es angefordert hat, und RPOMS erfährt, dass der Nachdruck in der Print Engine wartet. Gedruckt wird erst, wenn der Bediener dort auf Print drückt.",
        {
          "items": [
            "BroadcastChannel ist nach Top-Level-Site partitioniert; ein Cross-Site-Frame hat einen leeren Channel.",
            "COOP same-origin kappt window.opener; entfernen Sie ihn nur auf dem einen Pfad, der einem Opener antworten muss.",
            "Akzeptieren Sie exakte Origins, nie ein Muster über eine geteilte Hosting-Domain.",
            "Eine verlorene Antwort ist unbekannt, nie nicht gespeichert und nie gedruckt.",
          ],
        },
      ],
    },
  ],
};
