// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Hochgeladene Fotos in Postgres bytea speichern, nur für Admins ausgeliefert",
  "description": "Warum RPOMS AI Prüffotos in einer PostgreSQL-bytea-Spalte statt in einem Bucket speichert, wie nur eine admin-geschützte Route sie ausliefert und wann das keine gute Idee mehr ist.",
  "tags": [
    "PostgreSQL",
    "bytea",
    "Supabase",
    "Next.js",
    "Dateispeicherung",
    "Sicherheit",
  ],
  "seoTitle": "Bilder in Postgres bytea speichern: wann es funktioniert",
  "sections": [
    {
      "heading": "Der übliche Rat und warum ich ihm hier nicht gefolgt bin",
      "body": [
        "Dieser Artikel richtet sich an alle, die entscheiden, wo eine kleine Web-App von Nutzern hochgeladene Bilder ablegen soll. Der Standardrat lautet Object Storage: Dateien in einen Bucket legen und einen Schlüssel in der Datenbank speichern. Für [RPOMS AI](/work/rpoms-ai), ein Werkzeug zur Router-Prüfung, bei dem jeder ein Foto hochladen kann und nur Administratoren es jemals sehen dürfen, habe ich die Fotos stattdessen in PostgreSQL abgelegt.",
        "Die erste Version hatte durchaus eine Storage-Grenze im S3-Vokabular, mit einem S3-kompatiblen Anbieter und einem In-Memory-Anbieter. Der Neubau am 20. September 2026 entfernte beide. Zwei Gründe gaben den Ausschlag. Erstens sind die Fotos ihrem Wesen nach privat. Ein Bucket ist nur eine falsch konfigurierte Policy davon entfernt, öffentlich zu sein, und der ganze Sinn dieser Daten ist, dass niemand außer einem Administrator sie sieht. Zweitens gehört jedes Foto zu genau einer Prüfzeile, und beides in einer Datenbank zu halten bedeutet eine Transaktion, ein Backup und ein einheitliches Zugriffskonzept.",
      ],
    },
    {
      "heading": "Die Tabelle",
      "body": [
        {
          "caption": "Aus db/migrations/003_surface_checker.sql.",
        },
        "Die Constraints sind die Datenbank, die Unsinn ablehnt, egal was die Anwendung tut: nur zwei Content-Types, eine Obergrenze von 6 MB und positive Abmessungen. Jede Prüfzeile referenziert ihr Foto mit `ON DELETE SET NULL`. Ein Foto kann daher aus Aufbewahrungsgründen gelöscht werden, ohne den Prüfdatensatz, sein Urteil oder seinen vollständigen Reasoning-Trace zu verlieren.",
        "In `data` landet nie die hochgeladene Datei. Es ist ein auf dem Server aus dekodierten Pixeln neu kodiertes JPEG, höchstens 1600 px an der langen Kante und mit Qualität 85, sodass es weder EXIF noch GPS enthält und eine begrenzte Größe hat. Die Details stehen in [Einen öffentlichen Foto-Upload härten](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding). Ob ein Foto überhaupt behalten wird, ist eine Admin-Einstellung, standardmäßig eingeschaltet.",
      ],
    },
    {
      "heading": "Die Auslieferung: eine geschützte Route, keine öffentliche URL",
      "body": [
        "Es gibt keine URL, die ein Foto ohne Berechtigungsprüfung ausliefert. Jeder Lesezugriff läuft durch einen einzigen Route-Handler:",
        {
          "caption": "Aus src/app/api/admin/photos/[id]/route.ts.",
        },
        "Jeder Header hat eine Aufgabe. `private` verhindert, dass geteilte Caches und CDNs eine Kopie speichern. `nosniff` verhindert, dass ein Browser die Bytes als etwas anderes als den deklarierten Bildtyp interpretiert. `default-src 'none'` bedeutet, dass selbst eine gespeicherte Datei, die irgendwie als Dokument geöffnet würde, nichts laden und nichts ausführen könnte. Die ID wird vor jedem Datenbankaufruf gegen ihr exaktes Format geprüft.",
        "Ein nicht authentifizierter Request oder einer ohne Admin-Rechte bekommt 404, nicht 401 oder 403. Die Admin-API gibt nicht preis, dass sie existiert. Ein Architekturtest prüft, dass jeder Admin-Route-Handler mit diesem Guard beginnt.",
      ],
    },
    {
      "heading": "Die Seitentür bei Supabase schließen",
      "body": [
        "Die Datenbank ist Postgres auf Supabase, das Tabellen zusätzlich über seine Data API mit den öffentlichen Keys des Projekts bereitstellt. Die Anwendung verbindet sich direkt als Tabelleneigentümer und nutzt diese API nie, die API ist also reines Risiko. Row Level Security ist auf jeder Tabelle aktiviert, ganz ohne Policies. Anonyme und authentifizierte API-Rollen können dann nichts lesen, während die Eigentümerverbindung unberührt bleibt. Das ist eines der Muster, die in [Zwei Arten, Supabase Row Level Security zu nutzen](/blog/two-ways-to-use-supabase-row-level-security) verglichen werden, und der Fehlerfall auf der anderen Seite steht in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert).",
      ],
    },
    {
      "heading": "Wann das keine gute Idee mehr ist",
      "body": [
        "Die Projektdokumentation schätzt jedes gespeicherte Foto auf etwa 150 bis 400 KB. Eine Supabase-Datenbank im Free-Tier hat 500 MB, das reicht also für etwa 1,500 bis 3,000 behaltene Fotos, abzüglich dessen, was der Rest des Schemas belegt, bevor eine Bereinigung oder ein Tarifwechsel nötig wird. Diese Obergrenze ist für ein internes Werkzeug in einer Testphase in Ordnung. Für einen Dienst mit hohem Volumen wäre sie es nicht.",
        "Es kommen weitere Kosten hinzu. Jeder Fotozugriff läuft durch einen Funktionsaufruf statt über ein CDN. Backups wachsen mit der Anzahl der Fotos. Große `bytea`-Werte machen außerdem ein unbedachtes `SELECT *` auf die Fototabelle teuer, ein weiterer Grund, Bildbytes hinter einem einzigen Lesepfad zu halten. Sollte RPOMS AI jemals echtes Linienvolumen verarbeiten, wäre der Umzug in einen privaten Bucket mit signierten, kurzlebigen URLs der natürliche nächste Schritt. So weit ist es nicht: In der Produktion ist kein Modell aktiv, und das Werkzeug wurde nicht mit echten Fotos von der Linie genutzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
