// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Fotoqualitätsprüfung vor dem Vision-Modell: Unschärfe, Belichtung, Blendlicht",
  "description": "Wie RPOMS AI unscharfe, dunkle, überbelichtete und blendende Fotos mit einfacher Pixelarithmetik ablehnt, bevor ein Modell aufgerufen wird, und wie die Schwellen kalibriert wurden.",
  "tags": [
    "Computer Vision",
    "Bildqualität",
    "Unschärfeerkennung",
    "TypeScript",
    "Laplace",
    "Vision-Modelle",
  ],
  "seoTitle": "Bildqualitätsprüfung vor einem Vision-Modell",
  "sections": [
    {
      "heading": "Warum ein schlechtes Foto gestoppt werden muss, bevor das Modell es sieht",
      "body": [
        "Dieser Artikel richtet sich an alle, die ein Vision-Modell hinter einen Foto-Upload setzen: Eine Person macht ein Bild, ein Modell beschreibt es, und etwas Nachgelagertes handelt auf Grundlage der Beschreibung. Das Modell beschreibt alles, was man ihm gibt. Auch ein verwischter Fleck oder ein von Blendlicht durchzogenes Bild bekommt eine Beschreibung, und die Beschreibung kann selbstsicher klingen.",
        "[RPOMS AI](/work/rpoms-ai) prüft den optischen Zustand aufbereiteter Router anhand eines einzigen Fotos des Gehäuses. Die Gehäuse sind aus glänzendem schwarzem Kunststoff. In meinen Commit-Notizen zur Prüfung habe ich die Begründung festgehalten: Unter heller Beleuchtung sehen Glanzstreifen auf diesem Kunststoff genau wie Kratzer aus, und ein Modell, das dieses Foto bekommt, beschreibt selbstsicher Schäden, die nicht vorhanden sind. Ein besseres Modell behebt das nicht. Das Foto abzulehnen schon.",
        "Der erste Schritt der Pipeline ist deshalb eine Qualitätsprüfung, die überhaupt kein Modell verwendet. Fällt ein Foto durch, ist die Antwort eine Bitte um ein neues Foto mit einem konkreten Grund, und es läuft keine Inferenz. Der übergeordnete Entwurf, bei dem das Modell nur beobachtet und Regeln entscheiden, wird in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) beschrieben. In diesem Artikel geht es um die Prüfung ganz vorne.",
        {
          "steps": [
            "Foto",
            "Dekodieren",
            "Oberflächenmessungen",
            "Qualitätsprüfung",
            "Vision-Modell (nur wenn brauchbar)",
            "Regeln",
          ],
          "caption": "Schlägt die Qualitätsprüfung fehl, erfasst die Pipeline keine Analyse, und die Entscheidungs-Engine antwortet mit „Foto neu aufnehmen“.",
        },
      ],
    },
    {
      "heading": "Vier Messungen aus einfacher Pixelarithmetik",
      "body": [
        "Die Prüfung verkleinert das dekodierte Bild auf 512 Pixel an der langen Kante, wandelt es in Luma um und misst eine Handvoll Werte. Alles ist einfache Arithmetik auf typisierten Arrays: keine nativen Module und kein WebAssembly. Derselbe Code läuft daher in einer Vercel-Funktion, in Vitest und im Evaluationsskript.",
        "Die Schärfe ist die Varianz eines Laplace-Operators mit vier Nachbarn. Ein scharfes Bild hat an Kanten starke lokale zweite Ableitungen, die Antwort variiert also stark. Ein unscharfes ist glatt, also bricht die Varianz ein. Die Helligkeit ist die mittlere Luma des Bildes. Die Überbelichtung ist der Anteil der Pixel über 250, also ausgebrannt. Die kurze Kante des Originalbildes wird ebenfalls erfasst, weil manche Auflösungen schlicht zu niedrig sind, um Oberflächendetails zu zeigen.",
        {
          "caption": "Varianz des Laplace-Operators bei der festen Arbeitsgröße von 512 px, aus src/lib/analysis/quality.ts.",
        },
        "Die feste Arbeitsgröße ist wichtig. Die Laplace-Varianz hängt vom Maßstab ab, sodass eine Messung in der jeweils angelieferten Größe dieselbe Schwelle für verschiedene Fotos Unterschiedliches bedeuten ließe. Zuerst zu verkleinern hält außerdem die Kosten konstant. Das Raster-Toolkit berechnet Box-Summen aus einem Integralbild, sodass jede Operation unabhängig vom Radius O(pixels) kostet.",
      ],
    },
    {
      "heading": "Blendlicht, Abdeckung und Verdeckung brauchen zuerst das Objekt",
      "body": [
        "Werte für das ganze Bild können nicht sagen, dass das Blendlicht genau auf dem Teil liegt, der einen interessiert. Ein separater Schritt zur Oberflächenanalyse findet zuerst das Gerät: die dominante dunkle, farblose Region, ermittelt über eine Otsu-Schwelle auf Luma, begrenzt auf 110, plus ein Chroma-Limit, bereinigt mit Morphologie. Aus dieser Maske liefert er drei weitere Werte.",
        {
          "items": [
            "Geräteabdeckung: wie viel vom Bild das Gerät einnimmt.",
            "Prüfbarer Anteil: wie viel von der glatten Oberfläche des Geräts übrig bleibt, wenn man die Silhouettenkante, Lüftungsgitter (dichte dunkle Löcher) und aufgedruckte Logos (dichte, sehr helle Farbe) ausnimmt. Glanzlichter zwischen Lüftungslöchern und weißer Aufdruck sehen beide genau wie Spuren aus.",
            "Oberflächen-Blendlicht: der Anteil der Gerätefläche mit einer Luma über 235 innerhalb dieses prüfbaren Inneren.",
          ],
        },
        "Die Prüfung nutzt diese Werte nur, wenn tatsächlich ein Gerät vorhanden ist. Liegt die Abdeckung unter 6 % des Bildes, wird nur `no_device` gemeldet. Andernfalls prüft sie weiter, ob das Gerät zu klein zum Prüfen ist (unter 15 %), ob das Blendlicht 12 % der Oberfläche übersteigt und ob weniger als 12 % der Oberfläche prüfbar sind.",
      ],
    },
    {
      "heading": "Die Schwellen und woher sie kamen",
      "body": [
        {
          "head": [
            "Prüfung",
            "Schwelle",
            "Gemeldetes Problem",
          ],
          "rows": [
            [
              "Kurze Kante",
              "unter 320 px",
              "too_small",
            ],
            [
              "Laplace-Varianz",
              "unter 40",
              "blur",
            ],
            [
              "Mittlere Luma",
              "unter 35",
              "too_dark",
            ],
            [
              "Mittlere Luma oder ausgebrannter Anteil",
              "über 215 oder über 25 % der Pixel über 250",
              "too_bright",
            ],
            [
              "Geräteabdeckung",
              "unter 6 %",
              "no_device",
            ],
            [
              "Geräteabdeckung",
              "unter 15 %",
              "too_far",
            ],
            [
              "Oberflächen-Blendlicht",
              "über 12 % des Geräts",
              "glare",
            ],
            [
              "Prüfbarer Anteil",
              "unter 12 %",
              "obstructed",
            ],
          ],
          "caption": "QUALITY_THRESHOLDS, versioniert als quality-1.0.0. Sie begrenzen die Fotoqualität. Sie sind keine Abnahmekriterien.",
        },
        "In der ersten Version der Prüfung waren diese Schwellen auf null gesetzt, und die Auflösung war die einzige durchgesetzte Regel. Meine Begründung steht in der Commit-Nachricht: Eine geratene Schwelle, die gute Fotos ablehnt, bringt den Fotografierenden bei, gegen die Prüfung anzukämpfen, und eine, die schlechte Fotos akzeptiert, vergiftet still alles Nachgelagerte.",
        "Anschließend wurden sie an echtem Material kalibriert. Zu den schriftlichen Kriterien des Programms gehören dreizehn aus der Hand aufgenommene Referenzfotos. Jedes davon muss die Prüfung bestehen, während unscharfe, abgedunkelte, überbelichtete und gerätefreie Kopien derselben Fotos durchfallen müssen, jeweils aus dem richtigen Grund. `quality.test.ts` baut diese verschlechterten Kopien aus den Originalen (ein Box-Blur, eine Helligkeitsabbildung, ein einfarbiges Bild) und prüft bei jeder Änderung beide Hälften erneut. Bricht eine Schwellenanpassung eine der beiden Hälften, schlägt die Suite fehl.",
        {
          "label": "Kalibrierung hat Grenzen",
          "text": "Dreizehn Fotos sind ein kleiner Kalibrierungssatz, und keines davon stammt von der tatsächlichen Prüfstation. Die Prüfung ist darauf abgestimmt, eindeutig Unbrauchbares abzulehnen. Sie ist nicht darauf abgestimmt, das beste Foto zu finden. Die Neukalibrierung anhand echter Fotos von der Station ist noch offen.",
        },
      ],
    },
    {
      "heading": "Was die Prüfung abgefangen hat",
      "body": [
        "Die wiederholbare Evaluation am 22. September 2026 enthielt vier verschlechterte Kontrollfotos, jeweils mit der Erwartung „darf nicht akzeptiert werden“. Über die Kratzer einer abgelehnten Referenz wurde Blendlicht gemalt. Eine zweite abgelehnte Referenz wurde stark verwischt, bis ihr Kratzer verschwand. Eine akzeptierte Referenz wurde auf 7 % Helligkeit reduziert. Das vierte war ein leeres Bild ohne Router. Alle vier wurden von der Qualitätsprüfung als PHOTO_QUALITY_FAILED gestoppt, bevor sie das Modell erreichten.",
        "Jeder Fehlschlag liefert außerdem einen verständlichen Hinweis für ein neues Foto. `QUALITY_ISSUE_TEXT` ordnet jedem Problem einen Satz zu, nach dem auch Laien handeln können, etwa „The router is too small in the frame, move closer“ oder „Strong glare is hiding part of the surface“. Eine Bitte um ein neues Foto, die das Problem benennt, führt zu einem besseren zweiten Foto als eine allgemeine Fehlermeldung.",
      ],
    },
    {
      "heading": "Dieselben Pixel, für eine andere Aufgabe genutzt",
      "body": [
        "Der Oberflächenschritt meldet auch helle Restspuren auf der glatten Oberfläche. Es war verlockend, sie als günstigen Defektdetektor zu nutzen. Ich habe sie mit den auf den dreizehn Referenzen eingekreisten Bereichen abgeglichen, und nur etwa jede fünfte erkannte Spur lag innerhalb eines Kreises. Das reicht, um die Fotoqualität zu messen und einem Administrator zu zeigen, wo die Oberfläche hell war. Es reicht bei Weitem nicht, um ein Gerät anzunehmen oder abzulehnen, deshalb liest die Entscheidungs-Engine diese Werte nie.",
        "Das ist die allgemeine Lehre, die ich aus dieser Prüfung ziehen würde. Deterministische Bildmessungen beantworten zuverlässig die Frage „Kann irgendjemand dieses Foto beurteilen?“ und unzuverlässig die Frage „Was stimmt mit diesem Objekt nicht?“. Halten Sie sie bei der ersten Frage, dann wird das Modell nur zu Fotos befragt, bei denen sich die Frage lohnt.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
    {
      "label": "Ein Vision-Modell, das nur beobachtet",
    },
  ],
};
