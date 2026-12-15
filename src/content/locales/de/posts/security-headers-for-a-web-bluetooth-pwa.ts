// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Security-Header für eine Web-Bluetooth-PWA, abgesichert durch einen Test",
  "description": "CSP, Permissions-Policy und COOP für eine PWA mit Bluetooth-Drucker: wozu jede Quelle dient, eine eigene Policy für die API und ein Test, der nginx und App synchron hält.",
  "tags": [
    "Content Security Policy",
    "Permissions-Policy",
    "Web Bluetooth",
    "nginx",
    "PWA",
    "Sicherheit",
  ],
  "seoTitle": "CSP und Permissions-Policy für eine Web-Bluetooth-PWA",
  "sections": [
    {
      "heading": "Warum eine Drucker-App strenge Header braucht",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) ist eine Progressive Web App, die mit einem Bluetooth-Etikettendrucker kommunizieren kann, das Geräte-Token eines Arbeitsplatzes in IndexedDB speichert und Administratoren Etikettenvorlagen mit hochgeladenen Bildern bearbeiten lässt. Ein in diese Seite eingeschleustes Skript könnte drucken, das Token auslesen oder verändern, was jeder Arbeitsplatz druckt. Die Response-Header der Seite sind deshalb Teil ihres Designs und kein nachträglicher Einfall.",
        "Dieser Artikel geht die Header durch, mit denen die App ausgeliefert wird, den Grund für jede CSP-Quelle, die eigene Policy für die API und wie ein Test verhindert, dass die Header zwischen dem Entwicklungs-Tooling und nginx auseinanderlaufen. Den allgemeinen Fall, Header zu einer Next.js-Website hinzuzufügen, behandelt [Security-Header in Next.js und warum die CSP warten musste](/blog/security-headers-nextjs-and-why-csp-waited). Hier geht es um eine Vite-PWA mit Hardwarezugriff.",
      ],
    },
    {
      "heading": "Die Content Security Policy, Quelle für Quelle",
      "body": [
        {
          "head": [
            "Direktive",
            "Wert",
            "Grund",
          ],
          "rows": [
            [
              "default-src",
              "'self'",
              "Alles, was nicht aufgeführt ist, kommt nur vom eigenen Origin der App",
            ],
            [
              "script-src",
              "'self'",
              "Vite erzeugt nur externe Modulskripte; keine Inline-Skripte, kein eval",
            ],
            [
              "style-src",
              "'self' 'unsafe-inline'",
              "React setzt style-Attribute, für Canvas-Größen und Drawer",
            ],
            [
              "img-src",
              "'self' data: blob:",
              "Vorlagenbilder sind Data-URLs; Vorschauen stammen aus Canvas-Elementen",
            ],
            [
              "font-src",
              "'self'",
              "Nur mitgelieferte Schriften",
            ],
            [
              "connect-src",
              "'self'",
              "Die API liegt same-origin hinter nginx; Drucken nutzt nie das Netzwerk",
            ],
            [
              "worker-src",
              "'self'",
              "Der Service Worker und der Timer-Worker",
            ],
            [
              "manifest-src",
              "'self'",
              "Das PWA-Manifest",
            ],
            [
              "object-src",
              "'none'",
              "Keine Plugins",
            ],
            [
              "base-uri / form-action",
              "'self'",
              "Kein Kapern über base-Tags oder Formularziele",
            ],
            [
              "frame-ancestors",
              "'none'",
              "Die App wird nie eingebettet",
            ],
          ],
        },
        "Das einzige Zugeständnis ist `'unsafe-inline'` für Styles, und es ist bewusst gewählt: React schreibt Inline-style-Attribute, und das Erlauben von Inline-Styles erlaubt keine Inline-Skripte. `script-src` bleibt bei `'self'` und sonst nichts.",
        "`connect-src 'self'` funktioniert dank einer Architekturentscheidung, die aus anderen Gründen getroffen wurde: Die API wird vom selben Origin ausgeliefert wie die App. Gleichzeitig ist es eine Tatsachenaussage über das Drucken. Der Weg vom Scan zum Druck stellt überhaupt keine Netzwerkanfrage, und ein Unit-Test schlägt fehl, wenn er es doch tut. Bluetooth-Verkehr wird nicht von `connect-src` geregelt, sondern vom nächsten Header.",
      ],
    },
    {
      "heading": "Permissions-Policy: Bluetooth nur für diesen Origin",
      "body": [
        {},
        "Die App braucht genau eine mächtige Funktion, Web Bluetooth, und zwar nur in ihren eigenen Top-Level-Seiten. `bluetooth=(self)` erlaubt sie dort und nirgendwo sonst, sodass kein eingebetteter Frame jemals ein Gerät anfordern könnte. Jede Funktion, die die App nicht nutzt, ist ausdrücklich abgeschaltet. Web Bluetooth verlangt außerdem einen sicheren Kontext und eine Nutzergeste für die Geräteauswahl, die Policy engt also etwas ein, das ohnehin schon eng war. Der Offline-Browsertest prüft, dass das Laden der Seite keinen Bluetooth-Auswahldialog öffnet.",
      ],
    },
    {
      "heading": "Der Rest des Sets und ein Nebeneffekt",
      "body": [
        "`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` zusätzlich zu `frame-ancestors 'none'` für ältere Clients, `Referrer-Policy: strict-origin-when-cross-origin` und, von nginx ergänzt, weil TLS dort terminiert, `Strict-Transport-Security` für ein Jahr einschließlich Subdomains.",
        "`Cross-Origin-Opener-Policy: same-origin` isoliert den Browsing-Kontext der App von Seiten anderer Origins. Das hatte einen Preis, den ich nicht vorhergesehen hatte. Wenn eine andere Webanwendung die Print Engine öffnete, um ein Etikett zu drucken, konnte sie kein Handle auf das Fenster mehr behalten, sodass jede Anfrage einen neuen Tab ohne Druckerverbindung öffnete. Ich habe den Header behalten und die Übergabe innerhalb des eigenen Origins der App gelöst, mit einer Relay-Seite, einem BroadcastChannel und einem Web Lock, beschrieben in [eine andere Web-App über einen offenen Tab drucken lassen](/blog/cross-app-printing-broadcastchannel-web-locks). Ein Security-Header, der eine Funktion umständlich macht, zeigt einem meist, wo die Vertrauensgrenze liegt.",
      ],
    },
    {
      "heading": "Eine andere Policy für die API",
      "body": [
        "Die API liefert JSON, nie HTML, und bekommt deshalb eine Policy, die nichts erlaubt: `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`. Würde eine Response jemals als Dokument gerendert, könnte darin nichts geladen oder ausgeführt werden. API-Responses tragen außerdem `Cache-Control: no-store`, `nosniff`, HSTS und `Referrer-Policy: no-referrer`. Das Backend setzt diese selbst; nginx leitet sie nur weiter.",
        "Header sind nicht die einzige Schutzmaßnahme der API. Sessions verwenden `SameSite=Strict`-Cookies, und jede zustandsändernde Anfrage braucht einen eigenen Header, den eine Cross-Site-Seite nicht ohne Preflight hinzufügen kann, und den besteht nur der eigene Origin der App. Vorlagen-Uploads sind auf PNG, JPEG und SVG unter 2 MB beschränkt, und Vorlagen werden auf ein Canvas gezeichnet statt als HTML eingefügt, sodass die Skripte eines SVG nie ausgeführt werden.",
      ],
    },
    {
      "heading": "Eine Quelle, drei Abnehmer, ein Test",
      "body": [
        "Die Header existieren zwangsläufig an zwei Stellen: nginx bedient die Produktion, und nginx kann kein JavaScript importieren. Ein dritter Abnehmer ist der lokale statische Server, den die Browsertests nutzen. Deshalb liegen die Header-Werte in einem einzigen JavaScript-Modul. Der lokale Server importiert es und liefert die gebaute App mit genau diesen Headern aus. Ein Unit-Test liest die nginx-Site-Datei und das Header-Snippet und schlägt fehl, wenn nicht jeder Header wortgleich in beiden vorkommt:",
        {
          "caption": "Aus tests/prodHeaders.test.ts.",
        },
        "Das Snippet gibt es wegen einer nginx-Regel: Ein `add_header` innerhalb eines `location`-Blocks ersetzt alle geerbten, daher müssen Locations, die eigene Cache-Header setzen, die Security-Header erneut einbinden. Der Test prüft auch diese Kopie, und genau sie wird am ehesten vergessen. Andere Tests prüfen die Form der Policy, etwa dass `script-src` nur `'self'` ist und `object-src` gleich `'none'`.",
        "Danach lädt der headless Offline-Test die gebaute App mit diesen Headern und schlägt bei jeder CSP-Verletzung in der Konsole fehl. Sein erster Lauf fand acht Schriften, die Vite als `data:`-URLs inline eingebettet hatte, alle blockiert durch `font-src 'self'`. Die Lösung war, Schriften nicht mehr inline einzubetten, nicht die Policy zu lockern. Eine Policy, die nie gegen den echten Build gelaufen ist, ist eine Vermutung; diese hier wird bei jedem Push in der CI ausgeführt.",
      ],
    },
    {
      "heading": "Was in Kauf genommen wird",
      "body": [
        "Header schützen nicht, was bereits auf dem Rechner liegt. Das Geräte-Token des Arbeitsplatzes kann jeder lesen, der Zugriff auf das Betriebssystemkonto dieses PCs hat. Dieses Risiko ist dokumentiert und akzeptiert, abgemildert durch die OS-Anmeldung, den engen Geltungsbereich des Tokens und den serverseitigen Widerruf. Und `'unsafe-inline'` für Styles bleibt bestehen, als bekannter Kompromiss zugunsten der style-Attribute von React.",
      ],
    },
  ],
};
