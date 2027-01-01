// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Produktions-Build, der das Schema prüft, statt es zu migrieren",
  "description": "Bis Dezember migrierte der Produktions-Build von RPOMS die Datenbank vor dem Kompilieren. Jetzt öffnet er eine schreibgeschützte Transaktion, prüft die Schema-Marker und verweigert den Build, wenn die Datenbank nicht bereit ist.",
  "tags": [
    "PostgreSQL",
    "Migrationen",
    "Vercel",
    "Next.js",
    "Release Engineering",
    "Betrieb",
  ],
  "seoTitle": "Ein Produktions-Build, der das Schema prüft statt migriert",
  "sections": [
    {
      "heading": "Sollte ein Produktions-Build Datenbankmigrationen ausführen?",
      "body": [
        "Nein. Ein Build ist etwas, das man oft ausführt, auf vielen Maschinen, häufig ohne darüber nachzudenken: eine Vorschau, ein erneuter Versuch nach einem wackeligen Schritt, ein erneutes Deployment, um eine Umgebungsvariable zu übernehmen. Eine Migration führt man einmal aus, bewusst, nachdem man gelesen hat, was sie ändert, und mit einem Backup in der Hand. Steckt man das Zweite in das Erste, wird jeder Build zur Gelegenheit, die Produktionsdatenbank zu verändern, und wer auf Deploy gedrückt hat, weiß vielleicht nicht einmal, dass eine Migration ausstand.",
        "[RPOMS](/work/rpoms), das Betriebsmanagementsystem hinter einer laufenden Router-Aufbereitungslinie, hatte der Anwendung bereits verboten, ihr eigenes Schema zur Laufzeit zu ändern; [der frühere Artikel](/blog/refusing-runtime-ddl-on-production-schema-stamps-and-a-gate) beschreibt die Stempel, mit denen sie sich weigert. Diese Weigerung ist sicher, aber nicht kostenlos. Zweimal im November 2026 ging ein Produktions-Deployment live, bevor seine Migration angewendet war: Die Anwendung lehnte es Seite für Seite ab, ein Schema anzufassen, das sie nicht kannte, und eine Funktion war beim ersten Mal zwanzig Minuten und beim zweiten Mal zwei Tage lang nicht verfügbar.",
        "Die Korrektur vom 21. November verlegte die Prüfung nach vorn, von der ersten Anfrage in den Build. Der Build-Befehl bestand nun aus drei Schritten: die Release-Migrationen ausführen, das Schema prüfen, dann kompilieren. Die Prüfung war richtig, der erste Schritt nicht. Ein Deployment konnte so weiterhin Schemaänderungen als Nebenwirkung in die Produktion tragen.",
      ],
    },
    {
      "heading": "Was der Build jetzt tut",
      "body": [
        "Seit dem Release vom 15. Dezember 2026 führt der Produktions-Build das Schema-Gate und danach den normalen Next.js-Build aus, sonst nichts. Der Migrationsschritt ist entfallen. Das Gate öffnet eine Verbindung, startet eine schreibgeschützte Transaktion, liest die Tabelle, in der der Schema-Marker jedes Systemteils steht, und vergleicht ihn mit den Markern, die der Code verlangt. Stimmen sie überein, geht der Build weiter. Fehlt einer oder weicht er ab, schlägt der Build mit einer Liste dessen fehl, was der Code verlangt und was die Datenbank hat, und nichts wird ausgeliefert.",
        "Schreibschutz erzwingt die Datenbank, nicht guter Wille: In einer schreibgeschützten Transaktion lehnt PostgreSQL jeden Schreibvorgang ab, sodass selbst ein Fehler im Gate keine Zeile ändern kann. Migrationen werden zu dem, was sie von Anfang an hätten sein sollen: ein eigener Schritt, den eine Person ausführt und freigibt, vor dem Build, der sie braucht.",
        {
          "label": "Vor dem Release überprüft",
          "text": "Der Build-Pfad wurde gegen ein protokollierendes PostgreSQL mit gesetztem Produktions-Umgebungsflag ausgeführt. Das Protokoll zeigte eine Verbindung, vom Gate, ein SELECT in einer schreibgeschützten Transaktion und keine Anweisung vom Next.js-Build. Zeilenzahlen und Schema waren vorher und nachher identisch.",
        },
      ],
    },
    {
      "heading": "Was prüft ein schreibgeschütztes Schema-Gate?",
      "body": [
        "Nur, ob die Datenbank mit dem Code Schritt gehalten hat. Es untersucht keine Daten, vergleicht nicht jede Spalte und versucht nichts zu reparieren. Jeder Teil von RPOMS, der Tabellen besitzt, schreibt einen kurzen Versionsmarker, wenn sein Schema angelegt oder migriert wird, und der Code trägt den Marker, den er erwartet. Das Gate vergleicht die beiden Listen. Ein Marker, der in der Datenbank fehlt oder abweicht, bedeutet, dass Datenbank und Code nicht übereinstimmen, meist weil eine Migration nicht ausgeführt wurde, und genau das ist der eine Grund, aus dem ein Build sinnvoll verweigern kann. Eine nicht erreichbare Datenbank wird ebenfalls abgelehnt: Ein Produktions-Build, der sich nicht prüfen lässt, wird nicht gebaut.",
        "Die Prüfung so eng zu halten, ist Absicht. Ein Gate, das das ganze Schema vergleichen wollte, wäre langsam, anfällig und versucht, zu reparieren, was es findet. Eine Abfrage gegen eine kleine Tabelle ist schnell genug für jeden Produktions-Build und einfach genug, um ihr zu vertrauen.",
      ],
    },
    {
      "heading": "Die Reihenfolge eines Releases",
      "body": [
        "Das Gate macht die Reihenfolge eines Releases ausdrücklich, und der Build setzt sie durch.",
        {
          "items": [
            "Migrationen werden als Dateien geschrieben, geprüft und auf Staging erprobt.",
            "Eine Person führt sie mit Backup in der Produktion aus und hält es fest.",
            "Der Produktions-Build läuft, das Gate findet die Datenbank aktuell, und die neue Version wird ausgeliefert.",
          ],
        },
        "Wird Schritt zwei vergessen, hält Schritt drei von selbst an, bevor irgendein Datenverkehr Code erreicht, der Tabellen erwartet, die es nicht gibt. Vor dieser Änderung hätte der Build ein Vergessen von Schritt zwei stillschweigend korrigiert, und genau diese Art von Korrektur sollte eine Person brauchen.",
      ],
    },
    {
      "heading": "Der Rest des Releases",
      "body": [
        "Dasselbe Release ließ die Aufschlüsselungen der Inventory Balance auf dem Dashboard auf Touchscreens funktionieren: Auf dem Desktop öffnet sie weiterhin das Darüberfahren, ein Tippen hält eine offen, und ein zweites Tippen, ein Tippen daneben oder Escape schließt sie. Alle vier Karten öffnen sich jetzt auf dem Telefon, und unter 1024 Pixeln öffnet sich die Aufschlüsselung unter ihrer eigenen Karte, statt auf iPhone Safari von ihr abgeschnitten zu werden. Außerdem wurden drei Abhängigkeiten aktualisiert, die das Abhängigkeits-Audit gemeldet hatte.",
        "Die komplette Testsuite lief vor dem Merge durch: 3.692 Tests bestanden, 131 übersprungen, in 287 Testdateien. Das Release änderte kein Datenbankschema, keine API und kein Backend-Verhalten, und genau darum geht es: Das sicherste Release ist das, dessen Wirkung auf die Produktion genau dem entspricht, was es ankündigt.",
      ],
    },
  ],
};
