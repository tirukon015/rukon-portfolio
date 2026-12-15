// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Literaturreview über mehrere Paper aus gespeicherten Analysen statt aus PDFs",
  "description": "Ein LLM-Literaturreview über mehrere gespeicherte Paper aus deren Analysen statt erneut gesendeten PDFs: der Kompromiss, die Größengrenzen und warum Teilergebnisse abgelehnt werden.",
  "tags": [
    "LLM",
    "Literaturreview",
    "Kontextfenster",
    "API-Design",
    "FastAPI",
  ],
  "seoTitle": "LLM-Review über mehrere Paper aus gespeicherten Analysen",
  "sections": [
    {
      "heading": "Das Problem: Mehrere Paper passen nicht hinein und wurden schon bezahlt",
      "body": [
        "In [ResearchForge](/work/researchforge) erhält jedes hochgeladene Paper eine eigene Zusammenfassung, eine Analyse der Forschungslücken und ein Literaturreview, und angemeldete Nutzer können Paper in einer privaten Bibliothek speichern. Die naheliegende nächste Funktion ist ein Review über mehrere Paper: mehrere gespeicherte Paper auswählen und eine gemeinsame Synthese erhalten. Dieser Artikel richtet sich an alle, die eine LLM-Funktion über mehrere Dokumente auf Ergebnissen pro Dokument aufbauen, und handelt hauptsächlich von einer Entscheidung: was man dem Modell schickt.",
        "Die offensichtliche Umsetzung extrahiert jedes ausgewählte PDF erneut und schickt den vollständigen Text aller Paper. Das ist doppelt falsch. Der kombinierte Text von einem Dutzend Papern sprengt das Kontextfenster, was ein einzelnes Paper bewusst nicht tut, wie in [Der Plan sagte RAG. Die Paper sagten: Schick alles.](/blog/whole-document-context-instead-of-rag-for-paper-analysis) beschrieben. Und jedes dieser Paper wurde bereits einmal analysiert, sie erneut zu lesen bezahlt also dieselbe Arbeit noch einmal. Die PDFs werden ohnehin nicht gespeichert, nur die Analysen.",
      ],
    },
    {
      "heading": "Jedes Paper liefert seine Analyse, nicht seinen Text",
      "body": [
        "Der Prompt für das Review über mehrere Paper wird aus dem zusammengesetzt, was die gespeicherte Analyse jedes Papers bereits enthält: die Forschungsfrage, die Methodik, die zentralen Ergebnisse, die von den Autoren genannten Einschränkungen und die Themen aus dem Literaturreview des einzelnen Papers. Das sind die Teile, auf die ein Literaturreview zurückgreift, sie sind bereits in der Quelle verankert, und sie passen bequem zusammen.",
        {
          "steps": [
            "Nutzer wählt zwei oder mehr gespeicherte Paper aus",
            "Jedes Paper mit seiner gespeicherten Analyse laden",
            "Einen Block pro Paper bauen: Problem, Methode, Ergebnisse, Einschränkungen, Themen",
            "Ein strukturierter Aufruf, der ein LiteratureReview zurückgibt",
            "Das Review mit Verweisen auf die abgedeckten Paper speichern",
          ],
          "caption": "Der Pfad über mehrere Paper; src/services/cross_review.py und src/api/reviews.py.",
        },
        "Zwei Schutzmechanismen verhindern, dass ein Paper die anderen verdrängt. Jeder einzelne Textabschnitt wird bei 4,000 Zeichen abgeschnitten und als gekürzt markiert, wenn er die Grenze erreicht; ein Abschnitt sollte ein Absatz sein, kein Kapitel. Listen sind auf zwölf Einträge mit jeweils bis zu 500 Zeichen begrenzt. Ein leeres Feld wird als \"not available from this paper\" oder \"none reported\" in den Prompt geschrieben, statt leer zu bleiben, damit das Modell es nicht selbst füllt.",
        "Einschränkungen und Themen werden nur aufgenommen, wenn die ursprüngliche Analyse den Abschnitt nicht als unzureichend belegt markiert hat. Ein Abschnitt, den der erste Durchlauf nicht schreiben wollte, wird nicht zum Material für den zweiten.",
      ],
    },
    {
      "heading": "Der Kompromiss, im Code festgehalten",
      "body": [
        "Dieses Review baut auf den Analysen auf, nicht auf einer frischen Lektüre. Es kann nichts zutage fördern, was die ursprüngliche Analyse übersehen hat, und es erbt alles, was der erste Durchlauf falsch gemacht hat. Die Dokumentation des Moduls sagt das ausdrücklich, weil es der ehrliche Preis dieses Designs ist und weil eine solche Einschränkung in Vergessenheit gerät, wenn sie nur in jemandes Kopf existiert.",
        "Die Ausgabe nutzt dasselbe Schema `LiteratureReview`, denselben verankernden System-Prompt und dieselbe Validierung wie das Review eines einzelnen Papers, sodass ihre Fehler auf dieselben Statuscodes abgebildet werden und das Frontend keine neue Fehlerbehandlung braucht. Das erzeugte Review nennt die Paper, aus denen es gebaut wurde, und ordnet jedes Thema seinem Quellpaper zu.",
      ],
    },
    {
      "heading": "Alle Paper oder ein Fehler",
      "body": [
        "Ein Review, das stillschweigend vier der fünf ausgewählten Paper abdeckt, wäre schlimmer als ein Fehler, weil die Oberfläche trotzdem fünf anzeigen würde. Deshalb gilt für die Anfrage alles oder nichts:",
        {
          "head": [
            "Situation",
            "Antwort",
          ],
          "rows": [
            [
              "Ein ausgewähltes Paper existiert nicht oder gehört zu einem anderen Konto",
              "404 mit der Angabe, wie viele ausgewählte Paper nicht mehr in der Bibliothek sind; unter Row Level Security ist das Paper eines anderen Kontos nicht von einem fehlenden zu unterscheiden",
            ],
            [
              "Ein ausgewähltes Paper hat keine gespeicherte Analyse",
              "422 mit Nennung des Papers",
            ],
            [
              "Löschen eines Papers, auf dem ein gespeichertes Review aufbaut",
              "409; das ON DELETE RESTRICT der Datenbank verweigert es, statt kaskadierend zu löschen",
            ],
          ],
        },
        "Die letzte Regel ist dieselbe Überlegung, später angewendet: Ein kaskadierendes Löschen würde ein Review hinterlassen, das mehr Quellen behauptet, als es noch benennen kann. Der Nutzer löscht zuerst das Review, und die Meldung sagt das. Die Paper werden in der Reihenfolge zurückgegeben, in der der Nutzer sie ausgewählt hat, sodass die Nummerierung des Reviews seiner Auswahl entspricht.",
      ],
    },
    {
      "heading": "Was nicht fertig ist",
      "body": [
        "Gespeicherte Reviews über mehrere Paper werden gespeichert und auf dem Dashboard gezählt, und eine API-Route listet und lädt sie, aber noch kein Bildschirm ruft diese Route auf. Ein gespeichertes Review lässt sich über die Oberfläche nicht wieder öffnen. Auf der Projektseite ist es als in der API verfügbar, aber nicht angebunden aufgeführt, und die Anzeige dieser Reviews ist der erste Punkt auf der Roadmap. Der Rest des Systems steht in der [Fallstudie zu ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie zu ResearchForge",
    },
  ],
};
