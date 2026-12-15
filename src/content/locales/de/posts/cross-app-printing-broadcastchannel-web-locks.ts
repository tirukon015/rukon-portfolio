// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Über einen offenen Tab drucken: BroadcastChannel, Web Locks und COOP",
  "description": "Wie eine winzige Relay-Seite eine andere Web-App über einen offenen Tab auf einem Bluetooth-Drucker drucken lässt: ein Tab antwortet per Web Lock, mit echtem Druckergebnis.",
  "tags": [
    "BroadcastChannel",
    "Web Locks API",
    "Web Bluetooth",
    "COOP",
    "Browser-APIs",
    "TypeScript",
  ],
  "seoTitle": "App-übergreifendes Drucken mit BroadcastChannel und Web Locks",
  "sections": [
    {
      "heading": "Das Problem: Der Drucker gehört einem Tab",
      "body": [
        "Die [RPOMS Print Engine](/work/rpoms-print-engine) steuert einen NIIMBOT-Etikettendrucker über Web Bluetooth aus einem Browser-Tab. Eine Bluetooth-Verbindung im Browser gehört der Seite, die sie geöffnet hat. Sie kann nicht mit einer anderen Seite geteilt werden, und zum Öffnen braucht es die Geräteauswahl des Browsers und einen Klick.",
        "Dann brauchte eine zweite Anwendung Etiketten. Das Inventarsystem des Technologieunternehmens, [ITMS](/work/itms), eine Web-App, die ein anderer Entwickler gebaut hat, musste von seinen eigenen Seiten aus ein QR-Etikett für ein Gerät drucken. Der Bediener arbeitet in ITMS; die Print Engine läuft in einem anderen Tab mit verbundenem Drucker. Die Frage war, wie eine Seite auf einer Website ein Etikett von einem Tab einer anderen Website drucken lässt, der die Verbindung bereits hält, ohne Server dazwischen und ohne Neuladen. Dieser Artikel ist die Antwort, die ich gebaut habe, und sie gilt für jeden Fall, in dem ein Tab ein Gerät oder eine Sitzung besitzt, die andere Seiten nutzen müssen.",
      ],
    },
    {
      "heading": "Warum der naheliegende Ansatz jedes Mal einen kalten Tab öffnete",
      "body": [
        "Die erste Integration war ein Link. Die aufrufende Website öffnete eine Print-Engine-URL mit den Etikettendaten im Query-String, und die Print-Engine-Seite las sie aus und druckte. Das funktionierte, aber jeder Klick öffnete einen neuen Tab: einen Kaltstart ohne Bluetooth-Verbindung, in dem das Etikett wartete, bis jemand auf Connect drückte und den Drucker in der Auswahl wählte.",
        "Der Grund ist ein Sicherheits-Header. Die Print Engine wird mit `Cross-Origin-Opener-Policy: same-origin` ausgeliefert. Mit dieser Policy kann eine Seite eines anderen Origins, die die Print Engine öffnet, kein Handle auf das geöffnete Fenster behalten; sie kann also keinen vorhandenen Tab finden und wiederverwenden und kein `postMessage` hineinschicken. COOP zu lockern hätte das behoben und zugleich die Isolation der Seite geschwächt, die den Drucker hält. Ich habe den Header behalten und die Übergabe stattdessen in den eigenen Origin der Print Engine verlegt.",
      ],
    },
    {
      "heading": "Eine Relay-Seite auf dem Origin des Druckers",
      "body": [
        "Das Relay ist eine winzige statische Seite, die die Print Engine selbst unter einem eigenen Pfad ausliefert. Die aufrufende Website öffnet sie mit den Etikettendaten. Da das Relay denselben Origin hat wie der Print-Engine-Tab, können beide über einen `BroadcastChannel` kommunizieren, der jeden Tab desselben Origins im Browserprofil erreicht.",
        {
          "steps": [
            "Aufrufende Website: window.open(Relay-Seite mit den Etikettendaten im Hash)",
            "Relay: eine Druckanfrage mit zufälliger ID auf dem BroadcastChannel senden",
            "Print-Engine-Tab, der den Web Lock hält: validieren, einreihen, drucken",
            "Print Engine: Fortschritt senden, dann das tatsächliche Ergebnis des Druckers",
            "Relay: Ergebnis anzeigen; sich schließen, wenn der Drucker bestätigt hat",
          ],
          "caption": "Nichts wird neu geladen, und die Bluetooth-Verbindung wird wiederverwendet.",
        },
        "Die Etikettendaten stehen im URL-Hash statt im Query-String. Der Hash erreicht nie das Netzwerk oder die Anfrage des Service Workers, sodass die gecachte Relay-Seite auch lädt, wenn der Arbeitsplatz offline ist. Online funktioniert auch ein Query-String. Das Relay wartet 1.5 Sekunden auf eine Antwort eines Print-Engine-Tabs. Kommt keine, ist kein Tab offen, und es fällt auf das alte Verhalten zurück und öffnet die vollständige Druckseite.",
      ],
    },
    {
      "heading": "Genau ein Tab antwortet: ein Web Lock, der lebenslang gehalten wird",
      "body": [
        "Eine BroadcastChannel-Nachricht erreicht jeden offenen Print-Engine-Tab. Sind zwei Tabs offen, würden beide das Etikett einreihen, und es würde zweimal gedruckt oder einmal in einem Tab ohne Drucker. Ein Tab muss antworten.",
        "Die Web Locks API bietet eine einfache Leader-Wahl. Jeder Print-Engine-Tab fordert denselben benannten Lock mit einem Callback an, der nie auflöst. Der erste Tab bekommt ihn und hält ihn, solange er lebt; jeder spätere Tab wartet in der Schlange. Schließt der Leader, gibt der Browser seinen Lock frei, und der nächste Tab in der Schlange wird Leader. Nur der Leader verarbeitet Relay-Nachrichten.",
        {
          "caption": "Aus dem Relay-Listener. Der älteste offene Tab ist der, der antwortet.",
        },
        "Daneben stehen zwei kleine Absicherungen. Jede Anfrage trägt einen Zeitstempel, und alles, was älter als 15 Sekunden ist, wird ignoriert, damit ein aus dem Ruhezustand erwachender Tab keine veraltete Anfrage erneut abspielt. Und jede Anfrage-ID wird in einer begrenzten Menge gemerkt, sodass eine doppelt gesehene Nachricht einmal verarbeitet wird. Der Listener erhält den Channel und das Locks-Objekt als injizierte Schnittstellen, wodurch seine Tests in Node mit Fakes laufen können.",
      ],
    },
    {
      "heading": "Das Ergebnis des Druckers melden, nicht „eingereiht“",
      "body": [
        "Das erste Relay bestätigte, sobald die Etiketten eingereiht waren. Für die aufrufende Website ist das die falsche Antwort. „Eingereiht“ heißt nicht gedruckt, und ein Bediener, der einen grünen Haken sieht, geht weg.",
        "Das Relay verfolgt seine eigenen Jobs jetzt, bis der Drucker jeden einzelnen bestätigt oder ablehnt, mit einem Limit von 60 Sekunden, und meldet eines von wenigen präzisen Ergebnissen: gedruckt; nicht gedruckt; einige gedruckt und einige nicht; nicht bestätigt, was heißt, dass der Drucker begonnen hatte und das Etikett vielleicht existiert, vielleicht nicht; oder keine Bestätigung innerhalb des Zeitlimits. Diese entsprechen direkt den Warteschlangenzuständen aus [durchgehendem Drucken mit Seitenzählern](/blog/continuous-label-printing-page-counter-and-uncertain-jobs), wo ein Job, der nach der Annahme durch den Drucker fehlschlug, zurückgehalten wird, bis ein Mensch ihn prüft.",
        "Ein Fall erforderte eine bewusste Entscheidung. Bricht die Verbindung ab, bevor der Drucker beginnt, wartet ein normaler Warteschlangen-Job und druckt automatisch, sobald der Drucker wieder da ist. Bei einer weitergeleiteten Anfrage wäre das eine Überraschung: Die aufrufende Website hat „nicht gedruckt“ erfahren, und später erscheint trotzdem ein Etikett. Wenn das Relay also aufhört zu warten, werden noch wartende weitergeleitete Jobs verworfen, und der Aufrufer kann einfach erneut versuchen. Die Regel lautet, dass die Antwort, die der Aufrufer erhalten hat, wahr bleibt.",
        "Das Relay lehnt außerdem direkt ab, ohne einzureihen, wenn kein Drucker verbunden ist, wenn er noch verbindet oder wenn die Warteschlange wegen eines Druckerfehlers pausiert ist. „Verbinden Sie den Drucker und drucken Sie dann erneut“ ist eine bessere Antwort als ein Etikett, das hinter einem Problem eingereiht ist, auf das niemand schaut.",
      ],
    },
    {
      "heading": "Sicherheitsentscheidungen",
      "body": [
        {
          "items": [
            "Jede Webseite kann eine URL öffnen, deshalb bereitet eine weitergeleitete Anfrage die Etiketten standardmäßig nur im Print-Engine-Tab vor und wartet auf einen Klick auf Print. Drucken ohne Klick ist eine Einstellung, die ein Administrator einschalten muss.",
            "Der Print-Engine-Tab muss mit Zugriff auf das Geräteetiketten-Modul angemeldet sein, den der Server pro Nutzer vergibt. Andernfalls wird das Relay abgelehnt.",
            "Die Engine erzeugt oder ändert die gedruckten Werte nie. Sie prüft, dass sie vorhanden, druckbar und kurz genug für ein Etikett sind, und druckt sie genau so, wie sie ankommen.",
            "Nichts überschreitet Origins außer einem einzigen `window.open`. COOP bleibt `same-origin`.",
          ],
        },
        "Eine praktische Folge zeigte sich schnell: Der Print-Engine-Tab ist jetzt beim Drucken meist im Hintergrund, und Chrome drosselt Timer in Hintergrund-Tabs. Das bremste jedes Etikett, bis die Wartezeiten im Druckpfad in einen Web Worker verlegt wurden, wie im [Artikel zur Drosselung von Hintergrund-Tabs](/blog/chrome-background-tab-timer-throttling-web-worker) beschrieben.",
      ],
    },
    {
      "heading": "Status",
      "body": [
        "Das Relay und das Geräteetiketten-Modul sind mit der Print Engine deployt und durch Tests abgedeckt: Parsen der Anfragen, Leader-Verhalten und Ergebnismeldung gegen eine Fake-Warteschlange. Auf der ITMS-Seite habe ich einen kleinen Druckdienst und Druckbuttons auf einem Branch dieses Repositorys gebaut. Dort ist das noch nicht gemergt oder deployt.",
      ],
    },
  ],
};
