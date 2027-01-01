// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Datenbank in einem Tarif ohne Backups sichern, plus ein einseitiger Staging-Refresh",
  "description": "Ablauf und Skripte für eine Supabase-Produktionsdatenbank im Free-Tarif: ein reiner Lese-Export als JSON, ein Restore nur auf Staging und ein anonymisierender Refresh.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Backups",
    "Disaster Recovery",
    "Staging",
    "Node.js",
  ],
  "seoTitle": "Supabase im Free-Tarif sichern",
  "sections": [
    {
      "heading": "Die einzige Kopie war die Live-Datenbank",
      "body": [
        "Am 24. September 2026 begann das Backup-Dokument für RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Router-Aufbereitung gebaut habe, mit einem unbequemen Status: Es existierte kein Backup der Produktionsdatenbank. Das Supabase-Projekt lief im Free-Tarif, der keine Projekt-Backups enthält, nichts im Repository hatte je eines erstellt, und die einzige Kopie der Datensätze des Programms war die Live-Datenbank selbst.",
        "Dieser Artikel beschreibt den Ablauf und die Skripte, die ich für diese Situation geschrieben habe. Es ist ein Konzept und ein Runbook, und ich werde genau angeben, was ausgeführt wurde und was nicht. Er richtet sich an alle, die ein echtes System in einem kostenlosen Datenbank-Tarif betreiben und eine Untergrenze brauchen, bevor ein bezahlter Tarif kommt.",
      ],
    },
    {
      "heading": "Ein reiner Lese-Export jeder Tabelle",
      "body": [
        "`npm run db:export` schreibt jede Tabelle im public-Schema nach `backups/<timestamp>/<table>.json`, dazu eine `manifest.json` mit den Zeilenzahlen. Die einzigen Anweisungen, die es sendet, sind `SELECT`s gegen `information_schema` und jede Tabelle. Tabellen werden ermittelt statt aufgelistet, sodass eine von einem späteren Release hinzugefügte Tabelle erfasst wird, ohne das Skript zu ändern. Der Ausgabeordner wird von git ignoriert, weil Betriebsdaten nicht in ein Repository gehören.",
        {
          "caption": "Der Connection-String steht im Befehl und nirgendwo sonst.",
        },
        "Das Runbook verlangt dann, dass ein Mensch das Manifest mit groben Erwartungen abgleicht, etwa Berichte im zweistelligen und Bestandskorrekturen im dreistelligen Bereich. Eine Tabelle mit null Zeilen, von der man weiß, dass sie Daten hat, bedeutet, dass der Export falsch ist, und die Anweisung lautet, abzubrechen und das zu melden. Der Ordner wird dann verschlüsselt von der Maschine kopiert, mindestens dreißig Tage aufbewahrt, und der Export vor einem Deployment so lange, wie dieses Deployment in Produktion ist. Jeder Export wird mit Datum, Zeilenzahlen, Speicherort und Ersteller dokumentiert.",
      ],
    },
    {
      "heading": "Ein Backup, das nie wiederhergestellt wurde, ist eine Hoffnung",
      "body": [
        "Dieser Satz steht im Runbook, weil genau dieser Teil am häufigsten übersprungen wird. Der Nachweis einer Wiederherstellung darf die Produktion nicht berühren, also ist das Restore-Skript so gebaut, dass es das nicht kann. Es liest eine separate Staging-Verbindungsvariable, verweigert jedes Ziel, das das Produktionsprojekt nennt, verlangt ein ausdrückliches `--confirm-staging`-Flag und kopiert nie das Audit-Log. Seine Alternative ist, den Export in ein lokales In-Process-PostgreSQL zu laden.",
        "Das ursprüngliche Export-Skript sagt in seinem Kopf, dass Wiederherstellen absichtlich kein Flag des Skripts ist: Daten zurückzuspielen ist eine Entscheidung mit einem Runbook, keine Option eines Skripts. Deshalb sind Export und Restore getrennte Befehle mit getrennten Verbindungsvariablen.",
      ],
    },
    {
      "heading": "Ein einseitiger Staging-Refresh",
      "body": [
        "Dieselben zwei Skripte lassen sich zu `npm run staging:refresh -- --confirm-staging` kombinieren, das die Produktion in eine Staging-Datenbank kopiert:",
        {
          "steps": [
            "Produktion nur lesend exportieren (Staging-String zurückgehalten)",
            "Staging laden, Eltern vor Kindern (Produktions-String zurückgehalten)",
            "Namen durch \"Employee N\" ersetzen, außer bei --keep-names",
            "Session-IDs leeren; das Audit-Log nie kopieren",
            "Den Export-Ordner löschen, außer bei --keep-export",
          ],
        },
        "Jeder Schritt bekommt nur den Connection-String, den er braucht, sodass der Export-Schritt nicht versehentlich in Staging schreiben und der Lade-Schritt die Produktion nicht berühren kann. Geschäftsdaten wandern unverändert neben den Erstellungs- und Änderungszeitstempeln mit, sodass ein rückdatierter Eintrag auch in Staging rückdatiert bleibt. IDs werden unverändert kopiert und Tabellen in Abhängigkeitsreihenfolge geladen, sodass Lieferungen ihre Kartons und Anfragen ihre Ereignisse behalten. Auch Schema-Stempel werden kopiert, sodass der Code in Staging die Stempel der Produktion sieht und beim ersten Request nichts neu aufbaut.",
        "Es verweigert eine fehlende Quelle oder ein fehlendes Ziel, ein Ziel, das gleich der Quelle ist, ein Ziel, das die Produktion nennt, und jeden Lauf ohne das Bestätigungs-Flag. Jede Verweigerung wurde ausgeführt. Einen umgekehrten Weg gibt es nicht, und das ist Absicht.",
      ],
    },
    {
      "heading": "Was nicht ausgeführt wurde und was dies nicht ist",
      "body": [
        {
          "label": "Status",
          "text": "Die Staging-Datenbank, auf die dieser Refresh zielt, existiert noch nicht: Das Anlegen eines weiteren Datenbankprojekts scheiterte an Tariflimits und Kontoberechtigungen. Der Refresh ist also gebaut und seine Verweigerungen sind getestet, aber er ist nie vollständig durchgelaufen, und eine Wiederherstellung eines Produktionsexports in Staging wurde nicht vorgeführt.",
        },
        "Der Export ist keine Point-in-Time-Recovery und erfasst keine Einstellungen auf Datenbankebene wie Rollen und Extensions. Die eigene Empfehlung des Runbooks ist ein verwaltetes tägliches Backup in einem bezahlten Tarif plus dieser Export, mit einem nächtlich geplanten Export als nächstem Schritt; dieser Export allein ist die Untergrenze. Das Runbook sagt auch, wann einer zu erstellen ist: vor jedem Produktions-Deployment, das einen Schema-Stempel ändert, und vor jeder genehmigten Migration.",
        "Die Prüfungen, die beim Release daneben laufen, eine Zeilenzahl-Schranke und ein Erhaltungstest über die ganze Datenbank, stehen in [Nachweisen, dass ein Release nichts gelöscht hat](/blog/data-preservation-check-before-production-release), und der Guard, der verhindert, dass Previews die Produktion nutzen, in [Verhindern, dass Vercel-Preview-Deployments die Produktionsdatenbank berühren](/blog/stop-vercel-preview-deployments-using-production-database). Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
