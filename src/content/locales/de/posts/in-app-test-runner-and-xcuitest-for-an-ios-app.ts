// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine iOS-App testen: In-App-Testrunner, Launch-Flags und XCUITest",
  "description": "274 Logikprüfungen laufen per Launch-Flag in der App, eine letzte Prüfung belegt, dass kein Test die echte Datenbank geöffnet hat, und sechs XCUITest-Abläufe steuern die UI.",
  "tags": [
    "iOS",
    "Testen",
    "XCUITest",
    "Swift",
    "simctl",
    "SwiftData",
    "Testisolation",
  ],
  "seoTitle": "In-App-Testrunner und XCUITest für iOS",
  "sections": [
    {
      "heading": "Tests, die in der App leben",
      "body": [
        "Die meisten iOS-Projekte legen ihre Tests in ein XCTest-Bundle und führen sie über den Test-Navigator von Xcode aus. [SpenDrop](/work/spendrop), mein iOS-Ausgabentracker, begann anders. Seine ersten Tests waren einfache Swift-Funktionen, die in die App selbst kompiliert und über einen Selbsttest-Bildschirm in den Einstellungen gestartet wurden. Die Projektnotizen nennen als Grund, ohne Mac und Xcode testen zu können: Die Prüfungen reisen mit der App und laufen überall dort, wo sie läuft.",
        "Mit Version 1.4.0 umfasste derselbe Ansatz 274 Prüfungen in zwölf Suites, ließ sich über die Kommandozeile mit einem Prozess-Exit-Code ausführen und wurde um ein richtiges XCUITest-Target für die UI ergänzt. Dieser Artikel beschreibt, wie das funktioniert, was es kostet, und den einen Bug, den es fing und den ich am dringendsten gefangen haben musste. Er richtet sich an iOS-Entwickler, die entscheiden, wie sie logiklastige Apps testen, besonders solche mit lokalen Daten, die keinesfalls angefasst werden dürfen.",
      ],
    },
    {
      "heading": "Suites über ein Launch-Argument ausführen",
      "body": [
        "Jede Suite ist eine Funktion, die eine Liste von Ergebnissen zurückgibt, jeweils mit Name, bestanden oder nicht bestanden sowie erwartetem und tatsächlichem Wert. Eine Tabelle ordnet jeder Suite ein Launch-Flag zu:",
        {
          "caption": "Aus TestKit.swift. Asynchrone Suites werden durch Drehen der Haupt-Run-Loop zu Ende geführt.",
        },
        "Die Prüfung geschieht im `init` der App, bevor eine Scene oder Datenbank existiert. Ist ein Test-Flag gesetzt, laufen die ausgewählten Suites, jedes Ergebnis wird als Zeile `[TEST][suite] [PASS|FAIL]` ausgegeben, jede Suite gibt eine Zeile `[SUITE_SUMMARY] <suite>: n/m PASSED` aus, und der Prozess endet mit 0, wenn alles bestanden ist, sonst mit 1. Damit lässt es sich aus einem Terminal oder einem Skript nutzen:",
        {
          "caption": "Aus der README des Projekts.",
        },
      ],
    },
    {
      "heading": "Was die Suites abdecken",
      "body": [
        "Die Suites wuchsen mit Version 1.4.0 Phase für Phase, und jede Phase musste den vollständigen Durchlauf bestehen, bevor die nächste begann:",
        {
          "head": [
            "Suite",
            "Deckt ab",
          ],
          "rows": [
            [
              "Bestehend",
              "Parsing, Beträge, Fehlalarme, Anbieter, Referenz-Screenshots als Text, Händlerregeln, Filter, Abgleich, PayBook, Backup, Teilen-Ablauf",
            ],
            [
              "Datensicherheit",
              "Safe Mode, beschädigter Store, eingefrorene Schemas, Kopien vor dem Upgrade, Backup-Historie",
            ],
            [
              "Phase 2 bis Phase 8 (sieben Suites)",
              "Geldumrechnung und Aufteilungen, Konten, Ein- und Ausgänge, geteilte Ausgaben, Salden, Zeitleiste, Automatisierung, Migrationen, Härtung",
            ],
            [
              "Authentifizierung",
              "PKCE, Google-Austausch, E-Mail-Anmeldung, Refresh, offline, Ablauf",
            ],
            [
              "Cloud-Backup",
              "Upload, Append-only, Überspringen unveränderter Daten, Fehler und Wiederholung, Zusammenführen bei der Wiederherstellung",
            ],
            [
              "Testisolation",
              "keine Suite hat die echte Datenbank geöffnet",
            ],
          ],
          "caption": "Der aufgezeichnete Lauf im iOS 27-Simulator am 29 September 2026 meldet 274 von 274 bestandenen Prüfungen in den zwölf Suites.",
        },
        "Die Suites verwenden In-Memory-SwiftData-Container oder temporäre Ordner. Die Suites für Authentifizierung und Cloud laufen gegen eine In-Memory-Attrappe der HTTP-API von Supabase. Das ist nützlich, um das Verhalten des Clients zu testen, sagt aber nichts darüber, ob der echte Server zustimmt; [Testen ohne kostenpflichtige APIs oder Hardware](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie) behandelt, wo solche Attrappen täuschen. Die Parser-Prüfungen verwenden synthetischen OCR-Text, sie testen also die Regeln, nicht wie gut Apples Vision-Framework einen Screenshot liest.",
      ],
    },
    {
      "heading": "Der Test, der die echte Datenbank öffnete",
      "body": [
        "Mit Version 1.4.0 lernte die Share Extension, für einen Händler eine gelernte Kategorie vorzuschlagen. Ich fügte diese Abfrage in die Funktion ein, die eine geparste Transaktion auf das Prüfformular anwendet. Die bestehenden Selbsttests rufen diese Funktion auf, also öffnete der nächste Testlauf den echten Store und führte, weil sich das Schema geändert hatte, ein Upgrade durch. Nichts ging verloren, und ich habe es auf einer Kopie von V2-Daten reproduziert, aber ein Testlauf hatte gerade die Datenbank eines Nutzers migriert.",
        "Die Korrektur hatte zwei Teile. Die Funktion hatte wieder keinen Datenbankzugriff, und der Vorschlag wanderte in den echten OCR-Pfad. Dann fügte ich eine Prüfung hinzu, die es unmöglich macht, den Fehler unbemerkt zu wiederholen. Testläufe finden statt, bevor die App ihre Datenbank öffnet, der Store-Status hat also noch seinen Anfangswert: Safe Mode ohne Store-URL. Hätte irgendeine Suite den echten Store geöffnet, hätte sich dieser Status geändert:",
        {
          "caption": "Aus TestKit.swift (die Fehlermeldung ist hier gekürzt). Sie läuft immer zuletzt.",
        },
        "Es ist eine einzige Prüfung, aber die, der ich am meisten vertraue, weil sie die Eigenschaft, auf die es mir ankommt, direkt testet, statt darauf zu vertrauen, dass sich jede Suite korrekt verhält.",
      ],
    },
    {
      "heading": "XCUITest für die Abläufe, die Menschen wirklich nutzen",
      "body": [
        "Logiktests können Ihnen nicht sagen, ob ein Button existiert oder ob ein Saldo auf dem richtigen Bildschirm erscheint. Version 1.4.0 fügte ein Target `SpenDropUITests` mit sechs Abläufen hinzu: die fünf Tabs der Reihe nach; eine Ausgabe hinzufügen; eine Ausgabe über RM 30 mit einer neuen Person teilen und in PayBook \"owes you RM 15.00\" sehen; zwei Konten anlegen, Money In und eine Überweisung erfassen und Filter sowie Kontosummen prüfen; die Cashflow-Karte und die Cashflow-Ansicht unter Breakdown; und den Account-Bildschirm im nicht konfigurierten Zustand. Wichtige Bedienelemente tragen Accessibility-Identifier, damit die Tests nicht vom Layout abhängen, und jeder Ablauf hängt Screenshots an das Result-Bundle an.",
        "Die UI-Tests starten die App mit `--ui-testing`. In diesem Modus legt die App bei jedem Start eine frische temporäre Datenbank an, erzeugt keine Beispieldaten und schreibt keine Backups, sodass Store und Backup-Dateien des Nutzers nie angefasst werden. Alle sechs bestanden am 29 September 2026.",
      ],
    },
    {
      "heading": "Die Kompromisse",
      "body": [
        "Ein In-App-Runner hat echte Kosten. Es gibt keine Integration in den Test-Navigator und keine Code-Coverage, und der Testcode wird mit dem App-Binary ausgeliefert. Im Gegenzug laufen die Prüfungen überall dort, wo die App läuft, brauchen nichts außer der App und melden über einen Prozess-Exit-Code, was alles ist, was ein CI-Job braucht.",
        "SpenDrop hat noch keine CI; die obigen Zahlen stammen aus einem aufgezeichneten Lauf, nicht aus einer Pipeline. Version 1.4.0 wurde noch nicht auf einem physischen iPhone ausgeführt, die Share Extension und die Wallet-Automatisierung wurden für dieses Release nicht zur Laufzeit getestet, es gibt kein VoiceOver-Audit und keine Performance-Benchmarks. SpenDrop ist nicht im App Store. Was die Datensicherheits-Suite schützt, beschreibt [SwiftData-Migrationen, die keine Daten verlieren können](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
  ],
};
