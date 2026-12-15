// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Die Produktion fiel aus, und nichts hatte sich geändert: eine pausierte Free-Tier-Datenbank",
  "description": "Die Admin-Anmeldung lieferte 503, nichts wurde gespeichert, ohne Deploy oder Konfigurationsänderung. Eine Anfrage ohne Zugangsdaten unterscheidet Datenbankausfall von falschen Zugangsdaten.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Vorfall",
    "Vercel",
    "Runbook",
    "Debugging",
  ],
  "seoTitle": "Supabase Free Tier pausiert: den Ausfall diagnostizieren",
  "sections": [
    {
      "heading": "Das Symptom: \"Ich komme nicht in den Admin-Bereich\"",
      "body": [
        "Diese kurze Notiz richtet sich an alle, die eine kleine App auf einem gehosteten Postgres im Free Tier betreiben und erleben, dass sie ohne Änderung auf ihrer Seite ausfällt. Am 20. September 2026 begann die Produktion von [RPOMS AI](/work/rpoms-ai), die Admin-Anmeldung mit 503 zu beantworten, \"Sign-in is temporarily unavailable\". Gleichzeitig kam jede öffentliche Fotoprüfung mit `saved: false` und ohne ID zurück.",
        "Das Unangenehme war, dass \"Ich komme nicht in den Admin-Bereich\" zwei sehr unterschiedliche Ursachen hat, die im Anmeldeformular gleich aussehen: falsche Zugangsdaten oder eine Datenbank, die nicht erreichbar ist. Das eine behebt man, indem man sorgfältiger tippt. Das andere lässt sich aus der Anwendung heraus überhaupt nicht beheben.",
      ],
    },
    {
      "heading": "Nichts hatte sich geändert",
      "body": [
        "Die Belege schlossen das Deployment aus. Schreibzugriffe waren um 16:27 noch gelungen. Um 17:55 war die Datenbank nicht erreichbar. Kein Deployment dazwischen hatte Datenbankcode berührt, und jede Umgebungsvariable in Vercel war vorhanden und unverändert. Wenn Code und Konfiguration konstant sind und sich das Verhalten ändert, liegt die Ursache außerhalb davon.",
        "Die wahrscheinlichste Ursache, damals auch so festgehalten, war das Datenbankprojekt selbst. Ein Supabase-Projekt im Free Tier wird nach einer Phase der Inaktivität pausiert und muss von Hand im Dashboard fortgesetzt werden. Zwei Tage später, am 22. September, wurde verifiziert, dass die Produktionsdatenbank wieder erreichbar war und wieder schrieb.",
      ],
    },
    {
      "heading": "Warum die Website degradierte, statt umzufallen",
      "body": [
        "Die Anwendung war so gebaut, dass sie auch ohne ihre Datenbank weiterläuft, und genau das machte den Ausfall leicht fehlzudeuten. Jeder Datenbankaufruf läuft über eine Funktion, die ausstehende Migrationen einmal ausführt und dann einen Client zurückgibt. Ist die Datenbank nicht erreichbar, wirft diese Funktion einen spezifischen `DatabaseUnavailableError` statt eines rohen Treiberfehlers.",
        "Die Anmelde-Route fängt diesen Fehler ab und gibt 503 mit einer neutralen Meldung zurück. Die öffentliche Prüfung fängt ihn anders ab. Schlägt die Rate-Limit-Zählung fehl, läuft die Prüfung trotzdem: Fotos werden weiterhin auf Qualität geprüft und analysiert, aber nichts wird gespeichert, und die Antwort lautet `saved: false`. Die Nutzer bekamen weiterhin Antworten, was gut für sie ist. Es verbarg den Ausfall aber auch vor allen, die sich nicht gerade anmelden wollten.",
      ],
    },
    {
      "heading": "Eine Anfrage, die beide Fälle unterscheidet",
      "body": [
        "Das Runbook enthält jetzt eine einzige Anfrage, die keine echten Zugangsdaten braucht. Senden Sie eine Anmeldung mit einem Konto, das nicht existiert:",
        {},
        {
          "head": [
            "Antwort",
            "Bedeutung",
          ],
          "rows": [
            [
              "401, \"Invalid username or password.\"",
              "Die Datenbank hat geantwortet. Sie hat den Nutzer gesucht und nichts gefunden. Das Problem sind die Zugangsdaten.",
            ],
            [
              "503, \"Sign-in is temporarily unavailable.\"",
              "Die Datenbank war nicht erreichbar. Keine Zugangsdaten werden funktionieren.",
            ],
          ],
        },
        "Das funktioniert, weil eine fehlgeschlagene Suche eine funktionierende Datenbank voraussetzt. Derselbe Origin-Header wird mitgeschickt, weil die API Cross-Origin-Schreibzugriffe ablehnt.",
        "Liegt es an der Datenbank, ist die Reihenfolge der Prüfungen im Runbook: zuerst das Supabase-Dashboard auf ein pausiertes Projekt, die häufigste Ursache; dann, ob ein Nutzungs- oder Verbindungslimit erreicht ist; dann, ob `DATABASE_URL` in der Produktionsumgebung noch existiert, denn ihr Entfernen erzeugt denselben 503. Der Hinweis im Runbook ist unverblümt und richtig: Nichts in der Anwendung kann das beheben, es wird in Supabase gelöst.",
      ],
    },
    {
      "heading": "Wissen, welche Datenbank man gerade vor sich hat",
      "body": [
        "Eine verwandte Änderung beschleunigte die Untersuchung. Beim Start protokolliert die App jetzt die Identität der Datenbank, also Host und gehostete Projektreferenz, aus dem Connection-String ohne die Zugangsdaten geparst, und zeigt dasselbe im Admin-Dashboard an. RPOMS AI steht neben einem separaten System mit eigener Datenbank. Anhand einer Logzeile bestätigen zu können, mit welchem Projekt die App tatsächlich verbunden ist, beseitigt eine ganze Klasse von \"Schaue ich überhaupt auf das Richtige?\"-Verwirrung. Ein Verbindungsfehler anderer Art wird im [Postmortem zum Session Pooler](/blog/supabase-session-pooler-emaxconnsession-postmortem) behandelt.",
        "Free Tiers sind eine vernünftige Wahl für ein Werkzeug in der Testphase. RPOMS AI hat in Produktion kein aktives Modell und wurde nicht mit echten Fotos von der Linie eingesetzt. Aber ein Free-Tier-Projekt, das sich selbst pausiert, braucht entweder regelmäßigen Traffic, ein geplantes Keep-alive oder einen Runbook-Eintrag wie diesen, damit die nächste Person nicht eine Stunde mit dem Anwendungscode verbringt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
