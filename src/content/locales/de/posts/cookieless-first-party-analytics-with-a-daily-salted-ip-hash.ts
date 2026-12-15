// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "First-Party-Analytics ohne Cookies: ein täglich rotierender IP-Hash",
  "description": "Seitenaufrufe und Klicks, von der Seite selbst erfasst, ohne Drittanbieter-Tracker und Cookies: ein täglich wechselnder IP-Hash, Beacons und was trotzdem gespeichert wird.",
  "tags": [
    "Analytics",
    "Datenschutz",
    "Next.js",
    "Supabase",
    "sendBeacon",
    "Vercel",
  ],
  "seoTitle": "Analytics ohne Cookies mit täglichem IP-Hash",
  "sections": [
    {
      "heading": "Das Problem: wissen, was Leute antippen, ohne Tracker",
      "body": [
        "[rukon-link](/work/rukon-link) ist die Seite hinter meinem persönlichen QR-Code, live unter link.rukon.dev: Social-Media-Links, ein Link zu meinem Portfolio und Kontaktdaten, die nur auf Anfrage herausgegeben werden. Ich wollte wissen, wie viele Leute sie öffnen, woher sie kommen und welche Links sie antippen. Ich wollte kein Analytics-Skript eines Drittanbieters, kein Cookie-Banner und keine Tabelle mit IP-Adressen. Dieser Artikel richtet sich an alle, die in Next.js kleine First-Party-Analytics bauen und genau wissen wollen, was dabei gespeichert wird und was nicht.",
        "Die Bausteine sind eine winzige Client-Komponente, die Events sendet, eine API-Route, die sie validiert und speichert, und eine Supabase-PostgreSQL-Tabelle, die Browser weder direkt lesen noch beschreiben können.",
      ],
    },
    {
      "heading": "Was gespeichert wird und was nicht",
      "body": [
        "Ehrlichkeit ist hier wichtiger als die Implementierung, deshalb kommt das zuerst.",
        {
          "head": [
            "Pro Event gespeichert",
            "Nicht gespeichert",
          ],
          "rows": [
            [
              "Event-Typ (Seitenaufruf, Link-Klick, Kontaktanfrage) und Link-Schlüssel",
              "Die rohe IP-Adresse",
            ],
            [
              "Pfad, Referrer und eine abgeleitete Quelle wie ein UTM-Tag oder die verweisende Website",
              "Irgendein Cookie",
            ],
            [
              "User-Agent sowie daraus ermittelter Gerätetyp, Browser und Betriebssystem",
              "Genauer Standort oder irgendeine Browser-Berechtigung",
            ],
            [
              "Land und Stadt aus den Headern der Hosting-Edge",
              "Irgendetwas, das an Dritte geht",
            ],
            [
              "Ein täglich rotierender, gesalzener Hash der IP",
              "",
            ],
            [
              "Eine zufällige Besucher-ID und Sitzungs-ID aus dem Browser-Speicher, sofern verfügbar",
              "",
            ],
          ],
        },
        "Bei der letzten Zeile muss man klar sein. „Keine Cookies“ stimmt, aber die Seite speichert durchaus Kennungen im Browser: eine zufällige UUID in `localStorage` als `rl_vid`, mit der eindeutige Besucher über Tage hinweg gezählt werden, und eine weitere in `sessionStorage` als `rl_sid`, mit der Besuche gezählt werden. Sie sind zufällig, enthalten nichts über die Person und werden nur von dieser Seite gelesen, aber sie sind dauerhafte Kennungen auf dem Gerät des Besuchers, und die Datenschutzseite sagt das auch: „eine zufällige anonyme ID, die in Ihrem Browser gespeichert wird, kein Cookie“. Im privaten Modus oder bei blockiertem Speicher fängt der Code den Fehler ab und sendet keine ID; Events werden weiterhin gezählt, nur nicht dedupliziert.",
      ],
    },
    {
      "heading": "Der täglich rotierende, gesalzene IP-Hash",
      "body": [
        "Der Server braucht trotzdem eine Vorstellung von „demselben Netzwerk“, und zwar für zwei Aufgaben: das Rate Limiting und das Zählen von Besuchern ohne gespeicherte ID. Er leitet einen Hash ab und behält die Adresse nie:",
        {
          "caption": "Aus lib/server/request-info.ts. Die Client-IP ist der erste Eintrag von x-forwarded-for und wird nur zur Berechnung dieses Werts verwendet.",
        },
        "Weil das UTC-Datum einfließt, erzeugt dieselbe Adresse jeden Tag einen anderen Hash, sodass Hashes nicht über Tage hinweg verknüpft werden können. Das geheime Salt, das nur in einer Umgebungsvariablen auf dem Server liegt, verhindert, dass jemand, der nur die Datenbank hat, Hashes für geratene Adressen nachrechnet. Die Grenze dessen sollte man genau benennen: Wer das Salt besitzt, könnte für einen bestimmten Tag Kandidatenadressen gegen einen gespeicherten Hash testen, weil der Adressraum klein ist. Der Schutz besteht darin, dass Salt und Daten getrennt aufbewahrt werden, nicht darin, dass der Hash mathematisch unumkehrbar wäre.",
      ],
    },
    {
      "heading": "Events senden, die eine Navigation überstehen",
      "body": [
        "Ein Link-Klick wird in dem Moment erfasst, in dem der Besucher die Seite verlässt, also genau dann, wenn ein gewöhnliches `fetch` abgebrochen werden kann. Der Tracker verwendet `navigator.sendBeacon`, das der Browser auch nach dem Entladen zu Ende führt, und fällt auf `fetch` mit `keepalive: true` zurück, wenn der Beacon nicht verfügbar ist oder abgelehnt wird:",
        {
          "caption": "Aus components/Tracker.tsx.",
        },
        "Klicks werden mit einem einzigen Listener am Dokument in der Capture-Phase erfasst, für jedes Element mit `data-track=\"<link key>\"`. Er hört außerdem auf `auxclick` und berücksichtigt Klicks mit der mittleren Maustaste, denn auch das Öffnen eines Links in einem neuen Tab ist ein Tippen auf diesen Link. Pro Laden wird ein Seitenaufruf gesendet.",
      ],
    },
    {
      "heading": "Die Serverseite: still ablehnen, wenig speichern",
      "body": [
        {
          "items": [
            "Anfragen, deren Header `Sec-Fetch-Site` oder `Origin` eine andere Website zeigt, erhalten ein leeres 204, sodass ein Testlauf nichts erfährt. Ein Client, der keinen der beiden Header sendet, etwa ein Skript, wird von dieser Prüfung nicht gestoppt, weshalb es die nächsten gibt.",
            "Nur zwei Event-Typen werden akzeptiert, und ein Link-Klick muss einen Schlüssel aus der seiteneigenen Liste erfassbarer Links nennen.",
            "Bot-Traffic wird anhand von User-Agent-Mustern verworfen: Crawler, Link-Vorschauen wie WhatsApp und Telegram, Headless-Browser und Kommandozeilen-Clients.",
            "Ein Rate Limit von 60 Events pro Minute pro IP-Hash.",
            "Textfelder werden getrimmt, von Steuerzeichen befreit und in der Länge begrenzt, und die CHECK-Constraints der Tabelle begrenzen sie noch einmal.",
          ],
        },
        "Land und Stadt stammen aus den Headern `x-vercel-ip-country` und `x-vercel-ip-city` der Hosting-Edge, es gibt also keine Geolokalisierungsabfrage und keine Berechtigungsanfrage; der Ländercode wird mit `Intl.DisplayNames` in einen Namen umgewandelt. Diese Header gibt es erst nach dem Deployment, daher zeigt die lokale Entwicklung keine Standorte.",
        "Auf der Projektseite sind zwei Einschränkungen genannt. Das Rate Limit für Analytics ist ein Zähler im Arbeitsspeicher pro Serverinstanz, es dämpft also Fluten, statt ein globales Limit durchzusetzen. Und die Bot-Filterung per User-Agent erwischt nur Clients, die sich selbst zu erkennen geben.",
      ],
    },
    {
      "heading": "Wohin die Daten danach gehen",
      "body": [
        "Das Dashboard macht aus diesen Zeilen mit einer einzigen SQL-Funktion Summen für einen gewählten Zeitraum in der Zeitzone des Seiteninhabers, und alte Events werden zu Tagessummen zusammengefasst und nach einer Aufbewahrungsfrist gelöscht, standardmäßig 90 Tage. Zeitzonen sind hier genauso wichtig wie in [Der Geschäftstag ist nicht der Servertag](/blog/the-business-day-is-not-the-server-day). Das ganze Projekt ist auf der [rukon-link-Projektseite](/work/rukon-link) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
