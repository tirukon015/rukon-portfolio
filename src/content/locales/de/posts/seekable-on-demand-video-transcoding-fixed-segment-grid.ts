// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Spulbares On-Demand-Video-Transcoding: festes Segmentraster und neustartbares FFmpeg",
  "description": "Wie der Videoplayer in Neks Cloud den Browser überall in einem Film spulen lässt, den er nicht dekodieren kann: Playlist vorab, 6-Sekunden-Segmente, Encoder startet beim Zuschauer neu.",
  "tags": [
    "FFmpeg",
    "HLS",
    "Video",
    "Node.js",
    "TypeScript",
    "Self-Hosting",
  ],
  "seoTitle": "Spulbares On-Demand-HLS-Transcoding mit FFmpeg",
  "sections": [
    {
      "heading": "Das Problem: eine Datei, die der Browser nicht abspielen kann, und ein Zuschauer, der nicht warten will",
      "body": [
        "[Neks Cloud](/work/neks-cloud) speichert alles, was ich hochlade, und vieles davon ist Video in Formaten, die ein Browser nicht dekodiert: HEVC in einem MKV-Container, 10-Bit-H.264, alte MPEG-2-Aufnahmen. Der Server muss diese für den Browser in H.264 umwandeln.",
        "Die naheliegenden Wege dafür scheitern beide am selben Test. Die ganze Datei vor der Wiedergabe umzuwandeln heißt, Minuten zu warten, um die erste Sekunde zu sehen. Die Ausgabe des Encoders zu streamen, während sie entsteht, startet schnell, aber die Playlist wächst nur so schnell, wie der Encoder läuft, sodass der Zuschauer nicht in die Mitte eines zweistündigen Films springen kann, bevor der Encoder dort angekommen ist.",
        "Ich wollte das Verhalten einer Datei, die bereits existiert: öffnen, die Zeitleiste an eine beliebige Stelle ziehen und innerhalb weniger Sekunden ab dort abspielen.",
      ],
    },
    {
      "heading": "Zuerst entscheiden, ob überhaupt transkodiert wird",
      "body": [
        "Transcoding ist der teure Weg und daher das letzte Mittel. Eine reine Funktion nimmt, was FFprobe in der Datei gefunden hat und was der Browser nach eigener Aussage abspielen kann, und wählt eine von drei Antworten:",
        {
          "head": [
            "Entscheidung",
            "Wann",
            "Kosten",
          ],
          "rows": [
            [
              "Direktwiedergabe",
              "Container, Video und Audio sind alle so abspielbar, wie sie sind",
              "Keine: Die Originaldatei wird per HTTP Range ausgeliefert",
            ],
            [
              "Remux",
              "Der Videocodec ist abspielbar, aber der Container oder das Audio nicht",
              "Gering: Das Video wird in fragmentiertes MP4-HLS kopiert, ohne Qualitätsverlust",
            ],
            [
              "Transcoding",
              "Der Codec ist nicht abspielbar, oder eine niedrigere Qualität, eingebrannte Untertitel oder Deinterlacing wurden angefordert",
              "Hoch: Das Video wird in H.264 neu kodiert",
            ],
          ],
        },
        "Der Browser misst seine eigenen Fähigkeiten mit `canPlayType` und `MediaSource.isTypeSupported` und sendet sie als kompakte Liste; der Server akzeptiert nur IDs, die er kennt. Weil die Entscheidung eine reine Funktion ohne I/O ist, wird sie durch einfache Unit-Tests abgedeckt, zum Zeitpunkt des Schreibens sechzehn Stück.",
      ],
    },
    {
      "heading": "Die ganze Playlist veröffentlichen, bevor irgendetwas kodiert wird",
      "body": [
        "Der entscheidende Schritt: Die Playlist kommt nicht von FFmpeg. Der Server kennt die Dauer aus FFprobe und schreibt deshalb sofort selbst eine vollständige VOD-Playlist: jedes Segment genau sechs Sekunden lang, ab null nummeriert, das letzte enthält den Rest. Für den Player sieht das wie ein fertiges Video aus. Die Zeitleiste hat vom ersten Moment an die volle Länge, und jede Position ist eine gültige Anfrage.",
        "Keines dieser Segmente existiert bisher. Jedes wird erst erzeugt, wenn jemand danach fragt.",
      ],
    },
    {
      "heading": "Was passiert, wenn der Player Segment n anfordert?",
      "body": [
        "Jede Segmentanfrage läuft durch eine einzige Methode, und die hat drei mögliche Ergebnisse:",
        {
          "caption": "Der Kern der Transcoding-Session, leicht gekürzt.",
        },
        "Bei normaler Wiedergabe fordert der Player Segmente der Reihe nach an, und der Encoder ist immer ein kleines Stück voraus, sodass Anfragen von der Festplatte beantwortet werden. Nach einem Sprung liegt das angeforderte Segment weit außerhalb dessen, was der laufende Encoder bald erreichen wird, also wird der Encoder beendet und bei diesem Segment neu gestartet. Bereits kodierte Segmente bleiben gültig und werden wiederverwendet, wenn der Zuschauer zurückspringt.",
      ],
    },
    {
      "heading": "Jeden Lauf auf demselben Raster landen lassen",
      "body": [
        "Einen Encoder mitten in einer Datei neu zu starten ist nur sicher, wenn das Segment, das er schreibt, Byte für Byte das Segment ist, das die Playlist versprochen hat: gleiche Startzeit, gleiche Länge, gleiche Zeitstempel. Andernfalls ruckelt das Bild oder das Audio driftet bei jedem Sprung. Drei FFmpeg-Argumente erledigen diese Arbeit:",
        {
          "caption": "Die Argumente, die einen neu gestarteten Encode auf das Raster der Playlist festlegen.",
        },
        "Die erzwungenen Keyframes sorgen dafür, dass ein Segment genau sechs Sekunden lang ist: HLS kann nur an einem Keyframe schneiden, und ohne sie würde der Encoder seine eigenen wählen. Der Zeitstempel-Offset bewirkt, dass Segment 400 Zeitstempel ab 2,400 Sekunden trägt, egal ob es von einem Encoder stammt, der bei null begann, oder von einem, der bei 400 begann. Audio wird auf diesem Weg immer in AAC neu kodiert, sodass ein Neustart nie kopierte Audio-Frames zusammenfügen muss.",
        "Das `temp_file`-Flag ist wichtig für die Prüfung am Anfang des Anfragepfads. Ein Segment erscheint erst unter seinem echten Namen, wenn es vollständig ist, also bedeutet \"die Datei existiert\" auch \"die Datei ist fertig\". Vor einem Neustart wartet die Session, bis der alte Prozess beendet ist, damit er nichts überschreiben kann, und entfernt dann übrig gebliebene `.tmp`-Dateien.",
      ],
    },
    {
      "heading": "Keinen Film kodieren, den niemand anschaut",
      "body": [
        "Ein sich selbst überlassener Encoder wandelt die ganze Datei so schnell um, wie die Hardware es erlaubt, und das ist verschwendete Arbeit, wenn der Zuschauer nach zehn Minuten aufhört. Zwei Regeln halten den Aufwand verhältnismäßig:",
        {
          "items": [
            "Wenn der Encoder mehr als 40 Segmente (vier Minuten) vor dem zuletzt angeforderten Segment liegt, wird der Prozess mit SIGSTOP pausiert. Fällt der Vorsprung unter 20 Segmente, wird er mit SIGCONT fortgesetzt. Ein pausierter Prozess kostet keine CPU und läuft sofort weiter, was ein Beenden und Neustarten nicht leisten würde.",
            "Wenn 90 Sekunden lang niemand ein Segment angefordert hat, stoppt die Session den Encoder ganz.",
          ],
        },
        "Transcodings laufen über eine kleine Job-Queue mit standardmäßig höchstens zwei gleichzeitig, und erzeugte Segmente liegen in einem Cache mit Byte-Budget, der zuerst die am längsten nicht genutzten Medien verdrängt. Die Originale werden immer nur gelesen.",
      ],
    },
    {
      "heading": "Die GPU erst nutzen, wenn bewiesen ist, dass sie funktioniert",
      "body": [
        "Der Server hat eine Intel-GPU, und Hardware-Encoding macht bei einer 4K-Quelle den Unterschied zwischen komfortabel und grenzwertig. Dass FFmpeg `h264_vaapi` unter seinen Encodern auflistet, sagt aber nichts darüber aus, ob Gerät, Treiber und Container-Berechtigungen auf dieser Maschine ihn tatsächlich ausführen können.",
        "Deshalb führt der Server beim Start für jeden Kandidaten (zuerst VAAPI, dann Quick Sync) einen einsekündigen Test-Encode eines erzeugten Testbilds durch und vermerkt, welche erfolgreich sind. Nur ein verifizierter Encoder wird verwendet. VAAPI wird bevorzugt, weil Dekodierung, Skalierung und Kodierung alle auf der GPU bleiben können. Schlägt ein Hardware-Encode später bei einer echten Datei fehl, fällt diese Session für den Rest ihrer Lebensdauer auf Software zurück und protokolliert den Grund.",
      ],
    },
    {
      "heading": "Grenzen, die ich kenne",
      "body": [
        {
          "items": [
            "Der Player hat die Version 0.1.0, und sein einziger Nutzer ist Neks Cloud. Er ist in drei Bibliotheken verpackt und wird als gebaute Tarballs eingebunden; er ist in keiner Registry veröffentlicht.",
            "SIGSTOP und SIGCONT sind POSIX-Signale. Die Serverseite läuft unter Linux in einem Container, anderswo habe ich es nicht ausprobiert.",
            "Die Pipeline-Tests lassen ein echtes FFmpeg gegen kleine synthetische Clips laufen. Die Projektnotizen verwenden einen 3.7-GB-HEVC-Film als Referenzfall, aber es gibt keine aufgezeichnete Messung der Sprunglatenz, die ich zitieren könnte.",
            "Die Oberfläche hat deutlich weniger Tests als die Pipeline: sechs für den React-Player gegenüber neunundvierzig für Entscheidungslogik, Queue, Untertitel und Pipeline.",
            "Das Verhalten in verschiedenen Browsern und auf Smartphones ist in den Notizen zum Player beschrieben, aber nicht durch einen automatisierten Lauf verifiziert.",
          ],
        },
      ],
    },
    {
      "heading": "Was ich daraus mitgenommen habe",
      "body": [
        "Die Lehre, die über Video hinausreicht: das Versprechen von der Arbeit trennen. Die Playlist ist ein Versprechen darüber, wo jedes Stück liegen wird; sobald dieses Versprechen feststeht und deterministisch ist, kann die Arbeit in beliebiger Reihenfolge geschehen, abgebrochen und wieder aufgenommen werden, ohne dass der Client je davon erfahren muss. Dieselbe Idee steckt hinter der Upload-Seite des Projekts, wo der Server einen einzigen Offset verwaltet und der Client nur fragt, wo er steht: [fortsetzbare Uploads mit Offset-Prüfung](/blog/resumable-chunked-uploads-offset-check-compare-and-set).",
      ],
    },
  ],
  "related": [
    {
      "label": "Neks Cloud",
    },
  ],
};
