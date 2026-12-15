// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Einen Lebenslauf-Download in Next.js hinter einer serverseitig signierten Freigabe sichern",
  "description": "Ein öffentliches Portfolio, ein Lebenslauf mit Telefonnummer und ein öffentliches Repository. Wie diese Website drei Kontaktfelder und ein PDF erst nach einem Formular freigibt.",
  "tags": [
    "Next.js",
    "Sicherheit",
    "Route Handlers",
    "HMAC",
    "Datenschutz",
  ],
  "sections": [
    {
      "heading": "Das Problem ist kleiner, als es aussieht, und das ist wichtig",
      "body": [
        "Die Lebenslauf-Seite dieser Website rendert den gesamten Lebenslauf als HTML: Zusammenfassung, Berufserfahrung, Ausbildung, Weiterbildungen. Alles davon ist öffentlich und indexierbar. Drei Felder sind es nicht: die E-Mail-Adresse, die Telefonnummer und die Postanschrift. Diese und das PDF, das sie enthält, werden erst freigegeben, nachdem ein Besucher einen Namen und eine E-Mail-Adresse angegeben hat.",
        "Es lohnt sich, genau zu sein, was das bewirkt. Die E-Mail-Adresse ist bereits im Footer und im Kontaktbereich veröffentlicht, mit Absicht. Sie auf der Lebenslauf-Seite zu sperren, macht sie also nicht vertraulich; es sorgt nur dafür, dass sich die drei Felder auf dieser einen Seite einheitlich verhalten. Telefonnummer und Anschrift erscheinen nirgendwo sonst, diese beiden sind also tatsächlich geschützt. Und ein Name plus eine E-Mail-Adresse ist keine Identität. Das Formular ist ein Zugriffsprotokoll, und nichts im System gibt vor, es sei eine Verifikation.",
        "Diese Ehrlichkeit über den Umfang hat das Design klein gehalten. Es gibt kein Kontensystem, keine Datenbank und keinen Versuch, etwas zu leisten, was der Mechanismus nicht leisten kann.",
      ],
    },
    {
      "heading": "Das Dokument ist keine statische Datei",
      "body": [
        "Der erste Fehler, den man vermeiden sollte, ist, das PDF unter `public/` abzulegen, wo es eine URL hat, ob nun etwas darauf verlinkt oder nicht. Der zweite, den ich gemacht und dann korrigiert habe, ist, es überhaupt irgendwo in einem öffentlichen Repository abzulegen: Ein committetes PDF ist ein veröffentlichtes PDF, egal in welchem Verzeichnis es liegt.",
        "Das PDF liegt daher in privatem Speicher und wird serverseitig über eine URL geholt, die aus einer Umgebungsvariable gelesen und nie an einen Browser geschickt wird. Eine lokale Entwicklungskopie liegt in einem von Git ignorierten Ordner. Die Route, die es ausliefert, prüft, dass die Bytes mit `%PDF-` beginnen, denn eine falsch konfigurierte Speicher-URL liefert gern eine HTML-Fehlerseite mit Status 200 zurück, die sonst als beschädigtes Dokument an den Browser ginge.",
        {
          "steps": [
            "Formular: Name + E-Mail",
            "POST an /api/cv/request-access",
            "Signiertes Cookie ausgestellt",
            "GET /api/cv/contact",
            "GET /api/cv/document",
          ],
          "caption": "Ein Absenden gibt die drei Felder frei und schaltet den Download frei. Beide GET-Routen prüfen dasselbe Cookie; keine verlässt sich darauf, was die Seite selbst über die Freigabe annimmt.",
        },
      ],
    },
    {
      "heading": "Eine Freigabe, die der Server prüfen und der Browser nicht fälschen kann",
      "body": [
        "Die Freigabe ist ein Cookie der Form `<expiry-epoch-seconds>.<signature>`, wobei die Signatur ein HMAC-SHA256 des Ablaufzeitpunkts mit einem Server-Secret ist. Die Prüfung: am letzten Punkt trennen, die Signatur neu berechnen, mit `timingSafeEqual` vergleichen und dann prüfen, ob der Ablaufzeitpunkt in der Zukunft liegt. Zwölf Stunden, `httpOnly`, `sameSite=lax`, `secure` in Produktion.",
        {
          "caption": "timingSafeEqual wirft bei unterschiedlicher Länge eine Exception, daher wird zuerst die Länge verglichen.",
        },
        "Die Seite liest dieses Cookie nie; sie kann es nicht, es ist `httpOnly`. Wenn ein wiederkehrender Besucher die Lebenslauf-Seite lädt, fragt der Client die Kontakt-Route, ob die Freigabe noch gilt, und zwar nur dann, wenn ein Hinweis in `sessionStorage` besagt, dass dieser Tab zuvor freigegeben wurde. So entfällt ein garantiertes 401 bei jedem ersten Besuch.",
      ],
    },
    {
      "heading": "In jede Richtung sicher scheitern",
      "body": [
        {
          "items": [
            "In Produktion ist das Signatur-Secret Pflicht. Ohne es antwortet die Anforderungs-Route mit 503, statt eine Freigabe auszustellen, die sie nie prüfen könnte. In der Entwicklung wird pro Prozess ein zufälliges Secret erzeugt, sodass lokales Arbeiten keine Einrichtung braucht und das Secret mit dem Prozess verschwindet.",
            "Die Telefonnummer wird aus einer Umgebungsvariable gelesen und hat im Quellcode keinen Fallback: Dieses Repository ist öffentlich, ein im Code hinterlegter Standardwert wäre also eine veröffentlichte Nummer. Fehlt die Variable, lässt die Seite die Telefonzeile weg. E-Mail-Adresse und Stadt fallen auf die Werte zurück, die die Website ohnehin an anderer Stelle veröffentlicht.",
            "Jede Antwort der gesicherten Routen trägt `Cache-Control: no-store, private` und `X-Robots-Tag: noindex, nofollow`. Ein gemeinsamer Cache darf kein Dokument vorhalten, das nur für einen Besucher freigegeben wurde, und die Dokument-Route darf nicht in einem Index landen.",
            "Der gesperrte Zustand auf der Seite rendert Platzhalter-Geometrie, keinen verschwommenen Wert. Im Markup gibt es nichts zu entschärfen, weil die Werte überhaupt nicht an den Browser gesendet wurden.",
          ],
        },
      ],
    },
    {
      "heading": "Eine Schnittstelle, zunächst mit einem Mock dahinter",
      "body": [
        "Festzuhalten, wer angefragt hat, ist der Zweck des Features; die Anforderungs-Route ruft daher einen `CVAccessService` mit einer Methode auf, `requestCVAccess`. Die erste Implementierung war ein In-Memory-Mock, der den Eintrag in die Serverkonsole loggte und für die Lebensdauer des Prozesses behielt. Auf einer Serverless-Plattform ist das nicht dauerhaft: Instanzen kommen und gehen, und mit ihnen der Eintrag. Er existierte, damit der Ablauf Ende-zu-Ende echt war und die Schnittstelle genutzt wurde, nicht damit man sich auf das Log verlassen konnte.",
        "Im Dezember 2026 wurde der Mock durch eine PostgreSQL-Implementierung hinter derselben Schnittstelle ersetzt, und kein Aufrufer änderte sich. Gleichzeitig zog das PDF um: Es war eine Datei im Repository gewesen, was in einem öffentlichen Repository eine veröffentlichte Datei ist, egal wie das Verzeichnis heißt, und ist jetzt eine Zeile in einer privaten Tabelle, die nur die Dokument-Route liest. Der Eintragstyp lässt IP-Adresse, User-Agent und jeden Fingerprint bewusst weg. Es wird nichts erfasst, was das Zugriffsprotokoll nicht braucht.",
      ],
    },
    {
      "heading": "Was das nicht ist",
      "body": [
        "Es ist keine Authentifizierung und keine Vertraulichkeit für die E-Mail-Adresse. Es ist ein Weg, eine Telefonnummer und eine Wohnanschrift von einer öffentlichen Seite und aus einem öffentlichen Repository fernzuhalten und trotzdem jedem, der fragt und einen Namen hinterlässt, einen vollständigen Lebenslauf zu geben. Das ist eine bescheidene Garantie, und sie ist ehrlich, und ich halte das inzwischen für die richtige Art von Garantie für eine persönliche Website.",
        "Die vollständige Lebenslauf-Seite finden Sie unter [/cv](/cv). Das Freigabemodul umfasst weniger als hundert Zeilen TypeScript ohne Abhängigkeiten außer Nodes `crypto`.",
      ],
    },
  ],
  "related": [
    {
      "label": "Die Lebenslauf-Seite",
    },
  ],
};
