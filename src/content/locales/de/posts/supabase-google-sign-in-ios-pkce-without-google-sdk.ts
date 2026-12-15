// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Google-Anmeldung unter iOS über Supabase, mit PKCE und ohne Google SDK",
  "description": "Google-Anmeldung unter iOS über Supabase mit ASWebAuthenticationSession und PKCE, ohne Google SDK oder Client-Secret, plus ein Identitätsfehler, den RLS abgelehnt hätte.",
  "tags": [
    "Supabase",
    "OAuth",
    "PKCE",
    "iOS",
    "Swift",
    "Keychain",
    "Row Level Security",
  ],
  "seoTitle": "Supabase-Google-Anmeldung unter iOS ohne Google SDK",
  "sections": [
    {
      "heading": "Anmeldung für eine Local-first-App",
      "body": [
        "[SpenDrop](/work/spendrop), ein Ausgabentracker, und [DriveKeep](/work/drivekeep), ein Tank- und Wartungslogbuch, sind beides iOS-Apps, die vollständig auf dem Telefon und ohne Konto funktionieren. Beide haben außerdem eine optionale Anmeldung, damit Daten unter Row Level Security in Supabase gesichert oder synchronisiert werden können. Ich wollte eine Google-Anmeldung, ohne das Anmelde-SDK von Google hinzuzufügen, ohne ein Secret in der App auszuliefern und ohne das Passwort des Nutzers zu halten.",
        "Supabase Auth macht das möglich: Es führt den Google-OAuth-Austausch auf seiner Seite durch, und die App braucht nur eine Browser-Session und eine Weiterleitung zurück. Diese Anleitung zeigt, wie beide Apps das umsetzen, den Unterschied zwischen den beiden verwendeten Flows, wo die Tokens liegen, und den Identitätsfehler, der dazu geführt hätte, dass jede Policy jeden Request ablehnt. Sie richtet sich an iOS-Entwickler, die Supabase Auth mit einem Social-Provider einbinden.",
      ],
    },
    {
      "heading": "ASWebAuthenticationSession ist der ganze Browser",
      "body": [
        "Apples `ASWebAuthenticationSession` ist der unterstützte Weg, OAuth aus einer iOS-App auszuführen. Es zeigt ein System-Browser-Sheet, in das die App nicht hineinlesen kann, folgt den Seiten des Providers und gibt die Kontrolle zurück, wenn der Browser auf eine URL mit dem Callback-Schema der App weitergeleitet wird. Beide Apps nutzen es mit `prefersEphemeralWebBrowserSession = false`, sodass eine bestehende Google-Session in Safari wiederverwendet werden kann, und beide bilden das Abbrechen des Sheets durch den Nutzer auf einen eigenen Fehler ab, damit es nicht als Fehlschlag gemeldet wird.",
        "Die App öffnet den Authorize-Endpunkt von Supabase, nicht den von Google: `/auth/v1/authorize?provider=google&redirect_to=<app scheme>`. Supabase leitet zu Google weiter, Google zurück zu Supabase, und Supabase schließlich zum Schema der App, zum Beispiel `spendrop://auth-callback`. Diese Weiterleitungs-URL muss im Supabase-Projekt zur Liste erlaubter Weiterleitungen hinzugefügt und der Google-Provider dort mit eigenen Client-Zugangsdaten aktiviert werden, die Supabase nie verlassen. Die App liefert nur die Projekt-URL und den öffentlichen anon-Key aus, die SpenDrop aus einer von git ignorierten Konfigurationsdatei liest.",
      ],
    },
    {
      "heading": "SpenDrop: Authorization Code mit PKCE",
      "body": [
        "SpenDrop nutzt den Authorization-Code-Flow mit PKCE (Proof Key for Code Exchange, RFC 7636). Vor dem Öffnen des Browsers erzeugt die App einen zufälligen Verifier und sendet nur dessen SHA-256-Hash, die Challenge. Die Weiterleitung bringt einen Einmalcode zurück, und die App tauscht den Code zusammen mit dem ursprünglichen Verifier ein. Wer die Weiterleitung abgefangen hat, hat den Code, aber nicht den Verifier, und kann mit dem Code nichts anfangen.",
        {
          "caption": "Aus AuthService.swift von SpenDrop (die Kommentare fassen die umgebenden Aufrufe zusammen).",
        },
        "Der Callback wird zuerst auf `error` oder `error_description` geprüft, dann auf einen nicht leeren `code`. Die Tests enthalten die Challenge, die für den in RFC 7636 veröffentlichten Beispiel-Verifier berechnet wird, sodass Hashing und base64url-Kodierung am Standard festgemacht sind und nicht an meinen eigenen Erwartungen.",
      ],
    },
    {
      "heading": "DriveKeep: das Token im URL-Fragment",
      "body": [
        "DriveKeep, früher geschrieben, nutzt den einfacheren Implicit-artigen Flow. Es öffnet denselben Authorize-Endpunkt ohne Code-Challenge, und Supabase leitet weiter zu `drivekeep://auth-callback#access_token=…&refresh_token=…&expires_in=3600`. Die App parst das Fragment, mit dem Query-String als Rückfall, und speichert die Session.",
        "Auch hier gibt es kein Google SDK und kein Client-Secret, und unter iOS erreicht die Weiterleitung nur die App, die die Session gestartet hat. Aber die Tokens selbst reisen in der Weiterleitungs-URL, und genau das sollte PKCE vermeiden. Wenn ich die beiden Apps angleichen würde, würde DriveKeep auf den PKCE-Flow von SpenDrop umsteigen.",
      ],
    },
    {
      "heading": "Tokens in der Keychain und was passiert, wenn sie ablaufen",
      "body": [
        "Keine der beiden Apps speichert Tokens in UserDefaults oder der Datenbank. SpenDrop speichert Access-Token, Refresh-Token und Nutzerprofil in der Keychain mit `kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`, wodurch sie nicht in Backups und auf andere Geräte gelangen. In DriveKeep hat ein eigener Commit die Supabase-Session und -Konfiguration ausschließlich in die Keychain verlegt.",
        "SpenDrop erneuert das Access-Token immer dann, wenn es weniger als 60 Sekunden vor dem Ablauf steht. Die Fehlerfälle sind ausdrücklich geregelt: Ist das Gerät offline, bleibt die Session erhalten; gibt der Server einen 5xx-Fehler zurück, wird der Fehler weitergereicht; jeder andere Fehler beim Erneuern bedeutet, dass das Refresh-Token nicht mehr gültig ist, also meldet die App sich mit einem Hinweis von der Cloud ab. Abmelden oder das Löschen des Cloud-Kontos berührt nie lokale Daten, denn in einer Local-first-App ist die Cloud der optionale Teil.",
        "DriveKeep hat diese letzte Regel auf die harte Tour gelernt. Beim Einbau der echten Anmeldung stellte ich fest, dass der alte Abmelde-Handler lokale Daten löschte und dann Demo-Datensätze darüber schrieb, und ein Cloud-Rebuild ersetzte lokale Arrays komplett, wodurch alles verloren ging, was noch nicht hochgeladen war. Derselbe Commit sorgte dafür, dass die Abmeldung lokale Daten erhält und der Rebuild stattdessen zusammenführt.",
      ],
    },
    {
      "heading": "Eine Identität, die Row Level Security tatsächlich prüfen kann",
      "body": [
        "Vor diesem Commit erzeugte die Anmeldung von DriveKeep auf dem Telefon eine Nutzer-ID, einen SHA-256-Hash der E-Mail-Adresse. Sie sah wie eine stabile ID aus. Die Row-Level-Security-Policies von Supabase vergleichen den Eigentümer einer Zeile aber mit `auth.uid()`, der ID des authentifizierten Nutzers in Supabases eigener Tabelle `auth.users`, gelesen aus dem JWT jedes Requests. Ein auf dem Telefon berechneter Hash existiert in keiner Datenbank, also hätte jede Policy jeden Schreibvorgang abgelehnt.",
        "Die Lösung war, keine Identität mehr zu erfinden. Die Nutzer-ID kommt jetzt aus der Supabase-Session, der Client sendet bei jedem Request das aktuelle JWT und erneuert es nach Ablauf, und er fällt nur dann auf den anon-Key zurück, wenn wirklich niemand angemeldet ist. Die Session wird beim Start erneut validiert, bevor irgendetwas die aktuelle Nutzer-ID liest. Policies, die korrekt sind, aber nie auf einen echten Request passen können, sind eine wiederkehrende Falle; [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert) beschreibt eine andere Variante davon in einem anderen Projekt.",
      ],
    },
    {
      "heading": "Was verifiziert wurde und was nicht",
      "body": [
        "Die Anmeldung von SpenDrop ist durch 14 Authentifizierungsprüfungen im In-App-Test-Runner abgedeckt, darunter der RFC-7636-Testvektor, der Google-Code-Austausch, ein abgebrochenes oder abgelehntes Sheet, Wiederherstellen der Session, Erneuern, Offline und Ablauf, und sie bestehen im iOS-27-Simulator gegen eine In-Memory-Attrappe der Supabase-HTTP-API. Das echte Google-Sheet und ein Live-Supabase-Projekt wurden noch nicht getestet. Die iOS-App von DriveKeep wurde für ihr Audit überhaupt nicht gebaut (die Audit-Maschine läuft unter Windows, und das Projekt hat kein XCTest-Target), daher ist ihr Flow anhand des Quellcodes beschrieben. Keine der beiden Apps ist im App Store.",
        "Dasselbe Muster im Web, mit PKCE zur Provisionierung von Geräten, zeigt [Google OIDC mit PKCE für die Geräteprovisionierung](/blog/google-oidc-pkce-device-provisioning-revocable-tokens). Was SpenDrop mit der Session macht, sobald es eine hat, behandelt der Artikel über sein Append-only-Cloud-Backup.",
      ],
    },
  ],
};
