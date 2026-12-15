// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS Print Engine: Etikettendruck per Web Bluetooth",
  "fullName": "Offline-first-Arbeitsplatz für den Etikettendruck an der RPOMS-Aufbereitungslinie",
  "tagline": "Router scannen, und das richtige Etikett kommt heraus: eine Browser-App, die einen Bluetooth-Thermodrucker ohne Server dazwischen ansteuert.",
  "summary": "Eine Progressive Web App in TypeScript und React, die jeden PC mit Chrome und Bluetooth in eine Etikettenstation für einen NIIMBOT B1 Pro verwandelt. Ein USB-Scanner liest die Seriennummer eines Routers, eine Regel aus Präfix und Länge bestimmt das Modell, eine feste Vorlage im Format 50 × 30 mm wird in das Raster des Druckers gerendert und über eine dauerhafte Web-Bluetooth-Session gedruckt. Der Druckpfad berührt nie das Netzwerk, die App startet offline aus Cache und IndexedDB, und ein Backend aus Node.js und PostgreSQL ergänzt Google-Anmeldung, Geräte-Provisionierung und Synchronisierung. Deployt auf einem selbst gehosteten Ubuntu-Server hinter nginx, mit einem zweiten Modul, das QR-Geräteetiketten für das Inventarsystem ITMS des Technologieunternehmens druckt, und einer Verbindung, über die RPOMS Router-Etiketten an den laufenden Engine-Tab sendet. Mein eigenes, unabhängiges Projekt: 430 App-Tests bestanden in der CI am 29. November 2026 und 39 Backend-Tests im letzten CI-Lauf, der sie ausgeführt hat, am 10. November 2026.",
  "hrOverview": {
    "valueProposition": "Offline-first-Arbeitsplatz im Browser, der einen Bluetooth-Thermodrucker an der Produktionslinie ohne jede Server-Latenz ansteuert.",
    "role": "Alleinentwickler",
    "roleScope": "Hardware-Protokolltreiber, Canvas-2D-Renderer, Offline-PWA & Backend",
    "context": "Enterprise Device Circularity Programme (Hardware-Arbeitsplatz)",
    "highlights": [
      "Manuelle Handy-Apps und Tabellen durch einen Browser-Arbeitsplatz ersetzt, bei dem ein einziger Scan den Druck auslöst",
      "Deterministische Modellerkennung aus Präfix und Länge der Barcode-Seriennummer, ohne Netzwerkaufrufe",
      "PWA-Architektur, die grundsätzlich offline funktioniert und aus Service Worker und IndexedDB startet und druckt",
      "Durchgehendes Management der Web-Bluetooth-Session, das Papierrücklauf und ruckelnden Vorschub zwischen Etiketten beseitigt",
      "Canvas-first-Vorlageneditor mit automatischem Einfrieren per Raster-Hash, der die Ausrichtung der physischen Etiketten garantiert",
      "Deployt und in Betrieb auf einem selbst gehosteten Ubuntu-Server (nginx, systemd, PostgreSQL) mit Google-Anmeldung, rollengeschützten Admin-Seiten, Rate Limiting bei der Anmeldung und einem Audit-Log",
      "Eine Relay-Seite lässt eine andere Webanwendung ein Etikett an den geöffneten, verbundenen Arbeitsplatz senden; so druckt das ITMS des Technologieunternehmens Geräteetiketten",
      "Verifikation: 430 App-Tests bestanden in der CI am 29. November 2026 und 39 Backend-Tests im letzten CI-Lauf, der sie ausgeführt hat (10. November), mit simuliertem Drucker, Headless-Chrome-Prüfungen und Tests des PostgreSQL-Stores",
    ],
    "technologies": [
      "TypeScript",
      "React 19",
      "Web Bluetooth",
      "Canvas 2D",
      "IndexedDB",
      "Vite 8",
      "Workbox",
      "Vitest",
    ],
  },
  "role": "Alleinentwickler",
  "roleScope": "Hardware-Protokolltreiber, Canvas-2D-Renderer, Offline-PWA & Backend",
  "period": "September 2026 – heute (deployt; Hardware-Validierung läuft)",
  "affiliation": "Programm „Enterprise Systems & Refurbishment“",
  "ecosystem": {
    "label": "Verwandte Systeme",
    "systems": [
      {
        "relation": "Inventarsystem des Unternehmens, Druckintegration live",
        "summary": "Das Inventarverwaltungssystem des Technologieunternehmens, entwickelt von einem anderen Entwickler und von mir betreut. Es druckt Geräteetiketten über das Relay dieser Engine; gemergt und deployt am 4. Oktober 2026.",
      },
      {
        "relation": "Übergeordnetes System, Router-Etiketten über die RPOMS-Verbindung",
        "summary": "Die Druckseite von RPOMS öffnet einen benannten Print-Engine-Tab und sendet jeden gespeicherten Scan als Etikettenanfrage über einen First-Party-Kanal; der Tab mit dem verbundenen Drucker antwortet. Auf Seite der Engine live seit 19. Oktober 2026.",
      },
    ],
  },
  "tech": [
    "TypeScript",
    "React 19",
    "Vite 8",
    "Web Bluetooth",
    "Canvas 2D",
    "IndexedDB",
    "Service Worker (Workbox)",
    "Node.js 24",
    "PostgreSQL",
    "Google OpenID Connect",
    "nginx / Ubuntu",
    "Vitest",
  ],
  "techGroups": [
    {
      "label": "Arbeitsplatz-App",
      "items": [
        "TypeScript",
        "React 19",
        "Vite 8",
        "Tailwind CSS v4",
        "Lucide-Icons",
      ],
    },
    {
      "label": "Print Engine (Kern ohne Framework)",
      "items": [
        "Web Bluetooth",
        "NIIMBOT-B1-Pro-Protokoll",
        "Canvas-2D-Rendering",
        "Code-128-Encoder",
        "qrcode",
        "Druckwarteschlange",
        "Web-Worker-Timer",
        "BroadcastChannel-Relay",
        "Strukturiertes Tracing",
      ],
    },
    {
      "label": "Offline & Speicher",
      "items": [
        "IndexedDB",
        "Service Worker (vite-plugin-pwa / Workbox)",
        "Web-App-Manifest",
      ],
    },
    {
      "label": "Backend (optional)",
      "items": [
        "Node.js 24 http",
        "PostgreSQL (pg)",
        "Google OIDC mit PKCE",
        "HMAC-signierte Sessions",
        "Geräte-Tokens",
      ],
    },
    {
      "label": "Hosting",
      "items": [
        "Selbst gehosteter Ubuntu-Server",
        "nginx",
        "systemd",
        "Skripte für Deploy, Backup und Wiederherstellung",
      ],
    },
    {
      "label": "Verifikation",
      "items": [
        "Vitest",
        "fake-indexeddb",
        "Simulierter Drucker",
        "Headless Chrome (DevTools-Protokoll)",
        "GitHub Actions",
      ],
    },
  ],
  "highlights": [
    "Ein Scan druckt ein Etikett: Enter schließt den Scan ab, es gibt keinen zweiten Klick, im Fast-Modus keine Vorschau und nirgends eine Abfrage der Seriennummer",
    "Die Modellerkennung arbeitet mit Präfix plus Länge, das längste Präfix gewinnt; eine unbekannte Seriennummer wird als solche gemeldet, und nichts wird gedruckt",
    "Eine Bluetooth-Session für die ganze Schicht: Etiketten in der Warteschlange gehen als ein zusammenhängender Druckauftrag hinaus, und jedes wird als erledigt markiert, sobald der Seitenzähler des Druckers es passiert",
    "Ein Auftrag, den der Drucker angenommen, aber nicht bestätigt hat, wird als Uncertain markiert und einer Person überlassen; nichts wird je automatisch nachgedruckt",
    "Die vier ausgelieferten Etikettenvorlagen sind durch einen Test eingefroren, der ihr JSON und ihr gerendertes Raster hasht; eine Designänderung lässt den Build scheitern",
    "Ein Schutztest schlägt fehl, wenn irgendetwas im Pfad Scan → Druck eine Netzwerkanfrage stellt",
    "Startet und rendert bei gezogenem Netzwerkkabel aus dem Cache, belegt durch einen automatisierten Headless-Chrome-Test, der die Verbindung trennt und neu lädt",
    "Google ist der Identity Provider, RPOMS die Autorität: Neue Nutzer beginnen im Status ausstehend, Administratoren aktivieren sie, Arbeitsplätze werden mit widerrufbaren, gehashten Geräte-Tokens provisioniert",
    "RPOMS-Verbindung: Eine RPOMS-Seite öffnet einen benannten Engine-Tab, der Etikettenanfragen von zugelassenen RPOMS-Origins selbst über einen First-Party-BroadcastChannel beantwortet; eine verlorene Antwort wird als unbekannt gemeldet, nie als gedruckt",
    "Vorlagen-Routing nach Kategorie: Eine RPOMS-Druckanfrage kann eine Kategorie mitführen, die ein Administrator einer Etikettenvorlage zugeordnet hat; ohne Kategorie oder ohne verwendbare Kategorie wird das Etikett mit der Standardvorlage gedruckt (hinzugefügt vom 27. bis 29. November 2026)",
    "Releases sind abgesichert: Migrationen sind ein separat freigegebener Schritt, Deploys führen Typecheck, Tests und Builds aus, bevor der Dienst neu startet, Wiederherstellungen löschen nie die Live-Datenbank, und der Health-Endpunkt meldet den deployten Commit",
  ],
  "workflow": [
    "Router scannen",
    "Modell aus der Seriennummer erkennen",
    "Eingefrorene Vorlage auflösen und rendern",
    "Hinter laufenden Druckaufträgen einreihen",
    "Über die offene Bluetooth-Session drucken",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "An der Aufbereitungslinie, die RPOMS steuert, bekommt jeder bearbeitete Router einen Aufkleber mit Modellname und Seriennummer als Barcode, und jeder gepackte Karton einen mit seiner Nummer als QR-Code. Der Drucker ist ein NIIMBOT B1 Pro, ein kleiner Bluetooth-Thermodrucker für Etiketten im Format 50 × 30 mm. Die Print Engine ist der Arbeitsplatz, der diese Etiketten erzeugt: eine Progressive Web App, die in Chrome oder Edge läuft, über Web Bluetooth mit dem Drucker spricht und weiterarbeitet, wenn das Internet es nicht tut.",
        "Sie wurde zunächst eigenständig gebaut, mit einer klar definierten Grenze zu RPOMS, sodass Druckerprotokoll, Etiketten-Rendering und Warteschlange getestet und validiert werden konnten, ohne ein System im täglichen Einsatz anzufassen. Seit dem 19. Oktober 2026 sendet RPOMS Router-Etiketten über diese Grenze.",
      ],
      "figures": [
        {
          "alt": "Die Router-Seite der RPOMS Print Engine: ein großes Scanfeld, eine Statuskarte mit NIIMBOT B1 Pro Not connected und einem Connect-Button sowie daneben eine leere Druckwarteschlange.",
          "caption": "Der gesamte Bildschirm der Mitarbeitenden: ein Scanfeld, der Druckerstatus, die Warteschlange. Nichts Technisches.",
        },
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Der Weg des Herstellers zu diesem Drucker ist seine eigene Handy-App, in der Praxis gespeist aus einer Tabelle, die das Modell aus der Seriennummer ermittelte. Das bedeutet eine Interaktion pro Etikett, auf einem Handy, mit der Modelllogik in einer Formel. Das passt nicht zu jemandem, der einen Router nach dem anderen scannt, und macht die Richtigkeit jedes Etiketts vom Abtippen abhängig.",
        "Die Anforderung war unmissverständlich: Seriennummer mit dem USB-Scanner scannen, und das richtige Etikett kommt heraus. Fortlaufend, auf einem gewöhnlichen PC, ohne Hersteller-App, Tabelle oder Server zwischen Scan und Drucker.",
      ],
    },
    {
      "heading": "Rahmenbedingungen, die es geprägt haben",
      "body": [
        "Web Bluetooth ist der einzige Weg, einen Bluetooth-Drucker ohne Installation aus einem Browser zu erreichen, und es hat Grenzen: nur Chromium-Browser auf dem Desktop, HTTPS oder localhost und eine native Geräteauswahl, die die Seite weder gestalten noch selbst öffnen kann. Die App ist um diese Grenzen herum entworfen statt gegen sie: Die Auswahl gehört Chrome, alles davor und danach der App.",
        "Das Etikettendesign war von Anfang an festgelegt. Der Owner hatte eine Vorlage, die den bereits verwendeten Etiketten entsprach, und die Vorgabe für jede spätere Änderung lautete, dass sich der physische Ausdruck nicht verschieben darf. Diese Vorgabe wurde zum Test: JSON und gerendertes Raster jeder ausgelieferten Vorlage werden gegen eine Baseline gehasht, und jede Abweichung lässt die Suite scheitern.",
        "Der Druck musste von allem anderen unabhängig sein. Die Linie darf nicht stillstehen, weil ein Server ausgefallen oder das Internet weg ist; deshalb ist der kritische Pfad vom Scan zum Drucker grundsätzlich lokal, und ein Test beweist, dass er keine Netzwerkanfrage stellt.",
      ],
    },
    {
      "heading": "Funktionsweise",
      "body": [
        "Ein an ein Eingabefeld gebundener Scanner-Service schließt einen Scan bei Enter, Tab, Leerraum, einem eingefügten Zeilenumbruch oder einer kurzen Pause nach Zeichen in Maschinengeschwindigkeit ab, sodass Scanner mit unterschiedlichen Suffix-Einstellungen alle funktionieren und eine tippende Person nie automatisch abgeschickt wird. Der Workflow erkennt das Modell, löst die Vorlage auf und rendert sie in einer Promise-Kette, sodass Scans während eines laufenden Drucks der Reihe nach verarbeitet werden statt verloren zu gehen.",
        "Die Erkennung ist eine Regeltabelle: Ein Präfix der Seriennummer und eine exakte Länge benennen ein Modell, das längste passende Präfix gewinnt. Eine Abfrage der Seriennummer in einer Datenbank gibt es bewusst nicht; die Linie druckt für jeden Router, der zu einer Regel passt, und eine unbekannte Seriennummer erzeugt die Meldung “No matching detection rule.” und sonst nichts.",
        "Die Warteschlange hält eine Druckersession offen. Etiketten, die warten, während der Drucker beschäftigt ist, werden als ein zusammenhängender Druckauftrag mit zwei Seiten Vorlauf gesendet; das verhindert, dass das Papier zwischen den Etiketten vor- und zurückgezogen wird. Der Treiber fragt den Seitenzähler des Druckers ab und meldet ihn; die Warteschlange markiert jedes Etikett als erledigt, sobald der Zähler es passiert. Bricht eine Verbindung ab, nachdem der Drucker einen Auftrag angenommen hat, werden die Etiketten, die der Zähler nicht erreicht hat, als Uncertain markiert und warten darauf, dass eine Person Reprint oder Discard wählt.",
      ],
      "figures": [
        {
          "alt": "Die Seite Detection rules: ein Formular zum Hinzufügen einer Regel mit Präfix, Länge und Modellname, ein Testfeld, das eine Seriennummer dem Enterprise Dual-Band Wi-Fi 6 Gateway mit Präfix und Länge zuordnet, und eine Tabelle der aktuellen Regeln.",
          "caption": "Erkennungsregeln: Präfix plus Länge, das längste Präfix gewinnt. Das Testfeld zeigt, worauf ein Scan aufgelöst würde, ohne zu drucken.",
        },
      ],
    },
    {
      "heading": "Vorlageneditor",
      "body": [
        "Administratoren bearbeiten Vorlagen in einem Canvas-first-Editor: Das Etikett füllt den Bildschirm, eine schwebende Icon-Leiste fügt Text, Bilder, Barcodes, QR-Codes, Linien und Rechtecke hinzu, und Ebenen und Eigenschaften liegen in Schubladen, die geschlossen bleiben, bis man sie braucht. Eine kontextuelle Leiste über dem ausgewählten Element zeigt nur dessen Steuerelemente. Felder erscheinen als lesbare Chips, Serial number und Model, die Vorlagensyntax selbst bleibt unter Advanced.",
        "Der Editor ändert nur den Entwurf des Administrators. Die ausgelieferten Vorlagen können sich nicht unbemerkt ändern, weil der Freeze-Test bei jedem Lauf ihr gerendertes Raster mit der akzeptierten Baseline vergleicht.",
      ],
      "figures": [
        {
          "alt": "Der Vorlageneditor mit dem Router-Etikett auf der ganzen Zeichenfläche: Logo des Telekommunikationsanbieters, Trennlinie, Modelltext, Code-128-Barcode und Seriennummerntext. Über dem Etikett schwebt eine Werkzeugleiste, darunter eine Zoom-Steuerung.",
          "caption": "Der Editor ohne Auswahl: Das Etikett ist das Produkt, die Werkzeuge schweben.",
        },
        {
          "alt": "Der Vorlageneditor mit ausgewähltem Modelltext: eine kontextuelle Leiste mit Steuerelementen für Schriftart, Größe, Fett und Ausrichtung, links die geöffnete Ebenen-Schublade und rechts die geöffnete Eigenschaften-Schublade, die das Feld Model als Chip zeigt.",
          "caption": "Auswahl des Modelltexts: eine kontextuelle Leiste, die Ebenen-Schublade und der Inspektor mit Feld-Chips statt Vorlagensyntax.",
        },
      ],
    },
    {
      "heading": "Grundsätzlich offline",
      "body": [
        "Der erste Online-Besuch installiert einen Service Worker, der den gesamten Build cacht, einschließlich der Schriften und des Logos, die die Vorlagen brauchen. Vorlagen, Erkennungsregeln, Einstellungen, Druckhistorie und ausstehende Änderungen liegen in der IndexedDB des Arbeitsplatzes. Danach öffnen die Mitarbeitenden die App und arbeiten; bei gezogenem Netzwerkkabel startet die App aus dem Cache, erkennt, rendert und druckt aus lokalen Daten.",
        "Ein automatisierter Test beweist das: Headless Chrome lädt die gebaute App online, wartet auf den Worker, trennt das Netzwerk auf Protokollebene, lädt neu und prüft, dass die Router-Seite startet, die Vorlage aus dem Cache rendert und das Diagnosepanel Offline Ready meldet.",
      ],
      "figures": [
        {
          "alt": "Das System-Panel des Administrators mit Offline Ready: YES und Zeilen für gecachte Assets, Service Worker, lokale Datenbank, Erkennungsregeln, Vorlagen, Bluetooth, ausstehende und letzte Synchronisierung sowie einer Offline-Anzeige in der Kopfzeile.",
          "caption": "Die Bereitschaftsprüfung des Administrators, aufgenommen bei getrenntem Netzwerk: Alles, was der Druckpfad braucht, ist lokal.",
        },
      ],
    },
    {
      "heading": "Identität, Provisionierung und Synchronisierung",
      "body": [
        "Für eine Flotte von Stationen bietet ein optionales Backend auf dem eigenen Ubuntu-Server des Unternehmens Google-Anmeldung, RPOMS-Autorisierung, Geräte-Provisionierung und Synchronisierung. Google ist der Identity Provider; RPOMS entscheidet, wer drucken darf. Ein neuer Nutzer beginnt im Status ausstehend, sofern er nicht auf der Allowlist steht, ein Administrator aktiviert ihn, und die erste aktive Anmeldung provisioniert den Arbeitsplatz im Hintergrund mit einer Geräteidentität und einem widerrufbaren, gehashten Token. Die lokale Session hält die Station danach dreißig Tage nach der letzten Online-Prüfung offline nutzbar.",
        "Die Synchronisierung ist local-first und läuft mit eigenem Timer, nie im Druckpfad: Lokale Schreibvorgänge kommen zuerst, die Engine überträgt Druckhistorie und Änderungen und holt dann die Konfiguration, wenn der Server eine neuere Version hat. Die Konfliktregel ist festgeschrieben: Bei Vorlagen gewinnt der letzte Schreibvorgang nach Zeitstempel, wobei die unterlegene lokale Änderung neben der gewinnenden erhalten bleibt; bei Regeln gewinnt der Server, mit lokaler Sicherung; Einstellungen werden nie synchronisiert. Ohne Backend-URL läuft die App eigenständig, und so wird die Hardwarearbeit erledigt.",
        "Die Synchronisierung wurde nach dem Build vom 19. Oktober, am 27. und 28. November 2026, gehärtet. Ein Ereignis, das der Server fünfmal ablehnt, wird geparkt: mit seinem Grund aufbewahrt, nicht mehr gesendet und blockiert keine neueren Ereignisse mehr. Netzwerkfehler zählen dabei nie mit. Ein Arbeitsplatz, der auf Synchronisierungsdaten sitzt, die er nie senden kann, bietet jetzt eine bestätigte Aktion in der App, die die nicht gesendeten Synchronisierungsdaten verwirft und neu vom Server synchronisiert, während Session, Geräteidentität, Druckhistorie und Einstellungen unangetastet bleiben.",
      ],
      "note": "Das Backend wurde gegen einen gefälschten Identity Provider und einen In-Memory-Store gebaut und getestet und dann deployt: Es läuft jetzt auf einem selbst gehosteten Ubuntu-Server hinter nginx und systemd, mit konfiguriertem PostgreSQL-Store und Google-Anmeldung, und sein Health-Endpunkt meldet beides. Die Tests des PostgreSQL-Stores laufen in der CI außerdem gegen ein echtes Postgres 16. Ein vollständiger Durchlauf aus Anmeldung, Aktivierung und Provisionierung in Produktion wurde noch nicht festgehalten.",
    },
    {
      "heading": "Geräteetiketten und ein Druck-Relay für andere Anwendungen",
      "body": [
        "Ein zweites Modul entstand aus einem anderen Problem. Der Etikettendruck war für ITMS, das Inventarverwaltungssystem des Technologieunternehmens, zum Problem geworden, und mein Vorgesetzter bat mich, es zu lösen. Das Modul druckt einen QR-Code der Barcode-SKU jedes Geräts mit dessen Gruppen-SKU und Logo. Es hat ein eigenes Dashboard, Seiten für Schnell- und Direktdruck, Auftragshistorie, Drucker, Vorlagen und Einstellungen, und der Zugriff auf jedes Modul wird pro Nutzer von einem Super-Admin freigegeben und auf dem Server erzwungen.",
        "Am 27. und 28. November 2026 kam eine dritte Funktion hinzu, nur für Super-Administratoren: ein eigenständiger Etikettendesigner für Etiketten im Format 50 × 30 mm, mit eigenen Vorlagen, Druckläufen und Historie. Er ist rein lokal. Seine Daten bleiben auf dem Arbeitsplatz und werden nie synchronisiert, daher hat er keine Server-API.",
        "Andere Webanwendungen drucken über eine Relay-Seite, statt direkt mit dem Drucker zu sprechen. Die aufrufende Seite öffnet das Relay mit den Etikettendaten, das Relay übergibt den Auftrag über einen Same-Origin-BroadcastChannel an den Print-Engine-Tab, der bereits die Bluetooth-Verbindung hält, und ein Web Lock stellt sicher, dass genau ein offener Tab antwortet. Das Relay wartet auf das tatsächliche Ergebnis des Druckers und meldet es zurück, und es lehnt sofort ab, wenn kein Drucker verbunden oder die Warteschlange pausiert ist, statt einen eingereihten Auftrag als gedruckt zu melden.",
        "Ich habe auch die andere Seite dieser Integration in ITMS gebaut, einer Next.js- und Supabase-Anwendung, die ein anderer Entwickler im Unternehmen entwickelt hat und die ich betreue und warte: einen kleinen Druckdienst, der die SKUs validiert und das Relay öffnet, sowie Druck-Buttons im Formular für neue Geräte, in den Gerätedetails und in der Geräte-Schublade. Die Print Engine selbst, einschließlich dieses Moduls, ist meine eigene, unabhängige Entwicklung.",
      ],
      "note": "Die ITMS-Änderungen wurden am 4. Oktober 2026 in ITMS gemergt und deployt.",
    },
    {
      "heading": "Was schiefging und was ich daraus gelernt habe",
      "body": [
        "Der Drucker schob das Papier zwischen den Etiketten heraus und zog es wieder zurück. Ursache war ein Druckauftrag pro Etikett; die Lösung waren mehrseitige Aufträge mit Vorlauf, und fortlaufender Druck wurde zum Standard. Das eigene Session-Modell des Geräts zu treffen war wichtiger als jede Timing-Feinjustierung.",
        "Ein Scanner sendete kein Enter, sodass sechs Seriennummern als ein einziger Wert ankamen und abgelehnt wurden. Ein Scanner-Testpanel, das rohe Tastenereignisse aufzeichnet, zeigte, was das Gerät tatsächlich sendete, und der Scan-Service beendet einen Scan jetzt bei jedem der Suffixe, die Scanner verwenden.",
        "Der Offline-Build cachte nichts, und zwar stillschweigend. Der Worker war aktiv, der Cache leer, und das Neuladen zeigte die Fehlerseite von Chrome. Erst das Anhängen an den Service Worker über das DevTools-Protokoll brachte einen Workbox-Fehler zutage: ein doppelter Precache-Eintrag für das Logo, einmal per Glob und einmal explizit gelistet. Prüfen Sie, was der Worker gecacht hat, nicht, ob er sich registriert hat.",
        "Ein Performance-Gate meldete bei identischem Code Regressionen bei Metriken von wenigen Millisekunden. Einzelläufe dieser Größenordnung sind Timer-Jitter; das Gate vergleicht jetzt Mediane aus drei Läufen und ignoriert alles unter einer Untergrenze von zehn Millisekunden.",
        "Etiketten wurden von etwa vier Sekunden auf dreizehn oder mehr langsamer, sobald der Tab des Arbeitsplatzes im Hintergrund war. Chrome drosselt Timer in verborgenen Tabs, und Bluetooth-Taktung und Statusabfragen waren einfache Timer. Diese Wartezeiten laufen jetzt in einem eigenen Web Worker, der nicht auf dieselbe Weise gedrosselt wird: Fünfzig Wartezeiten von zehn Millisekunden in einem verborgenen Tab sanken von 49.5 Sekunden auf 0.84, und Etiketten brauchten wieder etwa vier Sekunden.",
      ],
    },
    {
      "heading": "Tests und Verifikation",
      "body": [
        "430 App-Tests und 39 Backend-Tests laufen ohne Drucker: Ein simulierter B1 Pro spricht das dokumentierte Protokoll, sodass Framing, Identifikation, Druckablauf, Fehlercodes, Wiederherstellung nach Verbindungsabbruch, Warteschlange, beide Workflows, Speicher, Offline-Bereitschaft, Auth, Synchronisierung und Backend alle in Node durchlaufen werden. Der Freeze-Test der Vorlagen und der No-Network-Schutz laufen mit, ein GitHub-Actions-Workflow schlägt fehl, wenn sich die Freeze-Baseline ändert, und die Tests des PostgreSQL-Stores laufen in der CI gegen einen Postgres-16-Service. Die App-Zahl stammt aus dem CI-Lauf vom 29. November 2026; die Backend-Zahl vom 10. November, dem letzten CI-Lauf, der die Backend-Tests ausgeführt hat.",
        "Zwei Headless-Chrome-Skripte prüfen, was Unit-Tests nicht können: den Offline-Start und das Verhalten des Editors in Desktop-, Tablet- und Handybreite. Ein Benchmark-Tool führt die Pipeline auf der Baseline vor dem Build und auf dem aktuellen Stand aus und schlägt bei Regressionen fehl.",
        "Am echten Drucker hat sich der B1 Pro in einer Session am 24. September 2026 verbunden, als Modell 4097 mit einem Druckkopf mit 576 Punkten identifiziert und ein Router-Etikett mit jeder Bestätigung gedruckt. Die Läufe mit mehreren Etiketten, mit Scanner und offline auf der Hardware sind der nächste Validierungsschritt, und die App zeichnet die Zeiten dafür selbst auf.",
      ],
      "figures": [
        {
          "alt": "Der Vorlageneditor mit der Vorlagenliste, die links zu einer schmalen Icon-Leiste eingeklappt ist, sodass die Etikettenfläche die volle Breite bekommt.",
          "caption": "Einer der Zustände, die die Headless-UI-Prüfung verifiziert: die Vorlagenliste als reine Icon-Leiste eingeklappt, die Zeichenfläche nimmt die Breite ein.",
        },
      ],
    },
  ],
  "status": [
    {
      "label": "Scan-to-Print, Erkennung, Warteschlange, Vorlagen, Editor",
      "detail": "Vollständig und von der automatisierten Suite abgedeckt. Einmal am echten Drucker verifiziert: Verbindung, Identifikation und ein Router-Etikett mit jeder Bestätigung.",
    },
    {
      "label": "Fortlaufender Druck auf dem physischen Drucker",
      "detail": "Implementiert und gegen den simulierten Drucker getestet. Die Läufe mit 10, 25, 50 und 100 Etiketten und die Scanner-Reihenfolge-Läufe auf dem B1 Pro sind der nächste Validierungsschritt; die Hardware-Testseite zeichnet ihre Zeiten auf.",
    },
    {
      "label": "Offline-Start und -Druck",
      "detail": "Der Start aus Cache und IndexedDB ist durch den automatisierten Headless-Test belegt. Derselbe Lauf mit verbundenem Drucker wurde noch nicht festgehalten.",
    },
    {
      "label": "Google-Anmeldung, Provisionierung und Synchronisierung",
      "detail": "Deployt mit konfiguriertem PostgreSQL-Store und Google-Anmeldung und in der CI gegen Postgres 16 getestet. Ein vollständiger Durchlauf aus Anmeldung, Aktivierung und Provisionierung in Produktion wurde noch nicht festgehalten.",
    },
    {
      "label": "Geräteetiketten-Modul und Druck-Relay",
      "detail": "Mit der Engine deployt: QR-Geräteetiketten, Zugriff pro Modul mit Freigabe durch einen Super-Admin und eine Relay-Seite, die das echte Ergebnis des Druckers an die aufrufende Seite zurückmeldet.",
    },
    {
      "label": "ITMS-Druckintegration",
      "detail": "Druck aus dem Formular für neue Geräte, den Gerätedetails und der Geräte-Schublade über das Relay. In ITMS gemergt und am 4. Oktober 2026 deployt (Commit 0f67de6).",
    },
    {
      "label": "Produktions-Deployment",
      "detail": "Live seit 29. September 2026 unter print.rukon.dev und seit Oktober auch unter print.neksdev.tech, mit Anmeldung auf jedem Hostnamen, auf einem selbst gehosteten Ubuntu-Server: nginx, ein systemd-Dienst und PostgreSQL. Der Health-Endpunkt meldet den PostgreSQL-Store und die Google-Anmeldung.",
    },
    {
      "label": "Release 1.0.1: RPOMS-Verbindung mit mehreren Origins",
      "detail": "Veröffentlicht am 9. November 2026 und unter print.rukon.dev ausgeliefert (das Live-App-Bundle meldet 1.0.1): mehrere vertrauenswürdige RPOMS-Origins, die Druckseite von RPOMS wird vom Print-Engine-Tab beantwortet, den sie geöffnet hat, und eine Produktions-Engine, die Anfragen von lokalen Seiten ablehnt. Die Arbeit von Ende November (Vorlagen-Routing nach Kategorie, der eigenständige Etikettendesigner und die Härtung der Synchronisierung) liegt auf master nach dem Tag 1.0.1.",
    },
    {
      "label": "Dashboard, abgesicherte Deploys, freigegebene Migrationen",
      "detail": "Statistik-Dashboard pro Konto mit RPOMS-Bereichen; Deploy-Gates, Migrationen als separat freigegebener Schritt, eine Wiederherstellung, die nie löscht, und eine Update-Prüfung; mit 413 abgelehnte Sync-Übertragungen werden aufgeteilt und übergroße Ereignisse geparkt. Im Produktions-Build vom 19. Oktober.",
    },
    {
      "label": "Integration in RPOMS",
      "detail": "Die RPOMS-Verbindungsseite und der Tab-Einstieg beantworten Anfragen für Router-Etiketten von zugelassenen RPOMS-Origins, live seit 19. Oktober 2026; die Druckseite von RPOMS nutzt sie seit ihrem Release vom 20. Oktober.",
    },
  ],
  "limitations": [
    "Web Bluetooth bedeutet Chrome oder Edge auf Desktop oder Android; kein Firefox und kein iPhone.",
    "Stand 29. November 2026 schlägt der CI-Lauf auf master fehl: Die Schritte Dependency-Audit und Backend-Typecheck scheitern, daher laufen die Backend-Tests nach dem Typecheck nicht, während App-Typecheck, Tests und Build bestehen.",
    "Auf dem B1 Pro wurden echte Etiketten gedruckt, aber noch kein Lauf mit 10, 25, 50 oder 100 Etiketten, kein Scanner-Lauf und kein Offline-Lauf auf der Hardware ist festgehalten.",
    "Ein Geräte-Token in der IndexedDB des Arbeitsplatzes kann von jedem gelesen werden, der lokalen Zugriff auf diesen PC hat; die Gegenmaßnahme sind die Anmeldung am Betriebssystem und der serverseitige Widerruf.",
    "Das Repository ist privat. Zugang kann auf Anfrage gewährt werden.",
  ],
  "image": {
    "alt": "Wortmarke der RPOMS Print Engine",
  },
  "links": [
    {
      "label": "GitHub-Profil (das Print-Engine-Repository ist privat)",
    },
    {
      "label": "Artikel lesen",
    },
  ],
};
