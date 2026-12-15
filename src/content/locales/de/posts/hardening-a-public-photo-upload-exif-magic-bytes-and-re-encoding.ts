// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Einen öffentlichen Foto-Upload härten: Magic Bytes, Abmessungen aus dem Header und zweimaliges Entfernen von EXIF",
  "description": "Ein anonymer Endpoint, der Bilder dekodiert, lässt sich leicht missbrauchen. Wie RPOMS AI Fotos im Browser neu kodiert, dem auf dem Server nicht vertraut und hochgeladene Bytes nie speichert.",
  "tags": [
    "Datei-Upload",
    "Sicherheit",
    "EXIF",
    "Next.js",
    "Bildverarbeitung",
    "Datenschutz",
  ],
  "seoTitle": "Sicherer Foto-Upload: EXIF, Magic Bytes, Neukodierung",
  "sections": [
    {
      "heading": "Ein anonymer Endpoint, der Bilder dekodiert",
      "body": [
        "Dieser Artikel richtet sich an alle, die auf einem Next.js- oder ähnlichen Server Fotos aus der Öffentlichkeit annehmen. Die öffentliche Prüfung von [RPOMS AI](/work/rpoms-ai) braucht kein Konto. Jeder kann ein Router-Gehäuse fotografieren und das Foto einreichen. Das macht `POST /api/check` zum am billigsten zu missbrauchenden Teil der Website: Er nimmt beliebige Bytes an, dekodiert sie als Bild und leistet echte Arbeit.",
        "Zwei Risiken prägen das Design. Das erste sind feindselige Eingaben: Dateien, die keine Bilder sind, Bilder mit absurden Abmessungen, Polyglotte. Das zweite ist Datenschutz: Ein Handyfoto trägt EXIF-Metadaten, oft einschließlich GPS-Koordinaten und Gerätedetails, und ein System, das Fotos speichert, sollte das nicht speichern. Der Ansatz: die Datenschutzarbeit im Browser erledigen, dann annehmen, dass der Browser nichts getan hat, und alles auf dem Server wiederholen.",
      ],
    },
    {
      "heading": "Im Browser: verkleinern und neu kodieren",
      "body": [
        "Vor dem Upload dekodiert die Seite das gewählte Foto, zeichnet es auf ein Canvas mit höchstens 1600 px an der langen Kante und exportiert ein frisches JPEG mit Qualität 0.9. Ein Canvas-Export enthält nur Pixel, EXIF- und GPS-Daten überstehen ihn also nicht.",
        {
          "caption": "Vereinfacht aus src/app/checker.tsx (der Fallback steht dort inline).",
        },
        "`imageOrientation: \"from-image\"` ist wichtig. Handys speichern ein Foto oft seitlich mit einem EXIF-Orientierungs-Tag. Entfernt man die Metadaten, ohne vorher die Drehung anzuwenden, kommt das Foto auf der Seite liegend an. Dekodieren mit angewendeter Orientierung und anschließendes Zeichnen brennt die Drehung in die Pixel ein, bevor das Tag verloren geht.",
        "Dieser Schritt hat einen zweiten Vorteil. Die Dateiauswahl akzeptiert anhand des Dateinamens auch HEIC und WebP. Der Browser dekodiert sie, wenn er kann, und was die Seite verlässt, ist immer ein JPEG, deutlich unter dem Upload-Limit.",
      ],
    },
    {
      "heading": "Auf dem Server: den Typ anhand der Bytes bestimmen",
      "body": [
        "Auf keinen Teil des Browser-Schritts kann man sich verlassen, denn ein Skript kann alles posten. Der Server prüft daher der Reihe nach:",
        {
          "items": [
            "Origin. Anfragen müssen von der Website selbst kommen, und Cross-Site-Posts erhalten 403.",
            "Angegebene Größe. Ein `Content-Length` über dem Limit von 4 MB, plus ein kleiner Zuschlag für den Formular-Envelope, wird mit 413 abgelehnt, bevor der Body gelesen wird. Das Limit von 4 MB liegt unter Vercels Grenze von 4.5 MB für Request-Bodies.",
            "Tatsächliche Größe. Die Datei selbst darf nicht leer sein und höchstens 4 MB groß sein.",
            "Typ, anhand der Magic Bytes. `FF D8 FF` ist JPEG, und die acht Byte lange PNG-Signatur ist PNG. Alles andere wird abgelehnt, einschließlich ausführbarer Dateien, SVG, HTML, PDF und Polyglotten mit falschen Anfangsbytes. Der vom Client angegebene Typ muss nur mit `image/` beginnen und ist nie ausschlaggebend.",
            "Abmessungen, aus dem Header, vor dem Dekodieren. Breite und Höhe werden aus dem PNG-IHDR-Chunk oder dem JPEG-Start-of-Frame-Marker gelesen, und alles über 8000 px pro Seite wird abgelehnt, ohne ein einziges Pixel zu dekodieren.",
          ],
        },
        "Beim Durchlaufen des JPEG-Headers gibt es ein Detail, bei dem man leicht danebenliegt. Start-of-Frame-Marker belegen `0xC0` bis `0xCF`, aber drei Codes in diesem Bereich sind keine Frames: `0xC4` (Huffman-Tabellen), `0xC8` und `0xCC`. Behandelt man sie als Frames, liest man unsinnige Abmessungen aus einer Huffman-Tabelle.",
        {
          "caption": "Aus src/lib/analysis/sniff.ts.",
        },
      ],
    },
    {
      "heading": "Pixel speichern, nie die hochgeladene Datei",
      "body": [
        "Der Server speichert nie die Bytes, die er empfangen hat. Nach dem Dekodieren ist die für die Prüfung aufbewahrte Kopie ein neues JPEG, kodiert aus den dekodierten Pixeln mit Qualität 85 und höchstens 1600 px an der langen Kante. Selbst wenn ein Client also den Browser-Schritt übersprungen und ein Foto in voller Größe mit GPS im EXIF geschickt hat, hat die gespeicherte Datei keine Metadaten, und ihre Größe ist begrenzt.",
        "Die Kopie für das Vision-Modell wird getrennt und bewusst anders behandelt. Innerhalb von 896 px gehen die hochgeladenen Bytes unverändert durch, denn eine Neukodierung würde ein Bild verändern, an dem das Modell evaluiert wurde. Die Begründung steht im [Artikel über 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit). Diese Bytes gehen über einen authentifizierten Tunnel an das selbst gehostete Modell und werden nicht gespeichert. Nur die neu kodierte Kopie wird aufbewahrt.",
        "Vor alledem muss das Bild das deterministische [Qualitäts-Gate](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) passieren, sodass ein leeres oder unbrauchbares Bild beantwortet wird, ohne dass dafür Inferenz aufgewendet wird.",
      ],
    },
    {
      "heading": "Was die Antwort preisgibt",
      "body": [
        "Fehler liefern schlichte Meldungen wie \"Only JPEG and PNG photos are supported.\" oder \"That photo couldn't be read.\" Details gehen in strukturierte Server-Logs, die nie Foto-Bytes, Adressen oder Secrets enthalten. Eine erfolgreiche Antwort enthält nur das Urteil, eine kurze Erklärung, schlichte Beobachtungen und die betroffenen Kriterien. Sie enthält nie den internen Trace, die Identität des Modells, Messwerte oder Speicher-IDs, und ein Architekturtest lässt die Suite scheitern, wenn eines dieser Wörter im Code auftaucht, der die Antwort erstellt.",
        "Gespeicherte Fotos sind privat: Sie werden nur über eine durch Admin-Rechte geschützte Route ausgeliefert und haben nie eine öffentliche URL. Die Aufbewahrungsdauer ist eine Einstellung. Die vorgeschalteten Rate Limits sind über einen HMAC der Adresse geschlüsselt, nicht über die Adresse selbst. RPOMS AI ist deployt, und die Prüfung nimmt Uploads an, aber im Produktivbetrieb ist kein Modell aktiv, und es wurde noch nicht an echten Fotos aus der Linie eingesetzt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
