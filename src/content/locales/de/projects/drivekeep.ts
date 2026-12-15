// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "DriveKeep: Tank-, Kilometer- & Wartungslog für iOS",
  "fullName": "DriveKeep: fotobasiertes Fahrtenbuch für Tankfüllungen, Kilometer und Wartung für iOS und das Web",
  "tagline": "Eine Tankfüllung mit zwei Fotos erfassen und eine Schätzung nie mit einer Messung verwechseln.",
  "summary": "Ein persönliches Logbuch für den Unterhalt eines Autos und eines Motorrads. Eine Tankfüllung beginnt mit einem Foto des Belegs und einem Foto des Kilometerzählers; die Extraktion füllt das Formular aus, und der Besitzer bestätigt. Der Verbrauch wird nur angegeben, wenn er zwischen zwei vollen Tankfüllungen gemessen wurde, Schätzungen sind als Schätzungen gekennzeichnet, und ein Fahrzeug ohne Messgrundlage zeigt „Not available“ statt eines Standardwerts. Ein Repository: eine SwiftUI-iOS-App mit Extraktion auf dem Gerät und optionaler Supabase-Synchronisierung, eine Next.js-Web-App mit serverseitiger OCR und ein eigenständiges Express-Backend. Eigenes Projekt; die Web-App läuft auf Vercel, die iOS-App ist nicht veröffentlicht.",
  "hrOverview": {
    "valueProposition": "Ein Fahrzeuglogbuch, in dem eine Tankfüllung mit zwei Fotos beginnt und jede Zahl als gemessen oder geschätzt gekennzeichnet ist, gebaut als iOS-App, Web-App und API.",
    "role": "Alleiniger Entwickler",
    "roleScope": "Produkt, iOS-App, Web-App, Backend-API, Datenbank & Sicherheit, Tests",
    "context": "Eigenes Projekt, gebaut für das eigene Auto und Motorrad des Autors",
    "highlights": [
      "Extraktion unter iOS auf dem Gerät mit Apple Vision, und ab iOS 27 liefern Apples Foundation Models strukturierte Ergebnisse",
      "Google-Anmeldung über Supabase ohne Google-SDK; Zugangsdaten im Schlüsselbund; Synchronisierung in Tabellen mit Row Level Security, standardmäßig aus",
      "Verbrauch nur aus vollen Tankfüllungen, Schätzungen gekennzeichnet und „Not available“ statt eines Standardwerts",
      "Next.js-Web-App mit serverseitiger OCR (sharp + Tesseract.js) und Schutz gegen rückläufige Kilometerstände und doppelte Tankfüllungen",
      "Express-5-API auf PGlite mit JWT-Authentifizierung, versionierten Migrationen, Sync-Tombstones und Backup-Werkzeugen",
      "64 Backend-Checks (Datenbank, API, Sicherheit) und 21 Engine-Checks bestehen auf dem neuesten Commit",
    ],
    "technologies": [
      "Swift",
      "SwiftUI",
      "Apple Vision",
      "Foundation Models",
      "Supabase",
      "Next.js 16",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
    ],
  },
  "role": "Alleiniger Entwickler",
  "roleScope": "Produkt, iOS-App, Web-App, Backend-API, Datenbank & Sicherheit, Tests",
  "period": "September 2026 (Web-App auf Vercel; iOS unveröffentlicht)",
  "affiliation": "Eigenes Projekt",
  "image": {
    "alt": "DriveKeep-Logo",
  },
  "facts": [
    {
      "label": "bestandene Backend-Checks",
      "value": "64 / 64",
    },
    {
      "label": "Checks der Berechnungs-Engine",
      "value": "21 / 21",
    },
  ],
  "tech": [
    "Swift",
    "SwiftUI",
    "Apple Vision",
    "Foundation Models",
    "Supabase",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tesseract.js",
    "Express 5",
    "PGlite",
    "Prisma",
  ],
  "techGroups": [
    {
      "label": "iOS-App",
      "items": [
        "Swift",
        "SwiftUI",
        "Apple Vision",
        "Foundation Models (ab iOS 27)",
        "AuthenticationServices",
        "Keychain",
        "UserNotifications",
      ],
    },
    {
      "label": "Cloud (optional)",
      "items": [
        "Supabase Auth (Google)",
        "PostgreSQL mit Row Level Security",
        "PostgREST",
        "Supabase Storage",
      ],
    },
    {
      "label": "Web-App",
      "items": [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Recharts",
        "Prisma",
        "Tesseract.js",
        "sharp",
      ],
    },
    {
      "label": "Backend (eigenständig)",
      "items": [
        "Express 5",
        "PGlite",
        "HS256 JWT",
        "SQL-Migrationen",
        "OpenAPI",
      ],
    },
    {
      "label": "Verifizierung",
      "items": [
        "Testskript für die Engine",
        "Datenbank-, API- und Sicherheits-Suites",
        "ESLint",
        "tsc",
      ],
    },
  ],
  "highlights": [
    "Eine Tankfüllung besteht aus zwei Fotos und einer Bestätigung; die Extraktion ist ein Vorschlag in einem bearbeitbaren Formular und wird nie von selbst gespeichert",
    "Der Verbrauch wird nur bei vollem Tank ohne ausgelassene Tankfüllung gespeichert, sodass ein Nachtanken nie einen falschen Wert erzeugen kann",
    "Ohne eine volle Tankfüllung zeigen Tankstand, Reichweite und Tankziel „Not available“ statt eines Standardwerts",
    "Unter iOS werden Belege auf dem Telefon gelesen; zuerst läuft eine Bildqualitätsprüfung, und Kilometerstände durchlaufen Konsens- und Plausibilitätsprüfungen",
    "Anmeldung und Synchronisierung existieren, die Synchronisierung ist aber standardmäßig aus, und jede synchronisierte Zeile ist per RLS auf ihren Besitzer beschränkt",
    "Auto und Motorrad sind getrennt, jeweils mit eigenem Tank, eigenen Einheiten und eigenen Wartungsintervallen",
  ],
  "workflow": [
    "Beleg fotografieren",
    "Kilometerzähler fotografieren",
    "Extraktion füllt das Formular",
    "Prüfen und bestätigen",
    "Validieren und berechnen",
    "Dashboard rechnet neu",
  ],
  "shareImage": {
    "alt": "DriveKeep: eine Tankfüllung mit zwei Fotos erfassen und eine Schätzung nie mit einer Messung verwechseln. Screenshots von Dashboard und Tankfüllungsprüfung.",
  },
  "previewFigure": {
    "alt": "Drei Smartphone-Screenshots der DriveKeep-Web-App: das Auto-Dashboard mit Kilometerstand, geschätzter Reichweite und Tankstand; das Motorrad-Dashboard mit eigenem 12-Liter-Tank; und die Ausgabenkarte des Fahrzeugs, aufgeteilt in Kraftstoff, Wartung und sonstige Kosten.",
    "caption": "Die Dashboards der Web-App für Auto und Motorrad sowie die Gesamtbetriebskosten. Echte App, synthetische Demodaten.",
  },
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "DriveKeep ist ein Logbuch für die laufenden Kosten eines Autos und eines Motorrads: Kraftstoff, Kilometer, Wartung und alles andere, was ein Fahrzeug kostet. Es begann als Tabelle mit Tankfüllungen und Reparaturen und ist um eine Regel herum gebaut, die die Tabelle nicht durchsetzen konnte: Eine gemessene Zahl und eine geschätzte Zahl dürfen nie gleich aussehen, und eine Zahl, die sich nicht ermitteln lässt, wird gar nicht angezeigt.",
        "Das Repository enthält drei Teile. Die iOS-App ist am weitesten entwickelt: Extraktion auf dem Telefon, standardmäßig lokale Daten und Google-Anmeldung mit optionaler Synchronisierung zu Supabase. Die Next.js-Web-App wendet dieselben Regeln mit OCR auf dem Server an; sie ist der Teil, der in den Screenshots unten zu sehen ist. Ein eigenständiges Express-Backend mit eigener Datenbank und eigenen Tests ist gebaut, aber noch mit keiner der beiden Apps verbunden. Die Web-App wird aus dem main-Branch auf Vercel ausgerollt; die iOS-App ist nicht veröffentlicht.",
      ],
      "figures": [
        {
          "alt": "Drei Smartphone-Screenshots der DriveKeep-Web-App: das Auto-Dashboard mit Kilometerstand 53,134 km, geschätzter Reichweite 451 km und Tankstand 79 Prozent; das Motorrad-Dashboard mit einem 12-Liter-Tank; und die Ausgabenkarte mit Kraftstoff-, Wartungs- und sonstigen Kosten für beide Fahrzeuge.",
          "caption": "Web-App: Auto, Motorrad und Gesamtbetriebskosten. Gebaut aus dem neuesten Commit, lokal mit synthetischen Demodaten ausgeführt.",
        },
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Kraftstoff von Hand zu erfassen scheitert auf vorhersehbare Weise. Der Kilometerstand wird an der Zapfsäule nicht notiert, ein Nachtanken wird als voller Tank behandelt und der Verbrauchswert springt, ein einziger Tippfehler macht jede spätere Strecke falsch, und ein zweites Fahrzeug landet in derselben Tabelle. Eine Tabelle kann außerdem nicht sagen, wie viel Kraftstoff wahrscheinlich noch im Tank ist oder wann eine Wartung fällig ist.",
      ],
    },
    {
      "heading": "Eine Tankfüllung mit zwei Fotos erfassen",
      "body": [
        "Add Refill fragt zuerst nach dem Beleg, dann nach dem Kilometerzähler. Unter iOS werden beide auf dem Telefon gelesen: Eine Bildprüfung weist zuerst ein Foto zurück, das weder Beleg noch Kilometerzähler zeigt, Apples Vision-Framework liest den Text, und ab iOS 27 liefern Apples Foundation Models auf dem Gerät Liter, Preis und Summe als strukturiertes Ergebnis. Kilometerstände durchlaufen einen eigenen Pfad: Die Anzeige wird zugeschnitten, mehrere Lesungen werden verglichen, und eine Lesung muss im Vergleich zur vorherigen plausibel sein.",
        "In der Web-App gehen die Fotos an den Server, wo sharp drei oder vier vorverarbeitete Varianten erzeugt, Tesseract.js jede davon liest und die Variante gewinnt, die sich in die meisten Felder mit der höchsten Konfidenz zerlegen lässt. So oder so wird nichts allein aufgrund der Extraktion gespeichert: Die Werte landen in einem bearbeitbaren Formular, und erst Confirm & Save gibt sie weiter. Der Webserver weist dann einen Kilometerstand zurück, der unter dem letzten liegt, und markiert eine Tankfüllung, die wie ein Duplikat aussieht.",
      ],
      "figures": [
        {
          "alt": "Drei Smartphone-Screenshots der Web-App: Schritt 1 des Tankvorgangs mit der Ausweichoption Choose from Gallery; das Prüfformular nach der OCR mit Kilometerstand 53261, Kraftstoff 22.45 Liter, Summe RM 46.02 und Preis RM 2.05, ausgefüllt aus einem Beispielbeleg und einem Kilometerzählerbild; und der Verlauf der Tankfüllungen mit Fahrstrecke, Kosten und einem ACTUAL-Badge für km pro Liter.",
          "caption": "Web-App: Kameraschritt mit der Galerie als Ausweichoption, das Prüfformular nach echter OCR eines synthetischen Belegs und Kilometerzählers und der daraus entstandene Verlauf.",
        },
        {
          "alt": "Ablaufdiagramm der Web-App: Belegfoto, Kilometerzählerfoto, Server-OCR, dann ein Prüfschritt durch einen Menschen; beim Speichern weist der Server einen rückläufigen Kilometerstand mit 400 zurück und markiert Duplikate mit 409, berechnet Strecke und Verbrauch bei vollem Tank, und das Dashboard berechnet ACTUAL- und ESTIMATED-Werte neu.",
          "caption": "Der Web-Pfad für Tankfüllungen in der umgesetzten Form, einschließlich der Serverregeln beim Speichern.",
        },
      ],
    },
    {
      "heading": "Gemessen, geschätzt oder nicht verfügbar",
      "body": [
        "Der Kraftstoffverbrauch wird nur bei einem vollen Tank ohne vorher ausgelassene Tankfüllung gespeichert; bei einer Teilfüllung ist Strecke geteilt durch Liter bedeutungslos. Der wahrscheinlich im Tank befindliche Kraftstoff wird von Tankfüllung zu Tankfüllung fortgeschrieben (vorherige Schätzung plus getankte Liter minus Strecke geteilt durch Durchschnittsverbrauch, begrenzt auf die Tankgröße), und die Reichweite ergibt sich daraus. Beides ist als ESTIMATED gekennzeichnet.",
        "Die letzte Änderung am Projekt hat jeden Standardwert entfernt, der fehlende Daten ersetzte. Früher zeigte ein neues Fahrzeug einen Tankstand von 75% und einen Verbrauch von 10 oder 25 km/L, den es nie gemessen hatte, und diese Zahlen flossen in Reichweite und Tankziel ein. Jetzt liefert die Engine nichts, die Karte zeigt „Not available“, und die App bittet stattdessen um eine Tankfüllung.",
      ],
    },
    {
      "heading": "Konten und Synchronisierung unter iOS",
      "body": [
        "Die iOS-App arbeitet mit lokalen Daten ohne Konto. Die Anmeldung erfolgt mit Google über Supabase, ausgeführt in der Authentifizierungssitzung des Systems, sodass weder ein Google-SDK noch ein Client-Secret in der App ausgeliefert wird; Tokens und die Supabase-Konfiguration liegen ausschließlich im Schlüsselbund. Ein früherer Build leitete auf dem Telefon eine Benutzer-ID aus der E-Mail-Adresse ab. Diese ID existierte in keiner Datenbank, daher hätte jede Row-Level-Security-Policy sie abgelehnt; sie wurde durch die echte Supabase-Identität ersetzt.",
        "Die Cloud-Synchronisierung ist standardmäßig aus, sodass sich die Anmeldung prüfen lässt, ohne einen einzigen Datensatz hochzuladen. Wird sie eingeschaltet, gehen Datensätze in Supabase-Tabellen, deren Policies jede Zeile auf ihren Besitzer beschränken, Löschungen werden als Tombstones übertragen, damit ein offline entfernter Datensatz nicht zurückkehrt, Fotos werden einmal hochgeladen, und Änderungen werden in eine Warteschlange gestellt, solange das Telefon offline ist.",
      ],
      "note": "Die iOS-App konnte für diese Beschreibung weder gebaut noch ausgeführt werden (der Prüfrechner läuft unter Windows), und das Projekt hat keine automatisierten iOS-Tests. Das hier beschriebene Verhalten stammt aus dem Quellcode.",
    },
    {
      "heading": "Architektur",
      "body": [
        "Die drei Teile teilen noch keinen gemeinsamen Live-Datenpfad. Die iOS-App hält ihre Daten auf dem Telefon und synchronisiert optional mit Supabase. Die Web-App ruft zehn REST-Routen auf, die von Prisma und PostgreSQL gestützt werden, wenn eine Datenbank konfiguriert ist, andernfalls von einem In-Memory-Speicher. Das Express-Backend ist eine API auf einer eigenen PostgreSQL-Datenbank, die mit PGlite im selben Prozess läuft und daher keinen Datenbankserver braucht, mit JWT-Authentifizierung, versionierten Migrationen, einem Audit-Log, Sync-Tombstones sowie Skripten für Backup, Wiederherstellung und Backup-Prüfung.",
      ],
      "figures": [
        {
          "alt": "Architekturdiagramm: eine native iOS-App mit SwiftUI-Views, einem lokalen Datenspeicher, Extraktion auf dem Gerät und einem Auth- und Sync-Manager, der optional mit Supabase Auth, PostgreSQL mit Row Level Security und Storage kommuniziert; eine Next.js-Web-App mit REST-Routen und serverseitiger OCR; und ein eigenständiges Backend mit Express und PGlite, gekennzeichnet als gebaut und getestet, aber mit keinem der beiden Clients verbunden.",
          "caption": "Was jeder Teil leistet, was optional ist und was noch nicht verbunden ist.",
        },
        {
          "alt": "Datenmodell-Diagramm der Web-App: Ein Vehicle hat viele Refills, OdometerChecks, Expenses und Maintenance-Einträge, die alle mit dem Fahrzeug gelöscht werden.",
          "caption": "Die fünf Modelle der Web-App. Reichweite, Kraftstoffbilanz und Fälligkeitsstatus werden berechnet, nicht gespeichert.",
        },
      ],
    },
    {
      "heading": "Wartung und Berichte",
      "body": [
        "Jedes Fahrzeug hat eigene Wartungspunkte mit einem Intervall in Kilometern, in Monaten oder beidem; ein Punkt ist überfällig, sobald eine der beiden Grenzen überschritten ist, sodass Reifen zeitlich überfällig sein können, obwohl sie streckenmäßig noch weit im Rahmen liegen. Berichte zeigen die monatlichen Kraftstoffkosten im Vergleich zu anderen Ausgaben sowie den Verbrauchstrend, und die Web-App exportiert Tankfüllungen, Ausgaben und den Wartungsplan als CSV.",
      ],
      "figures": [
        {
          "alt": "Zwei Smartphone-Screenshots der Web-App: der Wartungsplan mit einem Motorölwechsel, der um 34 km überfällig ist, und einem Reifenwechsel, der nach Datum überfällig ist; sowie die Berichtsseite für das Motorrad mit einem Balkendiagramm der monatlichen Ausgaben und einem Liniendiagramm des Kraftstoffverbrauchs.",
          "caption": "Web-App: Wartungspunkte, fällig nach Strecke oder Datum, und Berichte für das Motorrad.",
        },
      ],
    },
    {
      "heading": "Was schiefging und was ich daraus gelernt habe",
      "body": [
        "Standardwerte sind Behauptungen. Ein Tankstand von 75% und ein Verbrauch von 10 km/L wirkten als Platzhalter harmlos, lasen sich auf dem Bildschirm aber wie Messungen und flossen in jede spätere Schätzung ein. Seit sie entfernt sind, wirken neue Fahrzeuge leerer und die App ehrlicher.",
        "Ziffern auf Kilometerzählern verwirren die OCR. In einem Test der Web-Pipeline mit einer synthetischen Kilometeranzeige las der reine Ziffern-Durchlauf 053261 als 953261. Die Plausibilitätsprüfung gegen den vorherigen Wert verwarf das, und 53,261 wurde verwendet. Mehrfach zu lesen und das Fachwissen entscheiden zu lassen, hat das Ergebnis erst brauchbar gemacht.",
        "Tests, die von Zustand abhängen, sind fragil. Die API- und Sicherheits-Suites des Backends bestehen 64 von 64, aber erst, nachdem die Datenbank migriert und mit Seed-Daten befüllt wurde; auf einem frischen Checkout schlagen sie fehl. Der nächste Schritt ist, dass die Suite ihre eigene Datenbank anlegt.",
      ],
    },
    {
      "heading": "Tests und Verifizierung",
      "body": [
        "Auf einem frischen Klon des neuesten Commits: Das Testskript der Web-Berechnungs-Engine besteht 21 von 21 (12 Szenarien und 9 Regressionsprüfungen); TypeScript, ESLint auf dem Web-Quellcode und der Produktions-Build laufen durch; das Backend besteht nach Migration und Seed 12 Datenbank-, 35 API- und 17 Sicherheits-Checks. Die Sicherheits-Checks decken fehlende, gefälschte und abgelaufene Tokens ab, den Zugriff auf Datensätze anderer Nutzer, SQL-Injection in Pfaden und Request-Bodies, fehlerhaftes JSON und ungültige Kennungen. Die Web-Screens hier stammen aus einem lokalen Produktions-Build dieses Commits, einschließlich eines echten OCR-Aufrufs auf einem synthetischen Beleg.",
        "Nicht verifiziert: die iOS-App (kein macOS-Rechner und kein XCTest-Target), die Supabase-Anmeldung und Row Level Security in einem Live-Projekt sowie ESLint über das gesamte Repository, das 30 Fehler in den CommonJS-Skripten des Backends meldet, weil die Root-Konfiguration sie nicht ausschließt.",
      ],
    },
  ],
  "status": [
    {
      "label": "Web-App: fotobasierte Tankfüllung, OCR, Engine, Schutzprüfungen, Wartung, Berichte",
      "detail": "Live auf Vercel unter drivekeep-gamma.vercel.app, aus dem main-Branch ausgerollt und durch die Engine-Tests abgedeckt. Sie hat noch keine Anmeldung.",
    },
    {
      "label": "iOS-App mit Extraktion auf dem Gerät",
      "detail": "Quellcode für die Hauptscreens vollständig; während dieser Prüfung weder gebaut noch ausgeführt, und keine automatisierten iOS-Tests.",
    },
    {
      "label": "iOS-Anmeldung und Cloud-Synchronisierung (Supabase, RLS)",
      "detail": "Umgesetzt und standardmäßig aus. Hier nicht gegen ein Live-Supabase-Projekt verifiziert.",
    },
    {
      "label": "Express-Backend mit PGlite",
      "detail": "64 von 64 Checks bestehen nach Migration und Seed. Mit keiner der beiden Apps verbunden.",
    },
    {
      "label": "Web-Anmeldung und ein gemeinsames Backend",
      "detail": "Noch nicht gebaut.",
    },
    {
      "label": "Live-Aktualisierung der Kraftstoffpreise",
      "detail": "Nicht gebautes Roadmap-Konzept (nur eine Idee); derzeit gibt es weder eine externe Scraping-Pipeline noch eine Anbindung an eine Regierungs-API oder einen Hintergrundprozess.",
    },
  ],
  "limitations": [
    "Die iOS-App ist weder im App Store noch über TestFlight veröffentlicht.",
    "Die ausgerollte Web-App hat keine Anmeldung; ihre API ist für jeden offen, der sie erreichen kann.",
    "OCR-Fehler beim Kilometerstand in der Web-Pipeline (src/lib/ocr.ts): Kandidatenzahlen, die 'trip' enthalten oder naiv aufsteigend sortiert werden, können Tageskilometer fälschlich als Gesamtkilometerstand einstufen, wenn mehrdeutige Kandidatenzahlen auf Belegen erscheinen; die Behebung wartet auf eine formale mehrzeilige Heuristik.",
    "Die Live-Aktualisierung der Kraftstoffpreise ist weiterhin ein nicht gebautes Roadmap-Konzept (nur eine Idee; weder API noch Scraping-Pipeline umgesetzt).",
    "Die drei Teile halten getrennte Daten: Die iOS-App nutzt Supabase, die Web-App ihre eigene Datenbank, und das Backend wird von keiner der beiden genutzt.",
    "Keine automatisierten iOS-Tests, und die iOS-App wurde für diese Beschreibung nicht gebaut.",
    "Die Backend-Tests benötigen eine migrierte und mit Seed-Daten befüllte Datenbank.",
    "Web: Tankfüllungen und Ausgaben können weder bearbeitet noch gelöscht werden, und die Summe in Reports lässt die Wartung aus, während das Dashboard sie einbezieht.",
    "Das Repository ist privat. Zugang kann auf Anfrage gewährt werden.",
  ],
  "roadmap": [
    "Ein Backend für beide Apps",
    "Anmeldung für die Web-App",
    "Unit-Tests für die iOS-Berechnungs-Engine und die Extraktion",
    "Backend-Tests, die ihre eigene Datenbank anlegen",
    "Bearbeiten und Löschen von Tankfüllungen und Ausgaben",
  ],
  "links": [
    {
      "label": "Live-Web-App",
    },
    {
      "label": "GitHub-Profil (DriveKeep-Repository ist privat)",
    },
  ],
};
