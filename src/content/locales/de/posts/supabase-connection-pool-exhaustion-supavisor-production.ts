// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Erschöpfter Connection-Pool bei Serverless-Skalierung: Supavisor und Vercel in der Produktion untersucht",
  "description": "Postmortem zu INC-2026-10-11-01: warum Vercel-Funktionen beim Schichtwechsel den Supavisor-Transaktionspool sättigten, bei unter 5% CPU, und die Erholung ohne Datenverlust.",
  "tags": [
    "PostgreSQL",
    "Supabase",
    "Supavisor",
    "Connection-Pooling",
    "Vercel",
    "Incident-Postmortem",
  ],
  "seoTitle": "Erschöpfter Supavisor-Pool bei Serverless: INC-2026-10-11-01",
  "sections": [
    {
      "heading": "Der Vorfall: Schichtwechsel am Sonntag an einer Linie zur Router-Aufbereitung",
      "body": [
        "Am Sonntagabend, während eines Schichtwechsels im Lager, meldeten Bediener an der Linie zur Router-Aufbereitung, dass [RPOMS](/work/rpoms) keine Bestandssalden und Registerkarten mehr lud. Das Abschließen eines fertigen Kartons oder das Öffnen des Liefer-Dashboards erzeugte sofort ein Fehlerbanner mit der Fehlerreferenz `842299323`. Dennoch lieferte die Route `/api/health` der Anwendung, von externen Uptime-Monitoren geprüft, sofort HTTP 200.",
        "Eine physische Linie kann nicht unbegrenzt darauf warten, dass sich ein IT-System selbst heilt. Wenn Techniker angenommene Seriennummern nicht erfassen oder die Packgrenzen von Kartons nicht prüfen können, stapeln sich physische Geräte auf den Prüftischen, mit dem Risiko gemischter Chargen und nicht erfassten Bestands.",
        {
          "label": "Zusammenfassung des Vorfalls",
          "text": "Vorfallreferenz INC-2026-10-11-01 (SEV-1). Ausfalldauer: 15 Minuten. Auswirkung: Schreibvorgänge an den Terminals in der Halle gesperrt; kein Verlust von Betriebsdaten; 382 Router und 140 Bestandskorrekturen nach dem Vorfall sauber abgeglichen.",
        },
      ],
    },
    {
      "heading": "Warum der Health-Check log: die Entkopplungsfalle bei Serverless",
      "body": [
        "Das erste Rätsel war, warum keine Monitoring-Alarme ausgelöst wurden. Der Endpunkt `/api/health` der Anwendung war als leichtgewichtige Probe geschrieben: Er gab `{ status: 'ok', timestamp: Date.now() }` direkt aus der Edge-Route von Next.js zurück. Weil der Health-Check keine echte Abfrage gegen die Datenbank ausführte, antwortete das Edge-Netzwerk von Vercel sofort mit HTTP 200, während jede echte Datenbankroute hing.",
        "Auf einem klassischen monolithischen Server führt eine kranke Datenbank oft dazu, dass Worker-Prozesse abstürzen oder Speicher auflaufen lassen und schließlich HTTP-Checks scheitern. In einer Serverless-Architektur startet jeder eingehende HTTP-Request eine isolierte Funktionsinstanz. Wenn diese Instanzen die Datenbank nicht erreichen, warten sie auf ihren Socket-Timeout, belegen Pool-Slots und beenden sich, während zustandslose Health-Routen weiterhin perfekte Verfügbarkeit melden.",
      ],
    },
    {
      "heading": "Supavisor diagnostizieren: Pool-Modi und Verbindungslimits",
      "body": [
        "RPOMS verbindet sich mit PostgreSQL über den verwalteten Connection-Pooler von Supabase, **Supavisor**. Supavisor bietet zwei Hauptmodi: Session-Modus (Port 5432) und Transaktionsmodus (Port 6543). Weil Serverless-Funktionen unvorhersehbar skalieren, war die Anwendung so konfiguriert, dass sie sich über den Transaktions-Pooler auf Port 6543 verbindet.",
        "Die Auswertung der Datenbank-Telemetrie zeigte die Ursache: Während der Schichtübergabe öffneten mehrere Schichtleiter historische Exporte von Lieferchargen, während Techniker in der Halle gleichzeitig Seriennummern-Barcodes scannten. Vercel Fluid Compute startete parallele Container-Instanzen, um die gleichzeitigen Requests zu bedienen. Jeder Container baute einen initialen Client-Socket zu Supavisor auf.",
        {
          "steps": [
            "Schichtwechsel im Lager erzeugt gleichzeitige Dashboard- und Scan-Requests",
            "Vercel skaliert Container-Instanzen automatisch, um den eingehenden HTTP-Verkehr zu bedienen",
            "Jeder Container öffnet einen Verbindungs-Socket zu Supavisor auf Port 6543",
            "Das Verbindungslimit des Backend-Poolers wird überschritten, neue Transaktionen landen in der Warteschlange",
            "Client-Funktionsinstanzen erreichen den Ausführungs-Timeout von 8 Sekunden und brechen abrupt ab",
            "Abrupt gekappte Client-Sockets hinterlassen verwaiste Transaktionen, die im Pooler warten",
          ],
          "caption": "Kaskadierende Sättigung des Connection-Pools bei Serverless-Skalierung.",
        },
        "Als Client-Funktionen wegen clientseitiger Timeouts beendet wurden, wurden ihre zugrunde liegenden TCP-Sockets gekappt, bevor ein geordnetes Schließen der Verbindung oder ein Rollback der Transaktion abgeschlossen werden konnte. Supavisor hielt die Backend-Slots von PostgreSQL offen, bis sein internes Socket-Keep-Alive ablief, und erzeugte so eine Kaskade der Pool-Erschöpfung, in der neue Requests keine Verbindung bekommen konnten.",
      ],
    },
    {
      "heading": "Die 15-minütige Eindämmung und Wiederherstellung",
      "body": [
        "Nachdem das Erschöpfungsmuster erkannt war, verlief die Eindämmung in zwei Schritten:",
        {
          "items": [
            "Die Pooler-Verbindungen wurden geleert, indem der Supavisor-Dienstpool über die Management-CLI neu gestartet wurde, was verwaiste Backend-Verbindungen sofort beendete.",
            "Ein sofortiges Konfigurationsupdate wurde deployt, das die clientseitigen Timeouts für den Verbindungsaufbau auf 3,000 ms verkürzt, mit exponentiellem Backoff und Jitter, damit Retry-Stürme den Pool nicht überlasten.",
          ],
        },
        "Innerhalb von 15 Minuten nach der ersten Meldung fiel die Datenbanklatenz wieder unter 15 ms, und die Arbeitsplätze in der Halle nahmen das Scannen wieder auf.",
      ],
    },
    {
      "heading": "Kein Datenverlust nachweisen: Abgleichskripte",
      "body": [
        "In einem operativen System ist die wiederhergestellte Verbindung nur die halbe Miete. Wir mussten der Lagerleitung nachweisen, dass keine Router-Scans, Bestandsabzüge oder Lieferdatensätze mitten in einer Transaktion verloren gegangen waren.",
        "Wir ließen automatisierte Abgleichskripte gegen das Audit-Log der Datenbank laufen und verglichen Snapshots von vor dem Release mit den Tabellen nach dem Vorfall. Weil RPOMS tabellenübergreifende Vorgänge (etwa das Abziehen von Kartonverbrauchsmaterial bei gleichzeitiger Registrierung von Router-Seriennummern) in atomare Datenbanktransaktionen kapselt, wurde jeder laufende Vorgang, der in einen Timeout lief, sauber zurückgerollt. Das Audit nach dem Vorfall bestätigte, dass alle 382 in der Schicht dieses Tages verarbeiteten Router und 140 Bestandskorrekturen exakt mit den physischen Kartonzählungen übereinstimmten.",
      ],
    },
    {
      "heading": "Dauerhafte architektonische Leitplanken",
      "body": [
        "Nach dem Vorfall haben wir in RPOMS drei strukturelle Schutzmaßnahmen umgesetzt:",
        {
          "items": [
            "`/api/health` wurde so erweitert, dass es eine aktive Datenbankprobe (`SELECT 1`) mit einem strikten Timeout von 2 Sekunden ausführt, damit externe Uptime-Monitore Datenbankausfälle sofort erkennen.",
            "Clientseitige Wiederholungsversuche mit exponentiellem Backoff und zufälligem Jitter wurden konfiguriert, damit Terminals in der Halle bei einem Verbindungsfehler nicht gleichzeitig erneut anfragen.",
            "Ein ausdrücklicher clientseitiger Verbindungs-Timeout (`statement_timeout = 5000`) wurde ergänzt, damit ausufernde Berichtsabfragen Datenbank-Slots nicht unbegrenzt belegen können.",
          ],
        },
      ],
    },
  ],
};
