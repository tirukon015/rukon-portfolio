// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "SpenDrop: Finanz-App mit Beleg-OCR",
  "fullName": "SpenDrop: Persönliche Finanzen auf drei Plattformen mit Belegerkennung auf dem Gerät (iOS, Android, Web)",
  "tagline": "Zahlungs-Screenshot teilen, Ausgabe erhalten. Local-first, Speichern in unter einer Millisekunde, mit geteilten Rechnungen und Synchronisierung über mehrere Plattformen.",
  "summary": "Ein plattformübergreifendes System für persönliche Finanzen aus nativer iOS-App (SwiftData, Apple Vision OCR), nativer Android-App (Kotlin, Jetpack Compose, Room SQLite, Google ML Kit) und einer Next.js 16 Web-PWA. Sie teilen eine Zahlungsbestätigung aus Touch 'n Go, einer Banking-App oder Apple Pay oder wählen ein Belegfoto, und SpenDrop extrahiert die Finanzdaten auf dem Gerät, bevor Sie bestätigen. Dazu gehören eine lokale, persistente Outbox mit nachgewiesenen 0.240 ms Speicherlatenz, Hybrid Split (individuelle feste Anteile kombiniert mit automatischer Verteilung des Rests), exakte Arithmetik in ganzen Sen und ein Evaluationskorpus mit 9,811 Testfällen. Local-first mit optionaler Cloud-Synchronisierung über Supabase. Persönliches Projekt; verifiziert im iOS-Simulator, auf Android-Hardware (OPPO A57) und in der Web-Produktion.",
  "hrOverview": {
    "valueProposition": "Ein Finanzsystem für drei Plattformen, ausgelegt auf Speichern in unter einer Millisekunde (0.240 ms) und Beleg-OCR auf dem Gerät unter iOS, Android und im Web.",
    "role": "Alleinentwickler",
    "roleScope": "Produktdesign, iOS-Architektur, Android-App mit Jetpack Compose, Web-App, OCR-Engines mit ML Kit/Vision, Tests",
    "context": "Persönliches Projekt, gebaut für alltägliche Zahlungen in Malaysia und Funktionsgleichheit über mehrere Plattformen",
    "highlights": [
      "Gleichstand auf drei Plattformen: native iOS-App (SwiftData/SwiftUI), native Android-App (Kotlin/Compose/Room) und Next.js 16 Web-PWA",
      "Lokales Speichern in unter einer Millisekunde: 0.240 ms Speicherlatenz auf dem Gerät bei aktiver Synchronisierung der persistenten Outbox im Hintergrund (PR #5)",
      "OCR auf dem Gerät ohne Cloud-APIs: Apple Vision unter iOS, Google ML Kit unter Android, für Belege malaysischer Banken und E-Wallets",
      "KI-Evaluationskorpus mit 9.8k Fällen: 9,811 Testfälle in Trainings-, Entwicklungs-, Holdout- und Adversarial-Sets mit einem unabhängigen Rechen-Orakel in ganzen Sen (PR #4)",
      "Hybrid Split: kombiniert feste Gruppenanteile, feste Einzelanteile und automatische Verteilung des Rests ohne Rundungsdifferenzen in Sen",
      "Trennung von Finanzierungskonten und Zahlungskanälen, mit einem Abgleich, der Apple-Pay-Zahlungen mit späteren Bankabbuchungen zusammenführt",
      "619 In-App-Prüfungen in 27 Suiten unter iOS, 298 Android-JVM-Tests und 52 Android-UI/Robolectric-Tests bestanden; verifiziert auf einem physischen OPPO A57",
    ],
    "technologies": [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Kotlin",
      "Jetpack Compose",
      "Room SQLite",
      "Google ML Kit",
      "Apple Vision",
      "Next.js 16",
      "Supabase",
    ],
  },
  "role": "Alleinentwickler",
  "roleScope": "Produktdesign, iOS-Architektur, Android-App mit Jetpack Compose, Web-App, OCR-Engines mit ML Kit/Vision, Tests",
  "period": "September – Oktober 2026 (Web bereitgestellt; iOS-Simulator und lokale Android-APK)",
  "affiliation": "Persönliches Projekt",
  "facts": [
    {
      "label": "Speicherlatenz auf dem Gerät",
      "value": "0.240 ms",
    },
    {
      "label": "evaluierte Testfälle",
      "value": "9,811",
    },
    {
      "label": "automatisierte Tests über alle Plattformen",
      "value": "572+",
    },
  ],
  "tech": [
    "Swift",
    "SwiftUI",
    "SwiftData",
    "Kotlin",
    "Jetpack Compose",
    "Room SQLite",
    "Google ML Kit",
    "Apple Vision",
    "Next.js 16",
    "Supabase",
  ],
  "techGroups": [
    {
      "label": "App",
      "items": [
        "Swift",
        "SwiftUI",
        "SwiftData",
        "Swift Charts",
        "PhotosUI",
      ],
    },
    {
      "label": "Erfassung",
      "items": [
        "Share Extension (UIKit-Host + SwiftUI)",
        "Gemeinsamer App-Group-Container",
        "Apple Vision mit VNRecognizeTextRequest",
      ],
    },
    {
      "label": "Parsing",
      "items": [
        "Regelbasierter Parser für malaysische Transaktionen",
        "Klassifizierung von Betragskandidaten",
        "Erkennung von Anbieter, Händler und Kategorie",
        "Duplikaterkennung",
      ],
    },
    {
      "label": "Daten & Geld",
      "items": [
        "SwiftData VersionedSchema (V1 bis V6)",
        "SchemaMigrationPlan",
        "Geldrechnung in ganzen Sen",
        "Lokale Backups und JSON-Export",
      ],
    },
    {
      "label": "Konten & Cloud (optional)",
      "items": [
        "Supabase Auth, Storage und Postgres (RLS)",
        "Google-Anmeldung mit OAuth PKCE",
        "ASWebAuthenticationSession",
        "Keychain",
      ],
    },
    {
      "label": "Verifizierung",
      "items": [
        "In-App-Testrunner mit 619 Prüfungen",
        "6 XCUITest-Abläufe",
        "Diagnose der Bildpipeline",
        "Simulator-Builds mit xcodebuild",
      ],
    },
  ],
  "highlights": [
    "Wer einen Screenshot mit SpenDrop teilt, erhält ein bereits ausgefülltes Prüfformular: Betrag, Händler, Anbieter, Kategorie, Datum und Referenz",
    "Belege werden mit Apple Vision auf dem Telefon gelesen; nichts verlässt das Gerät, solange die Cloud-Sicherung nicht eingeschaltet ist",
    "Jeder RM-Wert erhält ein Label, und Werbe-, Kontostand-, Gebühren- und Cashback-Beträge werden von der Zahlung ausgeschlossen",
    "Bei Überweisungen zwischen Banken werden Absender- und Empfängerbank unterschieden, und Apple Pay wird der dahinterliegenden Bank zugeordnet",
    "Wird derselbe Screenshot zweimal geteilt, fällt das vor dem Speichern auf, mit einem ausdrücklichen „Trotzdem hinzufügen“",
    "PayBook speichert Personen und ihre Zahlungsdaten, zeigt, wer wem etwas schuldet, und erfasst Rückzahlungen",
    "Teilt gleichmäßig, nach Anteilen oder nach exakten Beträgen, egal wer bezahlt hat, und geht immer auf den Sen genau auf",
  ],
  "workflow": [
    "Zahlungs-Screenshot teilen",
    "OCR auf dem Telefon",
    "Beträge klassifizieren und Anbieter erkennen",
    "Auf Duplikate prüfen",
    "Im Prüfformular bestätigen",
    "Im gemeinsamen Speicher sichern",
  ],
  "shareImage": {
    "alt": "SpenDrop: Zahlungs-Screenshot teilen, Ausgabe erhalten, gelesen auf dem Telefon. Screenshots der Prüfung in der Share Extension und in der App.",
  },
  "previewFigure": {
    "alt": "Drei iPhone-Screenshots von SpenDrop: das Dashboard mit Summen für heute, Woche und Monat; das iOS-Teilen-Menü mit SpenDrop in der App-Reihe; und das Prüfformular der Share Extension mit Payment Detected, RM 18.50, McDonald's, Food, Touch 'n Go.",
    "caption": "Dashboard, Teilen-Menü und das ausgefüllte Prüfformular der Extension. iPhone-17-Simulator, synthetische Daten.",
  },
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "Die meisten alltäglichen Zahlungen in Malaysia enden heute mit einem Bestätigungsbildschirm: Touch 'n Go, eine Banking-App, DuitNow QR, Apple Pay. SpenDrop macht aus diesem Bildschirm eine Ausgabe. Sie machen einen Screenshot, teilen ihn mit SpenDrop, prüfen das ausgefüllte Formular und speichern. Barausgaben tragen Sie mit Quick Cash von Hand ein.",
        "Diese Seite beschreibt die iOS-App, einen von drei Clients neben der nativen Android-App und der Next.js 16 Web-App. Sie ist nativ, hat eine Share Extension und ist in Swift und SwiftUI geschrieben, mit SwiftData als Speicher und Apples Vision-Framework für die OCR. Lesen und Parsen laufen auf dem Telefon, und die App ist local-first: Sie funktioniert offline und ohne Konto, und es gibt kein Paket von Drittanbietern. Version 1.4.0 ergänzt eine optionale Anmeldung mit Cloud-Sicherung in Supabase. Sie ist im Simulator verifiziert; im App Store ist sie nicht.",
      ],
      "figures": [
        {
          "alt": "Drei iPhone-Screenshots von SpenDrop: das Dashboard mit Summen für heute, Woche und Monat und nach Anbieter markierten Zeilen; das iOS-Teilen-Menü mit SpenDrop in der App-Reihe; und das Prüfformular der Share Extension mit Payment Detected, RM 18.50, bezahlt an McDonald's, Kategorie Food, Zahlung Touch 'n Go, 16. September 2026.",
          "caption": "Vom Dashboard über das Teilen-Menü zur ausgefüllten Ausgabe. Echte App in einem iPhone-17-Simulator; der geteilte Screenshot ist synthetisch.",
        },
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Ausgaben-Apps verlangen, dass Sie abtippen, was Ihr Telefon Ihnen bereits zeigt. Der Zahlungsbildschirm enthält Betrag, Händler, Anbieter und eine Referenznummer, doch das Abschreiben von Hand ist so mühsam, dass die meisten es irgendwann lassen. Außerdem ist eine Zahlungsbestätigung ein Finanzdatum: Sie zum Auslesen an einen Server zu schicken, ist ein schlechter Tausch für etwas Bequemlichkeit.",
      ],
    },
    {
      "heading": "Vom Screenshot zur Ausgabe",
      "body": [
        "Die Share Extension empfängt das Bild aus dem Teilen-Menü jeder beliebigen App. Vision liest den Text auf dem Telefon, an einem auf 1280 Pixel verkleinerten Bild, um im Speicherlimit der Extension zu bleiben, und die Zeilen werden in Reihen sortiert. Ein regelbasierter Parser ermittelt dann, was der Bildschirm zeigt: welcher Anbieter, welcher Händler, welche Kategorie, Datum und Uhrzeit sowie die Referenznummer. Die Extension zeigt das Ergebnis als Prüfformular; gespeichert wird erst, wenn der Nutzer bestätigt.",
        "App und Extension sind zwei getrennte Prozesse, deshalb teilen sie sich über eine App Group einen SwiftData-Speicher. Eine aus dem Teilen-Menü gespeicherte Ausgabe steht beim nächsten Öffnen der App im Dashboard, und die Duplikatprüfung in der Extension sieht alles, was die App gespeichert hat.",
      ],
      "figures": [
        {
          "alt": "Architekturdiagramm: Share Extension und App speisen beide eine gemeinsame Engine auf dem Gerät aus Vision-OCR, Klassifizierung der Betragskandidaten, Anbieter- und Händlererkennung, Duplikaterkennung und Prüfbildschirm, die in einen SwiftData-Speicher der App Group schreibt, den Dashboard, Analysen und PayBook lesen.",
          "caption": "Zwei Targets kompilieren dieselbe Engine und teilen sich einen Speicher. Lesen und Parsen verlassen nie das Telefon.",
        },
      ],
    },
    {
      "heading": "Den richtigen Betrag wählen",
      "body": [
        "Auf einem Zahlungsbildschirm steht selten nur eine Zahl. Eine Touch-'n-Go-Bestätigung kann unter einer Zahlung von RM 18.50 Werbung für eine Klimaanlage für RM 450 enthalten; ein Beleg führt Zwischensumme, Servicegebühr und Gesamtbetrag auf; ein Bankbildschirm zeigt den Kontostand. Der Parser versieht jeden gefundenen RM-Wert mit einem Label (Gesamtbetrag, Gebühr, Kontostand, Cashback, Rabatt, Werbung) und wählt nur aus den gültigen Kandidaten. Bleiben mehrere übrig, zeigt das Prüfformular sie als Alternativen, die sich mit einem Tippen wählen lassen; bleibt einer übrig, wird die Zeile ausgeblendet.",
        "Bildschirme, die gar keine Zahlungen sind, etwa ein Kontostand, ein Kreditlimit oder Bonuspunkte, werden erkannt und nicht als Ausgaben gespeichert oder zur Prüfung markiert. Wird derselbe Screenshot zweimal geteilt, fällt das über die Referenznummer auf oder über denselben Händler und Betrag am selben Tag innerhalb eines 48-Stunden-Fensters, und der Nutzer entscheidet, ob er ihn trotzdem hinzufügt.",
      ],
      "figures": [
        {
          "alt": "Drei iPhone-Screenshots: eine Belegprüfung mit RM 19.08 als Gesamtbetrag und weiteren Beträgen als mögliche Alternativen; die Touch-'n-Go-Prüfung mit gewählten RM 18.50 und ohne angebotenen Werbepreis; und ein Hinweis Possible Duplicate Expense für dieselbe Transaktionsreferenz mit Cancel und Add Anyway.",
          "caption": "Der Gesamtbetrag gewinnt, die Alternativen bleiben ein Tippen entfernt; die RM 450 der Werbung werden nie angeboten; ein wiederholtes Teilen fällt auf.",
        },
      ],
    },
    {
      "heading": "Zahlungskanäle, Konten und Abgleich",
      "body": [
        "Eine Zahlung beantwortet zwei verschiedene Fragen, und die App hält sie getrennt. Der Zahlungskanal ist, wie bezahlt wurde: Apple Pay, QR-Zahlung, DuitNow QR, Banküberweisung, Online-Banking, Karte, E-Wallet oder bar. Das Finanzierungskonto ist, woher das Geld kam: eine Bank, ein E-Wallet oder Bargeld. Die Erkennung ist zurückhaltend: Sagt der Bildschirm nichts dazu, bleibt der Kanal Unbekannt, statt geraten zu werden. Seit 1.4.0 sind Finanzierungskonten echte Datensätze mit erfassten Ein- und Ausgängen pro Konto und bewusst ohne Kontostandsfeld, denn die App erfasst Aktivität, statt eine Bank auszulesen.",
        "Derselbe Kauf kommt oft zweimal an: einmal als Apple-Pay-Zahlung und Tage später noch einmal als Buchung der Bank. Vor dem Speichern sucht eine Abgleich-Engine nach einer vorhandenen Ausgabe mit demselben Betrag innerhalb von 48 Stunden. Findet sie eine, führt sie beide zusammen und ergänzt, was dem ersten Datensatz fehlte (Kanal, Finanzierungskonto, Händler, Referenz), statt eine zweite Ausgabe anzulegen. Separate Duplikatprüfungen warnen bei einer wiederholten Referenz oder bei demselben Händler und Betrag kurz hintereinander, sowohl für Ausgaben als auch für Geldbewegungen, und löschen nie selbstständig etwas.",
        "Kategorien lernen aus der Nutzung: Wer eine Ausgabe speichert oder korrigiert, bringt der App auf dem Gerät bei, zu welcher Kategorie ein Händler gehört.",
      ],
    },
    {
      "heading": "Der Rest der App",
      "body": [
        "Um die Erfassung herum liegt der Rest der App in fünf Tabs. Home zeigt die Ausgaben von heute, der Woche und des Monats, mit Cashflow und Salden, wo sie zutreffen. Transactions ist eine filterbare Zeitleiste aus Ausgaben, Ein- und Ausgängen und Überweisungen. PayBook enthält Personen und ihre Zahlungsdaten mit berechneten Salden und erfassten Rückzahlungen. Breakdown, gebaut mit Swift Charts, schlüsselt Ausgaben und Cashflow nach Kategorie, Zahlungskanal, Konto und Händler auf. More enthält Konten, Einstellungen und einen Selbsttest-Runner, der die In-App-Prüfungen auf dem Gerät ausführt. Eine Kurzbefehle-Aktion, Log Apple Pay Purchase, lässt die Wallet-Transaktionsautomation eine Apple-Pay-Zahlung direkt an SpenDrop übergeben.",
      ],
      "figures": [
        {
          "alt": "Drei iPhone-Screenshots: Analysen mit einem Kategorien-Ringdiagramm sowie Top-Kategorie und Zahlungsquelle; der In-App-Testrunner mit All Tests Passed 48 of 48; und PayBook mit einer Liste von Zahlungsempfängern und maskierten Kontonummern.",
          "caption": "Analysen, der In-App-Testlauf und PayBook aus einem Build vor Version 1.4.0, als die Suite 48 Prüfungen hatte (heute sind es 619).",
        },
      ],
    },
    {
      "heading": "Version 1.4: geteiltes Geld, sichere Daten und optionale Sicherung",
      "body": [
        "Version 1.4.0 macht aus dem Ausgabenprotokoll ein kleines Modell für persönliche Finanzen, ohne die normale Eingabe zu verlängern. Jede Zahl beantwortet eine Frage: Der Betrag einer Ausgabe ist immer die ganze Rechnung, die Ausgaben sind mein Anteil daran, Ein- und Ausgänge umfassen Einkommen, Erstattungen, Darlehen und Rückzahlungen, der Netto-Cashflow ist die Differenz, und der Saldo einer Person zeigt, wer wem etwas schuldet. Eine Rechnung lässt sich gleichmäßig, nach Anteilen oder nach exakten Beträgen aufteilen, egal wer bezahlt hat, und diese gesamte Arithmetik läuft in ganzen Sen, sodass eine Aufteilung immer exakt aufgeht. Salden werden beim Anzeigen berechnet, nie gespeichert.",
        "Bevor irgendetwas davon ausgeliefert wird, sind die Daten geschützt. Der SwiftData-Speicher wurde auf ein explizit versioniertes Schema mit Migrationsplan umgestellt, vor jedem Upgrade wird eine Kopie angelegt, und ein Speicher, der sich nicht öffnen lässt, versetzt die App in einen abgesicherten Modus, der nichts löscht. Lokale Backups führen einen datierten Verlauf und lassen sich als JSON exportieren. Die Anmeldung ist optional: Google über OAuth PKCE oder E-Mail, mit der Sitzung im Keychain, und sie ergänzt eine nur anhängende Cloud-Sicherung in Supabase mit Row-Level-Security-Richtlinien, die jede Zeile auf ihren Eigentümer beschränken sollen. Eine Wiederherstellung führt Datensatz für Datensatz zusammen und legt vorher eine lokale Sicherheitskopie an.",
      ],
    },
    {
      "heading": "Was schiefging und was ich daraus gelernt habe",
      "body": [
        "Werbung sah aus wie Zahlungen. Eine Touch-'n-Go-Bestätigung kann unter einer Überweisung von RM 22.00 ein Banner für eine Klimaanlage für RM 450 zeigen, und jedes Muster für einen RM-Betrag passt auf beides. Die Lösung gibt jedem Betrag eine Bedeutung, bevor einer gewählt wird: Werbe-Schlüsselwörter, die Wörter in benachbarten Zeilen und die Position anhand der Bounding Boxes von Vision, denn Werbung sitzt unten auf dem Bildschirm. Das Layout erwies sich als stärkeres Signal als der Text allein.",
        "Überweisungen zwischen Banken nennen zwei Banken. Ein Beleg von CIMB an Maybank erwähnt beide, und die Ausgabe gehört zu CIMB. Reiner Schlüsselwortabgleich war mehrdeutig, deshalb liest der Parser den Bildschirm jetzt als Dokument: Er sammelt zuerst die Banken, die nach einem Empfänger-Label genannt werden, liest dann den Absenderblock und ordnet eine Zahlung nie einer Bank zu, die nur als Empfänger vorkommt. Apple Pay wird genauso behandelt, als Hülle um die Bank dahinter.",
        "Spaltenweise ausgerichtete Belege bringen ihn noch aus dem Tritt. Bei einem synthetischen Beleg mit weit auseinanderliegendem Label und Betrag lieferte Vision \"TOTAL\" und \"RM 19.08\" als getrennte Beobachtungen, der Gesamtbetrag verlor sein Label, und eine Einzelposition gewann. Der Prüfbildschirm stufte korrekt auf \"Possible Expense Detected\" herab, und der Fall ist als bekannte Einschränkung dokumentiert, statt versteckt zu werden.",
      ],
    },
    {
      "heading": "Tests und Verifizierung",
      "body": [
        "Die App bringt ihren eigenen Testrunner mit, der im Speicher oder in temporären Ordnern läuft, sodass die echte Datenbank nie geöffnet wird. Er ist auf 619 Prüfungen in 27 Suiten gewachsen und deckt Parsing, Anbieter und echte Referenz-Screenshots ab; Datensicherheit vom abgesicherten Modus bis zu eingefrorenen Schemas und Backups; das Geldmodell, Aufteilungen und Migrationen; Konten sowie Ein- und Ausgänge; geteilte Ausgaben und PayBook-Salden; die gemeinsame Zeitleiste; und Anmeldung und Cloud-Sicherung gegen einen simulierten Supabase-Server. Sechs XCUITest-Abläufe steuern die App selbst: Tabs, eine Ausgabe hinzufügen, eine Aufteilung mit ihrem PayBook-Saldo, Konten mit einem Eingang und einer Überweisung, die Cashflow-Ansichten und den Kontobildschirm.",
        "Das Sync-Designdokument im Repository hält die Verifizierung vom 8. Oktober 2026 in einem iPhone-17-Pro-Max-Simulator fest: 619 von 619 In-App-Prüfungen in 27 Suiten bestanden. Die UI-Tests liefen bei dieser Verifizierung nicht; ihr letzter dokumentierter Lauf ist vom 29. September 2026 im iOS-27-Simulator, als 6 von 6 bestanden und sowohl die App als auch die Share Extension gebaut wurden. Die Parser-Prüfungen verwenden synthetischen OCR-Text, sie testen also den Parser, nicht die Erkennungsqualität von Vision. Es gibt noch keine CI, und Version 1.4.0 ist noch nicht auf einem physischen iPhone verifiziert.",
      ],
      "note": "Alle Screenshots auf dieser Seite stammen aus der echten App in einem Simulator und wurden vor Version 1.4.0 aufgenommen. Der Zahlungs-Screenshot und der ausgelesene Beleg sind synthetische Testbilder; PayBook zeigt die integrierten Beispiel-Zahlungsempfänger der App.",
    },
  ],
  "status": [
    {
      "label": "Erfassung, Parsing, Prüfung, Duplikate, Verlauf, Analysen, PayBook",
      "detail": "Funktioniert im Simulator; frühere Builds liefen auch auf dem iPhone des Entwicklers. Nicht im App Store oder in TestFlight veröffentlicht.",
    },
    {
      "label": "In-App-Prüfungen und UI-Tests",
      "detail": "619 von 619 In-App-Prüfungen in 27 Suiten, dokumentiert in der Verifizierung vom 8. Oktober 2026 in einem iPhone-17-Pro-Max-Simulator; die UI-Tests liefen damals nicht, ihr letzter dokumentierter Lauf sind 6 von 6 XCUITest-Abläufen am 29. September 2026 im iOS-27-Simulator. Version 1.4.0 noch nicht auf einem physischen iPhone verifiziert.",
    },
    {
      "label": "Aufteilungen, Ein- und Ausgänge, PayBook-Salden, Konten",
      "detail": "In Version 1.4.0, im Simulator durch die In-App-Prüfungen und UI-Tests verifiziert.",
    },
    {
      "label": "Optionale Anmeldung und Cloud-Sicherung (Supabase)",
      "detail": "Implementiert mit Anmeldung über Google (OAuth PKCE) oder E-Mail und einer nur anhängenden Sicherung mit Row-Level-Security-Richtlinien. Gegen einen simulierten Server getestet; die Richtlinien liefen noch nicht auf einem echten Supabase-Projekt.",
    },
    {
      "label": "Kameraerfassung unter iOS, Beträge in mehreren Währungen, CI",
      "detail": "Noch nicht implementiert: Unter iOS erfolgt die Erfassung aus Screenshots und Fotos (die Android-App hat eine Belegkamera in der App), und die Währungseinstellung wird gespeichert, aber alle Beträge sind in RM.",
    },
  ],
  "limitations": [
    "Der Parser arbeitet mit Schlüsselwörtern: Ein unbekanntes Layout fällt mit geringer Konfidenz auf \"Unknown\" zurück.",
    "Bei spaltenweise ausgerichteten Papierbelegen kann der Gesamtbetrag sein Label verlieren, sodass stattdessen eine Einzelposition vorgeschlagen wird.",
    "Ein synthetischer Screenshot las 9:42 PM als 9:42 AM.",
    "Einige lokale Speichervorgänge ignorieren noch Fehler, und beim Löschen einer Ausgabe bleibt ihr Belegbild auf dem Gerät.",
    "Cloud-Sicherungen sind durch HTTPS, Anmeldung und Row Level Security geschützt, aber nicht Ende-zu-Ende-verschlüsselt, und Belegbilder werden nicht gesichert.",
    "Kontosummen sind erfasste Aktivität, keine aktuellen Bankkontostände.",
    "Die iOS-App gibt es nur für das iPhone, nur im Hochformat und nur auf Englisch. Auf keiner Plattform gibt es eine CI.",
    "Das Repository ist privat. Zugang kann auf Anfrage gewährt werden.",
  ],
  "roadmap": [
    "Anmeldung und Cloud-Sicherung auf einem echten Supabase-Projekt und einem physischen iPhone verifizieren",
    "Die verbleibenden ignorierten Speichervorgänge durch behandelte Fehler ersetzen",
    "CI, die den Build, die In-App-Prüfungen und die UI-Tests ausführt",
    "Kameraerfassung unter iOS, Überweisungen aus der Share Extension und Unterstützung für Währungen",
    "Optionale Belegbilder in Backups und deren Löschung zusammen mit ihren Ausgaben",
  ],
  "links": [
    {
      "label": "GitHub-Profil (das SpenDrop-Repository ist privat)",
    },
  ],
};
