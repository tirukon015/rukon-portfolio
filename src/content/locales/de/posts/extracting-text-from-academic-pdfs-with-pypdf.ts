// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Brauchbaren Text aus akademischen PDFs holen: Signaturen, Verschlüsselung, Scans und Ligaturen",
  "description": "Der PDF-Import hinter ResearchForge: echte Dateisignatur prüfen, druckgeschützte Dateien öffnen, Scans ohne Textebene ablehnen und Text bereinigen, ohne Inhalt zu entfernen.",
  "tags": [
    "PDF",
    "Python",
    "pypdf",
    "Textextraktion",
    "FastAPI",
    "Lizenzierung",
  ],
  "seoTitle": "Text aus akademischen PDFs in Python extrahieren",
  "sections": [
    {
      "heading": "Jeder Upload ist nicht vertrauenswürdig, und die meisten PDFs sind chaotischer, als sie aussehen",
      "body": [
        "[ResearchForge](/work/researchforge) nimmt ein akademisches PDF von einem angemeldeten Nutzer entgegen und schickt dessen Text an ein Sprachmodell. Alles Weitere hängt davon ab, dass dieser Text echt, vollständig und lesbar ist; deshalb steckt der Großteil der defensiven Arbeit im Import-Schritt. Dies ist ein Rundgang durch diesen Schritt für alle, die einen Upload-Pfad für Dokumente in Python schreiben: was geprüft wird, in welcher Reihenfolge und warum es jede Prüfung gibt.",
        "Das Ganze ist eine einzige Funktion, `extract_document`, die Bytes entgegennimmt und entweder bereinigten Text mit Seitenzahlen zurückgibt oder `PdfExtractionError` auslöst. Diese Exception erbt absichtlich von `ValueError`: Jede Ursache ist eine fehlerhafte Eingabe und kein Bug, also macht die API-Schicht daraus einen 4xx mit einer Meldung für die Person, die die Datei hochgeladen hat, niemals einen 500.",
      ],
    },
    {
      "heading": "Die Bytes prüfen, nicht den Dateinamen oder den Content-Type",
      "body": [
        "Der Browser prüft Typ, Leere und Größe vor dem Absenden, aber das ist eine Gefälligkeit, keine Kontrolle. Das Backend liest den Upload einmal und prüft seine Größe anhand der tatsächlichen Byteanzahl, nicht des vom Client gelieferten Content-Length, mit einem Limit von 25 MB, das 413 zurückgibt. Der angegebene Content-Type wird geloggt und ansonsten ignoriert. Ob die Datei ein PDF ist, entscheiden ihre ersten fünf Bytes:",
        {
          "caption": "Aus src/ingestion/pdf.py.",
        },
      ],
    },
    {
      "heading": "Verschlüsselte PDFs: das leere Passwort versuchen, dann aufhören",
      "body": [
        "Erstaunlich viele Paper kommen verschlüsselt an, ohne überhaupt ein Passwort zu haben. Verlage nutzen Verschlüsselung, um Berechtigungen wie \"kein Drucken\" zu setzen, mit einem leeren Benutzerpasswort, sodass sich das Dokument in jedem Viewer öffnen lässt. pypdf meldet diese Dateien als verschlüsselt, und ein naiver Extraktor schlägt entweder fehl oder liefert nichts.",
        "Eine verschlüsselte Datei erhält daher genau einen Versuch: `reader.decrypt(\"\")`. Gelingt er, läuft die Extraktion normal weiter. Gibt er null zurück, ist die Datei wirklich passwortgeschützt, und der Nutzer wird um eine ungeschützte Kopie gebeten. Ein echtes Passwort kann und soll das System nicht erraten.",
        "Anschließend werden die Seiten einzeln extrahiert, und eine Seite, die eine Exception wirft, wird geloggt und durch einen leeren String ersetzt. Eine fehlerhafte Seite soll nicht die anderen vierzig kosten.",
      ],
    },
    {
      "heading": "Gescannte Paper: die fehlende Textebene erkennen, statt nichts zurückzugeben",
      "body": [
        "Ein gescanntes Paper ist ein Stapel Bilder. pypdf öffnet es ohne Beanstandung und extrahiert kaum Text, und wenn das niemand prüft, erhält das Modell ein leeres Dokument und der Nutzer eine Analyse von nichts oder, schlimmer, eine erfundene.",
        "Die Prüfung ist grob und wirksam: Weniger als 200 Zeichen im gesamten Dokument nach der Bereinigung bedeuten, dass die Extraktion fehlgeschlagen ist. Die Fehlermeldung nennt, was gefunden wurde, wie viele Zeichen aus wie vielen Seiten, und dass die Datei höchstwahrscheinlich ein Scan ist, der OCR braucht, was ResearchForge nicht durchführt. Das steht als Einschränkung auf der Projektseite, statt versteckt zu werden.",
        {
          "label": "Warum 200",
          "text": "Etwa ein Absatz: weit unter jedem echten Paper und weit über den vereinzelten Zeichen, die ein gescanntes Deckblatt erzeugt. Derselbe Schwellenwert entscheidet später auch, ob eine Extraktion umfangreich genug ist, um daraus einen Cache-Schlüssel zu bilden.",
        },
      ],
    },
    {
      "heading": "Text bereinigen, ohne Inhalt zu entfernen",
      "body": [
        "Extraktionsartefakte verschwenden Kontext und sorgen dafür, dass zitierte Belege nicht mehr zur Quelle passen; deshalb wird der Text bereinigt. Jede Regel ist konservativ, denn ein verlorener Satz könnte genau der entscheidende Befund sein:",
        {
          "caption": "Vereinfacht aus clean_text in src/ingestion/pdf.py (im Quellcode stehen die Ligatur-Glyphen wörtlich).",
        },
        "Ligaturen werden normalisiert, damit der zitierte Beleg einer Forschungslücke \"significant\" lautet und nicht eine Zeichenfolge mit einer unsichtbaren Glyphe darin. Silbentrennungen am Zeilenende werden wieder zusammengefügt. Leerraum wird zusammengefasst, aber nie über einen Zeilenumbruch hinweg, denn die Absatzstruktur ist ein echtes Signal dafür, wo Abschnitte beginnen und enden, und der Chunker für lange Paper schneidet später bevorzugt genau an diesen Absatzgrenzen.",
        "Auf dem Evaluierungskorpus, fünf frei verfügbaren Papern mit 6 bis 19 Seiten, lieferte die Extraktion zwischen 2.632 und 3.973 Zeichen pro Seite, konsistent auch bei zweispaltigen Layouts, ohne dass etwas abgeschnitten wurde.",
      ],
    },
    {
      "heading": "pypdf wählen und die Wahl umkehrbar halten",
      "body": [
        "Die schnellere und genauere Option in Python ist PyMuPDF. Sie schied aus Lizenzgründen aus, nicht aus Bequemlichkeit: Sie steht unter AGPL, und ResearchForge ist ein MIT-lizenziertes Repository, das öffentlich gelesen werden soll. pypdf ist reines Python unter BSD-3-Lizenz, läuft auf Windows, macOS und Linux identisch ohne Systemabhängigkeiten und liefert Text in Lesereihenfolge, mehr braucht diese Aufgabe nicht. Layout-Rekonstruktion oder Tabellen-Parsing gehören nicht zu den Anforderungen.",
        "Der Plan ließ die PDF-Bibliothek ursprünglich formal offen, bis ein Benchmark auf echten Papern vorliegt, und dieser Benchmark wurde nie als eigene Übung durchgeführt. pypdf ist im Code daher ehrlich als funktionierender Standard beschrieben, nicht als gemessener Sieger. Vertretbar wird das durch Eingrenzung: Nur eine einzige private Funktion, `_read_pages`, berührt pypdf. Alles andere, die Signaturprüfung, die Scan-Erkennung und die Bereinigung, ist bibliotheksunabhängig, sodass der Wechsel zu pdfplumber oder etwas anderem eine Änderung an einer Funktion ist.",
        "Was danach mit dem Text passiert, steht in [Der Plan sagte RAG. Die Paper sagten: Schick das Ganze.](/blog/whole-document-context-instead-of-rag-for-paper-analysis), und das Gesamtsystem in der [Fallstudie ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
