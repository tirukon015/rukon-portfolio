// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "LLM-Analysen per Inhalts-Hash cachen, ohne festzuhalten, wer was hochgeladen hat",
  "description": "Ein gemeinsamer Cache für teure LLM-Analysen, geschlüsselt nach einem Hash des extrahierten Textes. Wie der Schlüssel gewählt wird, was nie gecacht wird und warum die Tabelle keine Nutzerspalte hat.",
  "tags": [
    "LLM",
    "Caching",
    "SHA-256",
    "Supabase",
    "Row Level Security",
    "Datenschutz",
    "Python",
  ],
  "seoTitle": "LLM-Ergebnisse per Inhalts-Hash cachen",
  "sections": [
    {
      "heading": "Das Problem: zweimal für dieselbe Antwort bezahlen",
      "body": [
        "In [ResearchForge](/work/researchforge) kostet die Analyse eines Papers drei strukturierte Modellaufrufe und bei einem vollständigen Paper rund anderthalb Minuten. Lädt eine zweite Person dasselbe Paper hoch, oder dieselbe Person lädt es unter anderem Namen erneut hoch, ist das richtige Verhalten, das erste Ergebnis wiederzuverwenden. Dieser Artikel richtet sich an alle, die einer LLM-Pipeline einen Ergebnis-Cache vorschalten, und handelt vor allem von den zwei Arten, wie das schiefgehen kann: jemandem die Analyse eines Papers zu liefern, das er nicht hochgeladen hat, und den Cache zu einer Aufzeichnung dessen zu machen, wer was gelesen hat.",
      ],
    },
    {
      "heading": "Was zwei Uploads zum selben Paper macht",
      "body": [
        "Nicht der Dateiname. Ein Paper kommt als `attention.pdf`, `Attention Is All You Need.pdf` und `1706.03762v7 (1).pdf` an, während zwei völlig verschiedene Entwürfe beide `paper.pdf` heißen können. Auch nicht die Bytes des PDFs: Eine Datei neu zu speichern, ihre Metadaten zu entfernen oder sie von einem anderen Mirror herunterzuladen ändert die Bytes, während das Paper dasselbe bleibt.",
        "Die Identität ist ein SHA-256 des extrahierten Textes nach einer bewusst kleinen Normalisierung:",
        {
          "caption": "Aus src/services/content_hash.py.",
        },
        "NFKC führt Ligaturen, Zeichen voller Breite und geschützte Leerzeichen auf ihre gewöhnlichen Formen zurück, und genau dort unterscheiden sich zwei Exporte desselben Papers am häufigsten. Leerraum wird zusammengefasst, weil Extraktoren ihn nahezu zufällig erzeugen. Und das ist alles. Es wird nicht in Kleinbuchstaben umgewandelt, keine Interpunktion entfernt und keine Zahlen gestrichen, denn jeder Normalisierungsschritt ist eine Entscheidung, dass zwei verschiedene Dinge gleich sind. Ein verpasster Cache-Treffer kostet eine Analyse. Ein falscher Treffer zeigt jemandem die Analyse eines Papers, das er nicht hochgeladen hat.",
        "Die Kodierung ist auf UTF-8 festgelegt, weil unter Windows entwickelt und auf Linux deployt wurde. SHA-256 statt eines schnelleren nicht-kryptografischen Hashes, weil eine Kollision die Analyse eines Papers für ein anderes ausliefern würde, und ein Dokument einmal zu hashen kostet neben drei Modellaufrufen nichts.",
      ],
    },
    {
      "heading": "Der Schlüssel enthält eine Version, an einer einzigen Stelle deklariert",
      "body": [
        "Der Cache-Schlüssel ist das Paar `(content_hash, analysis_version)`. `ANALYSIS_VERSION` steht neben der Hash-Funktion und wird erhöht, wenn sich Prompts, Schema oder Pipeline so ändern, dass ein altes Ergebnis falsch wäre. Alte Zeilen werden nicht gelöscht; sie passen einfach nicht mehr, sodass eine Erhöhung sofort rückgängig gemacht werden kann. Ein Test stellt sicher, dass die Version an genau einer Stelle deklariert ist, denn ihr Sinn ist, dass eine einzige Änderung alle Einträge auf einmal ausmustert.",
        "Zwei weitere Dinge werden nie zu Schlüsseln. Eine Extraktion mit weniger als 200 normalisierten Zeichen wird analysiert, aber nicht gecacht, weil fast leere Extraktionen verschiedener Dokumente denselben Hash ergäben. Und geschrieben wird nur eine vollständige, gegen das Schema validierte Analyse: Rate Limits, Timeouts, Ausfälle des Anbieters, fehlerhafte Antworten und unlesbare PDFs schreiben nichts. Ein gecachter Fehler würde jedem künftigen Upload dieses Papers ausgeliefert und aus einer schlechten Minute eine dauerhaft falsche Antwort machen.",
      ],
    },
    {
      "heading": "Ein gemeinsamer Cache, der nicht beantworten kann, wer was hochgeladen hat",
      "body": [
        "Der Rest von ResearchForge greift als angemeldeter Nutzer auf PostgreSQL zu, sodass Row Level Security jeden Lese- und Schreibzugriff auf ein Konto beschränkt; wie das richtig gelang, erzählt [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert). Der Cache ist die eine bewusste Ausnahme, und die Begründung verläuft andersherum.",
        "Ein nützlicher Cache ist von Natur aus gemeinsam: Nutzer B profitiert von der Analyse von Nutzer A. Eine Policy pro Nutzer würde das zerstören. Eine Lese-Policy für alle authentifizierten Nutzer wäre schlimmer, denn jedes Konto könnte die Tabelle durchgehen und die Analyse jedes Papers lesen, das irgendjemand hochgeladen hat, einschließlich unveröffentlichter Arbeiten. Deshalb hat `analysis_cache` Row Level Security aktiviert, ganz ohne Policy, kein Browser-Schlüssel kommt an sie heran, und das Backend erreicht sie mit dem Service-Role-Schlüssel, der den Server nie verlässt. Sie ist eine eigene, kleine Klasse, getrennt vom Repository pro Nutzer, sodass die beiden Zugriffsmodelle nicht verwechselt werden können.",
        {
          "items": [
            "Die Tabelle hat keine Nutzerspalte und darf nie eine bekommen. Das Fehlen ist die Garantie: Sie kann \"wer hat das hochgeladen\" nicht beantworten, weil sie es nie erfasst hat.",
            "Die einzigen Operationen sind ein Lookup und ein Schreibvorgang, beide geschlüsselt nach einem Hash, den der Aufrufer nachweislich besitzt. Man kann nur die Analyse eines Papers erhalten, das man bereits hat.",
            "Jeder Nutzer speichert trotzdem seine eigene private Kopie in seiner Bibliothek. Die Wiederverwendung geschieht im Cache; das Eigentum bleibt in der Bibliothek.",
          ],
        },
      ],
    },
    {
      "heading": "Nebenläufigkeit, Fehler und Herkunft",
      "body": [
        "Laden zwei Personen gleichzeitig dasselbe neue Paper hoch, verfehlen beide den Cache und beide analysieren. Statt eine Sperre zu halten, während ein Modell eine Minute lang läuft, hat die Tabelle `UNIQUE (content_hash, analysis_version)`, und der Schreibvorgang verwendet PostgRESTs `Prefer: resolution=ignore-duplicates`, sodass der Verlierer des Wettlaufs ein No-op ist, weder ein Fehler noch eine doppelte Zeile.",
        "Jede Cache-Methode scheitert sanft. Nicht erreichbar, falsch konfiguriert oder mit einer unlesbaren Zeile: All das wird zu einem Fehltreffer, und das Paper wird normal analysiert. Ein kaputter Cache soll Uploads langsamer machen, nie kaputt.",
        "Ein wiederverwendetes Ergebnis behält die Herkunft des Laufs, der es erzeugt hat: Anbieter, Modell, ob der Fallback ausgelöst wurde, und die ursprüngliche Verarbeitungszeit. Ein Flag `cache_hit` unterscheidet Wiederverwendung von einem frischen Lauf. Die Zeit des Cache-Treffers als Verarbeitungszeit anzugeben, würde falsch darstellen, was die Arbeit kostet, und das aktuell konfigurierte Modell zu nennen, würde falsch darstellen, wer sie geschrieben hat. Warum Herkunft überhaupt zählt, behandelt [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "Wie der Cache auf dem deployten System verifiziert wurde",
      "body": [
        "Ein kurzes Testdokument wurde dreimal gegen die Produktion hochgeladen: von Nutzer A, erneut von Nutzer A, dann von Nutzer B. Eine schnelle Antwort allein beweist nicht, dass kein Modell aufgerufen wurde, deshalb wurden vier Signale geprüft.",
        {
          "head": [
            "Request",
            "Latenz",
            "cache_hit",
            "Modell aufgerufen",
          ],
          "rows": [
            [
              "Erster Upload, Nutzer A",
              "32.4 s",
              "false",
              "Ja, drei strukturierte Aufrufe",
            ],
            [
              "Dasselbe Dokument, Nutzer A",
              "3.2 s",
              "true",
              "Nein",
            ],
            [
              "Dasselbe Dokument, Nutzer B",
              "2.7 s",
              "true",
              "Nein",
            ],
          ],
          "caption": "Kontrollierter Cache-Test auf dem Live-Deployment.",
        },
        "Neben Flag und Latenz blieb die gespeicherte Verarbeitungszeit bei beiden Treffern bei den ursprünglichen 29,823 ms, was ein bloß schneller frischer Lauf nicht vortäuschen könnte, und der Trefferzähler der Zeile stieg. Es gab weiterhin genau eine Cache-Zeile, jeder Nutzer hatte seinen eigenen Bibliothekseintrag, Nutzer B konnte das Paper von Nutzer A nicht per ID öffnen, und nichts, was Nutzer A identifiziert, erschien in der Antwort an Nutzer B.",
        "Nirgendwo im Projekt wird eine Kostenersparnis behauptet; der Trefferzähler zählt Wiederverwendungen, und nichts wird daraus abgeleitet. Der Cache hat ein echtes Problem verursacht, bei der Evaluation statt im Betrieb: Weil er nach Inhalt statt nach Konfiguration geschlüsselt ist, lieferte er zweimal ein gespeichertes Ergebnis, wo ein frischer Lauf gemessen werden sollte. Der Cache verhielt sich wie vorgesehen; die Messung musste korrigiert werden, indem die betreffenden Zeilen zuvor gelöscht wurden.",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
