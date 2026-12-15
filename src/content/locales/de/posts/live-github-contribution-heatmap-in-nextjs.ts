// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Live-Heatmap der GitHub-Beiträge in Next.js, ohne Token im Browser",
  "seoTitle": "Live-Heatmap der GitHub-Beiträge in Next.js, ohne Token",
  "description": "Wie die Startseite echte GitHub-Beitragsdaten zeigt: ein serverseitig geladener, eine Stunde gecachter Kalender und eine kleine Client-Insel für den Tooltip.",
  "tags": [
    "Next.js",
    "GitHub API",
    "ISR",
    "React Server Components",
    "Barrierefreiheit",
  ],
  "sections": [
    {
      "heading": "Was es sein sollte und was es nicht werden durfte",
      "body": [
        "Die Vorgabe für die Startseite war eine ganz bestimmte Sache: eine echte Heatmap der GitHub-Beiträge, das Raster aus 53 mal 7 Feldern, aktualisiert von GitHub statt von Hand gepflegt, mit einem Hover, der das echte Datum und die echte Anzahl zeigt. Kein Dashboard. Keine Repository-Liste, keine Follower-Zahl, kein Sprachendiagramm. Ein Kalender, in die Seite integriert statt als fremdes Widget eingebettet.",
        "Daraus ergaben sich zwei Bedingungen. Die Daten müssen vom Server kommen, damit nie ein Token an einen Browser ausgeliefert wird. Und die Startseite darf keine GitHub-Anfrage pro Besucher auslösen, denn eine persönliche Website braucht kein Problem mit Rate-Limits.",
      ],
    },
    {
      "heading": "Zwei Quellen, ausgewählt über eine Umgebungsvariable",
      "body": [
        "Der dokumentierte Weg ist die GraphQL-API von GitHub. Das Feld `contributionsCollection` enthält einen `contributionCalendar` mit einer Gesamtzahl und einer Liste von Wochen, und jeder Tag hat ein Datum, eine Anzahl, einen Wochentag, GitHubs eigene Farbe und eine Stufe von `NONE` bis `FOURTH_QUARTILE`. Dafür ist eine authentifizierte Anfrage nötig, aber ein Fine-grained Personal Access Token ganz ohne Repository-Berechtigungen reicht aus. Die Abfrage über `viewer`, also das eigene Konto des Tokens, sorgt dafür, dass private Aktivität in die Gesamtzahl einfließt, wenn die entsprechende Profileinstellung aktiviert ist; der Kalender besteht trotzdem nur aus Daten und Zahlen, über ein privates Repository kann also nichts mitkommen.",
        {
          "caption": "Der Login wird zurückgelesen und mit dem konfigurierten Konto verglichen, sodass ein Token für das falsche Konto gar nichts rendert statt des Jahres einer anderen Person.",
        },
        "Eine frühere Version hatte eine zweite Quelle: das HTML-Fragment, das GitHub für den Profilkalender selbst rendert, öffentlich und ohne Token, aber undokumentiert, geparst mit ein paar regulären Ausdrücken. Sie wurde entfernt, sobald das Token eingerichtet war. Ein Kalender, der behauptet, live zu sein, sollte genau eine Quelle der Wahrheit haben, und das Scrapen von Markup, das sich ohne Ankündigung ändern kann, ist dafür keine Grundlage. Fehlt jetzt das Token oder antwortet GitHub nicht, sagt das Panel, dass die Daten nicht verfügbar sind, statt etwas anderes anzuzeigen.",
        "Jeder Fehler lässt die Datenfunktion `null` zurückgeben: kein Token, eine 401 oder 403, eine fehlerhafte Antwort oder eine Anfrage, die nach acht Sekunden nicht beantwortet ist. Der Abschnitt rendert dann seinen Nicht-verfügbar-Zustand, und der ist ein Satz, kein Spinner und kein Raster aus Nullen, das wie ein Cache aussieht.",
      ],
    },
    {
      "heading": "Caching und eine Fetch-Option, die es stillschweigend abschaltet",
      "body": [
        "In Next.js 16 werden `fetch`-Anfragen standardmäßig nicht gecacht. Ohne weiteres Zutun würde eine Server-Komponente GitHub bei jedem Rendern fragen. Die Lösung ist eine einzige Option:",
        {},
        "Damit wechselt die Startseite von vollständig statisch zu Incremental Static Regeneration mit einem Fenster von einer Stunde: höchstens eine GitHub-Anfrage pro Stunde und Deployment, unabhängig vom Traffic. Das Tag ist vorhanden, damit ein künftiger Route-Handler den Cache bei Bedarf invalidieren kann.",
        {
          "label": "Die Falle, in die ich getappt bin",
          "text": "Ich hatte der Anfrage ein `AbortSignal.timeout()` hinzugefügt, wie bei jedem ausgehenden Aufruf. Laut der Fetch-Referenz von Next.js nimmt die Übergabe eines Signals die Anfrage aus dem Data Cache heraus. Das hätte aus einer Anfrage pro Stunde stillschweigend eine pro Rendern gemacht. Das Signal flog raus. Die Frist ist jetzt ein `Promise.race` um den Aufruf: Hat GitHub nach acht Sekunden nicht geantwortet, rendert der Abschnitt für dieses Rendern nichts, während der Fetch selbst zu Ende laufen darf und den Cache für das nächste füllt.",
        },
        "Dieses Projekt aktiviert Cache Components nicht, es nutzt also das bisherige Caching-Modell statt `use cache`. Die ganze App wegen einer Komponente auf Cache Components umzustellen, wäre eine größere Änderung, als die Funktion rechtfertigt, und die Dokumentation deckt beide ab.",
      ],
    },
    {
      "heading": "Das Raster auf dem Server rendern",
      "body": [
        "Der Kalender ist eine Server-Komponente. Er lädt die Daten, baut die Monatsbeschriftungen (eine Beschriftung über der ersten Woche jedes neuen Monats, wobei jede ausgelassen wird, die innerhalb von zwei Spalten der vorherigen läge) und rendert ein CSS-Grid: eine Spalte pro Woche, sieben Zeilen plus eine Kopfzeile, Zellen von 11px mit Abständen von 3px. Es gibt keine Diagrammbibliothek und kein clientseitiges Laden von Daten.",
        "Die Farbe besteht aus fünf Stufen, die per `color-mix` auf die Akzentfarbe der Website abgebildet werden, sodass sich der Kalender in beiden Themes wie ein Teil der Seite liest und nicht wie eine GitHub-grüne Einbettung:",
        {},
        "Jede Zelle trägt `data-date` und ein `data-label` wie \"305 contributions on 22 September 2026\". Dieses Label ist das Einzige, was der Tooltip braucht, und es wird einmalig auf dem Server berechnet.",
      ],
    },
    {
      "heading": "Eine Client-Insel für den Hover",
      "body": [
        "Der Tooltip ist das einzige Element, das JavaScript braucht. Statt 371 Zellen mit je einem Handler lauscht ein einziger Wrapper auf `pointerover` und `pointerout` und liest das Label der Zelle, von der das Event kam. Ein einziges Element wird über der Zelle positioniert; gerendert wird nichts, bevor etwas gehovert wird. Derselbe Wrapper scrollt den Kalender beim Mounten an sein rechtes Ende, denn auf einem Telefon läuft das Raster seitlich über, und die jüngsten Wochen sind die interessanten.",
        "So bleibt das Client-Bundle für diese Funktion bei ein paar hundert Byte Verhalten. Eine Suche in den gebauten Client-Chunks nach `api.github.com`, dem Namen des Tokens oder der Fragment-URL liefert nichts, und diese Prüfung würde ich allen empfehlen, die eine rein serverseitige Datenquelle angebunden haben.",
      ],
    },
    {
      "heading": "Barrierefreiheit ohne 371 Tab-Stopps",
      "body": [
        "Wäre jede Zelle fokussierbar, müsste eine Tastaturnutzerin ein ganzes Jahr lang Tab drücken. Stattdessen ist das Raster ein einziges `role=\"img\"` mit einem `aria-label` als vollständigem Satz: die Gesamtzahl sowie das erste und letzte Datum. Gesamtzahl, Zeitraum und eine Legende stehen außerdem als echter Text neben dem Raster. Das Hover-Detail ist eine Möglichkeit für Zeigegeräte; die Zusammenfassung ist die barrierefreie.",
        "Reduzierte Bewegung braucht hier nichts Besonderes. Zellen skalieren beim Hover leicht und haben sonst keine Animation, und die websiteweite Regel für reduzierte Bewegung verkürzt Übergänge ohnehin auf null.",
      ],
    },
    {
      "heading": "Was ich mit mehr Zeit ändern würde",
      "body": [
        {
          "items": [
            "Eine Revalidierungsroute, die das Tag über einen GitHub-Webhook invalidiert, sodass ein Push innerhalb von Minuten statt innerhalb der Stunde erscheint. Genau dafür gibt es das Tag.",
            "Wochentags- und Monatsbeschriftungen, die sich unter 400px anpassen. Derzeit scrollt das Raster; eine kompakte Halbjahresansicht wäre auf den kleinsten Telefonen schöner.",
            "Anzahl privater Beiträge. Die API enthält sie nur, wenn die Profileinstellung zum Anzeigen privater Beiträge aktiviert ist, und das ist eine GitHub-Einstellung, keine Codeänderung.",
          ],
        },
        "Die Umsetzung ist auf der [Startseite](/#activity) zu sehen. Wenn Ihre Website auf demselben Stack läuft, besteht das Ganze aus einer Datenfunktion, einer Server-Komponente und einem Client-Wrapper von vierzig Zeilen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Der Kalender auf der Startseite",
    },
  ],
};
