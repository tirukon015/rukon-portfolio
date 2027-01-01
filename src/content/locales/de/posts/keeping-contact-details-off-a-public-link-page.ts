// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "E-Mail und Telefonnummer von einer öffentlichen Linkseite fernhalten, bis jemand fragt",
  "description": "Eine QR-Linkseite ohne private Kontaktdaten in HTML oder JavaScript: Werte nur auf dem Server, ein kurzes Anfrageformular, nur angefragte Daten und ein signierter 24-Stunden-Zugang.",
  "tags": [
    "Next.js",
    "Datenschutz",
    "Server-Only",
    "HMAC",
    "Supabase",
    "Formulare",
  ],
  "seoTitle": "Kontaktdaten in Next.js erst auf Anfrage zeigen",
  "sections": [
    {
      "heading": "Das Problem: Ein QR-Code ist öffentlich, eine Telefonnummer sollte es nicht sein",
      "body": [
        "Eine Linkseite hinter einem QR-Code auf einer Karte oder einer Folie wird von jedem geöffnet, und alles in ihrem HTML kann gescrapt werden. Ich wollte, dass [rukon-link](/work/rukon-link), meine Seite unter link.rukon.dev, Social-Media-Profile offen auflistet, während meine E-Mail-Adresse, Telefonnummer und WhatsApp gar nicht auf der Seite stehen und erst herausgegeben werden, wenn jemand danach fragt. Dieser Artikel richtet sich an alle, die dasselbe in Next.js bauen: wo die Werte liegen, wie eine Anfrage sie freigibt, und wogegen das schützt und wogegen nicht.",
      ],
    },
    {
      "heading": "Die Werte erreichen nie das Client-Bundle",
      "body": [
        "Die privaten Angaben existieren nur als serverseitige Umgebungsvariablen, `PRIVATE_EMAIL`, `PRIVATE_PHONE` und `PRIVATE_WHATSAPP_NUMBER`, ohne das Präfix `NEXT_PUBLIC_`, das sie in das Browser-Bundle einbetten würde. Das Modul, das sie liest, beginnt mit `import \"server-only\"`. Würde eine Client-Komponente es jemals importieren, schlüge also der Build fehl, statt die Werte stillschweigend auszuliefern.",
        "Die öffentliche Seite rendert drei Buttons, \"Get my Email\", \"Phone\" und \"WhatsApp\", und sonst nichts. Es gibt keine verschleierte Adresse im Markup und kein verstecktes Element zum Scrapen. Wenn Sie sich den Quelltext der Seite ansehen, sind die Werte schlicht nicht da.",
        {
          "caption": "Vereinfacht aus lib/server/env.ts.",
        },
      ],
    },
    {
      "heading": "Danach fragen",
      "body": [
        "Ein Besucher öffnet ein kurzes Formular: Name, E-Mail, optional Telefonnummer und Nachricht, welche Kontaktwege gewünscht sind, und ein Häkchen zur Einwilligung. `POST /api/contact-request` validiert alles auf dem Server, wendet Spamprüfungen und ein Rate-Limit an, die in einem eigenen Artikel beschrieben sind, und speichert die Anfrage. Dann gibt er nur die Kontaktwege zurück, nach denen der Besucher gefragt hat. Wer nach einer E-Mail-Adresse fragt, bekommt nicht auch die Telefonnummer.",
        {
          "steps": [
            "Besucher tippt auf Get my Email / Phone / WhatsApp",
            "Formular: Name, E-Mail, Kontaktwege, Einwilligung",
            "Server validiert, prüft auf Spam, begrenzt die Rate",
            "Anfrage für den Admin-Posteingang gespeichert",
            "Antwort: nur die angefragten Angaben, plus ein 24-Stunden-Token",
          ],
        },
        "Auch die Datenbank erzwingt die Form: Die Tabelle der Anfragen hat einen CHECK, dass mindestens einer der drei Kontaktwege angefragt wurde, und Längenbegrenzungen für jede Textspalte, sodass selbst eine Anfrage, die die Validierung des Formulars umgeht, keinen Unsinn speichern kann.",
        "Jede Anfrage landet in einem privaten Admin-Posteingang, wo sie gefiltert, als neu, kontaktiert oder erledigt markiert oder gelöscht werden kann. Das ist die halbe Miete. Ich weiß, wer wann wonach gefragt hat.",
      ],
    },
    {
      "heading": "Sie erneut sehen, ohne zweimal zu fragen",
      "body": [
        "Wer das Sheet schließt und eine Minute später wieder öffnet, sollte das Formular nicht erneut ausfüllen müssen. Die Antwort enthält ein signiertes Token, gespeichert im `localStorage` des Besuchers, das `POST /api/contact-access` 24 Stunden lang akzeptiert. Die Nutzlast des Tokens ist die Anfrage-ID, die Liste der Kontaktwege, die diese Anfrage umfasste, und ein Ablaufzeitpunkt; die Signatur ist ein HMAC-SHA256 mit einem Server-Secret, verglichen in konstanter Zeit. Weil die Kontaktwege in der signierten Nutzlast stehen, lässt sich ein Token für eine E-Mail-Anfrage nicht so bearbeiten, dass es die Telefonnummer preisgibt.",
        "Die Token-Mechanik, also Aufteilen, Neuberechnen der Signatur, Vergleichen der Längen vor `timingSafeEqual` und anschließendes Prüfen des Ablaufs, folgt demselben Muster, das ich für einen Lebenslauf-Download verwendet habe, erklärt in [Einen Lebenslauf-Download in Next.js hinter einer serversignierten Freigabe absichern](/blog/gating-a-cv-download-behind-a-server-signed-grant). Ein abgelaufenes oder verändertes Token bekommt eine 401, und der Client verwirft es.",
      ],
    },
    {
      "heading": "Wogegen das schützt und wogegen nicht",
      "body": [
        "Es stoppt passives Abgreifen. Scraper, Link-Vorschauen und alle, die den Quelltext der Seite lesen, bekommen keine Kontaktdaten, und massenhaftes Sammeln erfordert jetzt, ein Formular auszufüllen, die Spamprüfungen zu bestehen und innerhalb eines Rate-Limits von drei Anfragen pro zehn Minuten und zehn pro Tag und Netzwerk zu bleiben.",
        "Es ist kein Verifizierungsschritt. Die E-Mail-Adresse, die ein Besucher eingibt, wird nicht bestätigt, eine entschlossene Person kann also jede beliebige Adresse eintippen und erhält die Angaben. Das Design nimmt das in Kauf: Das Ziel ist Reibung gegen automatisiertes Sammeln und ein Protokoll darüber, wer gefragt hat, nicht Geheimhaltung gegenüber einem Menschen, der mich kontaktieren will. Das sind verschiedene Probleme, und eine Linkseite für einen QR-Code muss nur das erste lösen.",
        "Benachrichtigungen sind ebenfalls nicht gebaut: Neue Anfragen erscheinen nur im Admin-Posteingang. Status und Einschränkungen des Projekts stehen auf der [Projektseite von rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
    {
      "label": "Fallstudie zu LinkNest",
    },
  ],
};
