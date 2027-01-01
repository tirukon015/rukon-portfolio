// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS: Betriebsmanagementsystem für die Router-Aufbereitung",
  "seoDescription": "Betriebsplattform für eine Router-Aufbereitungsanlage: Scan bei der Annahme, Packen in mehrere Kartons, QR-Lieferverfolgung und ein Append-only-Produktionsledger.",
  "fullName": "Router Production Operations Management System",
  "tagline": "Eine Betriebsplattform, in ihrer Form einem WMS/ERP ähnlich, die eine laufende Router-Aufbereitungslinie im Unternehmensumfeld steuert.",
  "summary": "Die Betriebsplattform, die an einer laufenden Router-Aufbereitungslinie manuelle Tabellen abgelöst hat: tägliches Produktionsreporting, das beim Speichern den Bestand abbucht, Nachverfolgung auf Seriennummernebene von der Annahme in nummerierte Kartons bis zur Auslieferung, automatisch erzeugte Lieferpapiere aus der Word-Vorlage des Büros, QR-Verifizierungsportale für Kunden, elektronischer Liefernachweis (ePOD), Echtzeit-Überwachung im Control Center und ein Portal für Bestandsanfragen des Ecommerce-Teams. Allein von mir konzipiert, gebaut, deployt und gewartet als Anwendung mit Next.js, TypeScript und PostgreSQL (Supabase): rund 173,000 Zeilen TypeScript, 62 Seiten und 157 API-Route-Handler sowie 3,692 automatisierte Tests, die in der CI bestehen.",
  "hrOverview": {
    "valueProposition": "Full-Stack-Betriebsplattform für eine Router-Aufbereitungsanlage im Unternehmensumfeld: Scan bei der Annahme, Reinigung mit Echtzeit-Audiosignalen, Packen in mehrere Kartons, QR-Lieferverfolgung mit mobilem ePOD und ein Append-only-Produktionsledger.",
    "role": "Leiter IT-Systeme & Betrieb",
    "roleScope": "IT-Systemarchitektur, Full-Stack-Entwicklung, Betrieb der Produktionslinie & Deployment",
    "context": "Enterprise Device Circularity Programme (Cyberjaya, Malaysien)",
    "highlights": [
      "Manuelle Tabellen durch eine einheitliche Betriebsplattform ersetzt, die Wareneingang, technische Annahme, Kartonverpackung, Versand, Kundenverfolgung und tägliches Reporting abdeckt",
      "Produktions-Release vom 4. November 2026: Lieferverfolgung & elektronischer Liefernachweis (ePOD) mit QR-Kundenportal, mobiler digitaler Unterschrift und privatem Blob-Speicher für Nachweise",
      "Releases Ende November: namentliche Konten für Mitarbeitende und Kunden mit per E-Mail versandten Einmalcodes, eine Zugriffsvorlage für Supervisor, ein Dashboard, das sich live über Server-Sent Events aktualisiert, und das Dashboard als herunterladbarer Tagesbericht im PDF- oder PNG-Format",
      "Control Center in Produktion seit 6. November 2026, mit einem Append-only-Produktionsledger, das über eingebettete CTEs innerhalb der Router-Move-Statements geschrieben wird: kein zusätzlicher Roundtrip und keine doppelten Einträge bei Wiederholungen",
      "Rückverfolgbarkeit auf Seriennummernebene vom Barcode-Scan bei der Annahme über den nummerierten Karton bis zum Versand, mit automatisch erzeugten Lieferscheinen aus der Word-Vorlage des Büros",
      "Echtzeit-Audiosignale in sechs Scanmodulen im Lager integriert, die den Scandurchsatz erhöhen und den prüfenden Blick auf den Bildschirm überflüssig machen",
      "Registry auf Staging mit 250,000 Routern lastgetestet (indizierte erste Seite unter 1 ms); vollständiger Backup-Dump und Wiederherstellung an einer Produktionskopie nachgewiesen",
      "Architektur für mehrfache Nacharbeit an der Hardware, die Router durch zweite Reparaturen verfolgt, ohne ihre ursprüngliche Eingangsidentität zu verlieren",
      "3,692 automatisierte Tests in 287 Testdateien bestehen in der CI (15. Dezember 2026), einschließlich echtem SQL gegen In-Process-PostgreSQL (PGlite)",
    ],
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS v4",
      "Zod",
      "Vitest",
      "PGlite",
    ],
  },
  "role": "Leiter IT-Systeme & Betrieb",
  "roleScope": "IT-Systemarchitektur, Full-Stack-Entwicklung, Betrieb der Produktionslinie & Deployment",
  "period": "Juli 2026 – heute",
  "affiliation": "Programm „Enterprise Systems & Refurbishment“",
  "home": {
    "line": "Eine durchgängige Produktions- und Betriebsplattform, die Bestand, Router-Aufbereitung, Mitarbeitereinsatz, Seriennummernverfolgung, Verpackung, Lieferung und Reporting in einem laufenden Geschäftsumfeld verwaltet.",
    "points": [
      "Alleiniger Entwickler und Systemarchitekt: konzipiert, gebaut, ausgerollt und betreibt sie in Produktion",
      "Seriennummernverfolgung von der Annahme über das Verpacken und die Lieferung bis zum elektronischen Liefernachweis",
      "Überwachung im Control Center auf einem Append-only-Produktionsledger, mit operativem Reporting",
      "Rund 173,000 Zeilen TypeScript und 3,692 automatisierte Tests, die in der CI bestehen",
    ],
  },
  "ecosystem": {
    "label": "RPOMS-Ökosystem",
    "systems": [
      {
        "relation": "Verwandtes System, gleiches Programm",
        "summary": "Ein Prüfsystem für Router-Oberflächen: Qualitäts-Gate für Fotos, ein Vision-Modell, das nur beobachtet, und eine deterministische Regel-Engine, die entscheidet. Eigenes Repository und eigene Datenbank; verbindet sich nie mit RPOMS. Deployt, in Produktion ist noch kein Modell aktiv.",
      },
      {
        "relation": "Subsystem, verlinkt von der Druckseite",
        "summary": "Etikettendruck per Scan auf einem NIIMBOT-B1-Pro-Thermodrucker direkt aus dem Browser über Web Bluetooth. Eigenständig deployt; die Druckseite von RPOMS sendet jeden gespeicherten Scan als Etikettenanfrage an den laufenden Engine-Tab.",
      },
      {
        "relation": "Verwandtes System, gleiches Programm",
        "summary": "App für den Hallenbetrieb der Router-Retest- und Reinigungsanlage: Verteilung durch Vorgesetzte, Produktivitätspunkte der Reinigungskräfte nach Schwierigkeitsstufe und Tageszielverfolgung. Eigene Datenbank; verbindet sich nie mit RPOMS.",
      },
    ],
  },
  "tech": [
    "Next.js 15 (App Router)",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL / Supabase",
    "Zod",
    "Vitest + PGlite",
    "Recharts",
    "ExcelJS / JSZip / jsPDF",
  ],
  "techGroups": [
    {
      "label": "Anwendung",
      "items": [
        "Next.js 15 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Base UI / shadcn",
      ],
    },
    {
      "label": "Daten & Persistenz",
      "items": [
        "PostgreSQL (Supabase)",
        "postgres.js",
        "MySQL (Report-Store)",
        "Lokaler JSON-Dateispeicher",
        "Zod",
      ],
    },
    {
      "label": "Oberfläche & Reporting",
      "items": [
        "Recharts",
        "next-themes",
        "Typisiertes i18n (en / ar, RTL)",
        "sonner",
      ],
    },
    {
      "label": "Dokumente & Import/Export",
      "items": [
        "JSZip (Befüllen von DOCX-Vorlagen)",
        "ExcelJS",
        "jsPDF",
        "Papa Parse",
        "qrcode",
      ],
    },
    {
      "label": "Qualität & Plattform",
      "items": [
        "Vitest",
        "PGlite",
        "ESLint",
        "GitHub Actions",
        "Vercel",
        "Node.js",
      ],
    },
  ],
  "highlights": [
    "Deckt die betriebliche Kette vollständig ab: Wareneingang, Annahme, Reinigung mit Audiosignalen, Verpackung, Lieferverfolgung mit ePOD und tägliches Reporting",
    "Rückverfolgbarkeit auf Seriennummernebene von der Annahme über die Verpackung bis zu ausgelieferten Kartons und dem unterschriebenen Liefernachweis des Kunden",
    "Echtzeit-Control-Center mit unveränderlichem Produktionsledger, das über RETURNING-CTEs direkt in die Router-Moves eingebettet ist",
    "Mobiles Kundenportal (/cp/do/[id]) mit dauerhaftem, PIN-geschütztem QR-Code und digitaler Unterschrift",
    "Erzeugung von Word-Lieferscheinen mit eingebetteten Verifizierungs-QR-Codes, byte-genau aus der tatsächlichen Dokumentvorlage des Büros",
    "Verbrauchsmaterial wird deterministisch aus einmal eingegebenen Produktionszahlen abgebucht, nie von Hand bearbeitet",
    "Registry mit 250,000 Routern lastgetestet; vollständige Wiederherstellung eines Produktions-Backups verifiziert",
    "3,692 automatisierte Tests in 287 Testdateien bestehen in der CI (15. Dezember 2026), einschließlich Nebenläufigkeitssuiten gegen echtes PostgreSQL",
  ],
  "workflow": [
    "Bestand eingebucht und in die Registry gescannt",
    "Aufbereitung und Reinigung mit Echtzeit-Audiosignalen",
    "In nummerierte Kartons gepackt, mit Thermo-Etikettendruck",
    "Erfassung im Control-Center-Ledger über atomare eingebettete CTEs",
    "Versand mit QR-codiertem Lieferschein",
    "Verifizierung im Kundenportal & mobile ePOD-Unterschrift",
  ],
  "previewFigure": {
    "alt": "Das RPOMS-Dashboard: heute angenommen, ausgemustert, gereinigt und verpackt mit der Veränderung gegenüber gestern, Chargenfortschritt bei 92 Prozent und die Leistung jeder Person im Vergleich zu ihrem persönlichen Ziel.",
    "caption": "Das Dashboard, lokal mit synthetischen Demodaten ausgeführt. Alle Namen und Zahlen sind fiktiv.",
  },
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "RPOMS ist die Betriebsplattform für ein Router-Aufbereitungsprogramm, das ein etabliertes malaysisches Technologieunternehmen gemeinsam mit Malaysia's No. 1 E-Waste Recycling Company und einem führenden malaysischen Telekommunikationsanbieter betreibt. Es erfasst die Produktion jedes Tages, verfolgt jeden Router per Seriennummer von der Annahme in einen nummerierten Karton bis zur Auslieferung, führt den Bestand an Routern, Ladegeräten, Kabeln und Kartons und erzeugt die Lieferpapiere, die das Büro bereits verwendet. Ein Kundenportal ermöglicht den elektronischen Liefernachweis mit digitaler Unterschrift, während ein zweiter, abgeschotteter Build desselben Codes dem Ecommerce-Team ein Portal für Bestandsanfragen bietet.",
        "Der Vergleich mit einem Lager- oder Ressourcenplanungssystem bezieht sich auf die Form, nicht auf den Umfang. Es ist keine kommerzielle ERP-Suite und versucht auch nicht, eine zu sein: Es gibt kein Finanz-, Einkaufs- oder Personalmodul. Was es mit dieser Kategorie teilt, ist die Struktur: ein einziges betriebliches Datenmodell, aus dem Bestand, Produktion, Lieferung, Personal, Control Center und Reporting lesen, sodass sich jede Zahl auf einem Dashboard auf das Ereignis zurückführen lässt, das sie erzeugt hat.",
        "Es ist eine einzige Next.js-15-Anwendung: rund 173,000 Zeilen TypeScript, 62 Seiten und 157 API-Route-Handler sowie 3,692 automatisierte Tests (Stand 15. Dezember 2026). Alle Screenshots auf dieser Seite stammen aus dieser Anwendung, lokal mit synthetischen Daten ausgeführt.",
      ],
      "figures": [
        {
          "alt": "Das RPOMS-Dashboard mit den heutigen Zahlen für angenommen, ausgemustert, gereinigt und verpackt samt Veränderung gegenüber gestern, den heutigen Notizen, einem Chargenfortschritt von 2,206 von 2,400 und der Personaleinteilung nach Abteilung im Vergleich zu persönlichen Zielen.",
          "caption": "Das schreibgeschützte Dashboard. Die vier Zahlen von heute im Vergleich zu gestern, der Chargenfortschritt und die Leistung jeder Person im Vergleich zu ihrem persönlichen Ziel.",
        },
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Eine physische Produktionslinie (Eingang, Annahme, Reinigung, Verpackung, Lieferung) wurde über Tabellen koordiniert, die im Team geteilt wurden. Dadurch war jederzeit schwer zu sagen, was in der Halle tatsächlich passiert war: welcher Bestand übrig war, wer was gemacht hatte, in welchen Karton eine Seriennummer gegangen war, ob eine Lieferung dem Gescannten entsprach oder ob ein Bericht noch aktuell war.",
        "Tabellen validieren nicht. Sie haben keine einzige verlässliche Datenquelle mehr, sobald jemand sicherheitshalber eine private Kopie behält, und keinen Prüfpfad, sobald eine Zahl falsch aussieht. Die Tabelle ist im Code noch sichtbar: Die Regeln zur Modellerkennung wurden aus der Excel-Formel des Teams übernommen, und ein Registry-Eintrag wird als Web-Gegenstück einer Zeile in der Excel-Liste ACCEPTED beschrieben.",
      ],
    },
    {
      "heading": "Kontext",
      "body": [
        "Das Programm bereitet gebrauchte Router in Chargen auf, jede mit einem Ziel. Das ist ein anderes Problem als Fertigung: Geräte kommen in unbekanntem Zustand und unvorhersehbaren Mengen an, und jedes trägt eine Seriennummer, die das System nicht wählen kann.",
        "Der Betrieb läuft in einer physischen Halle in Malaysia, mit einem kleinen Team, einem gemeinsamen Bestand an Verbrauchsmaterial, zwei Lagerstandorten und Lieferpapieren, die ein Kunde bereits in einem bestimmten Format erwartet. Diese Rahmenbedingungen haben die Software stärker geprägt als jede Spezifikation.",
      ],
    },
    {
      "heading": "Vorgehen",
      "body": [
        "Die erste Regel lautete, dass die Software in die sichere Richtung scheitern soll. Ein fehlendes Passwort deaktiviert diese Anmeldung, statt auf einen bekannten Wert zurückzufallen. Ein fehlendes Session-Secret stoppt die Anwendung in Produktion. Ein fehlendes Deployment-Flag lässt die Produktion schreibgesperrt, statt sie stillschweigend live zu schalten. Ein Preview-Deployment, das auf die Produktionsdatenbank zeigt, verweigert die Auslieferung.",
        "Die zweite Regel lautete, dass eine Zahl nachvollziehbar sein muss. Der Bestand wird aus der vollständigen Historie von Korrekturen und Verbrauch abgeleitet, statt als laufende Summe gespeichert zu werden, sodass eine Zahl, die falsch aussieht, bis zu dem Tag zurückverfolgt werden kann, der sie erzeugt hat.",
        "Die dritte Regel lautete, dass Geschäftsregeln an einen einzigen Ort gehören. Die Rechnung, wie viele Verpackungskartons die Tagesleistung verbraucht, liegt in einem einzigen Modul, das Berichtsformular, Bestand und Ecommerce-Planer gleichermaßen aufrufen, sodass sie sich über denselben Tag nicht uneinig sein können.",
      ],
    },
    {
      "heading": "Meine Rolle",
      "body": [
        "Ich bin der einzige Entwickler von RPOMS. Von 779 Commits auf dem Produktionsbranch (27. November 2026) stammen alle bis auf eine hochgeladene Copyright-Datei von mir: das Datenmodell, jedes Modul, Authentifizierung und Zugriffskontrolle, die Speicherschicht, die Tests und die CI, die Behebung der Befunde aus zwei Code-Audits, die Runbooks für Deployment und Staging sowie die Produktions-Releases.",
        "Ich arbeite als Leiter IT-Systeme & Betrieb rund um RPOMS und daher auch direkt mit der Seite, die es unterstützt: der Produktionslinie, dem Bestand, den sie verbraucht, und den Menschen, die sie täglich betreiben. RPOMS bildet einen physischen Prozess so genau ab, dass es ihn steuern kann, und das funktioniert nur, wenn die Person, die es baut, den Prozess versteht und nicht nur das Schema dahinter.",
      ],
    },
    {
      "heading": "Wie die Arbeit abläuft",
      "body": [
        "Zwei Dinge werden parallel verfolgt. Der Daily Production Report erfasst, wie viele Router jede Person an diesem Tag angenommen, gereinigt und verpackt hat, und der Bestand wird anhand dieser Zahlen abgebucht. Getrennt davon verfolgen die Bildschirme Registry, Pack und Delivery einzelne Router per Seriennummer in Kartons und in Lieferungen.",
        "Die Reinigung wird nur als Tageszahl pro Person erfasst. Einen Reinigungsstatus pro Seriennummer gibt es nicht, und das System tut auch nicht so. Neben der Hauptlinie fordert das Ecommerce-Team Bestand an, ein Admin genehmigt die Anfrage, stellt die genauen Router bereit und überträgt sie, und erst diese Übertragung bucht etwas ab.",
      ],
      "figures": [
        {
          "alt": "Workflow-Diagramm. Pfad pro Seriennummer: Router kommt an, Annahme-Scan, in einen Karton packen, Lager, Lieferung, Papiere. Darunter der Daily Production Report, der Dashboard und Personalberichte speist, und ein Ecommerce-Nebenfluss: Anfrage, Entscheidung, Router bereitstellen, Übertragung, Storno oder Bearbeitung.",
          "caption": "Der betriebliche Workflow, wie er implementiert ist. Gezeichnet sind nur Stufen, die im Code existieren.",
        },
      ],
    },
    {
      "heading": "Daily Production Report",
      "body": [
        "Die Tageszahlen werden einmal eingegeben. Das Speichern aktualisiert das Dashboard und bucht im selben Schritt den Bestand ab: Router nach angenommen plus ausgemustert, Ladegeräte und Kabel nach Verpackung. Charge und Ziel werden aus dem vorherigen Bericht übernommen, und Completed ist der bisherige Chargenstand plus die heutige Verpackung, sodass der Fortschritt durchgehend ist, statt jeden Tag neu zu beginnen.",
        "Bei einem normalen Admin vertraut der Server den übermittelten Summen nicht. Er berechnet Accepted, Cleaned, Packaged und Completed aus den Personalzeilen neu, friert Charge und Ziel ein und lässt eine bestehende Leistung nur wachsen. Zwei Admins, die denselben Tag speichern, überschreiben sich nicht mehr gegenseitig: Jedes Speichern trägt die Revision der Zeile mit, und ein veraltetes wird mit der Aufforderung zum Neuladen abgelehnt.",
      ],
      "figures": [
        {
          "alt": "Das Formular des Daily Production Report: Datum, Chargennummer BATCH-07, Ziel 2,400 und Completed als Auto markiert bei 2,206, mit dem Hinweis 2,012 bisher in dieser Charge plus 194 heute verpackt.",
          "caption": "Das Berichtsformular. Completed ergibt sich aus dem bisherigen Chargenstand plus der heutigen Verpackung.",
        },
        {
          "alt": "Personalzeilen im Tagesbericht: Aufgabe, Person, Leistung, ein Plus-Button zum Erhöhen der Leistung, ein optionales Ziel und Notizen, für Mitarbeitende in Annahme, Reinigung und Verpackung.",
          "caption": "Personalzeilen. Die Tagessummen werden daraus addiert; ein normaler Admin kann eine Leistung erhöhen, aber nicht überschreiben.",
        },
      ],
    },
    {
      "heading": "Seriennummern-Registry und Verpackung",
      "body": [
        "Jeder Router wird mit Seriennummer, Modell, annehmender Person und Zeitpunkt erfasst. Das Modell wird anhand von als Daten gespeicherten Regeln erkannt (ein Präfix und eine optionale Länge, längstes Präfix zuerst), sodass ein neues Modell eine Regel braucht statt eines Releases. Eine Seriennummer, die keine Regel erkennt, wird behalten, markiert und oben in der Liste angezeigt.",
        "Beim Verpacken werden Seriennummern in einen nummerierten Karton gescannt. Eine Seriennummer, die unbekannt, nicht angenommen oder bereits in einem anderen Karton ist, wird markiert, und der Karton lässt sich mit ihr nicht schließen, es sei denn, das Schließen wird bewusst erzwungen. Ein Karton, der unter seiner Kapazität geschlossen wurde, zeigt das in der Liste an, und für jeden Karton wird ein Etikett mit einem QR-Code seiner Nummer gedruckt.",
      ],
      "figures": [
        {
          "alt": "Die Liste der Router Registry mit angenommenen Routern und Spalten für Seriennummer, Modell, Person, Datum und Karton. Zwei Zeilen mit nicht erkannten Seriennummern sind hervorgehoben und als Invalid markiert, mit einem Badge 2 need attention.",
          "caption": "Die Seriennummern-Registry. Die beiden Seriennummern, die keine Regel erkennt, werden markiert statt verworfen.",
        },
        {
          "alt": "Verpacken eines Kartons: drei gescannte Router als Enterprise Dual-Band Wi-Fi 6 Gateway erkannt und zwei als Not accepted markiert, mit der Warnung, die markierten Zeilen zu entfernen oder Close with issues anzuhaken.",
          "caption": "Verpackung. Zwei von fünf Scans sind markiert, und der Karton lässt sich nicht schließen, bis sie geklärt sind.",
        },
        {
          "alt": "Die Liste gepackter Kartons: Kartonnummern mit Modell, Packdatum, Stückzahl, Central Circularity Warehouse und einem Druck-Button. Der oberste Karton zeigt 7/10 incomplete.",
          "caption": "Gepackte Kartons. Ein unvollständig geschlossener Karton meldet sich selbst; jeder trägt sein Lager und ein druckbares Etikett.",
        },
      ],
    },
    {
      "heading": "Lieferung und Papiere",
      "body": [
        "Eine Lieferung wird durch Scannen von Kartonnummern zusammengestellt. Die enthaltenen Seriennummern kommen aus der Registry und werden nie eingetippt. Die Lieferung lässt sich erst speichern, wenn die gescannte Ladung der Menge entspricht, für die sie angelegt wurde; der Server erzwingt dieselbe Regel, und nur ein Super Admin kann eine unvollständige Ladung akzeptieren. Das Speichern schreibt die Lieferung, ihre Kartons und den Lieferstatus jedes Routers in einer einzigen Transaktion.",
        "Der Lieferschein wird aus dem eigenen Word-Dokument des Büros mit ausgefüllten Angaben erzeugt, nicht neu gezeichnet. Word teilt eine Textzeile auf mehrere Runs auf, sodass ein Platzhalter an einer Stelle zerstückelt und an einer anderen intakt sein kann; genau deshalb arbeitet der Generator in zwei Durchgängen. Der Tracker exportiert nach Excel im Spaltenlayout, das die Tabelle des Kunden erwartet.",
      ],
      "figures": [
        {
          "alt": "Zusammenstellen einer Lieferung an einen Demo-Kunden: Kunden- und Lieferadressblock aus gespeicherten Angaben befüllt, zwei gescannte Kartons mit je 10 Routern vom Typ Enterprise Dual-Band Wi-Fi 6 Gateway, ein Status von 20 von 250 Routern, 230 fehlen, und der Button Save delivery deaktiviert.",
          "caption": "Zusammenstellen einer Lieferung. Speichern bleibt deaktiviert, bis die Ladung der Menge entspricht; hier fehlen 230.",
        },
        {
          "alt": "Lieferhistorie mit vier Demo-Lieferungen; die älteste ist aufgeklappt und zeigt ihre Kartons und die Seriennummern darin, mit Download-Buttons für DO und Tracker.",
          "caption": "Lieferhistorie. Jede Lieferung öffnet sich zu ihren Kartons und Seriennummern, Lieferschein und Tracker sind einen Klick entfernt.",
        },
      ],
    },
    {
      "heading": "Bestand und Personal",
      "body": [
        "Der Bestand wird nie als Saldo gespeichert. Der Restbestand ist immer das Eingebuchte minus das Verbrauchte, beim Lesen berechnet, pro Artikel und pro Modell, sodass das Bearbeiten oder Löschen eines Berichts keine veraltete Zahl hinterlassen kann. Jede Bewegung, einschließlich der durch eine Ecommerce-Übertragung geschriebenen, erscheint in einem einzigen Ledger.",
        "Die Personalleistung wird an persönlichen Zielen gemessen, die nach Abteilung, nach Tag oder für eine Person an einem Tag festgelegt werden können. Namen werden ohne Beachtung der Groß- und Kleinschreibung abgeglichen, und angezeigt wird die Schreibweise, unter der eine Person am häufigsten erfasst ist.",
      ],
      "figures": [
        {
          "alt": "Die Bestandsseite: Karten für Router, Ladegeräte, LAN-Kabel, kleine Kartons und große Verpackungskartons, jeweils mit Rest, Zugang und Verbrauch, über einem Formular für manuelle Korrekturen und einer Korrekturhistorie mit zwei durch eine Ecommerce-Übertragung geschriebenen Zeilen.",
          "caption": "Bestand. Rest ist Zugang minus Verbrauch; das Ledger enthält die Zeilen, die eine Ecommerce-Übertragung geschrieben hat.",
        },
        {
          "alt": "Die Personalseite: Abteilungskarten mit Leistung im Vergleich zum Ziel, eine Karte für die beste Leistung, eine Rangliste der Mitarbeitenden nach Gesamtleistung und die jüngste Berichtsaktivität.",
          "caption": "Personal. Einteilung im Vergleich zu persönlichen Zielen und eine Rangliste aus allen gespeicherten Berichten.",
        },
      ],
    },
    {
      "heading": "Konfiguration der Router-Modelle",
      "body": [
        "Ein Router-Modell wurde früher an mehreren Stellen beschrieben: als Bestandsvariante im Inventar, als Erkennungsregeln in der Registry, als Anfragecode im Ecommerce. Diese konnten auseinanderlaufen, und eine zweite Schreibweise desselben Modells wurde unbemerkt zu einem zweiten Modell. Das Modell ist jetzt ein einziger Datensatz, den alle drei Module lesen. Ein neuer Name wird zuerst mit den vorhandenen Modellen abgeglichen, sodass eine abweichende Schreibweise mit dem bereits vorhandenen Modell verknüpft wird, statt es zu duplizieren, und Erkennungsregeln verweisen per ID statt per Name auf das Modell.",
        "Der Zustand der Konfiguration wird bei jeder Anfrage berechnet und nie gespeichert: Ein Modell ohne Seriennummernpräfix oder Länge, eine verwaiste oder widersprüchliche Regel oder ein Anfragecode, der fehlt, ungültig oder noch nicht bestätigt ist, wird auf den Super-Admin-Tabs, in einem Hinweisstreifen in jedem betroffenen Modul und in einer Liste Needs attention mit der Lösung daneben markiert. Anfragecodes werden erst gedruckt, nachdem ein Super Admin sie bestätigt hat, ein Modell, das noch Regeln hat, kann nicht unter ihnen weggelöscht werden, und jeder Schreibvorgang an der Konfiguration ist Super Admins vorbehalten. Die Schemaänderung ist additiv, und ein Test baut eine Datenbank in Produktionsform auf, um zu beweisen, dass die Migration keinen vorhandenen Wert ändert.",
      ],
    },
    {
      "heading": "Ecommerce-Bestandsanfragen",
      "body": [
        "Das Ecommerce-Team fordert Router oder versiegelte Kartons über ein Portal an, das ihm nur seine eigenen Anfragen zeigt und sonst nichts: keine Bestände, keine Admin-Bildschirme. Jede Anfrage erhält eine Nummer im Format ECR/YYMM/R/CODE/NN aus einem monatlichen Zähler, und eine Wiederholung nach einem Netzwerkfehler liefert die beim ersten Versuch angelegte Anfrage zurück, statt eine zweite zu erzeugen.",
        "Ein Admin genehmigt oder lehnt sie ab, stellt die genauen Router per Seriennummer oder per Karton bereit (jeder wird gegen die Registry geprüft) und überträgt sie aus losem Bestand oder einem Lagerraum. Der Client sendet nie eine Menge an Ladegeräten oder Kartons; der Server leitet sie ab. Derselbe Abbuchungsplan steuert Vorschau und Ausführung, und ein Storno macht eine Übertragung rückgängig.",
      ],
      "figures": [
        {
          "alt": "Das Ecommerce-Portal: eine Kopfzeile Router Stock Request mit einem dreistufigen Streifen aus Anfrage, Prüfung und Übertragung, Übersichtskarten, ein Formular für neue Anfragen und eine Tabelle der Anfragehistorie mit ausstehenden, genehmigten, abgelehnten und übertragenen Demo-Anfragen.",
          "caption": "Das Ecommerce-Portal, ein separater Build desselben Codes, beschränkt auf genau diese Aufgabe.",
        },
        {
          "alt": "Eine Admin-Ansicht einer übertragenen Anfrage: 20 Router angefordert, genehmigt und übertragen, 0 offen, 20 Ladegeräte und 20 kleine Kartons abgeleitet, und eine Bearbeitungszeitleiste mit angelegt, genehmigt und übertragen.",
          "caption": "Eine übertragene Anfrage: die Router, die daraus vom Server abgeleiteten Ladegeräte und Kartons und wer wann was getan hat.",
        },
      ],
    },
    {
      "heading": "Dashboard und Reporting",
      "body": [
        "Das Dashboard beantwortet, wie der heutige Tag gelaufen ist: die vier Zahlen im Vergleich zu gestern, der Chargenfortschritt, das heutige Personal im Vergleich zum Ziel, ein Trend und ein Vergleich mit gestern, einem Sieben-Tage-Durchschnitt, der letzten Woche, diesem Monat oder einem frei gewählten Zeitraum, denn ein Vergleich stützt eine Entscheidung, eine bloße Zahl nicht. Es aktualisiert sich selbst und wechselt auf Arabisch, wobei das gesamte Layout von rechts nach links gespiegelt wird.",
        "Die Berichtshistorie ist nach Datum und Charge durchsuchbar und lässt sich als PDF exportieren.",
      ],
      "figures": [
        {
          "alt": "Produktionstrend-Diagramm über sieben Tage für angenommen, ausgemustert, gereinigt und verpackt, über einer Vergleichstabelle von heute gegenüber gestern mit Differenzen.",
          "caption": "Trend und Vergleich, aus dem Dashboard ausgeschnitten.",
        },
        {
          "alt": "Das Dashboard auf Arabisch mit von rechts nach links gespiegeltem Layout: KPI-Karten, Personaleinteilung, heutige Notizen und Chargenfortschritt.",
          "caption": "Dasselbe Dashboard auf Arabisch. Das Layout wird gespiegelt; Namen und Zahlen bleiben wie eingegeben.",
        },
      ],
    },
    {
      "heading": "Architektur",
      "body": [
        "Eine Next.js-Anwendung ohne separaten Backend-Service. Seiten sind Server Components, die direkt aus dem Store lesen; Schreibvorgänge laufen über Route-Handler, die die Rolle prüfen und jeden Body mit Zod validieren. Eine einzige Middleware steht vor jeder Anfrage: Sie weist eine Preview oder einen Laptop ab, die auf die Produktionsdatenbank zeigen, wendet die Schreibsperre der Produktion an, grenzt den Ecommerce-Build ein und setzt Security-Header. Die Authentifizierung wird bewusst in jeder Seite und Route entschieden, nicht dort.",
        "Eine Speicherschnittstelle, drei Backends, ausgewählt danach, welche Umgebungsvariablen vorhanden sind: PostgreSQL auf Supabase in Produktion, MySQL für einen früheren cPanel-Weg (nur Report-Store) und atomare JSON-Dateien für die lokale Arbeit. Postgres-Tabellen werden bei Bedarf hinter Schema-Stempeln pro Store angelegt, und nur eine kalt startende Instanz gewinnt den Aufbau, was wichtig ist, wenn sich mehrere Deployments eine Datenbank teilen. Jeder Lesevorgang läuft mit einer Frist, und wo ein Fallback unehrlich wäre, erhält der Aufrufer einen eigenen Wert für „konnte nicht gelesen werden“ statt eines leeren Ergebnisses.",
      ],
      "figures": [
        {
          "alt": "Architekturdiagramm: vier Rollen, dann die Middleware als zentraler Engpass, dann Seiten und 41 API-Route-Handler, dann Module mit Domänenlogik, dann eine Speicherschnittstelle über PostgreSQL, MySQL und einem lokalen Dateispeicher, unten Vercel, CI und eine geplante Staging-Datenbank.",
          "caption": "Systemarchitektur. Grün ist heute im Code; gestricheltes Bernstein ist geplant; gepunktetes Blau ist extern.",
        },
        {
          "alt": "Datenflussdiagramm: gespeicherte Tagesberichte, das Bestandsledger und Ecommerce-Übertragungen speisen die Verbrauchsregeln, die den von Dashboard und Bestand gelesenen Restbestand ergeben; darunter die Seriennummernkette von Registry über Karton und Lieferung bis zum Lieferschein.",
          "caption": "Wie aus einem gespeicherten Tag Bestand wird und aus einem Scan eine Lieferung.",
        },
      ],
    },
    {
      "heading": "Technische Entscheidungen",
      "body": [
        "Vier Rollen (Viewer, Ecommerce, Admin, Super Admin), jede mit eigenen Zugangsdaten. Eine Rolle, deren Passwort nicht konfiguriert ist, ist vollständig abgeschaltet. Sessions sind ein HMAC-SHA256-signiertes Cookie mit Rolle, Ausstellungszeitpunkt und Session-ID, verglichen mit einer timing-sicheren Funktion, in Produktion httpOnly, sameSite und secure. Die Session eines Viewers läuft nach vierundzwanzig Stunden ab; Sessions von Mitarbeitenden gelten sieben Tage. Anmeldeversuche werden pro Adresse gedrosselt.",
        "Große Verpackungskartons werden nicht mit einer Aufrundungsfunktion berechnet. Ein Karton pro zehn verpackte Einheiten, plus einer mehr, sobald der Rest sieben erreicht, denn ein Karton, der fast voll ist, wurde bereits geöffnet und verschickt, während ein kleinerer Rest am nächsten Tag fertig wird und sonst doppelt gezählt würde.",
        "Der Geschäftstag wird in Asia/Kuala_Lumpur bestimmt statt über die Serveruhr. Ein deployter Server läuft auf UTC, und dort würde der Tag erst um acht Uhr morgens Ortszeit wechseln – lange genug, dass frühes Verpacken unter dem Vortag abgelegt wird.",
        "Übersetzungen sind gegen Englisch als Quelle typisiert, sodass ein auf Englisch hinzugefügter String den Build scheitern lässt, bis jedes andere Wörterbuch ihn liefert.",
      ],
    },
    {
      "heading": "Technische Herausforderungen",
      "body": [
        "Die meisten davon stammen aus zwei lesenden Audits der Codebasis, von denen das erste 44 Befunde festhielt, sechs davon mit P0 bewertet.",
        "Stilles Überschreiben: Wenn zwei Admins denselben Tag speicherten, ersetzte der zweite den ersten spurlos. Jedes Speichern trägt jetzt die Revision der Zeile mit, und ein veraltetes Speichern wird mit einem 409 abgelehnt.",
        "Ein vom Client gesendetes Flag „das kam aus einer CSV“ lockerte die Nur-Hinzufügen-Regeln. Der Server parst jetzt das angehängte Arbeitsblatt selbst neu, entscheidet selbst, welche Abschnitte es geliefert hat, und lehnt ein Arbeitsblatt mit dem Datum eines anderen Tages ab.",
        "Jedes Preview-Deployment war mit der Produktionsdatenbank konfiguriert. Eine Schutzprüfung lässt eine Preview die Produktionsdatenbank jetzt mit einem 503 ablehnen, die Arbeit läuft über einen Staging-Branch, und ein Einweg-Skript kopiert die Produktion mit anonymisierten Namen nach Staging.",
        "Deployments mit gemeinsamer Datenbank lieferten sich beim Kaltstart ein Rennen um den Schemaaufbau und hielten dabei eine exklusive Sperre. Der Aufbau wird jetzt mit einem einzigen Statement und einem Sentinel beansprucht, und neue Spalten liegen hinter eigenen Marker-Schlüsseln, sodass sich zwei Codeversionen nicht gegenseitig immer wieder rückgängig machen können.",
        "Der Kartonbestand begann mitten im Betrieb, mit Tausenden bereits verpackter Router. Sie mitzuzählen hätte ein Defizit erzeugt, das keine korrekte Einbuchung erklären könnte, daher startet der Kartonbestand mit einem Anfangswert zu einem festen Datum, und nur spätere Verpackung wird gezählt.",
        "Ein Produktionsvorfall, als solcher dokumentiert: Etwa sechs Minuten lang zeigte das Admin-Panel eine Fehlerseite. Ursache war nicht der Code, sondern ein erschöpfter Connection-Pool, weil sich Produktion und eine Preview den Session-Mode-Pooler von Supabase teilten, der fünfzehn Verbindungen erlaubt. Die Produktion verbindet sich jetzt über den Transaction-Pooler, was ihr öffentlicher Health-Endpunkt meldet, und der Code erkennt allein an Host und Port, an welchem Pooler ein Deployment hängt, warnt, wenn die Produktion am falschen hängt, und lässt die Umgebungsprüfung dafür scheitern.",
      ],
    },
    {
      "heading": "Tests und Verifikation",
      "body": [
        "3,692 automatisierte Tests in 287 Testdateien, geschrieben mit Vitest (CI-Lauf vom 15. Dezember 2026; 131 weitere werden dort übersprungen). Die Datenbankdateien führen echtes SQL gegen PGlite aus, ein nach WebAssembly kompiliertes und im Prozess laufendes PostgreSQL, sodass Transaktionen, Sperren, Nebenläufigkeit und Schemaaufbau mit dem Produktionstreiber und ohne Datenbankserver getestet werden. Die CI führt bei jedem Push Typecheck, Lint, die Tests, einen Produktions-Build und ein Dependency-Audit aus.",
        "Die Testsuite wuchs über die Release-Meilensteine: 958 Tests in der Baseline vom 28. September, 1,637 Tests im Release vom 20. Oktober, 2,317 Tests im Produktions-Release für Lieferverfolgung & ePOD vom 4. November, 2,388 Tests im Control-Center-Branch vom 6. November, 3,323 bestandene Tests in der CI am 26. November, 3,666 am 30. November und 3,692 im Release vom 15. Dezember, das außerdem Dashboard-Aufschlüsselungen auf Touchscreens funktionsfähig machte und den Produktions-Build davon abhielt, die Datenbank zu migrieren: Er prüft jetzt nur noch das Schema, schreibgeschützt, und scheitert, wenn die Datenbank im Rückstand ist. Nebenläufigkeitstests gegen echtes PostgreSQL 17 validieren gezielte Scanner-Stürme und stellen null doppelte Schreibvorgänge und vollständige Rollback-Integrität bei simulierten Deadlocks sicher.",
      ],
      "note": "Eine End-to-End-Suite im Browser gibt es noch nicht; ein Playwright-Smoke-Test pro Rolle steht im Backlog.",
    },
    {
      "heading": "Deployment und Umgebungen",
      "body": [
        "Das Projekt wird aus Git auf Vercel deployt: Ein Push auf den main-Branch deployt die Produktion, und jeder andere Branch baut eine Preview. Die Produktionsdaten liegen in Supabase PostgreSQL. Die Arbeit läuft über Feature-Branches und einen Staging-Branch, bevor sie main erreicht, und eine Prüfung zur Datenerhaltung vergleicht die Zeilenzahl jeder Tabelle vor und nach einem Release. Das September-Release ging als ein einziger verifizierter Branch hinaus: main wurde per Fast-Forward darauf gesetzt, nach einem schriftlichen Release-Plan mit den additiven Schemaschritten des ersten Kaltstarts, der Release-Reihenfolge und dem Rollback.",
        "Seit Oktober 2026 läuft Staging auf einer eigenen Datenbank, die sein Health-Endpunkt meldet, und die Anwendung verweigert den Start einer Preview gegen das Produktionsprojekt. Im November 2026 bewies eine durchgängige Übung zur Backup-Wiederherstellung die vollständige Wiederherstellung der Datenbank auf einer isolierten PostgreSQL-Kopie mit der Erweiterung pg_trgm und bestätigte, dass keine Daten verloren gingen.",
      ],
      "figures": [
        {
          "alt": "Diagramm der Umgebungen: Feature-Branches nach Staging nach main, mit einem Ecommerce-Build aus eigenem Branch; eine genutzte Produktionsdatenbank und eine geplante Staging-Datenbank; und die Schutzmechanismen im Code: Umgebungsprüfung, Demo-Schreibsperre und ein Gate zur Datenerhaltung.",
          "caption": "Umgebungen und Release-Weg, wie im September 2026 gezeichnet; seit Oktober hat Staging eine eigene Datenbank.",
        },
      ],
    },
    {
      "heading": "Aktueller Stand",
      "body": [
        "In Produktion sind Dashboard und Daily Production Report live: Die Tageszahlen werden real eingegeben, der Bestand wird real abgebucht, und das Dashboard liest zurück, was gespeichert wurde. Das Ecommerce-Portal läuft als eigener Build desselben Codes.",
        "Die Module Registry, Verpackung, Lieferung und Papiere, Personal und Bestand sind fertig, liegen aber hinter einer Schreibsperre auf Deployment-Ebene, während das Programm die Abnahme durchläuft: Solange die Sperre aktiv ist, zeigen diese Bildschirme in Produktion einen Hinweis, dass sie in Entwicklung sind, statt ihrer Daten. Die Sperre wird an einem einzigen Middleware-Engpass durchgesetzt, ist in Produktion standardmäßig aktiv und benennt die Module, die schreiben dürfen, sodass ein Modul live geht, indem es benannt wird, und nicht aus Versehen.",
        "Am 28. September 2026 wurde der Staging-Stand in Produktion freigegeben: die Behebung beider Audits, das Audit-Log, die Umgebungsprüfung, die Anmeldedrosselung, die Testsuite und CI, das vollständige Ecommerce-Modul, die zentrale Modellkonfiguration und die Diagnose des Connection-Poolers. Die Produktion wird aus main auf Vercel deployt, und dieses Release läuft dort heute.",
      ],
      "figures": [
        {
          "alt": "Ökosystem-Diagramm: Mitarbeitende, das Ecommerce-Team und Stakeholder nutzen RPOMS, das Lieferscheine, Tracker-Exporte, Berichts-PDFs und Kartonetiketten erzeugt; darunter zwei separate Projekte, RPOMS Print Engine mit geplanter Integration und RPOMS AI, das nicht verbunden ist.",
          "caption": "RPOMS, was es erzeugt, und die beiden verwandten Projekte, die davon getrennt bleiben.",
        },
      ],
    },
    {
      "heading": "Oktober 2026: Refining, Druck und die zentrale Plattform",
      "body": [
        "Das Produktions-Release vom 12. Oktober brachte Lieferungen mit mehreren Kartons und eine paginierte Bestandshistorie. Ein historisches Router-Archiv mit 8,332 Zeilen liegt jetzt als eigene Tabelle mit Import-Ledger in der Produktionsdatenbank; der Import von 250,000 Routern, für den es ausgelegt war, wurde auf einer isolierten Kopie im direkten Vergleich gemessen und nicht gegen die Produktion ausgeführt.",
        "Gebaut zwischen dem 13. und 20. Oktober und am 20. Oktober veröffentlicht: ein Refining-Arbeitsplatz, an dem der erste Scan die Session einer Reinigungskraft startet und jeder Scan den Router einmal registriert, wobei ein partieller Unique-Index statt einer Sperre pro Scan gleichzeitige Duplikate abfängt; eine Druckseite, die Scans nebeneinander speichert und jedes Etikett an den laufenden Print-Engine-Tab sendet, sobald ihre eigene Speicherung antwortet, wobei eine verlorene Antwort als Status unbekannt und nie als nicht gespeichert angezeigt wird; Today's Refiner Breakdown, Drill-down und Bring from Refining in den Tagesbericht; eine Seite Router History mit einer Werkzeugleiste und einem Filterpanel statt eines Filterrasters; und Row Level Security auf den Refining-Tabellen.",
        "Die Arbeit an der zentralen Plattform ergänzt Google-Anmeldung über den Provider des Supabase-Projekts mit serverseitigem PKCE und ohne Client-Bibliothek, ein Service-Portal und Berechtigungen pro Service: Ein reines Druckkonto sieht keinen anderen Tab, Zugriffsanfragen benennen Fähigkeiten, und ein widerrufenes Recht gilt ab der nächsten Anfrage. Die Härtung der Registry sortiert die erste Seite über eine indizierte Spalte, von 160 bis 200 ms auf unter 1 ms bei 250,000 Routern auf einer isolierten Kopie, und die Anwendung verweigert jetzt, das Schema eines Stores auf der Produktionsdatenbank anzulegen oder zu ändern. Das Übergabepaket vom 20. Oktober listet die fünf reinen Schema-Migrationen, die die Produktion braucht, in Reihenfolge, jede mit Rollback-Block; 1,637 Tests bestehen auf diesem Branch.",
      ],
      "note": "Jeder Punkt im zweiten und dritten Absatz wurde vor dem Release auf dem Staging-Deployment mit eigener Datenbank durchgespielt; die Schemaänderungen in Produktion laufen als die fünf freigegebenen, reinen Schema-Migrationsdateien, bevor der Build Traffic bedient.",
    },
    {
      "heading": "November 2026: Lieferverfolgung, elektronischer Liefernachweis (ePOD) & Produktions-Release",
      "body": [
        "Am 4. November 2026 auf ausdrückliche Anweisung des Owners in Produktion freigegeben: ein vollständiges Subsystem zur Lieferverfolgung und ein elektronischer Liefernachweis (ePOD), ohne jede Regression bei bestehenden Lieferscheinen. Jeder Lieferschein trägt jetzt einen dauerhaften, PIN-geschützten QR-Code, der auf ein eigenes Tracking-Portal für Kunden verweist (/cp/do/[id]). Das System erzeugt Word-Lieferscheine, die der Vorlage des Büros byte-genau entsprechen, mit eingebetteter QR-Verifizierung, und beseitigt so Abweichungen durch manuellen Papierkram.",
        "Die mobile ePOD-Oberfläche ermöglicht es empfangenden Kunden und Logistikmitarbeitenden, digitale Unterschriften direkt auf Touchscreen-Geräten zu erfassen. Hochgeladene Nachweise werden anhand der Magic Bytes geprüft (ausschließlich JPEG, PNG oder WebP unter 4 MB) und mit SHA-256 gehasht, bevor sie in einem isolierten privaten Blob-Speicher abgelegt werden. Ein Zustandsautomat mit fünf Stufen (staged, in_transit, out_for_delivery, delivered und delivery_discrepancy) steuert die Übergänge im Lebenszyklus eines Auftrags, unterstützt durch automatische Abweichungsmeldungen, wenn die gelieferte Stückzahl von der gescannten Ladung abweicht.",
        "Umfangreiche Layout-Prüfungen stellten sicher, dass 32 von 32 responsiven Viewport-Checks von 320 px bis 1280 px im dunklen und hellen Theme sauber bestanden, während Leistungs-Baselines in Produktion zeigten, dass die Antwortzeit vom Scan bis zur Anzeige beim Verpacken von 316 ms auf 81 ms und bei Registry-Scans von 75 ms auf 39 ms sank.",
      ],
    },
    {
      "heading": "Echtzeit-Control-Center & unveränderliches Produktionsledger",
      "body": [
        "Das am 6. November 2026 in Produktion freigegebene RPOMS Control Center bietet Echtzeit-Überwachung des Betriebs zusammen mit einem Append-only-Produktionsledger (rpoms_production_ledger). Um das Risiko von Datenbanksperren und Roundtrip-Overhead an der Lagerlinie auszuschließen, wird die Ledger-Historie über eingebettete Common Table Expressions (CTEs) innerhalb des Router-Move-Statements selbst per RETURNING erfasst. Diese Architektur garantiert null eigenständige Ledger-Roundtrips und null doppelte Einträge bei Wiederholungen oder gleichzeitigen Scanner-Stürmen.",
        "Die Datenintegrität wird auf Ebene der PostgreSQL-Engine erzwungen: Datenbank-Trigger verweigern ausdrücklich UPDATE-, DELETE- und TRUNCATE-Statements auf den Historientabellen des Control Center für jede Datenbankrolle, einschließlich der Anwendung selbst. Row Level Security entzieht alle öffentlichen und anonymen Rechte und verhindert so eine unberechtigte Freigabe über PostgREST.",
        "Accessory Links ordnen jedem Router-Modell sein Ladegerät, LAN-Kabel und seine Kartons zu, ausgewählt aus dem Live-Bestand, und Korrekturen durch Vorgesetzte halten Vorher-Nachher-Differenzen in einem geprüften Ledger fest, ohne historische Scan-Datensätze zu verändern. Die Ledger-Historie wird per Keyset-Paginierung über ihren Erstellungsindex gelesen, sodass eine Seite gleich viel kostet, egal wie lang die Historie wird.",
      ],
    },
    {
      "heading": "Audio-Feedback-Engine & Ergonomie im Lager",
      "body": [
        "Lagerbetrieb mit hohem Durchsatz leidet, wenn Techniker ständig vom Barcodescanner zum Bildschirm aufblicken müssen, um jeden Scan zu bestätigen. Um diesen ergonomischen Engpass zu lösen, wurde eine Audio-Feedback-Engine in sechs zentrale Scanmodule integriert: Intake, Acceptance, Refining, Packing, Delivery Loading und Dispatch.",
        "Die Engine spielt sofortige, klar unterscheidbare Tonsignale ab: einen hellen Gong für angenommene Geräte und einen deutlichen Warnsummer für abgelehnte, nicht zugeordnete oder doppelte Seriennummern. Die Klangerzeugung läuft vollständig im Client ohne Netzwerklatenz, sodass die Wiedergabe bei schnellen Barcode-Scanserien nie stockt oder den UI-Thread blockiert.",
      ],
    },
    {
      "heading": "Hardware-Lebenszyklus & Architektur für mehrfache Nacharbeit",
      "body": [
        "Aufbereitungsanlagen haben häufig mit Routern zu tun, die nach der ersten Annahme einen zweiten Funktionstest nicht bestehen oder Nacharbeit an Komponenten brauchen (etwa neu gelötete Anschlüsse oder getauschte Gehäuse aus kosmetischen Gründen). Die Rework-Architektur von RPOMS bildet diese zyklische Realität ab, ohne den historischen Prüfpfad zu verfälschen.",
        "Router, die in die Nacharbeit geleitet werden, behalten ihre ursprüngliche Seriennummer aus dem Eingang, ihre Herkunftscharge und historische Testnotizen, während ein zweiter Bearbeitungszyklus beginnt. Kommen nachgearbeitete Geräte wieder in die Verpackungslinie, erzwingt das System zusätzliche Qualitätsfreigaben, verhindert doppelte Kartonzuweisungen und bewahrt sowohl die Linie des ersten als auch des endgültigen Kartons für Garantieuntersuchungen nach der Lieferung.",
      ],
    },
    {
      "heading": "Registry im großen Maßstab & verifizierte Backup-Wiederherstellung",
      "body": [
        "Die Router-Registry wurde auf Staging mit 250,000 Routern lastgetestet: Das Sortieren der ersten Seite über eine indizierte Spalte senkte die Zeit von 160 bis 200 ms auf unter 1 ms. Die Produktion hält die Live-Registry zusammen mit einem historischen Archiv von 8,332 Zeilen.",
        "Die Bereitschaft für den Notfall wurde mit einer durchgängigen Übung aus Produktions-Dump und Wiederherstellung verifiziert (Dump von 1,269,977 Bytes, per SHA-256 verifiziert). Die Wiederherstellung bestätigte Tabellenschemata, Row-Level-Security-Policies und Trigramm-Erweiterungen und bewies, dass keine Betriebsdaten verloren gingen und eine schnelle Wiederherstellung möglich ist.",
      ],
    },
  ],
  "status": [
    {
      "label": "Lieferverfolgung & elektronischer Liefernachweis (ePOD)",
      "detail": "Live in Produktion seit 4. November 2026. Kundenportal (/cp/do/[id]), mobile digitale Unterschriften, Word-Lieferschein mit QR-Code und privater Blob-Speicher für Nachweise.",
    },
    {
      "label": "Echtzeit-Control-Center & Produktionsledger",
      "detail": "In Produktion seit dem Release vom 6. November 2026: Accessory Links, Overall Progress und das Append-only-Produktionsledger, geschrieben über eingebettete CTEs in Router-Moves, mit Triggern, die Änderungen verweigern.",
    },
    {
      "label": "Audio-Feedback-Scan-Engine",
      "detail": "Live in Produktion in sechs Scanmodulen, mit sofortiger akustischer Bestätigung bei schnellem Barcode-Scannen.",
    },
    {
      "label": "Dashboard (Englisch / Arabisch)",
      "detail": "Live in Produktion. Lesen wird nie blockiert, daher werden alle Zahlen und Diagramme aus echten Daten gerendert.",
    },
    {
      "label": "Daily Production Report",
      "detail": "Live in Produktion. Schreibt Berichtsdaten und bucht im selben Schritt den Bestand ab.",
    },
    {
      "label": "Ecommerce-Anfrageportal",
      "detail": "Läuft als separater, abgeschotteter Build desselben Codes. Das vollständige Ecommerce-Modul, einschließlich der Registrierung unbekannter Router bei der Übertragung und gespeicherter Modellcodes, ist im Produktions-Release vom 28. September 2026 enthalten.",
    },
    {
      "label": "Zentrale Konfiguration der Router-Modelle",
      "detail": "Im Produktions-Release vom 28. September 2026: ein Modelldatensatz, den Bestand, Registry und Ecommerce teilen, von Super Admins bestätigte Anfragecodes und abgeleitete Prüfungen des Konfigurationszustands. Seine Schreibvorgänge liegen hinter derselben Schreibsperre auf Deployment-Ebene wie die Registry.",
    },
    {
      "label": "Seriennummern-Registry, Verpackung, Lieferung und Papiere, Personal, Bestand",
      "detail": "Live in Produktion. Die Schreibsperre auf Deployment-Ebene, die diese Bildschirme vor der Abnahme des Programms zurückhielt, ist nicht mehr im Code.",
    },
    {
      "label": "Transaction-Pooler und Verbindungsdiagnose",
      "detail": "Die Produktion verbindet sich über den Transaction-Pooler mit Supabase, bestätigt durch den Live-Health-Endpunkt, nach einem Vorfall mit erschöpftem Session-Pooler am 26. September 2026.",
    },
    {
      "label": "Audit-Behebung, Audit-Log, Umgebungsprüfung, Anmeldedrosselung",
      "detail": "Am 28. September 2026 in Produktion freigegeben, mit bestandener CI auf main und erfolgreichem Vercel-Produktions-Deployment.",
    },
    {
      "label": "Separate Staging-Datenbank und verifizierte Backup-Wiederherstellung",
      "detail": "Staging läuft als Vercel-Preview auf eigener Datenbank. Produktions-Backup-Dump (1.27 MB) und Wiederherstellung nachgewiesen, mit byte-identischem Schema und verifizierter Erweiterung pg_trgm.",
    },
    {
      "label": "Refining- und Druck-Arbeitsplatz",
      "detail": "Im Release vom 20. Oktober 2026: Scan-Sessions pro Reinigungskraft, Duplikatschutz, Today's Refiner Breakdown, Bring from Refining, Filter in Router History und CSV-Export. Seine vier reinen Schema-Migrationen laufen, bevor der Build Traffic bedient.",
    },
    {
      "label": "Google-Anmeldung, Service-Portal und Zugriff pro Service",
      "detail": "Im Release vom 20. Oktober 2026: Google bestätigt die Identität, ein Super Admin vergibt Zugriff pro Service und Fähigkeit, und ein Widerruf gilt ab der nächsten Anfrage. In Produktion optional; Passwort-Anmeldungen funktionieren auch ohne seine Migration weiter.",
    },
    {
      "label": "Sofort aktualisiertes Dashboard und Verpackungsstatus",
      "detail": "Veröffentlicht am 21. November 2026: Offene Dashboards aktualisieren sich über Server-Sent Events, wenn ein Tagesbericht gespeichert wird (auf Staging ging ein inaktives Dashboard von sechs Abfragen pro Minute auf keine), und jeder gepackte Karton zeigt Available, On DO, Delivered oder Cosmetic, abgeleitet aus Lieferdatensätzen statt gespeichert.",
    },
    {
      "label": "Namentliche Konten, E-Mail-Verifizierung und Supervisor-Zugriff",
      "detail": "Deployt am 23. November 2026: Registrierung für Mitarbeitende und Kunden mit per E-Mail versandten Einmalcodes und Passwort-Wiederherstellung neben der Google-Anmeldung sowie Access Management mit einer Supervisor-Vorlage und Rechten pro Person. Die gemeinsamen Passwort-Anmeldungen pro Rolle bleiben bestehen.",
    },
    {
      "label": "Download des Tagesberichts",
      "detail": "Deployt am 27. November 2026: Das Dashboard lässt sich als PDF- oder PNG-Momentaufnahme seiner selbst herunterladen, auf Anforderung erzeugt.",
    },
    {
      "label": "Mitarbeiterleistung, Verpackungsprüfung, Korrekturen der Zuordnung, interne Nacharbeit",
      "detail": "Am 27. November 2026 in Produktion deployt, hinter Schaltern pro Feature, die jeweils mit ihrer eigenen Datenbankmigration aktiviert werden. Gebaut und von der CI-Suite abgedeckt; die Aktivierung in Produktion ist hier noch nicht festgehalten.",
    },
    {
      "label": "Integration der RPOMS Print Engine",
      "detail": "Die Druckseite verlinkt einen benannten Print-Engine-Tab und sendet jeden gespeicherten Scan als Etikettenanfrage; die Engine-Seite ist seit 19. Oktober 2026 unter print.rukon.dev live, die RPOMS-Seite seit dem Release vom 20. Oktober. Ein Lauf mit einer vollständigen Charge an der Linie ist der nächste Validierungsschritt.",
    },
  ],
  "limitations": [
    "Gemeinsame Passwort-Anmeldungen pro Rolle existieren noch neben namentlichen Konten; darüber ausgeführte Aktionen werden einer Rolle zugeordnet, nicht einer Person.",
    "Die Anmeldedrosselung gilt pro Serverinstanz, und Sessions lassen sich nicht einzeln widerrufen; beides braucht gemeinsame Tabellen, die entworfen, aber nicht geschrieben sind.",
    "Einige programmweite Baselines sind noch Konstanten im Code statt Einstellungen.",
    "Personalzeilen werden per Name abgeglichen, bis die am 27. November 2026 deployten stabilen Mitarbeiter-IDs aktiviert sind.",
    "Nur das Dashboard ist übersetzt; das Admin-Panel ist nur auf Englisch.",
    "Die Content Security Policy erlaubt noch Inline-Skripte, und das Formular des Tagesberichts ist eine einzige sehr große Komponente.",
    "Die Navigation unterscheidet sich noch je nach Rolle, was verrät, dass es eine höhere Rolle gibt. Blockierte Aktionen selbst nennen sie nie.",
  ],
  "roadmap": [
    "A/B-Leistungsverifikation auf Anfrageebene aus Tokio am Staging-Control-Center.",
    "Rechtliche Prüfung der ePOD-Texte für Kunden vor dem allgemeinen Rollout.",
    "Gemeinsame Anmeldedrosselung und serverseitiger Session-Widerruf für die gemeinsamen Rollen-Anmeldungen.",
    "Fremdschlüssel von Routern auf Kartons und eine Verknüpfungstabelle für Lieferscheine.",
    "Ein Playwright-Smoke-Test für jede Rolle.",
    "Die Verbindung von der Druckseite zur Print Engine an der Linie mit dem B1 Pro verifizieren.",
  ],
  "facts": [
    {
      "label": "automatisierte Tests, die in der CI bestehen",
      "value": "3,692",
    },
    {
      "label": "Seiten und API-Route-Handler",
      "value": "219",
    },
    {
      "label": "Zeilen TypeScript",
      "value": "173k",
    },
    {
      "label": "Router im Lasttest der Registry",
      "value": "250,000",
    },
  ],
  "confidentialNotice": "RPOMS ist proprietäre Software für einen laufenden Betrieb. Die Screenshots auf dieser Seite stammen aus der echten Anwendung, lokal mit synthetischen Demodaten ausgeführt: Jeder Name, jede Seriennummer, jeder Kunde und jede Zahl darin ist fiktiv, und die programmweiten Summen des Dashboards sind ausgelassen. Es erscheinen keine Produktionsdaten, Kundendaten oder Zugangsdaten.",
  "shareImage": {
    "alt": "Das RPOMS-Dashboard mit synthetischen Demodaten",
  },
  "links": [
    {
      "label": "GitHub-Profil (das RPOMS-Repository ist privat)",
    },
  ],
  "image": {
    "alt": "RPOMS-Wortmarke",
  },
};
