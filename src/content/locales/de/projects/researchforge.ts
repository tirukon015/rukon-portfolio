// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ResearchForge: KI-Assistent für Forschungsarbeiten",
  "fullName": "ResearchForge: KI-Assistent für Forschungsarbeiten",
  "tagline": "Ein KI-Forschungsassistent, der sagt, wenn das Paper die Antwort nicht hergibt.",
  "summary": "Ein KI-Assistent für Forschungsarbeiten aus dem Studium, live auf eigener Domain. Sie laden ein Paper hoch und erhalten eine Zusammenfassung, eine Lückenanalyse mit eigenen Belegen und einen Literaturüberblick; wo das Paper einen Abschnitt nicht stützt, lehnt das System ab, statt etwas zu erfinden. Durchgehend selbst gebaut: von Planungsdokumenten über Architektur, Next.js und FastAPI, PostgreSQL Row Level Security und 538 Tests bis zu Deployment und Wartung.",
  "hrOverview": {
    "valueProposition": "Full-Stack-KI-Forschungsassistent mit Schema-Validierung, der nicht gestützte Anfragen ablehnt, statt zu halluzinieren.",
    "role": "Alleinentwickler",
    "roleScope": "Planung von Anfang bis Ende, Zwei-Service-Architektur, KI-Pipeline und automatisierte Tests",
    "context": "University of Cyberjaya (BIT4543 KI) — live Anwendung auf eigener Domain",
    "highlights": [
      "Zwei-Service-System auf Vercel konzipiert: FastAPI-Backend in Python und Next.js-Frontend hinter einem gemeinsamen Origin",
      "Groundedness in 4 Ebenen durchgesetzt: explizite Ablehnungspfade für das Modell, strikte Schema-Validierung und sofortiges Verwerfen ungültiger Ausgaben",
      "Provider-Abstraktion mit automatischem Failover entworfen: Groq (qwen3.6-27b) als primärer Provider, Anthropic (claude-opus-5) als Fallback",
      "Datenisolation auf Datenbankebene mit PostgreSQL Row Level Security (RLS) umgesetzt, mit strikten Grenzen pro Nutzer",
      "538 automatisierte Tests entwickelt (522 im Backend mit pytest, 16 im Frontend mit Vitest), die offline und ohne API-Verbrauch laufen",
    ],
    "technologies": [
      "Python 3.14",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase Auth & RLS",
      "Groq",
      "Anthropic",
      "pytest",
    ],
  },
  "role": "Alleinentwickler",
  "roleScope": "Planung von Anfang bis Ende, Zwei-Service-Architektur, KI-Pipeline und automatisierte Tests",
  "period": "2026",
  "affiliation": "University of Cyberjaya, BIT4543 Künstliche Intelligenz",
  "image": {
    "alt": "ResearchForge-Logo",
  },
  "previewFigure": {
    "alt": "Eine ResearchForge-Analyse eines fiktiven Demo-Papers auf der Live-Seite: Dateiname, Seiten- und Zeichenzahl, Herkunfts-Badges mit Claude, Fallback used und claude-opus-5 sowie Tabs für Summary, Research Gaps, Literature Review und Paper Information über dem Zusammenfassungstext.",
    "caption": "Eine echte Analyse auf dem Live-Deployment, ausgeführt mit einem klar als fiktiv gekennzeichneten Demo-Paper. Die Badges zeigen, welcher Provider sie tatsächlich geschrieben hat und dass der Fallback genutzt wurde.",
  },
  "facts": [
    {
      "label": "automatisierte Tests, keiner ruft eine kostenpflichtige API auf",
      "value": "538",
    },
    {
      "label": "schema-validierte Modelldurchläufe pro Paper",
      "value": "3",
    },
    {
      "label": "Median einer neuen Analyse, Evaluation mit 5 Papers",
      "value": "98.8 s",
    },
  ],
  "shareImage": {
    "alt": "Die ResearchForge-Startseite: Understand research faster with AI, mit einer Vorschau der Panels für Zusammenfassung, Forschungslücken und Literaturüberblick.",
  },
  "tech": [
    "Python 3.14",
    "FastAPI",
    "Pydantic",
    "Next.js 16 (App Router)",
    "React 19",
    "TypeScript",
    "Supabase / PostgreSQL",
    "Groq",
    "Anthropic",
    "pytest",
  ],
  "techGroups": [
    {
      "label": "Backend",
      "items": [
        "Python 3.14",
        "FastAPI",
        "Pydantic",
        "pydantic-settings",
        "uvicorn",
      ],
    },
    {
      "label": "Frontend",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript (strict)",
        "Reines CSS",
      ],
    },
    {
      "label": "KI",
      "items": [
        "Groq (qwen3.6-27b, primär)",
        "Anthropic (claude-opus-5, Fallback)",
        "Schema-gebundene strukturierte Ausgabe",
        "Automatischer Provider-Fallback",
      ],
    },
    {
      "label": "Daten & Auth",
      "items": [
        "Supabase Postgres",
        "Supabase Auth",
        "Row Level Security",
        "SQL-Migrationen",
        "Analyse-Cache per Content-Hash",
      ],
    },
    {
      "label": "Dokumente",
      "items": [
        "pypdf",
        "Bedingtes Chunking",
        "Signatur- und Verschlüsselungsprüfung",
      ],
    },
    {
      "label": "Qualität & Plattform",
      "items": [
        "pytest",
        "Vitest",
        "ruff",
        "Vercel (Multi-Service, ein Origin)",
      ],
    },
  ],
  "highlights": [
    "Von Anfang bis Ende umgesetzt: Projektplan, Meilensteine, Risiken und nummerierte Entscheidungen vor dem ersten Feature committet, bis hin zu einem deployten System, das weiter gewartet wird",
    "Ein Fehler in der Datenisolation, den jeder automatisierte Test bestanden hat: Das Backend hielt einen privilegierten Schlüssel, der Row Level Security umging. Jede Policy war vorhanden, und jede Policy war wirkungslos",
    "Jede Aussage muss im hochgeladenen Paper begründet sein, durchgesetzt im Prompt, im Antwortschema und in der Oberfläche",
    "Zwei Provider hinter einer Schnittstelle: Groq qwen3.6-27b als konfigurierter primärer Provider, Anthropic claude-opus-5 als automatischer Fallback",
    "Der Fallback greift nur bei Rate Limits und vorübergehenden Provider-Ausfällen, nie bei einem fehlerhaften PDF oder einem Validierungsfehler, der bei beiden Anbietern gleich scheitern würde",
    "Jede Analyse hält fest, welcher Provider und welches Modell sie tatsächlich erzeugt haben, ob der Fallback genutzt wurde und wie lange es dauerte",
    "Die Isolation pro Nutzer wurde aus dem Anwendungscode in PostgreSQL Row Level Security verlagert, nachdem sich eine Prüfung auf Anwendungsebene in Produktion als unzureichend erwiesen hatte",
    "538 bestandene Tests, 522 im Backend und 16 im Frontend, keiner davon ruft eine kostenpflichtige Schnittstelle auf",
    "Die Modellstufe wurde passend zu einer Funktionsgrenze von 300 Sekunden gewählt, nicht anhand einer Benchmark-Tabelle",
    "Was das System nicht kann, steht auf der Website, nicht versteckt in einer README",
  ],
  "workflow": [
    "Anmelden",
    "PDF hochladen",
    "Validieren und extrahieren",
    "Analysieren",
    "Ergebnis lesen und speichern",
  ],
  "sections": [
    {
      "heading": "Überblick",
      "body": [
        "ResearchForge liest ein wissenschaftliches PDF und erzeugt drei Dinge: eine strukturierte Zusammenfassung mit Forschungsproblem, Methodik, zentralen Ergebnissen und Fazit; eine Analyse der Forschungslücken, bei der jede Lücke neben der Formulierung im Paper steht, die es rechtfertigt, sie als Lücke zu bezeichnen; und einen Literaturüberblick über die Vorarbeiten, die das Paper selbst diskutiert.",
        "Es läuft auf einer eigenen Subdomain als ein einziges Vercel-Projekt mit zwei Services hinter einem Origin, mit Anmeldung per E-Mail und Google und einer privaten Forschungsbibliothek für jedes Konto.",
      ],
      "note": "Alle Screenshots auf dieser Seite wurden am 25. September 2026 auf dem Live-Deployment aufgenommen, mit zwei kurzen, eigens dafür geschriebenen Demo-Papers, die in ihrer ersten Zeile als fiktiv gekennzeichnet sind. Die gezeigten Analysen sind die echte Ausgabe des Modells für diese Papers. Der Kontoname in der Kopfzeile ist unkenntlich gemacht.",
      "figures": [
        {
          "alt": "Die öffentliche ResearchForge-Startseite. Die Überschrift lautet Understand research faster with AI, mit den Buttons Get Started und See How It Works, drei Versprechen (privat für Ihr Konto, auf Ihr Paper gestützt, sagt, wenn es etwas nicht beurteilen kann) und einem Beispiel-Panel mit Zusammenfassung, Forschungslücken und Literaturüberblick.",
          "caption": "Die öffentliche Startseite unter researchforge.rukon.dev. Alles danach erfordert ein Konto.",
        },
      ],
    },
    {
      "heading": "Problem",
      "body": [
        "Das typische Versagen eines KI-Zusammenfassungstools ist nicht, dass es nichts liefert. Es liefert etwas Plausibles für einen Abschnitt, den die Quelle nie abgedeckt hat: eine erfundene Methodik für ein Positionspapier, eine selbstbewusst behauptete Lücke ohne jede Grundlage.",
        "Bei einem Werkzeug, das bei der Forschung helfen soll, ist dieses Versagen schlimmer als gar keine Antwort, denn es ist von einer korrekten Antwort nicht zu unterscheiden, sofern man das Paper nicht schon kennt.",
      ],
    },
    {
      "heading": "Kontext",
      "body": [
        "ResearchForge entstand im Rahmen von BIT4543 Künstliche Intelligenz an der University of Cyberjaya. Es ist ein Studienprojekt, wurde aber nicht als Prototyp für den Hörsaal gebaut: Es läuft auf einer eigenen Subdomain, hat Konten und gespeicherte Nutzerdaten, und die berichteten Ergebnisse stammen aus dem Betrieb des deployten Systems, nicht aus Schätzungen.",
        "Es begann als zustandsloses Tool ohne Konten, was die erste Version vertretbar hielt, solange nichts Schützenswertes gespeichert war. Mit der Bibliothek änderte sich das, deshalb kamen Authentifizierung, Besitz pro Nutzer und Zugriffskontrolle auf Datenbankebene gemeinsam hinzu, statt nachträglich um ein bereits ausgeliefertes Feature herumgebaut zu werden.",
      ],
    },
    {
      "heading": "Meine Arbeit",
      "body": [
        "Ich habe das Projekt von einem leeren Repository bis zu einem deployten System gebracht, das weiterhin gewartet wird, und die Reihenfolge ist wichtig: Der erste Commit enthält die Projektstruktur, die Arbeitsregeln, einen Projektplan mit Meilensteinen, Risiken und nummerierten Entscheidungen, den Umgebungsvertrag und das Gerüst der Dokumentation. Die Features kamen danach, nicht davor.",
        "Planung und Spezifikation. Meilensteine wurden im Repository verfolgt und abgeschlossen (M1 abgeschlossen, Risiko R1 gelöst), und technische Entscheidungen wurden als nummerierte Entscheidungen festgehalten statt stillschweigend getroffen, darunter eine, die festgelegt, überprüft und erneut festgelegt wurde, als sich eine bessere Option fand. Die Anforderungen wurden aus den Zielen abgeleitet und während der Entwicklung verfeinert, wenn Fehler Erwartungen offenlegten, die niemand aufgeschrieben hatte.",
        "Architektur und Design. Zwei Services in einem Vercel-Projekt hinter einem Origin, eine Provider-Schnittstelle, die Anbieter-SDKs aus dem Analysecode heraushält, ein speicherunabhängiges Repository, das Datenbankschema mit seinen Migrationen und die Entscheidung, Besitzrechte in PostgreSQL statt im Anwendungscode durchzusetzen.",
        "Implementierung auf beiden Seiten. Das Backend in Python und FastAPI, seine API-Endpunkte und Fehlersemantik, PDF-Aufnahme und Textnormalisierung, die dreistufige Analysepipeline, Prompts und strukturierte Ausgabe, Schema-Validierung, der Content-Hash-Cache, Authentifizierung und Owner-Konfiguration. Im Frontend die Next.js-Anwendung: Startseite, Anmelde- und Kontoabläufe, der Analyse-Workspace, die Forschungsbibliothek, Paper-Details und paperübergreifender Überblick, Themes und das responsive Layout.",
        "Dann die Teile, die es erst gibt, wenn etwas real ist: Produktionskonfiguration und Umgebungsverwaltung, Deployment, Debugging von Live-Fehlern, Refactoring, die Testsuite und Wartung, nachdem das System bereits funktionierte.",
      ],
    },
    {
      "heading": "Funktionsweise",
      "body": [
        "Eine angemeldete Person zieht ein PDF auf das Dashboard. Der Browser prüft Typ, Leerheit und Größe und sendet es dann an POST /api/analyze. Das Backend validiert es erneut, extrahiert und bereinigt den Text, prüft, ob genau dieser Text schon analysiert wurde, und führt andernfalls drei strukturierte Modellaufrufe aus: Zusammenfassung, Forschungslücken, Literaturüberblick. Das Ergebnis kommt als eine validierte JSON-Antwort zurück und wird in Tabs angezeigt.",
        "Nichts wird gespeichert, bis die Person Save to library wählt. Gespeicherte Papers lassen sich dann im Workspace gemeinsam auswählen, um einen Literaturüberblick über mehrere davon zu erzeugen. Dieser zweite Schritt liest die gespeicherten Analysen, statt die PDFs erneut zu lesen.",
        "Eine neue Analyse dauert ein bis drei Minuten; die Oberfläche sagt das und listet die Schritte der Anfrage auf, ohne vorzugeben zu wissen, welcher gerade läuft, denn das Backend meldet keinen Fortschritt.",
      ],
      "figures": [
        {
          "alt": "Workflow-Diagramm. Erste Zeile: anmelden, PDF hochladen, analysieren, Ergebnis lesen, in der Bibliothek speichern. Unter Analysieren drei Ausgänge: abgelehnter Upload (422 oder 413), gleicher Text schon bekannt (Cache-Treffer, kein Modellaufruf) und Provider-Problem (429, 502, 503). Zweite Zeile: My Papers, zwei oder mehr auswählen, paperübergreifender Überblick, lesen und kopieren. Ein nur für den Owner sichtbares Einstellungsfeld wählt den primären KI-Provider.",
          "caption": "Der verifizierte Nutzer-Workflow, nachvollzogen anhand der Next.js-Routen und API-Aufrufe. Suche in Papers, Notizen, Zitatexport und Zusammenarbeit gibt es im Produkt nicht.",
        },
        {
          "alt": "Das Dashboard während der Analyse eines Papers: ein Fortschrittsbalken Analysing paper mit verstrichener Zeit, ein Hinweis, dass die Analyse normalerweise ein bis drei Minuten dauert und das Backend nicht meldet, welcher Schritt läuft, sowie eine Liste von fünf Schritten vom Hochladen bis zur Vorbereitung des Literaturüberblicks.",
          "caption": "Analyse läuft. Die Schritte sind aufgelistet, aber keiner ist als erledigt markiert, weil das Backend nicht meldet, welcher gerade läuft.",
        },
      ],
    },
    {
      "heading": "Technischer Ansatz",
      "body": [
        "Das Grundprinzip lautet, dass jede Aussage im hochgeladenen Paper begründet sein muss, und es wird in vier Ebenen durchgesetzt, statt einmal im Prompt erbeten zu werden. Der Prompt verlangt es, und die Prompts liegen in versionierten Dateien statt verstreut im Code. Das Antwortschema enthält explizite Felder für unzureichende Belege, sodass das Ablehnen für das Modell genauso einfach ist wie das Befolgen. Jede Antwort wird bei der Rückgabe gegen dieses Schema validiert. Und eine Ausgabe, die die Validierung nicht besteht, wird verworfen statt repariert – die Regel, die den anderen drei erst Bedeutung gibt: Eine teilweise gültige Analyse, die das System zusammenflickt, wäre eine erfundene Analyse.",
        "Strukturierte Ausgabe ist der Mechanismus, keine Bequemlichkeit. Jedes Antwortmodell wird in ein JSON Schema umgewandelt und dem Modell als verpflichtendes Ausgabeformat übergeben, zusätzliche Eigenschaften sind verboten. Jede Antwort wird bei der Rückgabe validiert, und eine abgeschnittene oder fehlerhafte Antwort wird vollständig abgelehnt statt teilweise angezeigt.",
        "Die drei Analysen laufen als drei getrennte Modellaufrufe. Es sind verschiedene Aufgaben mit verschiedenen Beweisregeln; durch die Trennung beschädigt ein Fehler in einer Analyse nicht die anderen, und jede lässt sich für sich verbessern. Sie laufen absichtlich nacheinander: Parallel ausgeführt würden sie die Spitzenlast bei den Rate Limits vervielfachen, für einen Latenzgewinn, der bei einem einzelnen Upload keine Rolle spielt.",
      ],
      "figures": [
        {
          "alt": "Der Tab Research Gaps eines gespeicherten Papers. Zuerst die von den Autoren genannten Einschränkungen, dann die identifizierte Lücke 1: keine Randomisierung auf Individualebene und keine clusterbereinigte Analyse. Darunter, warum das wichtig ist, und ein Belegblock, der den Satz des Papers über die Zuteilung der Tutoriumsgruppen zitiert.",
          "caption": "Jede Lücke trägt den Wortlaut des Papers als Beleg. Der Beleg ist ein Pflichtfeld im Antwortschema, eine Lücke ohne Beleg besteht die Validierung also nicht.",
        },
        {
          "alt": "Der Tab Literature Review. Ein blauer Hinweis zum Umfang besagt, dass der Überblick nur die im hochgeladenen Paper diskutierten Vorarbeiten abdeckt, dass er das Paper als fiktives Demo-Paper erkennt und dass die zitierten Werke nicht herangezogen wurden. Darunter Hauptthemen und relevante Ergebnisse, jeweils den vom Paper zitierten Autoren zugeordnet.",
          "caption": "Der Überblick zu einem einzelnen Paper benennt seinen eigenen Umfang: nur die Vorarbeiten, die dieses Paper diskutiert, ohne die zitierten Werke heranzuziehen. Das Modell bemerkte außerdem ungefragt, dass sich das Paper selbst als fiktiv bezeichnet.",
        },
      ],
    },
    {
      "heading": "Architektur",
      "body": [
        "Ein Vercel-Projekt betreibt zwei Services. Ein Next.js-Frontend liefert alles außer der API aus, ein FastAPI-Backend bedient /health und /api/*, das Routing ist in der Projektkonfiguration deklariert. Da beide denselben Origin teilen, ruft das Frontend die API über einen relativen Pfad auf; deshalb funktionieren die eigene Domain, die .vercel.app-Domain und jede Preview-URL aus demselben Build.",
        "Die Generierung liegt hinter einer Provider-Schnittstelle. Der Analyse-Service hängt von dieser Schnittstelle ab und nie von einem Anbieter-SDK, das SDK jedes Anbieters wird nur in dessen eigenem Provider-Modul importiert, und der konkrete Provider wird von einer Factory mit lokalem Import erzeugt, sodass ein neuer Provider nie jeden Aufrufer zwingt, jedes SDK zu importieren. Eine frühere Version nutzte Google Gemini; es ist nur noch ein historischer Provider und erzeugt keine der aktuellen Analysen.",
        "Anbieterfehler werden in projekteigene Exception-Typen verpackt, wobei ein fehlender API-Schlüssel vom Rest getrennt ist, weil er ein Deployment-Problem und kein Fehler der Nutzer ist und auf einen anderen Statuscode abgebildet wird. Die Statuscodes sind so gewählt, dass das Frontend die Fälle ohne Auswertung des Meldungstexts unterscheiden kann: zu groß, unbrauchbares PDF, unbrauchbare Modellantwort, keine Zugangsdaten konfiguriert. Kein erwarteter Fall liefert einen 500.",
      ],
      "figures": [
        {
          "alt": "Diagramm der Systemarchitektur. Der Browser erreicht ein Vercel-Projekt unter researchforge.rukon.dev, wo vercel.json /api und /health an ein FastAPI-Backend und alles andere an ein Next.js-16-Frontend leitet. Das Backend ruft Supabase Auth zur Token-Prüfung auf, Supabase Postgres mit dem eigenen Token der Person, damit Row Level Security greift, sowie die APIs von Anthropic und Groq. Gestrichelte Kästen markieren Jina-Embeddings und pgvector-Retrieval als geplantes Gerüst, das nichts aufruft, und Google Gemini als außer Betrieb.",
          "caption": "Systemarchitektur. Durchgezogene Kästen laufen in Produktion; gestrichelte Kästen sind Gerüst, das nichts aufruft; Gemini ist außer Betrieb und nur für historische Datensätze erhalten.",
        },
        {
          "alt": "Datenflussdiagramm einer Analyse: PDF-Bytes, Validierung, Extraktion und Bereinigung mit pypdf, ein SHA-256-Content-Hash, der gegen den Analyse-Cache geprüft wird, eine Entscheidung bei 400.000 Zeichen zwischen Kontext aus dem ganzen Dokument und Map-Reduce-Digests, drei strukturierte Modellaufrufe über den gerouteten Provider an Anthropic oder Groq, Pydantic-Validierung und die Antwort an den Browser. Der Cache wird nur bei Erfolg geschrieben, die Bibliothek nur, wenn die Person speichert.",
          "caption": "Eine Analyse von Anfang bis Ende. Es gibt keinen Retrieval-Schritt: Das ganze Paper ist der Kontext. Das PDF selbst wird nie gespeichert.",
        },
      ],
    },
    {
      "heading": "Provider und Fallback",
      "body": [
        "Der Owner legt fest, welcher der beiden Provider primär ist; der andere wird automatisch zum Fallback. Groq mit qwen3.6-27b ist als primärer Provider konfiguriert und Anthropic claude-opus-5 als Fallback, wie die Live-Einstellungen des Owners am 25. September 2026 zeigten. Es gibt keine Modellauswahl pro Nutzer: Die Wahl ist eine betriebliche, einmal getroffene Entscheidung, und die Oberfläche tut nicht so, als wäre es anders.",
        "Die Verfügbarkeit wird beim Aufbau des Routers erzwungen statt zur Aufrufzeit geprüft, sodass ein abgeschalteter Provider nie erzeugt wird und kein Codepfad ihn erreichen kann.",
        "Der Fallback ist bewusst eng gefasst. Er greift einmal pro Analyse und nur bei einem Rate Limit oder einem vorübergehenden Provider-Ausfall, geprüft gegen eine Whitelist, damit ein neuer Fehlertyp nicht standardmäßig wiederholbar wird. Er greift nicht bei einem fehlerhaften PDF, einem Fehler der Schema-Validierung oder einem fehlenden Schlüssel, denn diese scheitern bei beiden Anbietern gleich, und eine Wiederholung würde nur das Kontingent eines zweiten Anbieters verbrauchen, um denselben Fehler langsamer zu erzeugen.",
        "Ein Wechsel pro Analyse, nicht pro Aufruf. Eine Analyse umfasst mindestens drei Aufrufe; dürfte jeder einzeln umschalten, könnten verschiedene Abschnitte von verschiedenen Modellen geschrieben werden, und die festgehaltene Modellidentität wäre bedeutungslos.",
        "Jede gespeicherte Analyse hält fest, welcher Provider und welches Modell sie tatsächlich erzeugt haben, ob der Fallback genutzt wurde und wie lange der Aufruf dauerte. Ohne das hätte ein Ergebnis, dessen Qualität seltsam wirkt, keine Erklärung, und die Frage, welches Modell es geschrieben hat, wäre eine Woche später nicht mehr zu beantworten.",
        "Die Screenshots unten zeigen, dass das funktioniert, statt es nur zu behaupten. Beide Demo-Papers wurden mit Groq als primärem Provider analysiert, und beide Datensätze besagen, dass Claude sie mit Fallback erzeugt hat. Genau dieses Verhalten hatte die Evaluation vorhergesagt, da das kostenlose Kontingent des primären Providers kleiner ist als ein einziger Aufruf über ein ganzes Paper.",
      ],
      "figures": [
        {
          "alt": "Flussdiagramm des Provider-Routings. Der Router wird pro Anfrage aus dem vom Owner gewählten primären Provider und den aktivierten Providern gebaut und ruft dann den primären auf. Bei Erfolg wird der primäre festgehalten. Bei einem Fehler entscheidet eine Whitelist, ob er wiederholbar ist: Rate Limits und vorübergehende Fehler ja, Fehler bei Zugangsdaten und Antworten nein. Ein wiederholbarer Fehler schaltet auf den Fallback um, der für den Rest der Analyse bestehen bleibt. Scheitert auch der Fallback, nennt ein einziger Fehler beide Anbieter, und es gibt keinen dritten Versuch.",
          "caption": "Routing und Fallback, wie in src/rag/llm/router.py implementiert.",
        },
        {
          "alt": "Die Karte der letzten Analyse auf dem Dashboard für das zweite Demo-Paper, mit den Badges Claude, Fallback used und claude-opus-5, einem Button Save to library und geöffnetem Zusammenfassungs-Tab.",
          "caption": "Herkunft an einem echten Ergebnis: Groq war primär, Claude hat es geschrieben, und der Datensatz sagt das.",
        },
        {
          "alt": "Das nur für den Owner sichtbare KI-Konfigurationspanel in den Einstellungen. Als primäres KI-Modell ist Groq Qwen 3.6 27B gesetzt, als Fallback erscheint Claude (automatic), und eine Verfügbarkeitsliste zeigt Claude claude-opus-5 und Groq qwen/qwen3.6-27b beide aktiviert, Groq als Primary markiert.",
          "caption": "Die Steuerung nur für den Owner. Die Wahl eines primären Providers macht den anderen zum Fallback; wird einer abgeschaltet, fällt er komplett aus dem Routing. API-Schlüssel werden hier nie gespeichert oder angezeigt.",
        },
      ],
    },
    {
      "heading": "Konten und Datenbesitz",
      "body": [
        "Die Authentifizierung läuft über Supabase Auth: E-Mail und Passwort mit Registrierung, Anmeldung, Passwort vergessen und Zurücksetzen, dazu Google-Anmeldung, die über eine eigene Callback-Route abgeschlossen wird. Passwörter erreichen die ResearchForge-Datenbank nie.",
        "Jedes Paper, jede Analyse und jeder Überblick gehört genau einem Konto. Besitzprüfungen allein auf Anwendungsebene erwiesen sich in Produktion als unzureichend für eine verlässliche Isolation, deshalb wurde die Garantie in die Datenbank verlagert: PostgreSQL Row Level Security erzwingt den Zugriff pro Nutzer auf der Datenschicht.",
        "Der Mechanismus ist, mit welchen Zugangsdaten das Backend die Datenbank erreicht. Anfragen werden als die angemeldete Person gestellt, sodass PostgreSQL die authentifizierte Identität auflöst und jede Policy automatisch anwendet. Ein vergessener Besitzfilter liefert dann nichts statt alles – das Gegenteil davon, wie dieser Fehler üblicherweise ausgeht. Besitzspalten haben die authentifizierte Identität als Standardwert, sodass sich keine Zeile ohne Besitzer einfügen lässt, selbst wenn der Anwendungscode ihn weglässt.",
        "Datensätze, die vor Einführung der Authentifizierung angelegt wurden, bleiben ohne Besitzer. Sie wurden bewusst weder gelöscht noch einem Besitzer zugewiesen, der sich nicht feststellen ließ, und sie sind unerreichbar, weil ein leerer Besitzer nie zu einer authentifizierten Identität passt.",
        "Wird ein bereits analysiertes Paper erneut hochgeladen, wird die gespeicherte Analyse wiederverwendet, statt erneut dafür zu bezahlen. Die Identität ist ein Content-Hash des extrahierten Texts, nicht der Dateiname, sodass dasselbe Paper unter anderem Namen trotzdem erkannt wird.",
      ],
      "figures": [
        {
          "alt": "Diagramm der Datenbankbeziehungen. Supabase auth.users besitzt papers, analyses und literature_reviews, jeweils mit user_id und dem Standardwert auth.uid() sowie einer Row-Level-Security-Policy. Analyses verweisen mit kaskadierendem Löschen auf papers; literature_review_papers verknüpft Überblicke mit Papers und verhindert das Löschen eines Papers, das in einem Überblick vorkommt. Eine Tabelle analysis_cache ist nach Content-Hash und Analyseversion indiziert. system_settings und app_owners enthalten die KI-Konfiguration des Owners. Eine gestrichelte Tabelle chunks mit einer pgvector-Spalte mit 1024 Dimensionen ist als geplant markiert: Nichts schreibt oder liest sie.",
          "caption": "Das Schema, aufgebaut durch sechs additive Migrationen. Jede Tabelle hat RLS aktiviert; die Tabelle chunks ist ein Gerüst für ein Retrieval, das nie gebaut wurde.",
        },
      ],
    },
    {
      "heading": "Bibliothek und paperübergreifender Überblick",
      "body": [
        "Ein gespeichertes Paper behält seine Analyse, und die Bibliothek lässt sich nach Titel oder Dateiname durchsuchen, nach Status filtern und sortieren. Beim Öffnen erscheinen dieselben vier Tabs wie bei einer frischen Analyse, dazu die gemessenen statt generierten Dokumentdaten: Seiten, extrahierte Zeichen, Dateigröße, ob es als Ganzes analysiert wurde, und das dafür festgehaltene Modell.",
        "Werden im Workspace zwei oder mehr gespeicherte Papers ausgewählt, entsteht ein gemeinsamer Literaturüberblick. Er liest bewusst die gespeicherte Zusammenfassung, Ergebnisse, Einschränkungen und Themen jedes Papers, statt die PDFs neu zu extrahieren; das hält den kombinierten Prompt im Kontextfenster und vermeidet, für dieselbe Lektüre zweimal zu bezahlen. Der Kompromiss ist im Code dokumentiert: Der paperübergreifende Überblick kann nichts zutage fördern, was die ursprünglichen Analysen übersehen haben.",
        "Jedes Paper in einem Überblick muss noch existieren und eine gespeicherte Analyse haben, sonst wird die Anfrage abgelehnt: 404 für ein Paper, das fehlt oder jemand anderem gehört, 422 mit Nennung jedes Papers ohne gespeicherte Analyse. Ein Überblick, der stillschweigend vier der fünf ausgewählten Papers abdeckt, wäre schlimmer als ein Fehler, denn die Oberfläche würde trotzdem fünf anzeigen.",
      ],
      "note": "Gespeicherte paperübergreifende Überblicke werden gespeichert und auf dem Dashboard gezählt, aber noch kein Bildschirm listet sie auf oder öffnet sie erneut. Die API-Route existiert; die Oberfläche ruft sie nicht auf.",
      "figures": [
        {
          "alt": "Der Research Workspace. Die Bibliothek ist auf die beiden Demo-Papers gefiltert, beide angehakt. Ein Panel Selected papers listet sie der Reihe nach mit Entfernen-Buttons und einem Button Generate literature review.",
          "caption": "Auswahl der Papers für einen paperübergreifenden Überblick. Das Panel lässt mit weniger als zwei nicht weitermachen.",
        },
        {
          "alt": "Ein generierter paperübergreifender Überblick mit dem Titel Review of 2 papers, 25 Sep 2026, auf Basis von 2 ausgewählten Papers. Er listet die enthaltenen Papers, einen Hinweis, dass der Überblick nur die beiden gelieferten, als fiktiv gekennzeichneten Papers abdeckt, und Hauptthemen, die jeden Punkt dem Paper zuordnen, aus dem er stammt.",
          "caption": "Der paperübergreifende Überblick nennt die Papers, aus denen er erstellt wurde, und ordnet jedes Thema seinem Quellpaper zu.",
        },
        {
          "alt": "Der Tab Paper Details eines gespeicherten Papers mit Dateiname, 3 Seiten, 7,393 extrahierten Zeichen, 6 KB Dateigröße, als einzelnes Dokument analysiert, Modell claude-opus-5, Speicherdatum und Inhalt gekürzt: No.",
          "caption": "Gemessene Dokumentdaten, getrennt von allem, was ein Modell generiert hat.",
        },
      ],
    },
    {
      "heading": "Oberfläche",
      "body": [
        "Das Frontend ist Next.js 16 mit React 19, TypeScript im Strict Mode und reinem CSS statt einer Komponentenbibliothek. Helles und dunkles Theme folgen einer gespeicherten Einstellung oder dem Betriebssystem, die Navigation klappt auf schmalen Bildschirmen zu einem Menü zusammen, und Leer- und Fehlerzustände sagen, was passiert ist, etwa indem sie eine leere Bibliothek von einer nicht verbundenen unterscheiden.",
      ],
      "figures": [
        {
          "alt": "Die Ansicht eines gespeicherten Papers im dunklen Theme mit geöffnetem Tab Research Gaps, der sieben von den Autoren genannte Einschränkungen zeigt.",
          "caption": "Dunkles Theme. Die von den Autoren genannten Einschränkungen stehen getrennt von den Lücken, die die Analyse identifiziert.",
        },
        {
          "alt": "Zwei mobile Screenshots nebeneinander. Links: die Startseite mit Überschrift, den Buttons Get Started und See How It Works in voller Breite und drei Versprechen. Rechts: der Anmeldebildschirm mit Feldern für E-Mail und Passwort, Sign In, Continue with Google und einem Link zum Erstellen eines Kontos.",
          "caption": "Startseite und Anmeldung in mobiler Breite. Die Google-Anmeldung nutzt den PKCE-Flow, sodass nie ein Token in einer URL erscheint.",
        },
      ],
    },
    {
      "heading": "Dokumentaufnahme",
      "body": [
        "Ein Upload wird zweimal validiert. Der Browser prüft Typ, Leerheit und Größe; das Backend prüft die tatsächliche Byte-Anzahl erneut und verifiziert, dass die Datei wirklich mit einer PDF-Signatur beginnt, sodass eine umbenannte Datei nicht allein über ihren Content-Type durchkommt.",
        "Bei verschlüsselten Dateien wird eine Entschlüsselung mit leerem Passwort versucht, was den häufigen Fall eingeschränkter Druckrechte abdeckt; andernfalls werden sie abgelehnt, statt zu raten. Eine Datei, deren Extraktion kaum Text liefert, ist ein gescanntes Bild ohne Textebene; sie wird mit einer Erklärung abgelehnt, statt ein leeres Ergebnis zu liefern.",
        "Der extrahierte Text wird zurückhaltend bereinigt: Ligaturen normalisiert, an Zeilenumbrüchen getrennte Wörter wieder zusammengefügt, mehrfache Leerzeichen zusammengefasst, aber nie über Zeilenumbrüche hinweg, denn die Absatzstruktur ist ein echtes Signal dafür, wo Abschnitte beginnen. Nichts an der Bereinigung entfernt Inhalt.",
        "Chunking ist bewusst bedingt. Ein Paper, das passt, wird als Ganzes gesendet, denn abschnittsübergreifendes Schließen ist genau das, worauf die Lückenanalyse angewiesen ist, und Chunking würde es zerstören. Nur ein wirklich übergroßes Dokument durchläuft den Map-Schritt, und seine Grenzen werden nach Möglichkeit an Absatzumbrüchen gesetzt, ersatzweise an Satzenden und erst dann an einem festen Offset.",
      ],
    },
    {
      "heading": "Tests",
      "body": [
        "538 bestandene Tests: 522 im Backend mit pytest und 16 im Frontend mit Vitest, dazu 5 Live-Provider-Tests, die bewusst übersprungen werden. Kein Test in der Suite ruft eine kostenpflichtige Schnittstelle auf. Jeder Provider wird über den Dependency-Override-Mechanismus von FastAPI durch ein Fake ersetzt; das ist der praktische Grund, warum der Endpunkt seinen Provider als Abhängigkeit erhält, statt ihn selbst zu erzeugen.",
        "Die Verteilung ist bewusst und nicht gleichmäßig. Authentifizierung ist mit 61 Tests das größte Modul, in der Einschätzung, dass ein stiller Fehler dort am meisten kostet. Danach folgen die LLM-Provider mit 49, alle Datenbankzugriffspfade mit 48, Erkennung von Rate Limits und Retry-Disziplin mit 42 und der Provider-Router mit 36.",
        "Automatisierte Tests allein reichten nicht. Der oben beschriebene Isolationsfehler bestand jeden einzelnen davon, während er in Produktion falsch war, weil die Besitztests Row Level Security mit einem Stub nachbildeten. Zur Verifikation waren Live-Skripte nötig, die ein Szenario als zwei verschiedene Personen gegen das deployte System ausführten. Das ist das Argument dafür, Unit-, Integrations- und Live-Tests als getrennte Ebenen zu behalten: Jede kann bestehen, während eine andere scheitert.",
      ],
    },
    {
      "heading": "Technische Entscheidungen",
      "body": [
        "Die Modellstufe wurde anhand einer Plattformgrenze gewählt, nicht anhand eines Benchmarks. Eine Vercel-Funktion hat eine Obergrenze von 300 Sekunden, und drei nacheinander laufende, schema-gebundene Aufrufe müssen darin fertig werden. Ein Modell mit tieferem Reasoning ist eine Umgebungsvariable entfernt, ohne Codeänderung.",
        "pypdf wurde wegen der Lizenz schnelleren Alternativen vorgezogen. Die schnellste Option liefert native Binaries und steht unter AGPL, was mit einem MIT-Repository, das öffentlich gelesen werden soll, unvereinbar ist. Nur eine Funktion berührt die Bibliothek, ein späterer Austausch betrifft also eine einzige Funktion.",
        "Herkunftsspalten fallen pro Migration zurück statt alle auf einmal: Eine Datenbank, die eine spätere Migration noch nicht ausgeführt hat, verliert nur die Felder, die diese Migration hinzugefügt hat, statt dass der ganze Schreibvorgang scheitert. Eine Schemaänderung sollte das Feature nicht lahmlegen können, während sie ausgerollt wird.",
      ],
    },
    {
      "heading": "Deployment",
      "body": [
        "Das endete nicht bei localhost. Ein Vercel-Projekt betreibt beide Services hinter einem Origin: ein Next.js-Frontend, das alles außer der API ausliefert, und ein FastAPI-Backend für /health und /api/*, mit in der Projektkonfiguration deklariertem Routing und einer Funktionsgrenze von 300 Sekunden, in die die Analyse passen muss.",
        "Der gemeinsame Origin ist die Entscheidung, die alles andere möglich macht. Da beide Services auf demselben Origin antworten, ruft das Frontend die API über einen relativen Pfad auf, sodass die eigene Domain, die .vercel.app-Domain und jede Preview-URL aus einem Build funktionieren, ohne eine Basis-URL pro Umgebung, die man falsch setzen könnte.",
        "Die Produktionskonfiguration ist ein eigenes Arbeitspaket: Verwaltung von Umgebung und Secrets über Anwendung, Datenbank und zwei Modell-Provider hinweg, eine Schutzprüfung, die einen öffentlichen Schlüssel an einer Stelle ablehnt, die einen privaten verlangt, statt stillschweigend eine leere Bibliothek anzuzeigen, und ein Health-Endpunkt, der meldet, ob Auth und Bibliothek tatsächlich angebunden sind, statt nur, dass der Prozess läuft.",
      ],
    },
    {
      "heading": "Debugging in Produktion",
      "body": [
        "Der lehrreichste Fehler betraf die Datenisolation, und er ist gerade deshalb lehrreich, weil nichts ihn bemerkt hat. Eine frühere Version des Backends verband sich mit einem privilegierten Schlüssel mit der Datenbank, einem Schlüssel, der genau dafür gedacht ist, Row Level Security zu umgehen. Jede Policy war vorhanden. Jede Policy war korrekt geschrieben. Jede Policy war wirkungslos. Die Anwendung funktionierte, jedes Feature verhielt sich korrekt, und die gesamte automatisierte Suite bestand, weil auf Unit-Ebene nichts falsch war.",
        "Gefunden wurde er, indem ich mich mit einem zweiten echten Konto anmeldete und prüfte, ob die Papers des ersten Kontos sichtbar waren. Die Lösung bestand darin, sich als die angemeldete Person zu verbinden, sodass PostgreSQL die Identität des Aufrufers selbst auflöst. Das ist die Episode, die Isolation von etwas, an das jede Abfrage denken muss, zu etwas machte, das die Datenbank erzwingt.",
        "Ein Content Delivery Network verbarg die echten Fehler. Die eigene Domain wird über ein CDN ausgeliefert, das den Fehlertext des Origins durch eine kurze generische Meldung ersetzt, sodass jede fehlgeschlagene Analyse gleich aussah und keine Erklärung lieferte. Der direkte Aufruf des Anwendungs-Origins lieferte die echte Provider-Meldung, und so wurde das Token-Limit des kostenlosen Kontingents hinter der gesamten Evaluation identifiziert. Ohne diesen Schritt wäre das zentrale Ergebnis unsichtbar geblieben.",
        "Eine Schemaänderung legte jeden Lesezugriff auf die Bibliothek lahm. Abfragen selektierten neue Herkunfts- und Cache-Spalten, bevor die passende Migration angewendet war, und die Datenbank lehnte die gesamte Anfrage ab statt nur der fehlenden Spalten, sodass alle Lesezugriffe gleichzeitig scheiterten. Die Lösung wiederholt die Abfrage und fällt dabei jeweils eine Migrationsstufe zurück, liefert also die vorhandenen Spalten, statt komplett zu scheitern.",
        "Rate Limiting kam getarnt als generische Serverfehler. Die Behandlung wurde anbieterneutral neu geschrieben: Rate Limits werden als solche erkannt, Retry-Informationen werden durchgereicht, ein erschöpftes Kontingent wird von vorübergehender Drosselung unterschieden, und die versteckten Retries in Client-Bibliotheken wurden abgeschaltet, weil sie die Kosten vervielfachen, ohne es dem Aufrufer mitzuteilen.",
        "Abmelden, Anmelden und Same-Origin-Routing brauchten jeweils einen eigenen Fix: den PKCE-Flow festlegen und jede Weiterleitung aus dem laufenden Origin ableiten, das Abmelden sofort wirksam machen und das Backend same-origin aufrufen, damit die eigene Domain und jede Preview-URL aus einem Build funktionieren.",
      ],
    },
    {
      "heading": "Wartung",
      "body": [
        "Die Arbeit endete nicht mit der ersten funktionierenden Version. Nachdem der Analysepfad live war, kamen Authentifizierung und private Bibliotheken hinzu, Google-Anmeldung, ein zweiter Provider mit vom Owner gesteuerter Verfügbarkeit, Kontoeinstellungen, Wiederverwendung von Analysen und die Erfassung der Herkunft – jedes davon bedeutete, Code zu überarbeiten, der bereits funktionierte.",
        "Ein Teil davon korrigierte frühere Entscheidungen, statt etwas hinzuzufügen. Die Provider-Architektur wurde neu gebaut, als sich die Rate Limits des ursprünglichen Anbieters als nicht praktikabel erwiesen, das Frontend wurde als Forschungs-Dashboard neu gebaut, und die Herkunftsspalten wurden nach dem Fehler durch Schema-Abweichung so geändert, dass sie pro Migration zurückfallen, statt als Ganzes zu scheitern.",
        "Eine Feinheit beim Caching ist dokumentiert statt stillschweigend behoben: Da der Cache nach Inhalt und nicht nach Nutzer oder Provider indiziert ist, kann ein gecachtes Ergebnis zurückkommen, wo eine frische Analyse erwartet wurde. Das hat die Messungen während der Evaluation zweimal beeinflusst. Keiner der beiden Fälle war ein Fehler im Cache, der sich wie vorgesehen verhielt; beide waren Messfehler, behoben durch Löschen der betreffenden Zeilen vor der Messung. Es ist erwähnenswert, weil eine korrektheitserhaltende Optimierung, die ein Experiment stillschweigend entwertet, ein allgemeines Risiko ist und kein Einzelfall.",
      ],
    },
    {
      "heading": "Ergebnis",
      "body": [
        "Eine funktionierende, deployte Anwendung mit Konten, einer privaten Forschungsbibliothek und festgehaltener Herkunft, die tut, was sie verspricht, und sagt, was sie nicht tut. Analyse- und Bibliothekspfad sind vollständig und in Produktion; Retrieval über einen gespeicherten Korpus ist nur bis zum Aufbau der Embedding-Anfrage geschrieben, und sowohl die Oberfläche als auch die Dokumentation sagen das, statt etwas anderes anzudeuten.",
        "Gemessen auf dem deployten System: Eine neue Analyse eines vollständigen Papers dauert im Median 98.8 Sekunden, mit einer Spanne von 72.6 bis 115.2 über den Evaluationskorpus, weil drei getrennte Durchläufe über das ganze Dokument erfolgen. Ein Cache-Treffer kommt in 2.7 bis 3.2 Sekunden zurück.",
        "Die Evaluation lieferte auch ein negatives Ergebnis, das erwähnt werden sollte. Der geplante Vergleich der beiden Provider ließ sich nicht abschließen: Ohne Fallback lehnte der konfigurierte primäre Provider jede Anfrage ab, weil sein kostenloses Kontingent 7,000 Eingabe-Tokens pro Minute erlaubt und jedes Paper im Korpus in einem einzigen Aufruf mehr brauchte. Die Architektur unterstützt zwei Provider und der Fallback ist verifiziert, aber faktisch arbeitet das System mit einem Provider, bis ein primärer Provider konfiguriert ist, der ein ganzes Paper annehmen kann.",
      ],
    },
  ],
  "status": [
    {
      "label": "PDF-Upload, Validierung und Extraktion",
      "detail": "Live. Doppelte Validierung, Signaturprüfung, Ablehnung verschlüsselter und gescannter Dateien.",
    },
    {
      "label": "Zusammenfassung, Lückenanalyse, Literaturüberblick",
      "detail": "Live. Drei schema-gebundene Modellaufrufe, jeder bei der Rückgabe validiert.",
    },
    {
      "label": "Konten und Authentifizierung",
      "detail": "Live. Supabase Auth mit E-Mail und Passwort sowie Google-Anmeldung. Der deployte /health-Endpunkt meldet Auth als aktiviert.",
    },
    {
      "label": "Private Forschungsbibliothek",
      "detail": "Live und datenbankgestützt. Papers, Analysen und Überblicke sind per Postgres Row Level Security auf ein Konto beschränkt.",
    },
    {
      "label": "Provider-Abstraktion und automatischer Fallback",
      "detail": "Groq qwen3.6-27b ist als primärer Provider konfiguriert, Anthropic claude-opus-5 als Fallback. Die Verfügbarkeit wird beim Aufbau des Routers erzwungen, ein deaktivierter Provider wird also nie erzeugt.",
    },
    {
      "label": "Festgehaltene Herkunft",
      "detail": "Jede Analyse speichert Provider und Modell, die sie erzeugt haben, ob der Fallback genutzt wurde, und die verstrichene Zeit.",
    },
    {
      "label": "Wiederverwendung von Analysen",
      "detail": "Ein bereits analysiertes Paper wird über einen Content-Hash seines extrahierten Texts erkannt und seine gespeicherte Analyse wiederverwendet.",
    },
    {
      "label": "Bedingtes Chunking für lange Papers",
      "detail": "Standardmäßig das ganze Dokument; Map-Reduce nur oberhalb einer konfigurierten Zeichenschwelle.",
    },
    {
      "label": "Paperübergreifender Literaturüberblick",
      "detail": "Live. Aus den gespeicherten Analysen von zwei oder mehr gespeicherten Papers in einem Modellaufruf erstellt und mit Verknüpfungen zu den abgedeckten Papers gespeichert.",
    },
    {
      "label": "Erneutes Öffnen gespeicherter paperübergreifender Überblicke",
      "detail": "Überblicke werden gespeichert und eine API-Route listet sie auf, aber noch kein Bildschirm liest diese Route, ein gespeicherter Überblick lässt sich also nicht über die Oberfläche erneut öffnen.",
    },
    {
      "label": "Fundierter Q&A-Chat und Export",
      "detail": "Im Projektplan geplant (F8, F10). Nicht gebaut. Ergebnisse lassen sich abschnittsweise kopieren; einen Dateiexport gibt es nicht.",
    },
    {
      "label": "Embedding-Provider",
      "detail": "Die Provider-Schnittstelle und der Aufbau der Anfrage sind geschrieben und offline mit Unit-Tests abgedeckt. Der HTTP-Aufruf ist bewusst nicht implementiert, es wird also nie ein Embedding erzeugt.",
    },
    {
      "label": "Retrieval / Vektorsuche",
      "detail": "Nicht implementiert. Der Analysepfad führt kein Retrieval durch: Er sendet das Dokument, keine abgerufenen Passagen. Das ist kein RAG-System.",
    },
  ],
  "limitations": [
    "Faktisch nur ein Provider. Die Zwei-Provider-Architektur funktioniert und der Fallback ist getestet, aber das kostenlose Kontingent des konfigurierten primären Providers kann kein vollständiges Paper annehmen, echte Redundanz ist heute also nicht erreicht.",
    "Fundiert ist nicht dasselbe wie korrekt. Die Ausgabe ist auf das gelieferte Dokument beschränkt und nicht konforme Ausgabe wird verworfen, aber nichts belegt, dass eine Zusammenfassung stimmt. Generierte Inhalte müssen geprüft werden, bevor man sich auf sie verlässt oder sie zitiert.",
    "Kein gelabelter Benchmark, daher wird keine Genauigkeitszahl angegeben. Die Evaluation misst stattdessen Fertigstellung, Fallback-Verhalten, Herkunft, Latenz und vermiedene Kosten.",
    "Die Evaluation umfasst fünf englischsprachige Papers aus einer Disziplin, je Konfiguration einmal analysiert und vom Projektteam statt unabhängig bewertet.",
    "Eine widerrufene Session bleibt bis zu etwa fünf Sekunden gültig, ein bewusster Kompromiss, um nicht bei jeder Anfrage den Auth-Dienst zu kontaktieren.",
    "Kein OCR, gescannte Papers ohne Textebene werden also abgelehnt statt verarbeitet.",
    "Der Literaturüberblick deckt nur die Vorarbeiten ab, die ein Paper diskutiert. Er durchsucht keinen Korpus.",
    "Rate Limits vorgelagerter Provider werden behandelt und mit einem Retry-Hinweis angezeigt, aber die Anwendung begrenzt die Anfragen ihrer eigenen Nutzer nicht.",
    "Papers werden über Dateiname und Content-Hash identifiziert: Die Extraktion bibliografischer Metadaten ist nicht implementiert.",
    "Retrieval über einen gespeicherten Korpus ist geplant, nicht gebaut.",
    "Das Panel How ResearchForge works auf dem Dashboard sagt noch, das Paper gehe an Gemini; das ist veraltet, seit Gemini aus dem Routing genommen wurde. Eine Textkorrektur, noch nicht erledigt.",
  ],
  "roadmap": [
    "Gespeicherte paperübergreifende Überblicke in der Oberfläche anzeigen, über die bereits vorhandenen List- und Fetch-Routen.",
    "Den veralteten Gemini-Text auf dem Dashboard korrigieren.",
    "Einen primären Provider konfigurieren, dessen Limits ein ganzes Paper zulassen, sodass der Fallback Redundanz ist statt der Normalfall.",
    "Im Projektplan geplant, nicht begonnen: Embeddings und Retrieval über eine gespeicherte Bibliothek (F3), fundierte Beantwortung von Fragen über mehrere Papers (F8), Zitate auf Seitenebene (F9) und Export als Markdown oder PDF (F10).",
  ],
  "links": [
    {
      "label": "Live-Anwendung",
    },
    {
      "label": "Quellcode auf GitHub",
    },
    {
      "label": "Fallstudie zum Startup Research Hub",
    },
  ],
};
