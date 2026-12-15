// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Vision-Modell, das nur beobachtet: RPOMS AI bauen, ohne das Modell entscheiden zu lassen",
  "seoTitle": "Ein Vision-Modell, das nur beobachtet: Entscheidungen bleiben Regeln",
  "description": "Ein Router-Prüfer, bei dem das Vision-Modell meldet und eine deterministische Regel-Engine entscheidet. Die Werte eines offenen 7B-Modells, die Blindbild-Kontrolle und ein Gate, das zu \"manuell prüfen\" führt.",
  "tags": [
    "Computer Vision",
    "LLM",
    "Ollama",
    "Qwen2.5-VL",
    "Next.js",
    "Evaluation",
  ],
  "sections": [
    {
      "heading": "Die Aufgabe und die Vorgabe",
      "body": [
        "RPOMS AI ist ein verwandtes System im RPOMS-Ökosystem, gebaut für dasselbe Programm zur Aufbereitung von Routern, aber vollständig getrennt von RPOMS selbst: Es berührt nie den Code, die Datenbank oder das Deployment von RPOMS. Jemand fotografiert eine Seite eines Router-Gehäuses, und das System prüft sie gegen die schriftlichen kosmetischen Abnahmekriterien des Programms und antwortet mit ACCEPTABLE, NOT ACCEPTABLE oder UNCLEAR samt kurzer Begründung.",
        "Die Vorgabe lautete, dass die zwingenden KI-Kosten null sein mussten: keine kostenpflichtige API, keine gemietete GPU. Das schließt die naheliegenden gehosteten Vision-APIs aus und ein freies Open-Source-Modell auf einem Rechner unter unserer Kontrolle ein. Vercel-Funktionen können kein Modell mit mehreren Gigabyte halten, also ruft die Website es extern auf. Mehr dazu weiter unten.",
      ],
    },
    {
      "heading": "Die Trennung, auf die es ankommt",
      "body": [
        "Das Vision-Modell beobachtet. Sein Ausgabeschema hat Felder für Art der Markierung, Anzahl, Ausdehnung und Sichtbarkeit und kein Feld, in das es ein Urteil schreiben könnte. Eine deterministische Regel-Engine entscheidet und wendet die Kategorien des Programms so an, wie sie geschrieben sind: versioniert, ohne Seiteneffekte und mit Unit-Tests. Dazwischen sitzt ein Qualifikations-Gate: Das aktive Modell darf nur die Urteile abgeben, die es auf einem Referenzsatz nachgewiesen hat, und alles andere wird UNCLEAR, was die Öffentlichkeit als \"manuell prüfen\" sieht.",
        {
          "steps": [
            "Foto",
            "Qualitäts-Gate",
            "Vision-Modell (nur Beobachtungen)",
            "Regel-Engine (entscheidet)",
            "Qualifikations-Gate",
            "Urteil",
          ],
          "caption": "Eine einzige Funktion implementiert diesen Ablauf und wird vom öffentlichen Endpoint wie vom Regressionslauf genutzt, sodass getestet wird, was auch läuft.",
        },
        "Das ist keine Stilfrage. Ein Modell, das sich zu einer Antwort überreden lässt, darf nie das sein, was die Antwort erzeugt. Dasselbe Prinzip zieht sich durch [ResearchForge](/blog/making-an-llm-admit-the-paper-does-not-say), wo das Schema dem Modell eine Möglichkeit gibt abzulehnen; hier geht es einen Schritt weiter und nimmt dem Modell die Entscheidung ganz ab.",
        "Das Qualitäts-Gate läuft zuerst und ruft kein Modell auf. Auflösung, Unschärfe, Dunkelheit, Überbelichtung, Blendung, ob ein Router zu sehen und groß genug ist, ob eine glatte Fläche sichtbar ist. Auf ein durchgefallenes Foto folgen Tipps für eine neue Aufnahme, und die deterministischen Kontrollen fingen jedes unscharfe, geblendete, dunkle und leere Testbild ab.",
      ],
    },
    {
      "heading": "Dreizehn Referenzen und keine erfundenen Schwellenwerte",
      "body": [
        "Die Abnahmekriterien des Programms existieren als dreizehn fotografierte Beispiele in einer Tabelle, jedes mit einer Notiz und einem Ja-oder-Nein-Urteil. Diese dreizehn sind die gesamte schriftliche Grundlage. Sie sind per Hash fixiert, durch einen Datenbank-Trigger geschützt, der Updates und Löschungen verweigert, und werden als entschiedene Tatsachen behandelt.",
        "Zwei ehrliche Komplikationen. In jedes Referenzbild sind rote Kreise und Pfeile in die Pixel eingezeichnet, sodass die Originale für die Evaluation eines Modells nicht taugen; daraus werden annotationsfreie Kopien abgeleitet, ebenfalls per Hash fixiert. Und die Notizen verwenden Wörter wie \"long\", \"multiple\", \"minimal\" und \"small\" ohne numerische Schwellenwerte. Keine davon wurde erfunden. Sie bleiben als Kategorien des Programms erhalten, die Grenzen zwischen ihnen sind als undokumentiert vermerkt, und alles, was zwischen dokumentierte Beispiele fällt, ist bewusst UNCLEAR.",
      ],
    },
    {
      "heading": "Was das Modell tatsächlich erreichte",
      "body": [
        "Das Modell ist Qwen2.5-VL 7B unter Ollama, lizenziert unter Apache-2.0. Gemessen an den dreizehn Referenzen ohne Annotationen erreicht der ausgelieferte Prompt 3 richtige Urteile, 6 falsche Abnahmen, 1 falsche Ablehnung und 3 unklare Fälle. Ein früherer Prompt auf einem Apple M4 kam auf 4 richtige und 5 falsche Abnahmen. Der Unterschied liegt im Rauschen von dreizehn Beispielen, und gut ist keines von beiden. Auf den dreizehn Referenzen meldete es achtzehnmal \"scratch\" und über drei Prompts hinweg kein einziges Mal eine Delle oder Klebebandreste. Das ist eine Grenze der Wahrnehmung, und keine Änderung an den Regeln kann sie beheben.",
        {
          "head": [
            "Experiment",
            "Ergebnis",
          ],
          "rows": [
            [
              "Deterministische Erkennung von Markierungen (helle Markierungen, Unterdrückung von Lüftungsschlitzen und Aufdrucken)",
              "Etwa ein Fünftel der erkannten Markierungen liegt in den eingekreisten Defekten. Beibehalten für das Qualitäts-Gate und als Nachweis nur für Admins, nie für Urteile.",
            ],
            [
              "Leave-one-out Few-Shot mit acht gelabelten Beispielen",
              "Lehnte alle drei abgenommenen Referenzen ab, 30 bis 160 s pro Foto. Nicht übernommen.",
            ],
            [
              "Checklisten-Prompt pro Kategorie",
              "Gab Dellen, mehrere Kratzer und weiße Flecken als unbeschädigt zurück. Nach fünf Referenzen abgebrochen.",
            ],
            [
              "Das Foto zuerst auf den Router zuschneiden",
              "Keine Änderung bei zehn von dreizehn; bei einem schnitt es die Oberkante ab, an der die Dellen waren. Nicht übernommen.",
            ],
          ],
          "caption": "Alles Ausprobierte ist dokumentiert, auch was nicht funktioniert hat, denn sonst probiert die nächste Person es noch einmal.",
        },
        "Derzeit ist also kein freies Modell geeignet, ein Gerät abzunehmen, und das Qualifikations-Gate bildet genau das ab: Dieses Modell darf nie ACCEPTABLE antworten und NOT ACCEPTABLE nur für die zwei Kriterien, die es fehlerfrei angewandt hat, mehrere sichtbare Kratzer und ein langer sichtbarer Kratzer. Unter diesem Gate ergibt sich in der jüngsten Evaluation vom 22. September auf den Referenzen: 2 richtige Ablehnungen, 11 UNCLEAR und 0 falsche Urteile. Diese elf bedeuten nicht, dass das System zaghaft ist. Ohne das Gate würden aus acht davon sechs durchgelassene beschädigte Router, um eine einzige richtige Abnahme zu gewinnen.",
      ],
    },
    {
      "heading": "Die Kontrolle, die den Prompt verändert hat",
      "body": [
        "Die Referenzwerte verdeckten die nützlichere Messung. Bei einem einfarbig grauen Bild ganz ohne Router antwortete der frühere Prompt, die Oberfläche sei vollständig sichtbar und habe einen kleinen, deutlich sichtbaren Kratzer, und ohne die JSON-Grammatik erfand er sechs Defekte samt Positionen. Dasselbe Modell, einfach gebeten, das Bild zu beschreiben, nannte es leer und las von einem echten Foto den Markennamen ab. Das Modell konnte sehen. Der Prompt führte es in die Irre: Er begann mit der Frage nach sichtbaren Schäden, verwendete seine Länge auf die Beschreibung von Schadensarten und erlaubte eine leere Antwort nur in einem Nebensatz am Ende.",
        "Der ausgelieferte Prompt stellt zuerst fest, dass die meisten Router unbeschädigt sind und eine leere Liste korrekt ist, verlangt, dass eine Markierung erst gezeigt wird, bevor sie gemeldet wird, und nennt die Produktmerkmale, die keine Schäden sind. Bei der Blindkontrolle meldet er jetzt nichts. Den Wert auf den dreizehn Referenzen hat er nicht verbessert, und die Dokumentation sagt das auch. Beseitigt hat er einen konkreten und gefährlichen Fehler, nämlich Schäden zu melden, die nicht da sind, und das zählt am meisten bei Fotos, die die Referenzen nicht abdecken: ein falsches Objekt, ein Objektivdeckel, ein dunkles Bild.",
      ],
    },
    {
      "heading": "Ein 7B-Modell kostenlos betreiben, und was es stattdessen kostet",
      "body": [
        "Das Modell läuft unter Ollama auf einem Rechner unter unserer Kontrolle, derzeit ein Windows-Laptop mit einem Intel Core i5 der 11. Generation und integrierter Iris-Xe-Grafik. Die Website erreicht es über ein tokengeschütztes Gateway hinter einem kostenlosen Cloudflare Quick Tunnel. Das Gateway weist jeden Request ohne Token ab, leitet nur Chat- und Modelllisten-Aufrufe für erlaubte Modelle weiter und bearbeitet jeweils nur eine Analyse. Ollamas eigener Port wird nie freigegeben, weil Ollama keine eigene Authentifizierung hat. Sind Rechner oder Tunnel aus, funktioniert die Website weiter: Fotos werden auf Qualität geprüft, zur Durchsicht gespeichert und mit \"muss von einem Menschen geprüft werden\" beantwortet.",
        "Die Kosten, die an die Stelle von Geld getreten sind, sind Zeit. Ollama lässt integrierte GPUs standardmäßig außen vor, wodurch das Modell mit 119 Sekunden pro Foto auf der CPU lief. Die integrierte GPU über Vulkan zu aktivieren brachte ein neues Foto auf einen Median von 41 Sekunden, Spanne 38 bis 82, wovon etwa 28 Sekunden auf die Kodierung des Bildes entfallen. Sekündlich über zehn Fotos gemessen, war die GPU in 198 von 200 Sekunden zu mehr als der Hälfte ausgelastet. Die öffentliche Prüfung läuft in einer Funktion mit 60-Sekunden-Limit, von denen 50 Sekunden für das Modell vorgesehen sind; das ist also knapp an der Grenze, und ein Handyfoto in voller Größe überschritt sie früher komplett, bis die Pipeline das, was das Modell sieht, an der langen Kante auf 896 px begrenzte, den Maßstab, in dem es evaluiert wurde.",
        {
          "label": "Eine Zahl, die falsch war",
          "text": "Ein früherer Wert von 21 Sekunden pro Foto entstand, weil dasselbe Bild zweimal gesendet wurde, wodurch Ollama die Kodierung überspringen konnte. Keine echte Prüfung wiederholt ein Bild, also galt dieser Wert für keine. Er ist als Korrektur dokumentiert statt gelöscht.",
        },
      ],
    },
    {
      "heading": "Herkunft und Lebenszyklus",
      "body": [
        "Jede gespeicherte Prüfung trägt Modell-ID, Prompt-Version, Regelwerksversion, Version des Referenzsatzes und Analyzer-Version, sodass sich ein Urteil immer auf genau den Code und die Kriterien zurückführen lässt, die es erzeugt haben. Modelle durchlaufen einen Lebenszyklus, Kandidat, Evaluation, Shadow, freigegeben, Produktion, ausgemustert, und ein Shadow-Modell läuft nach jeder öffentlichen Prüfung mit, wobei sein Urteil erfasst und nie angezeigt wird. Verbesserungen kommen nur aus Beispielen, die ein Administrator von Hand verifiziert hat; nichts wird automatisch gelernt.",
        "Der Stand: Die Infrastruktur funktioniert, die Prüfqualität nicht. Kein Modell ist in Produktion aktiv, und das ehrliche Statusdokument sagt genau das. Herausgekommen ist ein System, das über einen Router nicht lügt, eine gemessene Aufzeichnung dessen, was ein freies Modell sehen kann und was nicht, und ein Platz für bessere Modelle, sobald es sie gibt. Für ein internes Werkzeug, das entscheidet, ob Geräte versandfähig sind, ist das die richtige Reihenfolge beim Bauen.",
        "Das Programm, dem es dient, beschreibt die [RPOMS-Fallstudie](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
