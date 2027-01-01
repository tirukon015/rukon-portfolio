// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Google-Anmeldung ohne Client-Bibliothek: serverseitiges PKCE und Berechtigungen bei jeder Anfrage",
  "description": "RPOMS ergänzte die Google-Anmeldung über Supabase ohne Client-Bibliothek. Google weist die Identität nach; ein Super Admin vergibt Zugriff pro Service, und Widerrufe gelten ab der nächsten Anfrage.",
  "tags": [
    "OAuth",
    "PKCE",
    "Supabase Auth",
    "Autorisierung",
    "Next.js",
    "Zugriffskontrolle",
  ],
  "seoTitle": "Google-Anmeldung mit serverseitigem PKCE und Service-Rechten",
  "sections": [
    {
      "heading": "Von geteilten Rollen-Logins zu namentlich bekannten Personen",
      "body": [
        "[RPOMS](/work/rpoms) lief in den ersten Monaten mit Passwort-Logins, die pro Rolle geteilt wurden, was die eigene Fallstudie als Einschränkung aufführt: Der Audit-Trail verzeichnet eine Rolle und eine Session, keine Person. Als das System eine Druckseite, einen Arbeitsplatz für Refining und einen Verpackungsbildschirm bekam, die von verschiedenen Personen in der Halle genutzt werden, stellte sich die Frage, wie man eine namentlich bekannte Person genau zu den Bildschirmen lässt, die ihre Arbeit erfordert, ohne zweites Identitätssystem und ohne clientseitige Authentifizierungsbibliothek in einem Bundle, das die Arbeitsplätze in der Halle über eine dünne Verbindung laden.",
        "Die Antwort trennt zwei Dinge, die oft vermischt werden: wer jemand ist und was er tun darf. Google beantwortet das Erste. RPOMS beantwortet das Zweite, bei jeder Anfrage.",
      ],
    },
    {
      "heading": "Identität: Google über Supabase, PKCE auf dem Server",
      "body": [
        "Die Anmeldung mit Google läuft über den im Supabase-Projekt konfigurierten Google-Provider, aber der Austausch des Authorization Codes mit PKCE findet auf dem Server statt. Der Browser wird zu Google und zurück geleitet; der Code-Verifier verlässt nie den Server; keine Supabase-Client-Bibliothek wird an den Browser ausgeliefert, und das Bundle wächst nicht. Die Anmeldeseite wurde in den eigenen Farben von RPOMS neu gestaltet, ohne neue Abhängigkeit und ohne Bild.",
        "Was Google nachweist, ist Identität, und nur Identität. Ein neues Konto bleibt ausstehend, bis ein Super Admin es freigibt, und die Freigabe legt fest, welche Services die Person öffnen darf. RPOMS vertraut für die E-Mail-Adresse nur dem Google-Identitätseintrag von Supabase, niemals vom Nutzer bearbeitbaren Metadaten. Eine Servereinstellung listet exakte E-Mail-Adressen, die bei einer verifizierten Google-Anmeldung zu aktiven Super Admins werden, protokolliert, damit der erste Administrator existieren kann, ohne dass ihn jemand freigeben muss.",
        {
          "label": "Zwei Cookies, eine Quelle der Wahrheit",
          "text": "RPOMS behält sein eigenes signiertes Session-Cookie. Ein Konto-Cookie enthält das Konto und eine Epoche, und Status und Berechtigungen des Kontos werden bei jeder Anfrage gelesen, sodass ein Widerruf oder ein deaktiviertes Konto ab der nächsten Anfrage greift. Die Abmeldung eines Kontos beendet alle seine Sessions.",
        },
      ],
    },
    {
      "heading": "Autorisierung: pro Service, pro Fähigkeit",
      "body": [
        "Zugriff wird als Services modelliert, jeder mit Fähigkeiten. Der Access-Bildschirm eines Super Admins hat vier Tabs: Anfragen, die mit gewählten Services freigegeben oder abgelehnt werden; Personen, mit den effektiven Berechtigungen jeder Person samt Rechten pro Service und Fähigkeit, einem Schalter zum Deaktivieren und einem Super-Admin-Flag, das nie für das eigene Konto gesetzt werden kann; Services, die für alle abgeschaltet, im Portal ausgeblendet oder neu sortiert werden können; und Verlauf, gelesen aus dem bestehenden Audit-Log.",
        "Die Isolation wird auf dem Server durch ein einziges Gate durchgesetzt, das die Seiten Dashboard, Printing, Refining, Packaging und Delivery sowie ihre API-Routen nutzen. Ein Konto nur für Printing sieht weder Accepting noch Refining, Packaging oder Router History: Die Tab-Leiste des Registers zeigt nur die Tabs, die eine Person öffnen darf, und keine, wenn nur einer übrig bleibt, und Querverweise folgen derselben Regel. Printing mit reinem Lesezugriff ist eine schreibgeschützte Session-Liste. Zugriffsanfragen benennen Fähigkeiten, freigegebene Mitarbeiter können weitere anfragen, und die Freigabe gewährt nur, was angehakt ist.",
        {
          "items": [
            "Ein Service-Portal listet, was diese Person öffnen darf, mit direkten Adressen wie /printing und /refining, die alte Lesezeichen funktionsfähig halten.",
            "Passwort-Logins behalten exakt ihren bisherigen Zugriff, abgebildet als Rollen-Standards, sodass sich für eine Rolle, die noch nicht auf Konten umgestellt ist, nichts ändert.",
            "Ein abgeschalteter Service verweigert allen den Zugriff, auch Administratoren, bis er wieder eingeschaltet wird.",
          ],
        },
      ],
    },
    {
      "heading": "Warum die Kontotabellen optional sind",
      "body": [
        "Die Tabellen für Konten, Konto-Services und Service-Einstellungen entstehen nur aus einer geprüften Migrationsdatei; die Anwendung legt sie nie auf einer gemeinsamen Datenbank an, gemäß der Regel des Releases gegen DDL zur Laufzeit in Produktion. Das macht das gesamte Feature beim Deployment optional. Ohne die Migration funktionieren Passwort-Logins und alle Seiten wie bisher, die Google-Anmeldung ist aus, und ein Versuch, Zugriffe zu ändern, wird mit einer Meldung abgelehnt, statt stillschweigend zu scheitern.",
        "Berechtigungen bei jeder Anfrage zu lesen, kostet einen indizierten Lesezugriff pro Anfrage und bringt die Eigenschaft, die in einem Betriebsmanagementsystem am meisten zählt: Wenn eine Person die Linie verlässt oder die Aufgabe wechselt, ist der nächste Klick nach der Änderung derjenige, der abgelehnt wird. Dasselbe Modell gilt auch für die [Print Engine](/work/rpoms-print-engine), wo Google ebenfalls der Identity Provider ist und RPOMS die Instanz, die entscheidet, wer drucken darf.",
      ],
    },
  ],
};
