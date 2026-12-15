// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Grundlegende Security-Header in Next.js und warum die CSP wartete",
  "description": "Fünf Response-Header für eine Next.js-Website, die keine sendete, warum die Content-Security-Policy bewusst zurückgestellt wurde, und eine CSP ohne Nonce in einer anderen App.",
  "tags": [
    "Next.js",
    "Security-Header",
    "Content Security Policy",
    "HSTS",
    "Web-Sicherheit",
  ],
  "seoTitle": "Security-Header in Next.js und warum die CSP wartete",
  "sections": [
    {
      "heading": "Der Befund: eine Website ohne Security-Header",
      "body": [
        "Bei einem Content- und SEO-Audit dieses Portfolios im September 2026 hatte ein Befund nichts mit Inhalten zu tun: Die Website lieferte überhaupt keine Security-Response-Header aus. Kein `nosniff`, keine Referrer-Policy, keine Framing-Policy, kein HSTS.",
        "Dieser Artikel richtet sich an Entwickler, die einer Next.js-App-Router-Website nachträglich Header hinzufügen. Er zeigt, welche Header hinzukamen und warum sie in einem Content-Update gefahrlos ergänzt werden konnten, warum das für die Content-Security-Policy nicht galt und wie eine andere meiner Apps die CSP mit anderen Kompromissen handhabt.",
      ],
    },
    {
      "heading": "Fünf Header, die das Aussehen der Website nicht verändern können",
      "body": [
        "Die Header werden einmal in `next.config.ts` deklariert und auf jeden Pfad angewendet:",
        {
          "caption": "Aus next.config.ts.",
        },
        "Warum sie in ein Content-Update passten, steht im Kommentar darüber: Es sind Response-Header, bei denen die Seiten nicht mitwirken müssen. `nosniff` verhindert, dass ein Browser den Typ einer Datei errät. Die Referrer-Policy sendet an andere Websites nur den Origin. `SAMEORIGIN` verhindert, dass die Website anderswo in einem Frame eingebettet wird. Die Permissions-Policy schaltet Kamera, Mikrofon und Standortbestimmung ab, die die Website nie nutzt. HSTS weist Browser an, zwei Jahre lang HTTPS zu verwenden, einschließlich Subdomains.",
        "Bei HSTS sollte man vor dem Kopieren nachdenken. `includeSubDomains` wendet die Regel auf jede Subdomain des sendenden Hosts an, und `preload` signalisiert die Absicht, in die eingebauten HTTPS-Listen der Browser aufgenommen zu werden, was sich nur langsam rückgängig machen lässt. Beides ist richtig für eine Domain, auf der alles über HTTPS läuft; prüfen Sie es, bevor Sie es für eine Domain mit einer älteren, reinen HTTP-Subdomain senden.",
      ],
    },
    {
      "heading": "Warum die Content-Security-Policy weggelassen wurde",
      "body": [
        "Eine CSP ist der Header, der am meisten gegen Cross-Site-Scripting ausrichtet, und sie wurde bewusst nicht hinzugefügt. Der Kommentar in `next.config.ts` nennt den Grund: Next.js fügt Inline-Skripte für die Hydration ein, und der Theme-Provider schreibt Inline-Code vor dem ersten Paint, damit die Seite ohne Aufblitzen im richtigen Theme rendert. Eine CSP, die Inline-Skripte blockiert, macht beides kaputt. Eine CSP, die sie mit `'unsafe-inline'` erlaubt, gibt einen Großteil dessen auf, was sie lohnenswert machte.",
        "Die saubere Lösung ist eine Nonce pro Request: für jede Response einen Zufallswert erzeugen, ihn in den CSP-Header schreiben und an jedes Inline-Skript hängen, auch an das des Theme-Providers. Das bedeutet dynamisches Rendern, um die Nonce zu erzeugen, und sie durch das Dokument durchzureichen. Der Kommentar benennt es klar: eine echte Änderung mit einer echten Chance, die Vermeidung des Aufblitzens zu brechen, und nichts, was in ein Content-Update gehörte. Also wurde die Entscheidung im Code festgehalten statt vergessen. Derselbe Mechanismus vor dem Paint sorgt auch dafür, dass themenspezifische Bilder korrekt bleiben, wie in [themenspezifische Logos ohne Aufblitzen](/blog/theme-specific-logos-without-a-flash) beschrieben.",
        {
          "label": "Warum man den Grund aufschreiben sollte",
          "text": "Ein fehlender Header sieht wie ein Versehen aus. Ein Kommentar, der sagt, dass er erwogen wurde, warum er zurückgestellt wurde und was eine saubere Umsetzung erfordert, macht daraus eine bekannte, klar umrissene Aufgabe.",
        },
      ],
    },
    {
      "heading": "Die andere Seite des Kompromisses: eine CSP ohne Nonces",
      "body": [
        "RPOMS AI, eine ebenfalls mit Next.js gebaute App zur Fotoprüfung, liefert eine CSP aus und zeigt den Kompromiss offen. Ihre Policy ist `default-src 'self'` ganz ohne Drittquellen, aber `script-src` enthält `'unsafe-inline'`, mit einem Kommentar, dass Next.js Inline-Bootstrap-Skripte einfügt und kein Skript von Dritten geladen wird.",
        {
          "caption": "Gekürzt aus der next.config.ts von RPOMS AI.",
        },
        "Diese Policy ist gegen eingeschleuste Inline-Skripte schwächer als eine nonce-basierte, aber keineswegs nutzlos. Sie blockiert Skripte, Styles, Schriften und Verbindungen zu jedem anderen Origin, verbietet Framing komplett, legt die Base-URL fest, beschränkt Formularziele auf die App selbst und die Google-Anmeldung und deaktiviert Plugins. Für eine App mit Adminbereich und Foto-Uploads lohnen sich diese Einschränkungen schon vor den Nonces. Auch ihre übrigen Header gehen weiter als die dieses Portfolios: `X-Frame-Options: DENY` und eine Permissions-Policy, die die Kamera nur für den eigenen Origin erlaubt, weil das Aufnehmen eines Fotos der Zweck der App ist. Ihre Foto-Route ergänzt die ausgelieferten Bilder um eine separate CSP mit `default-src 'none'`. Mehr zur App steht in der [Fallstudie zu RPOMS AI](/work/rpoms-ai/case-study).",
      ],
    },
    {
      "heading": "Header auf einer statischen Website und Eingabelimits hinter einem Formular",
      "body": [
        "Die statische Startseite der E-Waste-Plattform auf Vercel setzt dieselben vier Header ohne HSTS über `vercel.json`, zusammen mit langlebigem, unveränderlichem Caching für gehashte Assets und Schriften. Sie liefert 3.7 kB eigenes JavaScript und keine Framework-Runtime aus und ist damit ein viel leichterer Kandidat für eine strenge CSP als eine hydrierte React-App. Siehe die [Projektseite der National E-Waste Circularity Platform](/work/e-waste-circularity-platform).",
        "Dasselbe Audit hat den einzigen Endpunkt dieser Website verschärft, der Eingaben annimmt. Die Nachricht des Kontaktformulars war bereits auf 5,000 Zeichen begrenzt, aber Name, E-Mail und Betreff waren unbegrenzt. Sie sind jetzt auf 200, 320 und 200 Zeichen begrenzt, und Zeilenumbrüche werden in allen drei abgelehnt; der Betreff wird in einen E-Mail-Header eingesetzt. Der Kommentar in der Route vermerkt, dass der E-Mail-Dienst JSON statt rohem SMTP annimmt, Header-Injection also nicht ausnutzbar war, und dass die Werte trotzdem keine Zeilenumbrüche in einen Header tragen sollten, egal wer sie als Nächstes parst.",
        "Die Reihenfolge, die ich empfehlen würde: zuerst, noch heute, die Header hinzufügen, die nichts kaputt machen können; aufschreiben, warum die CSP noch fehlt; dann die Nonce-Arbeit als eigene Änderung umsetzen, getestet gegen das Theme-Skript, statt sie in etwas anderes hineinzuquetschen.",
      ],
    },
  ],
};
