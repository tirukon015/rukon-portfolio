// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Spamschutz für Kontaktformulare ohne CAPTCHA und seine Grenzen",
  "description": "Honeypot, Mindestausfüllzeit, Same-Site-Prüfung, Validierung und Rate Limit in der Datenbank für ein Next.js-Formular: was jede Schicht stoppt und was ein Skript umgeht.",
  "tags": [
    "Spamschutz",
    "Formulare",
    "Rate Limiting",
    "Next.js",
    "Supabase",
    "Sicherheit",
  ],
  "seoTitle": "Spamschutz für Kontaktformulare ohne CAPTCHA",
  "sections": [
    {
      "heading": "Das Problem: ein öffentliches Formular auf einer Seite, die jeder scannen kann",
      "body": [
        "[rukon-link](/work/rukon-link) gibt meine Kontaktdaten an Besucher heraus, die über ein kurzes Formular danach fragen, wie in [E-Mail und Telefonnummer von einer öffentlichen Link-Seite fernhalten](/blog/keeping-contact-details-off-a-public-link-page) beschrieben. Dieses Formular ist die einzige Stelle, an der die Seite Eingaben von Fremden annimmt, also braucht es Spamschutz. Ein CAPTCHA würde ein Drittanbieter-Skript und zusätzliche Hürden auf eine Seite bringen, die man per QR-Code auf dem Handy öffnet. Dieser Artikel geht die günstigeren Schichten durch, die ich stattdessen verwende, in der Reihenfolge, in der der Server sie anwendet, und sagt ausdrücklich, welche davon ein gezieltes Skript umgehen kann. Die meisten Beschreibungen dieser Techniken lassen genau diesen Teil weg.",
      ],
    },
    {
      "heading": "Die Schichten der Reihe nach",
      "body": [
        {
          "head": [
            "Prüfung",
            "Was sie stoppt",
            "Wer daran vorbeikommt",
          ],
          "rows": [
            [
              "Same-Site-Anfrage (Sec-Fetch-Site, sonst Origin)",
              "Cross-Site-Formularsendungen von anderen Seiten",
              "Jeder Client, der keinen der beiden Header sendet, etwa curl",
            ],
            [
              "Honeypot-Feld namens \"company\"",
              "Bots, die jedes Eingabefeld ausfüllen",
              "Alles, was es leer lässt",
            ],
            [
              "Mindestens 2.5 s zwischen Öffnen und Absenden",
              "Sofortige automatisierte Übermittlungen",
              "Alles, was einen älteren Zeitstempel sendet, da der Client ihn liefert",
            ],
            [
              "Validierung jedes Feldes",
              "Fehlerhafte und übergroße Eingaben, Links oder HTML im Namen",
              "Niemand: Sie wird auf dem Server und zusätzlich von der Datenbank erzwungen",
            ],
            [
              "Rate Limit pro gehashtem Netzwerk: 3 pro 10 Minuten, 10 pro Tag",
              "Masse",
              "Viele Netzwerke oder ein knapper Wettlauf paralleler Anfragen",
            ],
          ],
          "caption": "Aus app/api/contact-request/route.ts und lib/server/validate.ts.",
        },
      ],
    },
    {
      "heading": "Same-Site, Honeypot und Ausfüllzeit",
      "body": [
        "Die Same-Site-Prüfung bevorzugt den Header `Sec-Fetch-Site`, den moderne Browser selbst setzen und den Seitenskripte nicht ändern können; er muss `same-origin` oder `same-site` sein. Fehlt er, muss der Host aus `Origin` mit dem Host der Anfrage übereinstimmen. Fehlen beide Header, wird die Anfrage zugelassen, damit normale und ältere Browser weiter funktionieren. Genau diese letzte Regel lässt ein Skript durch, und sie ist ein bewusster Kompromiss, kein Versehen.",
        "Der Honeypot ist ein Texteingabefeld mit der Beschriftung „Company“, außerhalb des sichtbaren Bereichs positioniert und mit `tabIndex={-1}` und `autoComplete=\"off\"` versehen, damit Menschen und Passwortmanager es überspringen. Ein Formular-Bot sieht ein Eingabefeld und füllt es aus, und jeder Wert darin führt zu einem 403.",
        "Die Ausfüllzeit-Prüfung merkt sich den Moment, in dem das Formular geöffnet wurde, und sendet ihn mit. Eine Übermittlung, die weniger als 2,500 ms später kommt, wird mit einem freundlichen „That was quick!“ und einem 429 abgelehnt. Da der Zeitstempel vom Client kommt, kann ein Skript einfach einen alten senden. Das stoppt naive Automatisierung und nicht mehr.",
      ],
    },
    {
      "heading": "Validierung, die sich nicht umgehen lässt",
      "body": [
        "Jedes Feld wird auf dem Server bereinigt: Leerraum entfernt, Steuerzeichen gelöscht (Zeilenumbrüche bleiben nur in der Nachricht erhalten) und auf eine Maximallänge gekürzt. Danach wird validiert: ein Name mit mindestens zwei Zeichen ohne URL oder HTML-Tag, eine plausible E-Mail-Adresse, eine optionale Telefonnummer mit mindestens sechs Ziffern, eine Nachricht mit höchstens 1,000 Zeichen, mindestens eine angefragte Kontaktart und ein ausdrückliches Einwilligungs-Flag, das `true` sein muss.",
        "Die Datenbank wiederholt die wichtigen Grenzen als CHECK-Constraints, einschließlich der Bedingung, dass mindestens eine Kontaktart angefragt wurde, sodass selbst ein Fehler in der Route keine leere oder übergroße Anfrage speichern könnte. Das ist die eine Schicht, an der ein Skript nicht vorbeikommt, weil sie eine Eigenschaft der Daten ist und nicht der Anfrage.",
      ],
    },
    {
      "heading": "Ein Rate Limit in der Datenbank",
      "body": [
        "Die eigentliche Mengenbegrenzung ist ein Rate Limit in PostgreSQL, das als Schlüssel den täglich rotierenden, gesalzenen Hash der Netzwerkadresse des Clients verwendet statt der Adresse selbst. Vor dem Einfügen zählt die Route die Anfragen dieses Hashs in den letzten zehn Minuten und den letzten 24 Stunden, mit zwei parallel ausgeführten Head-only-Zählabfragen:",
        {
          "caption": "Aus app/api/contact-request/route.ts (Zeilenumbrüche ergänzt). Ein Index auf (ip_hash, created_at) bedient beide Zählungen.",
        },
        "Anders als ein Zähler im Arbeitsspeicher gilt dies über alle Serverless-Instanzen hinweg, weil die Zählung auf den gespeicherten Daten beruht. Es hat zwei offene Lücken. Es ist Prüfen-dann-Einfügen, sodass mehrere parallel abgesetzte Anfragen alle die Zählung bestehen können, bevor eine davon geschrieben ist. Und weil der Hash täglich rotiert, beginnt das 24-Stunden-Fenster faktisch um Mitternacht UTC neu. Für ein Kontaktformular auf einer persönlichen Seite spielt beides kaum eine Rolle; für alles, was pro Anfrage Geld kostet, schon. Der Hash selbst ist in [First-Party-Analytics ohne Cookies](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash) erklärt.",
      ],
    },
    {
      "heading": "Reicht das?",
      "body": [
        "Für diese Seite ja. Die Schichten kosten echte Besucher nichts, machen massenhaftes Abgreifen langsam und sichtbar, und jede angenommene Anfrage ist eine Zeile in einem Admin-Posteingang, in dem Missbrauch sofort auffiele. Die Reihenfolge zählt: günstige Ablehnungen zuerst, die Datenbank zuletzt. Würde die Seite je zum Ziel, wären die nächsten Schritte, das Rate Limit atomar in einer Datenbankfunktion umzusetzen und eine echte Challenge hinzuzufügen, und das jetzige Design müsste sich für keins von beiden ändern. Die erklärten Einschränkungen des Projekts stehen auf der [rukon-link-Projektseite](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
