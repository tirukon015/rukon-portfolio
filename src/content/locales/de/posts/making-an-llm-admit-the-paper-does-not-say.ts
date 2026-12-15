// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein LLM dazu bringen zuzugeben, dass das Paper das nicht sagt",
  "description": "Der gefährliche Fehler eines KI-Zusammenfassungswerkzeugs ist keine leere Antwort, sondern eine plausible zu einem Abschnitt, den es nie gab. Quellentreue in vier Schichten erzwingen.",
  "tags": [
    "LLM",
    "KI-Engineering",
    "Strukturierte Ausgabe",
    "FastAPI",
    "Python",
  ],
  "sections": [
    {
      "heading": "Der Fehler, auf den es ankommt",
      "body": [
        "ResearchForge, ein Universitätsprojekt, das ich für BIT4543 Artificial Intelligence gebaut habe, liest ein wissenschaftliches PDF und erstellt eine strukturierte Zusammenfassung, eine Analyse der Forschungslücken und ein Literaturreview der Vorarbeiten, die das Paper diskutiert. Das interessante technische Problem dabei ist nicht, eine gute Antwort zu bekommen. Modelle sind gut darin, gute Antworten zu geben.",
        "Das Problem ist, was bei einem Paper passiert, das nicht enthält, wonach Sie gefragt haben. Geben Sie ein Positionspapier an etwas, das angewiesen wurde, eine Methodik zu extrahieren, und es wird nicht nichts zurückgeben. Es wird eine Methodik zurückgeben: flüssig, strukturiert, angemessen vorsichtig formuliert und erfunden.",
        "Für ein Recherchewerkzeug ist dieser Fehler schlimmer als gar keine Antwort, weil er von einer richtigen Antwort nicht zu unterscheiden ist, es sei denn, der Leser kennt das Paper bereits. Und ein Leser, der das Paper bereits kennt, hätte das Werkzeug nicht gebraucht.",
      ],
    },
    {
      "heading": "Warum der Prompt nicht reicht",
      "body": [
        "Die naheliegende Reaktion ist, es in den System-Prompt zu schreiben. Nur das Paper verwenden. Sagen, wenn das Paper einen Abschnitt nicht stützt. Das ist notwendig, aber bei Weitem nicht ausreichend, denn eine Anweisung im Prompt ist eine Präferenz, die im selben Kanal geäußert wird wie alles andere, was um die Aufmerksamkeit des Modells konkurriert.",
        "Vor allem gibt ein Prompt dem Modell keine Form, in der es ablehnen kann. Hat das Antwortformat ein Feld für die Methodik und keine Möglichkeit, 'nicht vorhanden' zu sagen, dann ist der billigste Weg zu einer gültigen Antwort, es zu füllen. Sie haben eine Struktur gebaut, in der Ehrlichkeit keine Darstellung hat.",
        "Deshalb wird die Regel in vier Schichten erzwungen, statt einmal erbeten zu werden: der Prompt, das Schema, die Validierung bei der Rückgabe und das Verwerfen von allem, was durchfällt.",
      ],
    },
    {
      "heading": "Das Schema hat einen Platz für 'nein'",
      "body": [
        "Jedes Antwortmodell enthält explizite Felder zum Ablehnen. Es gibt eine Liste, die jeden Abschnitt nennt, den das Paper nicht gestützt hat, und einen Boolean samt Erklärung für den Fall, dass sich die gesamte Analyse überhaupt nicht in der Quelle verankern lässt.",
        "Das ist der eigentliche Mechanismus. Nicht die Anweisung, sondern die Möglichkeit. Hat ein Modell einen strukturierten Platz, der bedeutet 'dieses Paper hat keinen Methodikabschnitt', wird es ihn nutzen, weil das jetzt die billigste gültige Antwort ist statt einer ungültigen.",
        "Die Antwortmodelle werden in JSON Schema umgewandelt und dem Modell als verbindliches Ausgabeformat übergeben, zusätzliche Eigenschaften sind verboten. Jede Antwort wird bei der Rückgabe validiert, und eine abgeschnittene oder fehlerhafte Antwort wird rundweg abgelehnt statt teilweise gerendert. Eine halb geparste Analyse, die so angezeigt wird, als wäre sie vollständig, ist dieselbe Art Lüge wie eine erfundene.",
      ],
    },
    {
      "heading": "Validieren, dann verwerfen statt reparieren",
      "body": [
        "Jede Antwort wird bei der Rückgabe gegen das deklarierte Schema validiert. Bedeutung bekommt das durch die Schicht danach: Eine Ausgabe, die die Validierung nicht besteht, wird rundweg abgelehnt und nicht zu etwas Renderbarem zurechtgeflickt. Eine teilweise gültige Analyse, die das System repariert hätte, wäre eine erfundene Analyse, und genau das verbietet der Anspruch auf Quellentreue.",
        "Die letzte Schicht ist die, die man am leichtesten weglässt und deren Weglassen sich am schwersten rechtfertigen lässt. Die Oberfläche zeigt die Ablehnungsfelder an.",
        "Sagt das Modell, ein Abschnitt sei nicht gestützt, sieht der Leser, dass der Abschnitt nicht gestützt war. Das Feld wird nicht verschluckt, nicht als leerer Zustand dargestellt, der wie ein Ladefehler aussieht, und nicht hinter einem Aufklappelement versteckt. Es ist die Antwort.",
        "Ein Schemafeld, das niemand anzeigt, ist ein Schemafeld, auf das sich niemand verlassen kann, und zugleich eine leise Einladung, es nicht mehr korrekt zu befüllen. Die Anzeige schließt den Kreis zwischen dem, worum das Modell gebeten wurde, und dem, was der Nutzer tatsächlich bekommt.",
      ],
    },
    {
      "heading": "Drei Aufrufe, nicht einer",
      "body": [
        "Zusammenfassung, Lückenanalyse und Literaturreview laufen als drei getrennte Modellaufrufe statt als ein Aufruf, der drei Objekte zurückgibt.",
        "Es sind verschiedene Aufgaben mit verschiedenen Regeln für Belege. Durch die Trennung beschädigt ein Fehler in einer Aufgabe die anderen nicht, und jeder Prompt lässt sich verbessern, ohne die beiden anderen auf Regressionen testen zu müssen.",
        "Sie laufen absichtlich nacheinander statt parallel. Eine Parallelisierung würde die Spitzenlast für das Rate-Limit verdreifachen, um eine Latenz zu gewinnen, die bei einem einzelnen Upload niemand bemerkt. Das ist ein schlechter Tausch, und er wird standardmäßig sehr oft eingegangen.",
      ],
    },
    {
      "heading": "Belege neben jeder Aussage",
      "body": [
        "Speziell bei der Lückenanalyse wird jede gefundene Lücke mit dem Wortlaut aus dem Paper zurückgegeben, der es stützt, sie eine Lücke zu nennen, und so auch angezeigt.",
        "Das ist dieselbe Idee eine Ebene höher. Eine Lücke mit angehängtem Beleg lässt sich in etwa vier Sekunden überprüfen: das Zitat lesen und entscheiden, ob es bedeutet, was das Werkzeug behauptet. Eine Lücke ohne Beleg ist etwas, dem man entweder vertraut oder nicht, ohne dritte Option.",
        "Diese Unterscheidung zwischen einer Ausgabe, die man überprüfen kann, und einer Ausgabe, der man vertrauen muss, macht den Großteil dessen aus, was eine KI-Funktion, die den Kontakt mit einem skeptischen Nutzer übersteht, von einer unterscheidet, die zweimal benutzt wird. Was zu tun ist, wenn der Anbieter selbst ausfällt, ist ein eigenes Problem, behandelt in [Wann man nicht auf einen anderen KI-Anbieter ausweichen sollte](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu ResearchForge",
    },
  ],
};
