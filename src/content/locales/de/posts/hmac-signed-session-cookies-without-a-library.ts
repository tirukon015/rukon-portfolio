// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vom konstanten Cookie pro Rolle zu HMAC-signierten, ablaufenden Sessions",
  "description": "Das Session-Cookie von RPOMS bestand für jeden Admin für immer aus denselben Bytes. Ersetzt durch eine signierte Payload mit Ausstellungszeit und Session-ID plus Login-Drossel ohne Redis.",
  "tags": [
    "Authentifizierung",
    "Sessions",
    "HMAC",
    "Node.js crypto",
    "Rate Limiting",
    "Next.js",
  ],
  "seoTitle": "HMAC-signierte Session-Cookies ohne Bibliothek",
  "sections": [
    {
      "heading": "Ein Cookie, das für jede Session gleich war",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, hat vier Rollen: Viewer, Ecommerce, Admin und Super Admin. Jede Rolle meldet sich mit eigenen Zugangsdaten an, und eine Rolle, deren Passwort nicht konfiguriert ist, wird komplett abgeschaltet, statt auf einen Standardwert zurückzufallen. Bis September 2026 sah das Session-Cookie so aus: `<role>.<hmac(\"rpoms-<role>-v1\")>`.",
        "Der HMAC deckte eine Konstante ab. Jede Admin-Session, die es je gegeben hatte, trug dieselben Bytes, mit drei Folgen. Ein Cookie, das man einmal über jemandes Schulter gelesen hatte, war ein Admin-Credential, solange das Secret gleich blieb. `Max-Age` war der einzige Ablauf, und den beachtet der Browser, ein aus dem Cookie-Speicher kopierter Wert lief also nie ab. Und keine einzelne Session ließ sich beenden. Ein Code-Audit stufte das als Sicherheitsbefund ein, SEC-01. Dieser Artikel richtet sich an alle, die ihre eigenen Session-Cookies in Node signieren, mit oder ohne Bibliothek.",
      ],
    },
    {
      "heading": "Signieren, was eine Session zur Session macht",
      "body": [
        "Das neue Cookie enthält eine Version, die Rolle, den Ausstellungszeitpunkt und eine zufällige ID, und der HMAC deckt alle vier ab:",
        {
          "caption": "Verdichtet aus dem Auth-Modul von RPOMS.",
        },
        "Am Ausstellungszeitpunkt misst der Server das Alter, dort, wo der Client nicht hinkommt. Die Session-ID macht jedes Cookie einzigartig, worauf eine Widerrufsliste aufbauen würde und wodurch ein Audit-Log Aktionen zuordnen kann. Das Cookie selbst ist httpOnly, sameSite und in Produktion secure, und ein fehlendes `SESSION_SECRET` stoppt die Anwendung in Produktion, statt mit etwas Erratbarem zu signieren.",
      ],
    },
    {
      "heading": "Zuerst die Signatur prüfen, dann das Alter",
      "body": [
        {},
        "Die Reihenfolge ist wichtig. Ein Cookie mit ungültiger Signatur wird als gefälscht abgewiesen, bevor sein Alter betrachtet wird, sodass nichts darüber durchsickert, welches Feld falsch war. Der Vergleich nutzt `crypto.timingSafeEqual` hinter einer Längenprüfung, da es bei Buffern unterschiedlicher Länge eine Exception wirft. Die Session eines Viewers läuft nach vierundzwanzig Stunden ab, die von Mitarbeitern nach sieben Tagen, serverseitig durchgesetzt. Eine Minute Toleranz für Uhrabweichungen verhindert, dass eine gerade erst ausgestellte Session als in der Zukunft ausgestellt gelesen wird.",
      ],
    },
    {
      "heading": "Der Preis: Alle melden sich einmal neu an",
      "body": [
        "Ein Cookie im alten zweiteiligen Format besteht die Formprüfung nicht; das Deployment, das das neue Format ausliefert, meldet also jede Session einmal ab. Das war gewollt und in der Deployment-Checkliste festgehalten, denn ein altes Cookie ist nicht bloß veraltet, es ist ein Credential, das niemand widerrufen kann. Eine Erhöhung des Versions-Strings bewirkt künftig dasselbe.",
        "Alle Sessions auf einmal zu widerrufen bedeutet, `SESSION_SECRET` zu rotieren und neu zu deployen. Dasselbe gilt für Zugangsdaten allgemein: Frühere Versionen des Auth-Moduls enthielten Fallback-Passwörter im Quellcode, bevor dieser Mechanismus entfernt wurde. Im aktuellen Code sind sie verschwunden, in der Historie des Repositorys aber weiterhin lesbar; die dokumentierte Lösung ist daher, sie als öffentlich zu behandeln und zu rotieren, nicht die Historie eines Repositorys umzuschreiben, das bereits geklont und deployt ist.",
      ],
    },
    {
      "heading": "Eine Login-Drossel ohne Redis",
      "body": [
        "Dasselbe Audit fand kein Limit für Anmeldeversuche (SEC-03). Die Lösung sind zehn Versuche pro Adresse pro fünf Minuten, im Arbeitsspeicher, zurückgesetzt bei erfolgreicher Anmeldung:",
        {
          "items": [
            "Jeder Schlüssel hält eine Liste von Versuchszeitpunkten; Zeitpunkte, die älter als das Fenster sind, werden bei der nächsten Prüfung entfernt.",
            "Ist das Limit erreicht, wird der abgewiesene Versuch nicht erfasst. Ein Angreifer, der es weiter versucht, kann die Sperre eines echten Nutzers nicht immer weiter verlängern.",
            "Die Map ist begrenzt (standardmäßig 10.000 Schlüssel) und verdrängt zuerst den ältesten Schlüssel, sodass ein gefälschtes `X-Forwarded-For` bei jeder Anfrage sie nicht wachsen lassen kann, bis der Instanz der Speicher ausgeht.",
            "Der Schlüssel ist der linke Eintrag von `X-Forwarded-For`, den die Plattform auf Vercel setzt. Fehlt dieser Header, fällt er auf einen gemeinsamen Schlüssel zurück, sodass ein Deployment ohne Proxy alle gemeinsam drosselt statt niemanden.",
          ],
        },
        {
          "label": "Ehrlich im Code festgehalten",
          "text": "Das Fenster liegt im Arbeitsspeicher einer warmen Instanz. Auf Vercel ist das ein Zähler pro Instanz, nicht pro Deployment, ein über viele Cold Starts verteilter Angreifer sieht also ein höheres Limit. Es beseitigt den billigen Fall, einen Client, der auf einen Endpoint einhämmert, ohne einen Datenspeicher in den Anfragepfad einzufügen. Ein gemeinsamer Zähler kann es später hinter derselben Schnittstelle ersetzen.",
        },
      ],
    },
    {
      "heading": "Was es möglich gemacht hat und wie es getestet wird",
      "body": [
        "Die Session-ID erwies sich als wichtig über die Sicherheit hinaus. Zwei Rollen teilen sich jeweils ein Passwort, die Rolle allein kann zwei Admins also nicht unterscheiden, die Session-ID aber schon. Genau das erlaubte später einem Audit-Log, anhand des signierten Cookies festzuhalten, wer was getan hat, statt anhand dessen, was der Request-Body behauptet.",
        "Tests stellen sicher, dass zwei Sessions für dieselbe Rolle unterschiedliche Strings sind, dass die Signatur jedes Feld abdeckt, dass das alte Format abgelehnt wird und dass der Ablauf pro Rolle serverseitig durchgesetzt wird. Die Tests der Drossel prüfen, dass ein abgewiesener Versuch die Sperre nicht verlängert und dass die Schlüssel-Map begrenzt bleibt.",
        "Das System ist in der [Fallstudie RPOMS](/work/rpoms) beschrieben. Die Schreibsperre vor diesen Routen behandelt [Eine Schreibsperre in Produktion, die sicher scheitert](/blog/production-write-lock-read-only-mode-nextjs-middleware).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
