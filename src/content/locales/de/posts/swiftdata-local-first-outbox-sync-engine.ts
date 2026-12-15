// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Speichern in unter einer Millisekunde: ein Local-First-Outbox- und Sync-Engine-Design in SwiftData",
  "description": "Wie SpenDrop in SwiftData eine Speicherlatenz von 0.240 ms auf dem Gerät erreichte und per Persistent-Outbox-Pattern im Hintergrund mit Supabase PostgreSQL synchronisiert.",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Local-First",
    "Offline-Synchronisierung",
    "Supabase",
    "Leistung",
  ],
  "seoTitle": "SwiftData Local-First-Sync-Outbox: Speichern unter 1 ms",
  "sections": [
    {
      "heading": "Die UX-Anforderung: sofortige Eingabe ohne Netzwerklatenz",
      "body": [
        "Bei einer persönlichen Ausgaben-App wie [SpenDrop](/work/spendrop) ist Geschwindigkeit die wichtigste Produktanforderung. Wenn ein Nutzer eine Restaurantrechnung auf vier Freunde aufteilt oder einen ausgelesenen Belegbetrag prüft, muss die Oberfläche ohne Mikroruckler reagieren. Klassische Cloud-First-Architekturen senden bei jedem Tippen auf einen Button eine HTTP-Mutation, sodass die UI entweder einen Lade-Spinner anzeigen oder komplexe optimistische Zustands-Rollbacks verwalten muss.",
        "Eine echte Local-First-Mobile-App schreibt zuerst direkt auf den Speicher des Geräts. Das Netzwerk dient als asynchroner Synchronisierungskanal im Hintergrund, nicht als blockierende Voraussetzung für die Interaktion mit dem Nutzer.",
      ],
    },
    {
      "heading": "Die Architektur: SwiftData-Save-Recorder und Persistent Outbox",
      "body": [
        "Um die Nutzerinteraktion von Netzwerk-I/O zu entkoppeln, implementiert SpenDrop das **Persistent Outbox Pattern** direkt im Persistenz-Lebenszyklus von SwiftData.",
        {
          "steps": [
            "Nutzer bestätigt Änderung an einer Ausgabe im SwiftUI-Formular",
            "Main-Actor-Kontext schreibt die Mutation in den SwiftData-Store",
            "SaveRecorder fängt das Speichern des Kontexts ab und erzeugt einen OutboxRecord",
            "Synchronisierungs-Actor im Hintergrund liest die ausstehende Outbox-Queue",
            "Mutationen werden zu einem Batch-Upsert-Payload zusammengefasst",
            "Netzwerktransport führt POST an das entfernte Supabase-Backend aus",
            "Bei 200 OK markiert die Outbox-Queue die Datensätze als synchronisiert",
          ],
          "caption": "Datenfluss vom lokalen Speichern in SwiftData bis zur Remote-Synchronisierung im Hintergrund.",
        },
        "Ein eigener `SaveRecorder` hängt sich in die `ModelContext.didSave`-Benachrichtigungen ein. Immer wenn eine `Expense`-, `Account`- oder `Split`-Entität eingefügt oder aktualisiert wird, serialisiert der Recorder Primärschlüssel, Tabellenname und geänderte Felder der Entität in einen `OutboxRecord`, der im selben lokalen SQLite-Container gespeichert wird. Da die Entität und ihr Outbox-Eintrag in derselben lokalen Transaktion geschrieben werden, können Outbox-Schreibvorgänge nicht aus dem Takt mit dem lokalen Zustand geraten.",
      ],
    },
    {
      "heading": "Benchmark-Ergebnisse: 0.240 ms Speicherlatenz auf dem Gerät",
      "body": [
        "In SpenDrop PR #5 haben wir die Speicher-Pipeline über 27 automatisierte Testsuites und Live-Sitzungen auf echter Hardware instrumentiert. Gemessen wurde die gesamte Zeit auf dem Main Thread zwischen dem Aufruf von `context.save()` und der Rückgabe der Kontrolle an die Render-Schleife von SwiftUI.",
        {
          "head": [
            "Konfiguration",
            "Mittlere Speicherlatenz",
            "Netzwerkblockierung",
            "Datensicherheit",
          ],
          "rows": [
            [
              "Nur lokal (Sync deaktiviert)",
              "0.233 ms",
              "0.0 ms",
              "SQLite ACID auf dem Gerät",
            ],
            [
              "Local-First-Outbox (Sync aktiviert)",
              "0.240 ms",
              "0.0 ms (asynchroner Hintergrund-Actor)",
              "Persistent Outbox + Remote-Backup",
            ],
            [
              "Herkömmlicher Cloud-First-API-Aufruf",
              "180.00 – 650.00 ms",
              "180 – 650 ms (Main- oder Worker-Thread)",
              "Anfällig für Offline-Abbrüche",
            ],
          ],
          "caption": "Vergleich der Latenz auf dem Gerät, gemessen auf Apple-Hardware.",
        },
        "Der Mehraufwand für das Anhängen eines Outbox-Eintrags betrug nur **7 Mikrosekunden** (0.007 ms). Der Main Thread wartet nie auf HTTP-Handshakes, SSL-Aushandlung oder Sperren auf dem entfernten Server.",
      ],
    },
    {
      "heading": "Mutationen zusammenfassen: Netzwerkfluten verhindern",
      "body": [
        "Eine typische Gefahr bei Local-First-Systemen ist eine Flut von Mutationen. Wenn ein Nutzer einen Ausgabenbetrag schnell viermal ändert, feuern naive Sync-Engines vier separate HTTP-PUT-Anfragen an den Server.",
        "Der Hintergrund-Actor von SpenDrop fasst Mutationen zusammen. Bevor er eine Netzwerkanfrage abschickt, prüft er die ausstehende Outbox-Queue und führt doppelte Änderungen an derselben Entitäts-ID zusammen. In unseren Benchmark-Auswertungen wurden 25 schnelle Nutzeränderungen zu nur 5 konsolidierten HTTP-Payloads zusammengefasst, was Bandbreitenverbrauch und Zeilenkonflikte in der entfernten Datenbank reduzierte.",
      ],
    },
    {
      "heading": "Konfliktauflösung: deterministisches Last-Writer-Wins",
      "body": [
        "Bei der Synchronisierung über mehrere Geräte (z. B. iPhone und Web) werden Konflikte mit einer deterministischen **Last-Writer-Wins (LWW)**-Strategie aufgelöst, gestützt auf UTC-`updated_at`-ISO-Zeitstempel und cursorbasierte Pull-Paginierung.",
        "Bevor lokale Outbox-Änderungen in die Cloud übertragen werden, führt der Sync-Actor eine Cursor-Abfrage aus, die alle Datensätze holt, die seit dem letzten lokalen Sync-Zeitstempel in der entfernten Datenbank geändert wurden. Hat ein entfernter Datensatz einen neueren `updated_at`-Zeitstempel als die ausstehende lokale Änderung, tritt die lokale Änderung zurück. So bleibt die Datenintegrität über geteilte Splits hinweg erhalten.",
      ],
    },
  ],
};
