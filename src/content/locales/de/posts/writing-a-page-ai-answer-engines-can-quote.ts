// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine Seite, die KI-Antwortmaschinen korrekt zitieren: GEO im festen Design",
  "description": "Eine GEO-Anforderung in einem festen Design umsetzen: echte Besucherfragen testen, Antworten eigenständig machen, Aussagen belegen, Widersprüche eskalieren.",
  "tags": [
    "GEO",
    "KI-Suche",
    "Inhaltliche Genauigkeit",
    "Technisches SEO",
    "Lokale Unternehmen",
    "Malaysia",
  ],
  "seoTitle": "GEO in der Praxis: eine Seite KI-beantwortbar machen",
  "location": "Cyberjaya, Malaysia",
  "sections": [
    {
      "heading": "Die Anforderung: beantwortbar sein, nicht nur rankbar",
      "body": [
        "Die Startseite der E-Waste-Plattform, für einen malaysischen Sammel- und Recyclingdienst für Elektroschrott, kam mit einem Anforderungsdokument, das einen Abschnitt mit der Überschrift „GEO / AI search readability“ enthielt. Darin wurde verlangt, dass der vorhandene Inhalt für Suchmaschinen und KI-Systeme leicht verständlich ist, mit klaren, direkten Antworten auf Fragen wie: Was sammelt Malaysia's No. 1 E-Waste Recycling Company, wo sammelt das Unternehmen, wie funktioniert die Abholung, was qualifiziert für eine kostenlose Abholung, werden defekte Elektrogeräte angenommen, was passiert nach der Abholung, wie werden datentragende Geräte behandelt und werden auch Unternehmen bedient.",
        "Im selben Atemzug wurden zwei Einschränkungen festgelegt: Dies soll in erster Linie durch die Verbesserung vorhandener Texte und Überschriften geschehen, und es soll keine visuell repetitive Seite entstehen, nur um Keywords unterzubringen. Hinzu kam, dass das Design festgeschrieben war. Der Kunde hatte eine Designdatei als final freigegeben, und der Auftrag lautete, genau diese umzusetzen.",
        "Dieser Artikel richtet sich an Entwickler und Inhaltsverantwortliche, die eine Seite „KI-tauglich“ machen sollen und etwas Konkreteres als Keyword-Listen suchen. Er beschreibt, wie diese Anforderung umgesetzt und überprüft wurde. Er macht keine Aussage darüber, wie ein KI-System seither Fragen zu Malaysia's No. 1 E-Waste Recycling Company beantwortet hat; das wurde nie gemessen.",
      ],
    },
    {
      "heading": "Die Anforderung in einen Test verwandeln",
      "body": [
        "„Inhalte KI-lesbar machen“ lässt sich nicht prüfen. „Beantwortet diese Seite diese Frage aus sich heraus?“ schon. Das Audit zur Einhaltung der Anforderungen im Repository tat genau das: neun Fragen, jede dem Abschnitt zugeordnet, der sie beantworten soll, und jede danach bewertet, ob die Antwort für sich allein steht.",
        {
          "head": [
            "Frage",
            "Eigenständig beantwortet?",
          ],
          "rows": [
            [
              "Was sammelt Malaysia's No. 1 E-Waste Recycling Company?",
              "Ja, der Abschnitt zu angenommenen Elektrogeräten",
            ],
            [
              "Nimmt Malaysia's No. 1 E-Waste Recycling Company defekte Elektrogeräte an?",
              "Ja, die Überschrift des Prämien-Abschnitts und die FAQ",
            ],
            [
              "Was qualifiziert für eine kostenlose Abholung?",
              "Nein: widersprüchlich",
            ],
            [
              "Wo sammelt Malaysia's No. 1 E-Waste Recycling Company?",
              "Ja, der Abschnitt zu den Servicegebieten",
            ],
            [
              "Wie funktioniert die Abholung?",
              "Ja, die Schritte unter „So funktioniert es“",
            ],
            [
              "Wie buche ich?",
              "Ja, der Call to Action und Schritt eins",
            ],
            [
              "Was passiert nach der Abholung?",
              "Ja, der Prozess-Abschnitt",
            ],
            [
              "Wie werden Daten behandelt?",
              "Ja, der Daten-Abschnitt",
            ],
            [
              "Bedient Malaysia's No. 1 E-Waste Recycling Company auch Unternehmen?",
              "Ja, die Abschnitte für Unternehmen",
            ],
          ],
          "caption": "Aus dem Audit zur Einhaltung der Anforderungen, Abschnitt 4.13, sinngemäß wiedergegeben.",
        },
        "Acht bestanden. Die eine, die durchfiel, scheiterte nicht an fehlendem Inhalt. Sie scheiterte, weil die Seite zwei verschiedene Dinge sagte – das ist der wichtigere Befund und wird weiter unten behandelt.",
      ],
    },
    {
      "heading": "Blöcke schreiben, die auch einzeln zitiert bestehen",
      "body": [
        "Eine Antwortmaschine zitiert selten eine ganze Seite. Sie zitiert eine Passage. Die nützliche Schreibeinheit ist also ein Block, der auch dann noch Sinn ergibt, wenn alles um ihn herum fehlt.",
        "Das deutlichste Beispiel auf der Seite ist der Block über Entsorgung im Vergleich zu Recycling. Er definiert beide Begriffe, benennt den Unterschied und sagt, warum er wichtig ist, und zwar innerhalb des Blocks selbst. Ein System, das nur diesen Block extrahiert, erzeugt trotzdem eine korrekte Antwort; es ist nicht auf eine Überschrift zwei Abschnitte weiter oben angewiesen, um das Thema zu liefern.",
        "Überschriften leisteten dasselbe in größerem Maßstab. Die Seite hat ein `h1`, ein `h2` pro Abschnitt und `h3`s auf Karten, sodass jede Antwort unter einer Überschrift steht, die ihr Thema benennt, und jede FAQ-Frage ist ein eigenes `h3`. Die FAQ wurde anhand der Einwände erweitert, die Kunden tatsächlich vorbringen, nicht anhand einer Keyword-Liste: Fragen zu angenommenen Elektrogeräten, zu nicht aufgeführten Geräten, zum Ablauf der Buchung, zur Abholung bei Unternehmen und dazu, was nach der Abholung passiert, kamen hinzu, sodass es nun sechzehn Fragen sind, die die strukturierten Daten anschließend spiegeln. Dieser Teil ist beschrieben in [Strukturierte Daten für einen lokalen Recyclingbetrieb](/blog/structured-data-for-a-local-recycling-business).",
      ],
    },
    {
      "heading": "Jede Aussage belegen, denn unbelegt und erfunden sehen gleich aus",
      "body": [
        "Für einen Menschen, der eine Startseite liest, ist „preisgekrönt“ eine milde Prahlerei. Für ein System, das eine Antwort zusammensetzt, sind eine unbelegte und eine erfundene Aussage nicht zu unterscheiden: Keine von beiden sagt, wer sie gemacht hat oder wo sie sich überprüfen lässt. Die Anforderungen legten die Regel für Auszeichnungsangaben ausdrücklich fest: die verifizierten Auszeichnungen und Formulierungen verwenden, wo sie belegt sind, und alles, was die Quelle nicht stützt, vor der Veröffentlichung verifizieren oder entfernen bzw. abschwächen.",
        "In der Praxis hieß das, Auszeichnungsangaben so umzubauen, dass sie drei Dinge enthalten: wer die Leistung ausgezeichnet hat, wann und wo sich das überprüfen lässt. Das Audit markierte auch Bewertungen: Das Design verwendete namentlich gekennzeichnete Bewertungen, während die Anforderungen nicht zugeordnete Zitate lieferten, und neuen Text unter echte Namen zu setzen, hätte Menschen Worte zugeschrieben, die nicht von ihnen stammen. Das ging als Entscheidung an den Kunden.",
        "Die Arbeitsregel für die ganze Seite lautete: verifizieren, abschwächen oder weglassen. Es wurde keine Auszeichnung, Statistik, Zertifizierung, Kundenstimme und keine Medienerwähnung eingeführt, die das Quellmaterial nicht stützte, und absolute Aussagen wie „100% sicher“ wurden ohne Beleg nicht verwendet.",
      ],
    },
    {
      "heading": "Widersprüche gehen an den Kunden, nicht in den Code",
      "body": [
        "Die Konsistenzprüfung der Inhalte fand sechs Widersprüche oder unbelegte Aussagen. Zwei davon zeigen, warum das für maschinelle Leser wichtiger ist als für menschliche.",
        "Die erste ist die Regel für die kostenlose Abholung. Der Text formulierte sie an verschiedenen Stellen auf zwei unvereinbare Arten, und das Audit stellte fest, dass schon das Anforderungsdokument beide Fassungen enthielt. Ein menschlicher Besucher bemerkt das vielleicht und fragt nach. Eine Antwortmaschine wählt eine aus und gibt sie selbstsicher wieder. Der Punkt wurde dem Kunden zur Entscheidung vorgelegt, statt vom Entwickler aufgelöst zu werden, denn die Auslegung einer Geschäftsregel festzulegen ist nicht Sache des Entwicklers. Er ist weiterhin offen, und beide Aussagen werden so übernommen, wie sie geliefert wurden. Das ist die Frage in der Tabelle oben, die durchfällt, und sie wird so lange durchfallen, bis der Text mit sich selbst übereinstimmt.",
        "Der zweite war eine Schlagzeilenzahl, die offenbar zwei Einheiten verwechselte: eine große Zahl, dargestellt als ausgezahltes Geld, während die zitierte Quelle sie als recyceltes Gewicht angab. Auf einer Seite ist das ein Tippfehler, der darauf wartet, bemerkt zu werden. Von einer Maschine zitiert, wird daraus eine selbstsichere falsche Aussage über das Unternehmen. Ihn vor der Veröffentlichung zu entdecken, war wichtiger als jede Markup-Änderung im gesamten Auftrag.",
        {
          "label": "Was GEO-Arbeit nicht beheben kann",
          "text": "Keine noch so gute Struktur macht eine widersprüchliche Seite beantwortbar. Wenn zwei Abschnitte sich widersprechen, ist das nützlichste Ergebnis der Arbeit die Liste der Widersprüche, geschickt an die Person, die entscheiden kann.",
        },
      ],
    },
    {
      "heading": "Umsetzung innerhalb eines festgeschriebenen Designs",
      "body": [
        "Jede der obigen Änderungen musste in ein Design passen, das sich nicht verändern ließ. Damit schied die übliche Abkürzung aus, einen neuen Abschnitt „Antworten“ hinzuzufügen. Das Audit plante jede Änderung auf dieser Ebene: Text innerhalb bestehender Blöcke, Formulierung von Überschriften, neue Zeilen in der bestehenden FAQ-Liste, eine Quellenzeile innerhalb der bestehenden Auszeichnungskarten und Navigationsanker für Abschnitte, die bei einer Prüfung der internen Verlinkung als vom Menü aus unerreichbar aufgefallen waren. Wie die Festschreibung des Designs den Rest des Builds prägte, steht in [Einen Prototyp aus einem Design-Tool als produktive Website neu bauen](/blog/rebuilding-a-design-prototype-as-a-production-website).",
        "Der Ansatz lässt sich verallgemeinern: Schreiben Sie die Fragen auf, die echte Besucher stellen, prüfen Sie jede an der Seite, machen Sie den antwortenden Block eigenständig, versehen Sie jede Aussage mit einer Quelle, und behandeln Sie Widersprüche als Befunde für den Verantwortlichen statt als Probleme, die man überdeckt. Der vollständige Build, einschließlich dessen, was noch offen ist, steht in der [Fallstudie National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
  ],
};
