// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum Systemwartung nach dem Deployment wichtig ist",
  "description": "Ein Betriebsmanagementsystem auszuliefern ist der Anfang der Arbeit, nicht das Ende. Was laufende Wartung tatsächlich umfasst.",
  "tags": [
    "Softwareentwicklung",
    "Wartung",
  ],
  "sections": [
    {
      "heading": "Was ist Systemwartung nach dem Deployment?",
      "body": [
        "Systemwartung ist alles, was ein laufendes, genutztes System nach seinem ersten Deployment korrekt und nützlich hält: beheben, was kaputtgeht, an neue Anforderungen anpassen, die Daten schützen und dokumentieren, was sich geändert hat.",
      ],
    },
    {
      "heading": "Warum ist Systemwartung nach dem Deployment wichtig?",
      "body": [
        "Ein betriebliches System ist nie fertig. Das Geschäft, das es unterstützt, verändert sich ständig (neue Produktvarianten, neue Regeln, neue Randfälle), und die Software muss Schritt halten, sonst beginnt sie den Betrieb Geld zu kosten, statt ihm zu helfen.",
      ],
    },
    {
      "heading": "Wie das in RPOMS funktioniert",
      "body": [
        "RPOMS hat nach seinem ersten Release mehrere Änderungsrunden durchlaufen: neue Module, ein neu geschriebener Anmeldeablauf, Dokumentation, die es vorher nicht gab, Sicherheitshinweise, die ehrlich festgehalten statt still behoben und vergessen wurden. Das ist normal für Software, die tatsächlich täglich im Einsatz ist.",
        "Bis zum 27. November 2026 enthielt der Production-Branch 779 Commits, mit Releases allein am 4., 6., 7., 21., 23. und 27. November. Jedes Release hält fest, was es enthält, wie es verifiziert wurde und auf welches Deployment zurückgerollt werden kann.",
      ],
    },
    {
      "heading": "Woraus besteht Wartung tatsächlich?",
      "body": [
        "Wartung besteht aus Audits und deren Behebung, Incident Response, der Absicherung der Umgebungen, dem Nachweis, dass Backups sich wiederherstellen lassen, und dem Ausbau der Testsuite. Bei RPOMS bedeutete sie genau diese fünf Arten von Arbeit, von denen keine darin besteht, ein Feature hinzuzufügen.",
        {
          "items": [
            "Audits und Behebung. Zwei Read-only-Audits der Codebasis, von denen das erste 44 Befunde festhielt, sechs davon mit P0 eingestuft. Der Ablauf steht in [Ein Code-Audit mit 44 Befunden abarbeiten](/blog/remediating-a-code-audit-with-p0-findings).",
            "Incident Response. Etwa sechs Minuten lang zeigte das Admin-Panel eine Fehlerseite. Die Ursache war ein erschöpfter Connection-Pool, nicht der Code, und sie wurde als Incident dokumentiert: [Als dem Supabase Session Pooler die Verbindungen ausgingen](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
            "Sicherheit der Umgebungen. Jedes Preview-Deployment war mit der Produktionsdatenbank konfiguriert. Eine Schutzprüfung sorgt jetzt dafür, dass ein Preview sie verweigert, und seit Oktober 2026 läuft Staging auf einer eigenen Datenbank. Siehe [Vercel-Preview-Deployments von der Produktionsdatenbank fernhalten](/blog/stop-vercel-preview-deployments-using-production-database).",
            "Backups, die wiederhergestellt wurden, nicht nur erstellt. Im November 2026 wurde ein vollständiger Produktions-Dump in eine isolierte Kopie wiederhergestellt und verifiziert.",
            "Tests, die mit dem System wachsen: 958 in der Baseline vom September 2026, 3.666 bestandene in der CI bis zum 30. November 2026.",
          ],
        },
      ],
    },
    {
      "heading": "Was sollte ein Release-Protokoll enthalten?",
      "body": [
        "Jedes RPOMS-Release hält fest, was es enthält, wie es verifiziert wurde und auf welches Deployment zurückgerollt werden kann. Das September-Release folgte einem schriftlichen Plan, der die additiven Schema-Schritte eines ersten Kaltstarts, die Release-Reihenfolge und den Rollback auflistete. Die Übergabe vom 20. Oktober listete die fünf reinen Schema-Migrationen, die die Produktion brauchte, in Reihenfolge auf, jede mit einem Rollback-Block.",
        "Ein Release muss außerdem nachweisen, dass es nichts gelöscht hat. Eine Datenerhaltungsprüfung vergleicht die Zeilenanzahl jeder Tabelle vorher und nachher, beschrieben in [Nachweisen, dass ein Release nichts gelöscht hat](/blog/data-preservation-check-before-production-release).",
      ],
    },
    {
      "heading": "Warum eine Liste bekannter Einschränkungen führen?",
      "body": [
        "Weil man sie sonst während eines Incidents neu entdeckt. Die RPOMS-Fallstudie listet ihre offenen Einschränkungen öffentlich auf, zum Beispiel, dass die Login-Drosselung pro Serverinstanz gilt und dass einige programmweite Baselines noch Konstanten im Code sind. Eine aufgeschriebene Einschränkung lässt sich einplanen. Eine, an die sich nur jemand erinnert, geht verloren, wenn diese Person gerade beschäftigt ist.",
      ],
    },
    {
      "heading": "Wie sollte ein Team Wartung einplanen?",
      "body": [
        "Führen Sie ein echtes Changelog. Zu wissen, was sich geändert hat und warum, ist ebenso wichtig wie die Änderung selbst.",
        "Betrachten Sie eine dokumentierte Lücke oder ein bekanntes Problem als wertvoller als einen stillschweigend eingespielten Patch. Stille Korrekturen verlieren die Lektion.",
        "Planen Sie von Anfang an Zeit für Wartung ein. Sie ist kein Zeichen dafür, dass etwas schiefgelaufen ist.",
      ],
    },
    {
      "heading": "Fazit",
      "body": [
        "Ein System, das ein Jahr nach dem Launch noch gewartet wird, ist kein System mit Problemen. Es ist ein System, das noch genutzt wird.",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie RPOMS",
    },
  ],
};
