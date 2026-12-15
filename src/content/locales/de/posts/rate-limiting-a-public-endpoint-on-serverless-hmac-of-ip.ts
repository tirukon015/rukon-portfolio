// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Rate Limiting für einen öffentlichen Serverless-Endpoint, per HMAC der Adresse",
  "description": "Zwei Ebenen für einen anonymen Upload-Endpoint auf Vercel: ein ehrlicher In-Memory-Burst-Limiter und eine dauerhafte Stundenzählung in Postgres per HMAC, ohne die Adresse zu speichern.",
  "tags": [
    "Rate Limiting",
    "Serverless",
    "Vercel",
    "PostgreSQL",
    "HMAC",
    "Datenschutz",
  ],
  "seoTitle": "Serverless Rate Limiting mit HMAC der IP-Adresse",
  "sections": [
    {
      "heading": "Rate Limiting ohne Redis und ohne gespeicherte Adressen",
      "body": [
        "Das richtet sich an alle, die einen öffentlichen Endpoint auf einer Serverless-Plattform haben und Missbrauch bremsen wollen, ohne einen weiteren Datenspeicher einzuführen und ohne ein Log der IP-Adressen der Besucher zu führen. Der Fotoprüfer von [RPOMS AI](/work/rpoms-ai) braucht kein Konto, dekodiert jeden Upload und ruft unter Umständen ein Vision-Modell auf, was ihn zum schützenswertesten Endpoint der Site machte.",
        "Er nutzt zwei Ebenen, denn die naheliegende einzelne Ebene, ein Zähler im Speicher, bedeutet auf Serverless nicht das, was sie zu bedeuten scheint. Die Upload-Validierung rund um diese Limits steht in [Einen öffentlichen Foto-Upload absichern](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding).",
      ],
    },
    {
      "heading": "Ebene eins: ein Sliding Window im Speicher, das seine Grenzen zugibt",
      "body": [
        "Die erste Prüfung ist ein Sliding-Window-Limiter, der in einer `Map` im Speicher der Funktion liegt. Standardmäßig erlaubt er 12 Prüfungen pro Adresse innerhalb von 5 Minuten, konfigurierbar über eine Umgebungsvariable. Sein Kopfkommentar ist der nützlichste Teil, weil er klar sagt, was er ist. Auf einer Serverless-Plattform lebt das Fenster im Speicher einer einzelnen warmen Instanz, es gibt also einen Zähler pro Instanz, nicht einen pro Deployment. Ein Client, der sich über viele Cold Starts verteilt, sieht ein höheres effektives Limit.",
        "Es lohnt sich trotzdem. Er stoppt den häufigen Fall, einen einzelnen Client, der auf einen Endpoint einhämmert, ohne Netzwerkaufruf im Request-Pfad. Und die Schnittstelle ändert sich nicht, wenn ihn später ein gemeinsamer Zähler ersetzt. Zwei Designdetails übersieht man leicht:",
        {
          "items": [
            "Ein abgelehnter Versuch wird nicht erfasst. Würde er erfasst, würde ein Client, der weiter einhämmert, sein eigenes Fenster endlos nach vorn schieben, und die Sperre würde sich nie lösen, solange der Angriff anhält. Das bestraft auch einen legitimen Nutzer mit derselben Adresse und gibt einem Angreifer ein Mittel, ihn ausgesperrt zu halten.",
            "Der Speicher ist begrenzt. Ein Angreifer, der den Schlüssel variiert, könnte die Map sonst unbegrenzt wachsen lassen und die Drosselung in ein Mittel verwandeln, die Instanz zu erschöpfen. Die Map ist auf 10.000 Schlüssel begrenzt. Weil eine `Map` die Einfügereihenfolge beibehält und jeder erlaubte Request seinen Schlüssel neu einfügt, werden die ältesten inaktiven Schlüssel zuerst verdrängt. Jenseits der Grenze vergisst der Limiter. Der Prozess stirbt nicht.",
          ],
        },
        {
          "caption": "Aus src/lib/rate-limit.ts.",
        },
      ],
    },
    {
      "heading": "Ebene zwei: eine dauerhafte Stundenzählung in der Datenbank",
      "body": [
        "Das eigentliche Limit lebt in Postgres. Jede Prüfung wird ohnehin als Zeile gespeichert, also ist das dauerhafte Limit einfach eine Zählung der jüngsten Zeilen dieses Clients: standardmäßig 40 pro Stunde, ebenfalls konfigurierbar. Es gibt keine separate Zählertabelle, die synchron gehalten werden muss.",
        {
          "caption": "Die Abfrage hinter countRecentChecks (Parameter vereinfacht), gestützt durch einen Index auf (client_hash, created_at DESC).",
        },
        "Weil sie Zeilen über alle Instanzen hinweg zählt, gilt sie unabhängig davon, wie viele Cold Starts ein Angreifer auslöst. Sie kostet eine indizierte Abfrage pro Request, die der Endpoint ohnehin macht, weil er gleich die Prüfung schreibt.",
      ],
    },
    {
      "heading": "Schlüssel ist ein HMAC, nie die Adresse",
      "body": [
        "Die dauerhafte Ebene braucht einen stabilen Schlüssel pro Client, der in der Datenbank gespeichert wird. Die IP-Adresse zu speichern würde ein Log darüber erzeugen, wer den Prüfer benutzt hat. Stattdessen ist der Schlüssel ein HMAC-SHA256 der Adresse mit dem Session-Secret des Servers, gekürzt auf 32 Hex-Zeichen:",
        {
          "caption": "Aus src/app/api/check/route.ts (Template-String als Verkettung geschrieben).",
        },
        "Ein einfacher SHA-256 einer IPv4-Adresse würde nicht reichen, denn es gibt nur etwa vier Milliarden Adressen, und jede kann im Voraus gehasht werden. Ein HMAC mit Schlüssel lässt sich ohne das Secret so nicht umkehren. Das Präfix `client:` trennt diese Verwendung des Secrets von seinen anderen, etwa dem Signieren von Sessions. Dasselbe Primitiv, zum Signieren statt zum Pseudonymisieren eingesetzt, kommt in [HMAC-signierte Session-Cookies ohne Bibliothek](/blog/hmac-signed-session-cookies-without-a-library) vor.",
        "Die Adresse selbst stammt aus `X-Forwarded-For`. Dieser Header ist grundsätzlich fälschbar, aber auf Vercel setzt ihn die Plattform, und der Eintrag ganz links ist der echte Client. Fehlt der Header, fällt der Schlüssel auf eine einzige Konstante zurück. Ein Deployment ohne Proxy drosselt daher alle gemeinsam statt niemanden, und das ist der konservative Fehlerfall.",
      ],
    },
    {
      "heading": "Fehlerfälle, klar benannt",
      "body": [
        {
          "head": [
            "Situation",
            "Verhalten",
          ],
          "rows": [
            [
              "Burst-Limit überschritten",
              "429 mit Retry-After, bevor der Body gelesen wird",
            ],
            [
              "Stundenlimit überschritten",
              "429 mit einer einfachen Meldung",
            ],
            [
              "Datenbank für die Zählung nicht erreichbar",
              "Die Prüfung läuft trotzdem, aber nichts wird gespeichert und keine ID zurückgegeben",
            ],
            [
              "Viele Cold Starts von einem Client",
              "Burst-Limit wird schwächer; Stundenlimit gilt weiterhin (solange die Datenbank läuft)",
            ],
          ],
        },
        "Die dritte Zeile ist eine bewusste Abwägung. Ist die Datenbank nicht erreichbar, schlägt der Endpoint weder geschlossen fehl noch speichert er etwas. Das dauerhafte Limit ist in diesem Zeitraum aus, und nur das In-Memory-Limit schützt den Endpoint. Für ein Werkzeug ohne aktives Modell in Produktion und ohne bisherigen Einsatz an der echten Linie wurde es als nützlicher eingeschätzt, die Seite funktionsfähig zu halten, als jeden Request abzulehnen. Ein System mit echtem Traffic würde sich vielleicht anders entscheiden. Ein Rate Limit ist außerdem kein Kostenschutz: Eine Kostenobergrenze bräuchte einen eigenen dauerhaften Zähler, und derzeit wird keiner durchgesetzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
