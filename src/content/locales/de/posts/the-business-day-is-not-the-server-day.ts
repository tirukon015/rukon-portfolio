// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Der Geschäftstag ist nicht der Servertag: Zeitzonen in einem malaysischen Betriebsmanagementsystem",
  "seoTitle": "Geschäftstag ist nicht Servertag: Zeitzonen in der Praxis",
  "description": "Ein Server läuft auf UTC, eine Lagerhalle in Malaysia auf UTC+8. Bis acht Uhr morgens sind sie sich über das Datum uneinig, lange genug, damit eine Lieferung unter gestern landet.",
  "location": "Cyberjaya, Malaysia",
  "tags": [
    "Zeitzonen",
    "Malaysia",
    "Next.js",
    "Vercel",
    "Intl",
    "Betrieb",
  ],
  "sections": [
    {
      "heading": "Das Acht-Stunden-Loch",
      "body": [
        "Malaysia liegt das ganze Jahr über bei UTC+8; es gibt keine Sommerzeit, über die man nachdenken müsste. Die Functions von Vercel laufen, wie die meisten deployten Server, auf UTC. Zwischen Mitternacht und acht Uhr morgens malaysischer Zeit ist `new Date()` auf dem Server also noch beim vorherigen Kalendertag.",
        "Für die meisten Webanwendungen ist das unsichtbar. Für ein System, das einen täglichen Produktionsbericht einreicht, den Tagesverbrauch vom Lager abbucht und festhält, an welchem Tag eine Lieferung hinausging, ist es ein Korrektheitsfehler, der nur morgens auftritt. RPOMS betreibt eine Linie zur Aufbereitung von Routern in Malaysia, und die erste Schicht beginnt deutlich vor 8 Uhr. Eine um 7:30 gescannte Lieferung würde die Vorstellung des Servers von heute übernehmen, `toISOString().slice(0, 10)`, und unter dem gestrigen Datum landen, im gestrigen Bericht, gegen das gestrige Ziel.",
        "Der Fehler tritt nie nachmittags auf, nie in der Entwicklung auf einem Laptop mit lokaler Zeit und nie in einem Test, der die Uhr nicht steuert. Man findet so etwas, indem man in der Halle steht, wenn es passiert.",
      ],
    },
    {
      "heading": "Den Tag dort bestimmen, wo gearbeitet wird",
      "body": [
        "Die Lösung besteht darin, nicht mehr den Server zu fragen, welcher Tag ist, sondern welcher Tag in der Halle ist. `Intl.DateTimeFormat` mit einer expliziten `timeZone` erledigt das ohne Dependency:",
        {
          "caption": "Einmal beim Laden des Moduls erzeugt: Einen Formatter zu konstruieren kostet weit mehr, als ihn zu benutzen.",
        },
        "`formatToParts` statt `format`, weil das Ziel ein `YYYY-MM-DD`-Schlüssel ist, kein Anzeigestring, und das Zusammensetzen aus Teilen unabhängig von der Locale ist. Der Parameter `now` existiert, damit ein Test 23:30 UTC übergeben und prüfen kann, dass die Antwort morgen ist, denn das ist der einzige Fall, auf den es ankommt.",
      ],
    },
    {
      "heading": "Den Zeitpunkt speichern, den Tag ableiten",
      "body": [
        "Die verlockende Abkürzung ist, überall lokale Daten zu speichern. Die bessere Regel ist die langweilige: Zeitstempel werden in UTC gespeichert, und der Kalendertag der Halle wird am Rand daraus abgeleitet, mit demselben Formatter, angewendet auf einen gespeicherten Zeitpunkt statt auf jetzt.",
        {},
        "Die ersten zehn Zeichen eines gespeicherten UTC-Zeitstempels sind der UTC-Tag, und der ist in den ersten acht Stunden jedes malaysischen Tages gestern. Überall, wo der Code früher einen Zeitstempel abschnitt, um ein Datum zu erhalten, läuft er jetzt über diese Funktion.",
        "Geschäftsdaten haben außerdem eigene Spalten. Ein Bericht hat ein `report_date`, eine Lieferung ein `delivery_date`, und diese stehen neben `created_at`, statt daraus abgeleitet zu werden. Das ist der Unterschied zwischen dem, wann etwas geschah, und dem, wann es erfasst wurde, und ein Betriebsmanagementsystem braucht beides: Ein verspätet eingereichter Bericht ist trotzdem ein Bericht für den Tag, den er beschreibt, und ein rückdatierter Eintrag bleibt rückdatiert.",
      ],
    },
    {
      "heading": "Ein Datum, das existiert",
      "body": [
        "Sobald Daten Strings sind, müssen sie als Kalenderdaten geprüft werden, nicht als Formen. Ein regulärer Ausdruck akzeptiert `2026-02-31`; der Kalender nicht, und `new Date(2026, 1, 31)` wird stillschweigend zum 3. März. Deshalb konstruiert die Prüfung das Datum und vergleicht jeden Teil zurück:",
        {},
        "Der Anzeige-Formatter nutzt dieselbe Regel umgekehrt: Ein String, der kein echtes Datum ist, wird so zurückgegeben, wie er übergeben wurde, und nie in einen anderen Tag umkorrigiert. Ein Datum stillschweigend zu reparieren ist der Weg, auf dem aus einem falschen Datum ein selbstsicheres wird.",
      ],
    },
    {
      "heading": "Die kleinere Überraschung: \"Sept\"",
      "body": [
        "Beim Vereinheitlichen der Daten zeigte sich noch etwas. Neuere ICU-Daten schreiben September für `en-GB` als \"Sept\", und ein Datum, das auf dem Server \"15 Sept 2026\" und auf einem Telefon \"15 Sep 2026\" lautet, ist schlechter als eine feste Schreibweise. Deshalb setzt das Anzeigeformat Tag und Jahr aus `en-GB`-Teilen zusammen und nimmt die Monatsabkürzung aus `en-US`, das weiterhin \"Sep\" schreibt. Es ist eine kosmetische Korrektur, aber das Betriebsteam liest diese Daten auf gedruckten Unterlagen, und Unterlagen, die sich zwischen zwei Rechnern unterscheiden, werfen die Frage auf, was sich sonst noch unterscheidet.",
      ],
    },
    {
      "heading": "Warum das ein Malaysia-Artikel ist",
      "body": [
        "Nichts vom obigen Code ist spezifisch für Malaysia. Spezifisch ist die Form des Fehlers: ein großer, fester Versatz, keine Sommerzeitumstellung, die jemanden daran erinnert, dass Zeitzonen existieren, und ein Betrieb, dessen Tag früh beginnt. Ein Team in einer Zone nahe UTC stolpert vielleicht nie darüber. Ein Team in Kuala Lumpur oder Cyberjaya, das auf Server mit UTC deployt, stolpert am ersten Morgen darüber, an dem ein echter Nutzer vor acht echte Arbeit erledigt.",
        "Derselbe Versatz taucht an anderen Stellen im selben System auf: Arbeitsblätter, die Daten mit dem Tag zuerst schreiben und die der [CSV-Import](/blog/staged-csv-import-for-operational-data) so lesen muss, wie sie geschrieben wurden, und Unterlagen, die ein Kunde in einem bestimmten Format erwartet. Für einen malaysischen Betrieb zu entwickeln heißt vor allem, die lokalen Konventionen ernst zu nehmen und sie an den Rändern aufzulösen, einmal, statt `+8` über den ganzen Code zu verstreuen.",
        "Das System, aus dem dies stammt, ist in der [RPOMS-Fallstudie](/work/rpoms) beschrieben. Die Bestimmung des Geschäftstages hat einen eigenen Test, der der Funktion Zeiten kurz vor und nach Mitternacht UTC übergibt und prüft, welcher Tag zurückkommt.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
