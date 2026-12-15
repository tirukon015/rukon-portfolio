// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Fortsetzbare Uploads in einem selbst gehosteten Drive: ein Offset und ein Compare-and-Set",
  "description": "Wie Neks Cloud Dateien bis 20 GB durch einen Tunnel mit 100-MB-Limit lädt: 8-MB-Chunks, ein Offset in Serverhand, ein Compare-and-Set und ein Abschluss, der keine verwaisten Dateien hinterlässt.",
  "tags": [
    "Next.js",
    "PostgreSQL",
    "Datei-Uploads",
    "Self-Hosting",
    "Nebenläufigkeit",
    "Node.js",
  ],
  "seoTitle": "Fortsetzbare Chunk-Uploads mit Next.js und PostgreSQL",
  "sections": [
    {
      "heading": "Das Problem: große Dateien durch eine kleine Tür",
      "body": [
        "[Neks Cloud](/work/neks-cloud) ist das persönliche Cloud-Laufwerk, das ich auf meinem eigenen Server betreibe. Von außen ist es über einen Cloudflare Tunnel erreichbar, und ein Tunnel im Standardtarif lehnt jeden Request-Body über 100 MB ab. Ein persönliches Laufwerk muss viel größere Dateien aufnehmen: Handyvideos, Disk-Images, Spielfilme.",
        "Ein einzelner Multipart-POST kam daher nie infrage. Zwei weitere Einschränkungen prägten das Design. Der App-Container ist klein, also darf eine Datei nie im Speicher gehalten werden. Und eine Heimverbindung bricht ab, also muss ein Upload, der 90 % erreicht und dann das Netz verliert, bei 90 % weitermachen, nicht bei null.",
      ],
    },
    {
      "heading": "Das Protokoll: vier Requests und eine Zahl",
      "body": [
        "Das gesamte Protokoll besteht aus vier Route Handlern, und der Zustand, den sie teilen, ist eine einzige Zahl: wie viele Bytes der Server sicher empfangen hat.",
        {
          "steps": [
            "POST /api/uploads mit Name, Größe und Ordner: prüft Limits und gibt eine Upload-ID und die Chunk-Größe zurück",
            "PUT /api/uploads/:id?offset=N mit bis zu 8 MB Rohdaten: hängt an und gibt das neue receivedBytes zurück",
            "GET /api/uploads/:id jederzeit: gibt receivedBytes zurück, so setzt ein Client fort",
            "POST /api/uploads/:id/complete: berechnet die Prüfsumme der Datei und macht daraus eine Dateizeile",
          ],
          "caption": "Das Upload-Protokoll. Der Server, nicht der Browser, verwaltet den Offset.",
        },
        "Chunks sind standardmäßig 8 MB groß, weit unter dem Limit des Tunnels, und die Konfiguration lehnt Chunk-Größen über 95 MB ab, damit niemand einen Wert setzen kann, den der Tunnel zurückweisen würde. Die maximale Dateigröße liegt standardmäßig bei 20 GB. Ein unvollendeter Upload läuft nach 24 Stunden ab, und seine Teildaten werden entfernt, sobald das nächste Mal jemand einen Upload startet.",
      ],
    },
    {
      "heading": "Warum lehnt der Server einen Chunk mit falschem Offset ab?",
      "body": [
        "Ein Chunk wird nur angenommen, wenn sein Offset den bereits empfangenen Bytes entspricht. Alles andere bekommt eine 409 mit der tatsächlichen Zahl:",
        {
          "caption": "Aus dem Chunk-Handler im Upload-Service.",
        },
        "Diese eine Regel macht Wiederholungen sicher. Wurde ein Chunk geschrieben, aber seine Antwort ging verloren, wiederholt der Browser mit dem alten Offset, der Server antwortet mit 409 und dem neuen, und der Browser springt weiter. Wurde der Chunk nicht geschrieben, wird die Wiederholung angenommen. In keinem Fall können dieselben Bytes zweimal landen oder eine Lücke entstehen.",
        "Der Client ist entsprechend einfach. Bei einer 409 mit `receivedBytes` synchronisiert er sich neu und macht weiter. Bei einem Netzwerkfehler, einem 5xx oder einer 429 wartet er (1 s, verdoppelnd, maximal 15 s), fragt den Server nach dem Stand und macht von dort aus weiter. Nach sechs Fehlschlägen in Folge gibt er auf, und ein erfolgreicher Chunk setzt den Zähler zurück. Drei Dateien werden gleichzeitig hochgeladen.",
      ],
    },
    {
      "heading": "Zwei Schreiber, ein Upload",
      "body": [
        "Die Offset-Prüfung liest eine Zeile und schreibt dann eine Datei, also könnten zwei Requests für denselben Upload beide die Prüfung bestehen, bevor einer fertig ist. Es gibt zwei Schutzmechanismen, einen günstigen und einen, der auch bei mehreren App-Instanzen noch hält.",
        "Der günstige ist eine prozessinterne Menge von Upload-IDs mit einem Chunk in Bearbeitung; ein zweiter Chunk für dieselbe ID wird sofort abgelehnt. Der dauerhafte ist das Update, das den Zähler weiterschiebt und die Zeile nur trifft, wenn niemand sonst sie verändert hat:",
        {
          "caption": "Ein Compare-and-Set in SQL: Die WHERE-Klausel ist die Sperre.",
        },
        "Die Bytes selbst werden direkt aus dem Request an diesem Offset in die Staging-Datei gestreamt, über einen kleinen zählenden Stream, der den Schreibvorgang abbricht, wenn der Chunk seine erlaubte Größe überschreitet. Nichts wird gepuffert. Die Architekturnotizen des Projekts halten fest, dass ein Upload von 200 MB den Speicher der App von 78 MiB auf 119 MiB brachte; diese Zahl habe ich für diesen Artikel nicht neu gemessen.",
      ],
    },
    {
      "heading": "Limits werden vor dem ersten Byte und noch einmal am Ende geprüft",
      "body": [
        "Beim Start eines Uploads werden drei Dinge geprüft: Die Datei liegt unter der Maximalgröße, die Festplatte hat Platz für sie plus einen Puffer von 256 MB, und das Kontingent des Nutzers lässt sie zu. Die Kontingentprüfung läuft in einer Transaktion, die zuerst die eigene Zeile des Nutzers mit `SELECT ... FOR UPDATE` sperrt. Jede Operation, die ändert, was ein Nutzer speichert, nimmt dieselbe Sperre, sodass sich zwei im selben Moment gestartete Uploads nicht beide unter ein Kontingent quetschen können, das nur für einen Platz hat.",
        "Das Kontingent wird beim Abschluss des Uploads ein zweites Mal geprüft, weil ein Upload eine Stunde dauern kann und das Konto sich in der Zwischenzeit gefüllt haben kann.",
      ],
    },
    {
      "heading": "Abschließen ohne verwaiste Daten",
      "body": [
        "Beim Abschluss müssen eine Datei auf der Festplatte und eine Zeile in der Datenbank übereinstimmen, und sie liegen nicht in derselben Transaktion. Die Reihenfolge der Arbeit ist so gewählt, dass ein Fehler an jeder beliebigen Stelle nichts zurücklässt.",
        {
          "items": [
            "Die Staging-Datei wird auf die Festplatte geschrieben, einmal gelesen, um ihren SHA-256 und ihre tatsächliche Größe zu berechnen, und per Rename an ihren endgültigen Platz verschoben. Ein Rename innerhalb eines Dateisystems ist atomar, sodass ein Leser nie eine halbe Datei sieht.",
            "Die gespeicherte Größe muss der zu Beginn angegebenen Größe entsprechen, sonst wird der Upload abgelehnt.",
            "Der Dateityp wird aus den ersten Bytes des Inhalts erkannt, nicht aus dem Namen, den der Browser geschickt hat.",
            "Eine Transaktion unter der Nutzersperre löscht die Upload-Session, prüft Ordner und Kontingent erneut, löst einen doppelten Namen auf (`photo.jpg` wird zu `photo (1).jpg`) und fügt die Dateizeile mit ihrer Prüfsumme ein.",
            "Wird diese Transaktion nicht committet, löscht ein `finally`-Block das gespeicherte Objekt und die Session.",
          ],
        },
        "Dass die Session in derselben Transaktion gelöscht wird, die die Datei anlegt, macht einen Doppelklick auf Fertigstellen harmlos: Der zweite Request findet keine Session zum Löschen und hört auf.",
        "Endgültige Dateien werden unter undurchsichtigen Schlüsseln gespeichert (eine Nutzer-ID, ein zweistelliger Shard und eine UUID), und Namen existieren nur in der Datenbank. Umbenennen und Verschieben sind daher ein einziges Zeilen-Update und berühren nie die Festplatte.",
      ],
    },
    {
      "heading": "Was das nicht leistet",
      "body": [
        {
          "items": [
            "Chunks einer Datei werden nicht parallel hochgeladen. Ein einziger Offset schließt das per Design aus; die Parallelität läuft über Dateien hinweg.",
            "Es gibt keine Prüfsumme pro Chunk. Die Integrität wird einmal über die ganze Datei beim Abschluss geprüft.",
            "Der prozessinterne Schutz deckt nur eine App-Instanz ab. Das Compare-and-Set würde auch mit mehreren halten, aber der Rate Limiter derselben App liegt ebenfalls im Speicher, daher wird der Betrieb mehrerer Instanzen noch nicht unterstützt.",
            "Ein geschlossener Browser verliert seinen Platz in der Warteschlange. Der Server hält den Teil-Upload weiterhin 24 Stunden, aber die Seite speichert die Upload-ID nicht über ein Neuladen hinweg.",
            "Das Hochladen ganzer Ordner ist nicht implementiert; abgelegte Verzeichnisse werden übersprungen.",
          ],
        },
      ],
    },
    {
      "heading": "Was ich daraus mitgenommen habe",
      "body": [
        "Wiederverwenden würde ich die Entscheidung, den Server den Offset verwalten zu lassen. Die meisten Fälle von Wiederholung, Fortsetzung und doppelten Requests sind keine Sonderfälle mehr, sobald die einzige Aufgabe des Clients darin besteht, zu fragen \"wo stehst du?\" und von dort aus die nächsten Bytes zu senden. Der Rest ist gewöhnliche Sorgfalt bei der Reihenfolge: Limits früh prüfen, spät erneut prüfen und die Datenbankzeile zuletzt schreiben.",
        "Die Videoseite desselben Projekts, die diese großen Dateien im Browser abspielt, ohne sie vorher zu konvertieren, ist in [Spulbares On-Demand-Transcoding](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "Neks Cloud",
    },
  ],
};
