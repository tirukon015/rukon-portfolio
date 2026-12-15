// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Google-Anmeldung für gemeinsam genutzte Arbeitsplätze: PKCE, ausstehende Nutzer und widerrufbare Geräte-Tokens",
  "description": "Google OIDC mit PKCE auf einem Node-Server ohne Framework, Nutzer per sub, Konten zunächst ausstehend und Arbeitsplätze mit gehashten, widerrufbaren Geräte-Tokens, die offline funktionieren.",
  "tags": [
    "OpenID Connect",
    "Google-Anmeldung",
    "PKCE",
    "Node.js",
    "Geräte-Tokens",
    "Authentifizierung",
  ],
  "seoTitle": "Google OIDC, Geräte-Provisioning und widerrufbare Tokens",
  "sections": [
    {
      "heading": "Zwei Fragen, die die Anmeldung beantworten muss",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) läuft auf gemeinsam genutzten PCs in einer Produktionshalle. Drucken funktioniert ganz ohne Server. Ein Server wird bei einer ganzen Geräteflotte wichtig: Jemand muss entscheiden, wer drucken darf, wer Etikettenvorlagen bearbeiten darf und welche Arbeitsplätze mit der zentralen Konfiguration synchronisieren dürfen. Das Backend muss also zwei getrennte Fragen beantworten. Wer ist diese Person? Und darf dieser konkrete PC noch handeln?",
        "Google beantwortet die erste. Der eigene Server der Print Engine beantwortet die zweite, mit einem Token pro Arbeitsplatz. Dieser Artikel geht beides durch, für alle, die Google-Anmeldung zu einem internen Tool hinzufügen, das auf gemeinsam genutzten oder offlinefähigen Rechnern läuft. Der Server ist schlichtes Node.js ohne Web-Framework, sodass jeder Schritt sichtbar ist.",
      ],
    },
    {
      "heading": "Authorization Code mit PKCE, ausgeführt vom Backend",
      "body": [
        "Der Browser sieht nie ein Google-Token. Der Ablauf findet zwischen Backend und Google statt:",
        {
          "steps": [
            "Browser ruft /api/auth/google/start auf",
            "Server erzeugt state (16 zufällige Bytes) und einen PKCE-Verifier (48 zufällige Bytes)",
            "Server speichert beides in einem kurzlebigen, per HMAC signierten Cookie und leitet mit der S256-Challenge zu Google weiter",
            "Google leitet mit einem Code zurück zu /api/auth/google/callback",
            "Server prüft Cookie-Signatur und state und tauscht den Code mit dem Verifier ein",
            "Server verifiziert das ID-Token und erstellt seine eigene Session",
          ],
        },
        "State und Verifier liegen in einem signierten Cookie, das zehn Minuten gilt, statt im Serverspeicher, sodass der Server keinen Zustand pro Anmeldung hält und ein Neustart mitten in einer Anmeldung keinen Schaden anrichtet. Das Cookie wird nach dem Callback gelöscht. Der `return`-Pfad nach der Anmeldung muss mit genau einem `/` beginnen, was die Open-Redirect-Lücke schließt, bei der `//evil.example` als anderer Host behandelt würde.",
        "Die Verifikation des ID-Tokens erfolgt von Hand, was die Prüfungen explizit hält. Der Header des Tokens muss RS256 angeben. Der Schlüssel stammt aus Googles JWKS, sechs Stunden gecacht, und ist die Key-ID des Tokens nicht im Cache, lädt der Server einmal neu, so wird Googles Schlüsselrotation aufgefangen. Dann die Claims: Der Aussteller muss Google sein, die Audience muss diese Client-ID sein, das Token darf nicht abgelaufen sein, und `email_verified` muss true sein.",
      ],
    },
    {
      "heading": "Identität ist sub, Berechtigung ist unsere Sache",
      "body": [
        "Eine E-Mail-Adresse ist keine stabile Kennung. Adressen werden neu vergeben, und ein Google-Konto kann seine Adresse ändern. Nutzer werden deshalb über Googles `sub`-Claim identifiziert. Die E-Mail-Adresse dient zur Anzeige, zum Abgleich mit Allowlists und einmalig dazu, eine Nutzerzeile zu übernehmen, die angelegt wurde, bevor `sub` gespeichert wurde. Kommt eine Adresse mit einem anderen `sub` als dem gespeicherten an, wird die Anmeldung mit dem Hinweis verweigert, sich an einen Administrator zu wenden, und die Verweigerung wird protokolliert.",
        "Eine gültige Google-Identität gewährt für sich genommen nichts. Ein neuer Nutzer startet als ausstehend, es sei denn, seine Adresse steht in der Administratorenliste oder seine Domain ist für automatische Aktivierung konfiguriert. Ein Administrator aktiviert ihn. Status und Rolle werden bei jeder Anfrage geprüft, nicht nur bei der Anmeldung; wer deaktiviert wird, verliert also sofort seine aktiven Server-Sessions, und ein deaktiviertes Konto erhält überhaupt keine Session. Administratoren können sich nicht selbst deaktivieren oder herabstufen, damit das System nicht versehentlich seinen letzten Administrator verliert.",
        "Das Session-Cookie ist eine zufällige, per HMAC signierte ID, `HttpOnly`, `Secure` und `SameSite=Strict`, gestützt auf einen serverseitigen Eintrag mit Ablaufzeit und stündlicher Bereinigung. Jede zustandsändernde Anfrage braucht außerdem einen eigenen Header `X-RPOMS-Client: web`. Eine fremde Website kann diesen Header nicht ohne CORS-Preflight hinzufügen, und nur der eigene Origin der App besteht den Preflight. Die Details der Signatur folgen demselben Muster wie in [HMAC-signierte Session-Cookies ohne Bibliothek](/blog/hmac-signed-session-cookies-without-a-library).",
      ],
    },
    {
      "heading": "Einen Arbeitsplatz unbemerkt provisionieren",
      "body": [
        "Die Session einer Person ist das falsche Credential für die Synchronisation im Hintergrund. Sie läuft ab und gehört einer Person, nicht dem PC. Nach der ersten aktiven Anmeldung ruft die App daher unbemerkt einen Provisioning-Endpoint auf. Der Server legt einen Geräteeintrag an, benennt ihn über eine Datenbank-Sequence (`RPOMS-PRINT-001`, `RPOMS-PRINT-002` und so weiter, ohne dass zwei Arbeitsplätze kollidieren können) und gibt ein Geräte-Token zurück: 32 zufällige Bytes.",
        {
          "caption": "Vereinfacht aus der Provisioning-Route.",
        },
        "Der Server speichert nur den SHA-256 des Tokens. Eine geleakte Datenbank leakt keine funktionierenden Tokens. Das Token ist eingeschränkt: Es wird von den Sync- und Konfigurationsrouten akzeptiert und von nichts Administrativem. Erneutes Provisioning vom aktiven Gerät desselben Nutzers erneuert das Token und ersetzt den Hash, sodass eine alte Kopie nicht mehr funktioniert.",
        "Jede per Geräte-Token authentifizierte Anfrage sucht das Gerät über den Hash des Tokens und prüft dann zwei Dinge: Das Gerät ist noch aktiv, und sein Nutzer ist noch aktiv. Einen Arbeitsplatz zu widerrufen ist eine einzige Statusänderung. Seine nächste Anfrage erhält ein 403 mit dem Code `DEVICE_REVOKED`, und die App meldet sich ab und zeigt diesen Grund an. Andere Arbeitsplätze sind nicht betroffen; ein Servertest widerruft ein Gerät, während ein anderes weiter synchronisiert.",
        "Arbeitsplätze melden außerdem ihre App-Version, den verbundenen Drucker und die letzte Synchronisation, was Administratoren pro Gerät sehen. Jede Anmeldung, Verweigerung, jedes Provisioning und jede administrative Änderung landet in einem Audit-Log mit handelnder Person, Ziel und IP-Adresse.",
      ],
    },
    {
      "heading": "Offline arbeiten, ohne dauerhaft zu werden",
      "body": [
        "Nach dem Provisioning speichert der Arbeitsplatz eine lokale Session in IndexedDB: den Mitarbeiter, das Gerät, das Geräte-Token und den Zeitpunkt, zu dem der Server sie zuletzt bestätigt hat. Beim nächsten Start nutzt er diese Session sofort, ohne Netzwerkanfrage. Ist er online, verifiziert er sie im Hintergrund neu. Offline arbeitet er höchstens 30 Tage nach der letzten erfolgreichen Verifikation weiter. Danach muss der Mitarbeiter wieder online gehen.",
        "Dieses Zeitfenster ist der Kompromiss zwischen zwei echten Anforderungen. Die Linie muss auch während eines Internetausfalls weiter drucken, die App kann also nicht bei jedem Start einen Server verlangen. Und wer das Unternehmen verlässt, darf keinen funktionierenden Arbeitsplatz für immer behalten. Dreißig Tage begrenzen das Zweite, ohne das Erste zu brechen, und ein widerrufenes Gerät oder ein deaktivierter Nutzer wird bei der ersten Online-Prüfung entfernt.",
        {
          "label": "Akzeptiertes Risiko",
          "text": "Das Geräte-Token liegt in der IndexedDB des Arbeitsplatzes, sodass jeder mit Zugang zum Betriebssystemkonto dieses PCs es lesen kann. Das habe ich akzeptiert und festgehalten: Die Gegenmaßnahmen sind die Anmeldung am Betriebssystem, der enge Geltungsbereich des Tokens und der serverseitige Widerruf. Sessions an IP-Adresse oder User-Agent zu binden, wurde erwogen und verworfen, weil PCs in der Halle das Netzwerk wechseln.",
        },
      ],
    },
    {
      "heading": "Rate Limiting für die teuren Routen",
      "body": [
        "Anmeldung und Provisioning sind die Routen, deren Missbrauch sich lohnt: Jede kann Aufrufe bei Google und Schreibvorgänge in der Datenbank auslösen. Das Backend begrenzt sie pro Client-IP, standardmäßig 30 Anfragen pro 10 Minuten, und antwortet mit 429 und einem `Retry-After`-Header. Hinter nginx vertraut es `X-Forwarded-For` nur, wenn es so konfiguriert ist. Der Limiter im Prozess wird beim Neustart des Dienstes zurückgesetzt; nginx wendet daher ein eigenes Limit auf dieselben Routen an und schließt diese Lücke.",
      ],
    },
    {
      "heading": "Was getestet ist und was nicht",
      "body": [
        "Die Servertests führen den gesamten Ablauf Ende-zu-Ende gegen einen simulierten Identity Provider aus: Anmeldung, ausstehende und aktive Nutzer, Rollen, den CSRF-Header, Provisioning, Widerruf, Rate Limiting und das Audit-Log. Die Tests für den PostgreSQL-Speicher laufen in der CI gegen ein echtes Postgres 16. Das Backend ist mit konfigurierter Google-Anmeldung deployt, und sein Health-Endpoint meldet das. Ein vollständiger Durchlauf in Produktion, Anmeldung mit einem echten Google-Konto, Aktivierung und Provisioning eines Arbeitsplatzes, wurde noch nicht dokumentiert.",
      ],
    },
  ],
};
