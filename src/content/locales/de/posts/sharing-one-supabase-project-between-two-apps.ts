// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Supabase-Projekt sicher zwischen zwei Apps teilen",
  "description": "Eine zweite App in einem bestehenden Supabase-Projekt: Tabellen mit Präfix, RLS ohne Policies, entzogene Grants, Zugriff nur über den Server und eine Admin-Prüfung.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Row Level Security",
    "Sicherheit",
    "Next.js",
    "Architektur",
  ],
  "seoTitle": "Zwei Apps, ein Supabase-Projekt: Präfix und RLS",
  "sections": [
    {
      "heading": "Das Problem: ein kostenloses Projekt, zwei Anwendungen",
      "body": [
        "Eine kleine App rechtfertigt oft kein eigenes Supabase-Projekt. [rukon-link](/work/rukon-link), meine QR-Linkseite, liegt im selben Supabase-Projekt wie [DriveKeep](/work/drivekeep). Teilen ist in Ordnung, ändert aber zwei Annahmen, die man normalerweise treffen kann: dass jede Tabelle im Schema Ihnen gehört und dass jeder Benutzer im Auth-System einer Ihrer Benutzer ist. Dieser Artikel zeigt, wie rukon-link mit beidem umgeht, für alle, die einem bestehenden Supabase-Projekt eine zweite App hinzufügen.",
      ],
    },
    {
      "heading": "Allem, was der App gehört, ein Präfix geben",
      "body": [
        "Jede Tabelle und Funktion, die rukon-link anlegt, beginnt mit `link_`: `link_analytics_events`, `link_contact_requests`, `link_settings`, `link_daily_stats`, `link_dashboard()` und `link_purge()`. Indizes und geplanter Job haben dasselbe Präfix. Der erste Kommentar der Migration erklärt, warum, sodass der Grund mit dem Schema mitwandert.",
        "Ein Präfix ist keine Sicherheit. Es ist lesbare Zugehörigkeit: Wer die Tabellenliste durchsieht, erkennt, zu welcher App eine Tabelle gehört, eine Bereinigung lässt sich zuverlässig auf eine App beschränken, und zwei Apps können nicht beide eine Tabelle namens `settings` anlegen. Jede Anweisung der Migration ist außerdem wiederholt ausführbar geschrieben (`if not exists`, `on conflict do nothing`), was umso wichtiger ist, wenn die Datenbank auch Daten von jemand anderem enthält.",
      ],
    },
    {
      "heading": "Standardmäßig verweigern: RLS an, keine Policies, Grants entzogen",
      "body": [
        "rukon-link hat keine Endnutzerkonten. Besucher müssen diese Tabellen nie lesen, und die einzigen Schreibvorgänge sind Seitenereignisse und Kontaktanfragen, die der Server zuerst validiert. Browser bekommen also überhaupt keinen Zugriff:",
        {
          "caption": "Der Abschnitt der rukon-link-Migration, der alles sperrt.",
        },
        "Aktivierte Row Level Security ohne Policies bedeutet, dass die browserseitigen Rollen keine Zeilen sehen und keine schreiben können. Zusätzlich die Tabellenrechte zu entziehen ist doppelte Absicherung: Würde später jemand versehentlich eine zu großzügige Policy hinzufügen, fehlte der Rolle trotzdem das Recht. Funktionen sind in PostgreSQL standardmäßig für `public` ausführbar, daher werden sie ausdrücklich entzogen und nur der Service-Rolle gewährt.",
        "Der Next.js-Server ist der einzige Client. Er verwendet den Service-Role-Key, der Row Level Security umgeht, nur in Servercode und nur nach Validierung der Anfrage (bei öffentlichen Schreibvorgängen) oder Bestätigung des Admins (bei Lesevorgängen). Der Key liegt in einer reinen Server-Umgebungsvariable, und das Modul, das ihn nutzt, importiert `server-only`.",
      ],
    },
    {
      "heading": "Warum ein Server-Key hier richtig ist und anderswo falsch war",
      "body": [
        "Das ist das Gegenteil dessen, was ich in ResearchForge gemacht habe, wo das Backend die Datenbank als angemeldeter Benutzer anspricht, damit Row Level Security jede Abfrage filtert, und wo die Verbindung mit einem privilegierten Key der Fehler war, beschrieben in [Jede Policy war korrekt, und jede Policy war wirkungslos](/blog/every-policy-was-correct-and-every-policy-was-inert). Der Unterschied ist, wem die Daten gehören. ResearchForge speichert die private Bibliothek jedes Benutzers, also sind Policies pro Benutzer die Garantie. rukon-link hat überhaupt keine Zeilen, die Benutzern gehören: Jede Zeile sind Daten des Website-Betreibers, die der Server im Auftrag von Besuchern schreibt. Alles für Browser zu verweigern plus ein validierter Serverpfad ist das zutreffende Modell dafür.",
        "Das Risiko verschiebt sich entsprechend. Mit einem Server-Key fängt die Datenbank einen Fehler in einem Route-Handler nicht ab. Deshalb validiert jede öffentliche Route jedes Feld, und die Tabellen wiederholen die wichtigen Grenzen als CHECK-Constraints.",
      ],
    },
    {
      "heading": "Auch die Liste der Auth-Benutzer ist geteilt",
      "body": [
        "Supabase Auth gehört zum Projekt, nicht zu einer App. In einem geteilten Projekt beweist \"der Benutzer ist angemeldet\" nur, dass er ein Konto in diesem Projekt hat, das für jede App angelegt worden sein könnte, die das Projekt nutzt. Daher behandelt rukon-link eine Session nie als Autorisierung. Admin-Zugriff verlangt, dass die E-Mail des angemeldeten Benutzers genau einer konfigurierten `ADMIN_EMAIL` entspricht und bestätigt ist, und jede Admin-Seite, Server Action und API-Route prüft das, wobei das Token bei Supabase verifiziert wird, statt dem Cookie zu vertrauen. Das Admin-Konto wurde von Hand im Supabase-Dashboard angelegt; rukon-link hat überhaupt kein Registrierungsformular.",
        "Aus dem Teilen folgen zwei kleinere Dinge. Die Tabellen beider Apps sind für jeden sichtbar, der Dashboard-Zugriff auf das Projekt hat, die Grenze zwischen den Apps ist also organisatorisch, keine Sicherheitsgrenze. Und eine Migration für eine App läuft gegen eine Datenbank, von der die andere App abhängt, ein weiterer Grund, jede Migration additiv und mit Präfix zu halten.",
        "Für eine persönliche Linkseite hat sich dieser Kompromiss gelohnt. Für zwei Apps mit unterschiedlichen Eigentümern oder unterschiedlicher Sensibilität wären getrennte Projekte die richtige Wahl. Die Projektdetails stehen auf der [Projektseite von rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
