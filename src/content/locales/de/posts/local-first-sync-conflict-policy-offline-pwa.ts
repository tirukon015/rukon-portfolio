// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine schriftliche Konfliktstrategie für eine Local-First-Arbeitsplatz-App",
  "description": "Wie eine Offline-first-PWA lokal schreibt, mit eigenem Timer und Backoff synchronisiert und Konflikte pro Datentyp auflöst: letzter Schreiber, Server, Append-only, nie synchronisiert.",
  "tags": [
    "Local-first",
    "Synchronisierung",
    "IndexedDB",
    "Offline",
    "Konfliktauflösung",
    "PWA",
  ],
  "seoTitle": "Local-First-Sync und Konfliktstrategie für eine Offline-PWA",
  "sections": [
    {
      "heading": "Die Bedingung: Drucken darf nie auf den Server warten",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) ist ein Arbeitsplatz für den Etikettendruck. Jeder PC hält seine eigenen Vorlagen, Regeln zur Modellerkennung, Einstellungen und Druckhistorie in IndexedDB und druckt daraus, mit oder ohne Netzwerk. Ein Backend ergänzt die zentrale Verwaltung: Ein Administrator bearbeitet eine Vorlage einmal, jeder Arbeitsplatz übernimmt sie, und jedes gedruckte Etikett wird zentral erfasst.",
        "Diese beiden Tatsachen ziehen in entgegengesetzte Richtungen. Liegt die Synchronisierung auf dem Druckpfad, stoppt ein Internetausfall die Linie. Ist die Synchronisierung ein Nachgedanke, bearbeiten zwei Arbeitsplätze offline dieselbe Vorlage, und eine Änderung verschwindet, ohne dass es jemand merkt. Dieser Artikel handelt vom Mittelweg: einer Sync-Engine, die das Drucken nie blockiert, und einer Konfliktstrategie, die aufgeschrieben, deterministisch und für jede Art von Daten anders ist. Er richtet sich an alle, die eine offlinefähige App bauen, bei der sich mehrere Geräte eine Konfiguration teilen.",
      ],
    },
    {
      "heading": "Zuerst lokal, dann eine Outbox",
      "body": [
        "Jeder Schreibvorgang geht zuerst in die lokale Datenbank, und dieser Schreibvorgang ist der, der zählt. Das Speichern einer Vorlage speichert sie sofort lokal, und die App macht weiter. Gleichzeitig landet ein Event, das die Änderung beschreibt, in einem Outbox-Store. Druckergebnisse werden als Historieneinträge mit einem auf false gesetzten `synced`-Flag geschrieben. Die lokale Datenbank hat dafür drei Stores: einen Key-Value-Store für Vorlagen, Regeln, die Sitzung und den Sync-Status; die Druckhistorie; und die Outbox.",
        "Die Sync-Engine ist ein separates Objekt mit eigenem Timer. Sie wird nie aus dem Pfad von Scan zu Druck aufgerufen, und für den Druckpfad gibt es einen Test, der fehlschlägt, sobald darin irgendetwas eine Netzwerkanfrage stellt. Die Synchronisierung kann langsam sein, fehlschlagen oder abgeschaltet sein, und das Drucken verhält sich genau gleich.",
      ],
    },
    {
      "heading": "Ein Sync-Durchlauf: erst Push, dann Pull",
      "body": [
        {
          "steps": [
            "Wenn offline: als offline markieren, später erneut versuchen",
            "Bis zu 200 nicht synchronisierte Historieneinträge und 100 Outbox-Events senden, plus Metadaten des Arbeitsplatzes",
            "Bestätigte Historie als synchronisiert markieren; bestätigte Events entfernen; abgelehnte Events mit Grund festhalten",
            "Nach Konfiguration fragen, die neuer ist als die lokale Version",
            "Wenn neuer: unter der Konfliktstrategie anwenden",
            "Konfigurationsversion und Zeitpunkt der letzten Synchronisierung speichern",
          ],
        },
        "Dass Push vor Pull kommt, ist wichtig. Würde der Arbeitsplatz zuerst abrufen, könnte eine neuere Servervorlage eine lokale Änderung ersetzen, die noch nicht gesendet wurde. Zuerst zu senden heißt, dass der Server die lokale Änderung gesehen hat, bevor er mit seiner eigenen Sicht antwortet.",
        "Der Pull ist versioniert. Der Arbeitsplatz sendet die Konfigurationsversion, die er hat; der Server antwortet mit \"unverändert\" oder schickt die neuere Konfiguration. Die Konfiguration ist außerdem nach Modulen aufgeteilt: Ein Arbeitsplatz ruft die Konfiguration des Moduls für Geräteetiketten nur ab, wenn sein Konto dieses Modul besitzt.",
        "Durchläufe finden eine Sekunde nach dem Start statt, alle fünf Minuten im Leerlauf, eine halbe Sekunde nachdem der Browser sein `online`-Event auslöst, und wenn jemand im System-Panel auf \"Sync now\" drückt. Ein Fehler plant nur einen erneuten Versuch, mit Backoff:",
        {
          "caption": "5 s, 15 s, 1 min, 5 min, dann alle 30 min, bis ein Durchlauf gelingt.",
        },
      ],
    },
    {
      "heading": "Die Konfliktstrategie, eine Regel pro Datenart",
      "body": [
        "Es gibt nicht die eine richtige Konfliktstrategie. Die richtige Regel hängt davon ab, wem die Daten gehören und was der Verlust einer Änderung kosten würde. Deshalb bekam jede Datenart ihre eigene Regel, und die Regeln stehen in der Dokumentation und im Codekommentar über der Funktion, die sie anwendet.",
        {
          "head": [
            "Daten",
            "Regel",
            "Warum",
          ],
          "rows": [
            [
              "Vorlagen",
              "Der letzte Schreiber gewinnt pro Vorlage, nach updatedAt; eine unterlegene lokale Änderung bleibt neben der gewinnenden erhalten",
              "Von Administratoren an verschiedenen Stationen bearbeitet; eine Änderung ist Arbeit, die jemand geleistet hat",
            ],
            [
              "Erkennungsregeln",
              "Die Liste des Servers gewinnt; die vorherige lokale Liste wird gesichert",
              "Zentral verwaltet; ein Arbeitsplatz darf nicht abdriften",
            ],
            [
              "Druckhistorie",
              "Append-only; der Server dedupliziert anhand der Eintrags-ID",
              "Aufzeichnungen über Geschehenes; werden nie bearbeitet",
            ],
            [
              "Einstellungen",
              "Nie synchronisiert",
              "Kalibrierung, Dichte und Pacing gehören zum physischen Drucker neben diesem PC",
            ],
          ],
        },
        "Vorlagen brauchen die meiste Sorgfalt. Ist die Serverversion neuer, ersetzt sie die lokale, und die lokale Version bleibt in der eigenen Versionshistorie dieser Vorlage, sodass eine Wiederherstellung möglich ist. Ist die lokale Version neuer und unterscheidet sie sich von der des Servers, wird die lokale behalten, und die Serverversion wird daneben als eigene Vorlage mit dem Namen `<name> (server <date>)` importiert. Nichts wird stillschweigend überschrieben; der Administrator sieht beide und entscheidet. Eingebaute Vorlagen, die der Server nicht kennt, bleiben unangetastet.",
        "Regeln sind absichtlich einfacher. Ein Arbeitsplatz mit einer eigenen Vorstellung davon, welches Seriennummernpräfix welches Modell bedeutet, würde falsche Etiketten drucken, also gewinnt der Server. Die ersetzte lokale Liste wird aber zuerst unter einem Backup-Schlüssel gespeichert, sodass sich die alte Liste auf dem Arbeitsplatz noch prüfen lässt, falls eine zentrale Änderung ein Fehler war.",
        "Einstellungen sind die bewusste Ausnahme. Ein Kalibrierungsversatz wird an einem Drucker gemessen. Ihn auf einen anderen Drucker zu synchronisieren, würde diesen außermittig drucken lassen.",
      ],
    },
    {
      "heading": "Retries sicher machen",
      "body": [
        "Ein Push kann fehlschlagen, nachdem der Server ihn verarbeitet hat, etwa wenn die Antwort verloren geht. Der nächste Durchlauf sendet dieselben Einträge erneut. Jeder Historieneintrag und jedes Outbox-Event trägt eine vom Client erzeugte ID, und der Server behandelt eine wiederholte ID als bereits erledigt. Servertests prüfen, dass zweimaliges Senden desselben Batches ihn einmal speichert.",
        "Zwei weniger offensichtliche Fälle mussten behandelt werden. Lehnt der Server ein Event ab, etwa eine Vorlage, die die Validierung nicht besteht, bleibt das Event mit seinem Fehler und der Anzahl der Versuche in der Outbox, statt zu verschwinden, sodass das Problem sichtbar ist. Verweigert der Server Historienzeilen, weil das Konto keinen Zugriff auf dieses Modul hat, werden diese Zeilen lokal als erledigt markiert, statt endlos erneut gesendet zu werden.",
        "Die Status, die Historieneinträge tragen, einschließlich des Zustands \"held\" für Etiketten, die vielleicht gedruckt wurden, vielleicht aber auch nicht, sind in [fortlaufender Etikettendruck mit Seitenzählern](/blog/continuous-label-printing-page-counter-and-uncertain-jobs) beschrieben. Die Synchronisierung zeichnet sie nur auf. Sie entscheidet nie über sie.",
      ],
    },
    {
      "heading": "Was passiert, wenn der Server weg ist",
      "body": [
        "Ein eingerichteter Arbeitsplatz startet aus Cache und IndexedDB, druckt, zeichnet weiter Historie auf, reiht Änderungen ein und synchronisiert, wenn der Server zurück ist. Das deckt der Offline-Browsertest ab, beschrieben in [nachweisen, dass eine PWA offline startet](/blog/testing-pwa-offline-boot-headless-chrome-devtools-protocol), sowie Sync-Tests für Offline-Start, Backoff und die Konfliktregeln. Dasselbe Design macht auch eine Wiederherstellung des Servers aus einem Backup überlebbar: Jeder Arbeitsplatz hat weiterhin seine eigenen Daten und nimmt die Synchronisierung einfach wieder auf, und ein Arbeitsplatz, dessen Token jünger ist als das Backup, wird bei seiner nächsten Anmeldung neu eingerichtet, wie in [dem Artikel zur Geräteeinrichtung](/blog/google-oidc-pkce-device-provisioning-revocable-tokens) beschrieben.",
        "Was noch nicht gemacht wurde, ist die physische Variante davon: ein Arbeitsplatz an der Linie, vom Netzwerk getrennt, der eine Reihe echter Etiketten druckt, sich dann wieder verbindet und sie in der zentralen Historie zeigt. Das gehört zur Hardwarevalidierung, die noch dokumentiert werden muss.",
      ],
    },
  ],
};
