// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Storage-Interface, drei Backends: Wie RPOMS seine Datenbank wählt",
  "description": "PostgreSQL auf Vercel, MySQL auf cPanel oder JSON-Dateien auf einem Laptop, gewählt nach Umgebungsvariablen. Nutzen, Kosten und Lehren zu Pooling und hängenden Lesezugriffen.",
  "tags": [
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Next.js",
    "Architektur",
    "Vercel",
  ],
  "sections": [
    {
      "heading": "Warum drei",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, musste im Laufe seines Lebens an drei recht unterschiedlichen Orten laufen. Auf einem Laptop ganz ohne Datenbank, damit am gesamten System offline gearbeitet und es offline vorgeführt werden konnte. Auf geteiltem cPanel-Hosting mit MySQL, wofür viele kleine malaysische Unternehmen bereits bezahlen. Und auf Vercel mit PostgreSQL auf Supabase, wo Production schließlich landete.",
        "Statt eines auszuwählen und die anderen mühsam zu machen, ist die Storage-Schicht ein Interface mit drei Implementierungen, und die Wahl fällt beim Start danach, welche Umgebungsvariablen vorhanden sind: Ein Postgres-Connection-String wählt Postgres, die Variablen für MySQL-Host, -Name und -User wählen MySQL, und nichts davon wählt den lokalen Dateispeicher. Am Interface, an den API-Routen und an der UI ändert sich zwischen ihnen nichts.",
        {
          "head": [
            "Backend",
            "Gewählt, wenn",
            "Wo es läuft",
          ],
          "rows": [
            [
              "PostgreSQL (Supabase)",
              "`DATABASE_URL` gesetzt ist",
              "Vercel, Production",
            ],
            [
              "MySQL",
              "`DB_HOST`, `DB_NAME`, `DB_USER` gesetzt sind",
              "Geteiltes cPanel-Hosting",
            ],
            [
              "Lokaler Dateispeicher",
              "keines davon gesetzt ist",
              "Entwicklung, Offline-Demos",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Tabellen bei Bedarf und der Preis dieser Bequemlichkeit",
      "body": [
        "Jeder Store legt seine Tabellen und Indexe bei der ersten Nutzung an, sodass ein frisches Deployment keinen Migrationsschritt braucht. Für ein System, das jemand anhand einer Textdatei auf einem cPanel-Konto aufsetzen musste, war das die richtige Entscheidung.",
        "Es hat einen Preis, den ich anfangs nicht erkannt habe: Jedes Deployment, das den Code ausführt, verändert die Datenbank, auf die es zeigt, sobald es den ersten Request annimmt, Previews eingeschlossen. Ein Branch, der den Schema-Stamp eines Stores ändert, ändert die Datenbank. Die letztliche Antwort war nicht, das Anlegen bei Bedarf zu entfernen, sondern sicherzustellen, dass eine Preview nie auf Production zeigen kann, und darum geht es im nächsten Abschnitt.",
      ],
    },
    {
      "heading": "Ein Preview-Deployment, das die Production-Datenbank verweigert",
      "body": [
        "Vor der ersten Verbindung stellt ein Umgebungs-Guard eine Frage: Darf diese Art von Deployment diese Datenbank öffnen? Ein Preview- oder Development-Deployment, dessen Connection-String das Production-Projekt nennt, wirft eine Exception, statt sich zu verbinden. Ein Production-Deployment auf einer als Staging gekennzeichneten Datenbank wirft ebenfalls. Ein Laptop, der auf Production zeigt, wirft. Für jeden Fall gibt es genau einen benannten Override für die eine legitime Nutzung, gesetzt als eingegrenzte Variable statt als Default.",
        "Die Referenz schlägt das Label: Ein Connection-String, der das Production-Projekt nennt, ist Production, egal was ein von Menschen geschriebenes Umgebungslabel sagt, sodass ein vertipptes Label Production nicht für eine Preview freischalten kann. Und wenn der Guard ablehnt, beantwortet die Middleware jeden Request mit einem 503 und dem Grund, nie einem Secret, statt eine Seite auszuliefern, die still mit Defaults rendert und bloß leer aussieht. Diesen letzten Teil habe ich gelernt, als ich einen Production-Build als vorgetäuschte Preview laufen ließ und zusah, wie er unauffällig aussah, während das Log sagte, er habe die Verbindung verweigert.",
        "Der Dateispeicher hat seine eigene Verweigerung. Auf Vercel nahm ein Deployment ohne Datenbankvariable früher jeden Speichervorgang auf eine Festplatte an, die beim nächsten Cold Start verschwindet. Jetzt schlägt es lautstark fehl, es sei denn, eine Variable besagt, dass eine Wegwerf-Demo gewollt ist.",
      ],
    },
    {
      "heading": "Was der Transaction-Pooler verändert",
      "body": [
        "Production verbindet sich über den Pooler von Supabase im Transaktionsmodus auf Port 6543. Transaction-Pooling bedeutet, dass eine Verbindung einem Client jeweils für eine Transaktion überlassen wird, was es sicher macht, sie aus einer Serverless-Funktion zu öffnen, und es bedeutet auch, dass Prepared Statements nicht unterstützt werden, weil das nächste Statement auf einer anderen zugrunde liegenden Verbindung laufen kann. Deshalb wird der Postgres-Client mit deaktivierten Prepared Statements erzeugt. Das ist eine Zeile, und es ist genau die Zeile, die auf verwirrende Weise fehlschlägt, wenn sie fehlt.",
        "Die Pool-Größe lag lange bei fünf, und Seiten, die sieben Fragen auf einmal stellten, bedeuteten, dass zwei davon immer warten mussten. Harmlos, solange alles schnell ist; verheerend, wenn ein Lesezugriff hängt, weil dann alles dahinter ebenfalls hängt. Supabase meldete sechzig verfügbare und sieben genutzte Verbindungen, der Spielraum war also immer da. Jetzt sind es zehn.",
        "Verbindungen werden nach einer Minute ausgemustert, egal wie gesund sie aussehen. Auf Fluid Compute von Vercel kann eine Instanz zwischen Requests eingefroren werden, und der Pooler trennt Verbindungen, die er für inaktiv hält, aber der Client erfährt von beidem nichts. Er behält Sockets, die er für offen hält und die es nicht sind, und eine Abfrage, die über einen davon geschickt wird, wartet auf eine Antwort, die nie kommt.",
      ],
    },
    {
      "heading": "Jeder Lesezugriff hat eine Deadline",
      "body": [
        "Ursprünglich hatte nichts eine. Eine Abfrage, die blockierte, an einer Sperre oder an einem dieser toten Sockets, blockierte so lange, wie der Request lebte, und die Seite blieb auf ihrem Lade-Skeleton stehen und wurde nie fertig. Gegen die Live-Website gemessen, kam dieselbe Seite bei einem Versuch in 1.2 Sekunden zurück und hing bei den nächsten beiden auch nach neunzig Sekunden noch.",
        "Jetzt läuft jeder Lesezugriff unter einer Deadline von acht Sekunden und fällt auf das zurück, was der Aufrufer bei einem fehlgeschlagenen Lesezugriff angezeigt hätte. Die Datenbank antwortet im gesunden Zustand in einstelligen Millisekunden, die Deadline ist also keine Grenze, die ein normaler Lesezugriff erreicht; sie existiert, damit ein hängender aufgibt und die Seite ohne ihn rendern kann.",
        {
          "label": "Wo ein Fallback lügen würde",
          "text": "Ein in den Timeout gelaufener Lesezugriff auf einen Tagesbericht, der null zurückgibt, sagt „für diesen Tag gibt es keinen Bericht“, und ein Aufrufer, der das glaubt, bietet ein leeres Formular für einen Tag an, der bereits existiert. Deshalb bekommen Lesezugriffe, bei denen Abwesenheit und Fehler nicht gleich aussehen dürfen, stattdessen einen eigenen Sentinel-Wert und entscheiden selbst, was ein unbeantworteter Lesezugriff bedeutet.",
        },
      ],
    },
    {
      "heading": "Der Dateispeicher ist kein Spielzeug",
      "body": [
        "Es ist verlockend, das Backend aus JSON-Dateien als Entwicklungshilfe zu behandeln und es fragil zu lassen. Auf diesem Backend läuft jede Demo, also bekam es dieselbe Sorgfalt. Schreibvorgänge sind atomar: Die Datei wird auf einen temporären Pfad geschrieben und dann umbenannt, sodass ein mitten im Schreiben gestoppter Prozess keine halb geschriebene Datei hinterlassen kann, die als leer gelesen wird. Der Bestand wird auf jedem Backend aus der vollständigen Historie von Anpassungen und Verbrauch abgeleitet, nie als laufende Summe gespeichert, sodass sich eine Zahl, die falsch aussieht, bis zu dem Tag zurückverfolgen lässt, der sie erzeugt hat.",
      ],
    },
    {
      "heading": "Was ich jemandem raten würde, der dasselbe vorhat",
      "body": [
        {
          "items": [
            "Wählen Sie das Backend anhand der Umgebung, nicht anhand eines Konfigurationsflags, damit ein Deployment nicht halb konfiguriert im falschen landen kann.",
            "Wenn Tabellen bei Bedarf angelegt werden, legen Sie vorab fest, welche Deployments welche Datenbank anfassen dürfen, und setzen Sie das vor der ersten Verbindung im Code durch.",
            "Lesen Sie die Pooler-Dokumentation vor der Client-Dokumentation. Der Pooling-Modus entscheidet, welche Client-Funktionen es gibt.",
            "Geben Sie jedem Lesezugriff eine Deadline und einen Fallback, und geben Sie den Lesezugriffen, bei denen Abwesenheit eine Bedeutung hat, eine Möglichkeit zu sagen: „Ich weiß es nicht.“",
          ],
        },
        "Das System, aus dem das stammt, wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben, einschließlich der Frage, welche Module live und welche noch abgeschaltet sind.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
