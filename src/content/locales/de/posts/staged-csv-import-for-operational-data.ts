// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Gestufter CSV-Import: Betriebsdaten validieren, bevor sie geschrieben werden",
  "description": "Eine Arbeitsmappe importieren: Header locker abgleichen, Daten wie geschrieben lesen, Duplikate vor dem Speichern zeigen und dem Client nie glauben, was eine Datei enthält.",
  "tags": [
    "CSV",
    "Datenvalidierung",
    "TypeScript",
    "Papa Parse",
    "Betrieb",
    "Sicherheit",
  ],
  "sections": [
    {
      "heading": "Mit der Tabelle beginnen, die es schon gibt",
      "body": [
        "Als RPOMS die Tabellen ablöste, mit denen eine Linie zur Router-Aufbereitung lief, verschwanden die Tabellen nicht. Das Büro führte weiterhin eine Liste angenommener Router und eine Liste versandbereiter Router als Arbeitsblätter, und der schnellste Weg, die Arbeit eines Tages ins System zu bringen, war, ein Blatt als CSV zu speichern und zu importieren. Der Import wurde also um die Arbeitsmappe herum entworfen, die das Büro bereits hatte, nicht um eine Vorlage, die es erst lernen müsste.",
        "Diese Entscheidung prägte alles Weitere. Zwei Dateiformen werden akzeptiert, passend zu den zwei Blättern. Die Annahmeliste enthält Seriennummer, Router-Modell, den Namen einer Person und ein Datum. Die Kartonliste enthält Seriennummer und Kartonnummer, und sonst wird nichts daraus gelesen: Modell und annehmender Mitarbeiter kommen aus dem bestehenden Registereintrag der Seriennummer, genauso wie beim Verpacken per Scanner. Spalten, für die das Register kein Feld hat, Anmerkungen, ein Versandort, eine Zeilennummer, werden ignoriert statt abgelehnt, sodass das Blatt so importiert werden kann, wie es ist.",
      ],
    },
    {
      "heading": "Header so abgleichen, wie Menschen sie schreiben",
      "body": [
        "\"Serial Number\", \"serial_number\" und \"SERIAL\" sind dieselbe Spalte. Der Header-Abgleich wandelt in Kleinbuchstaben um, entfernt Leerzeichen, Unterstriche, Punkte, Bindestriche und Rautezeichen und sucht dann in einer kurzen Liste pro Feld nach dem ersten vorhandenen Alias:",
        {},
        "Das Blatt des Büros hat außerdem zwei Titelzeilen über dem eigentlichen Header. Hat die erste Zeile keine erkennbare Spalte, versucht der Parser es weiter unten in der Datei erneut, bevor er aufgibt. Das Parsen übernimmt Papa Parse; die eigentliche Arbeit liegt darin, was mit den geparsten Zeilen geschieht.",
      ],
    },
    {
      "heading": "Datumsangaben: Tag zuerst, außer die Datei sagt etwas anderes",
      "body": [
        "Das Blatt schreibt Datumsangaben mit dem Tag zuerst, 24/07/2026, was für die Tage eins bis zwölf gegenüber Monat-zuerst mehrdeutig ist. Der Aufrufer gibt an, welche Konvention die Datei verwendet, und dann wendet der Parser eine Regel an, die keine Konvention braucht: Jeder Wert, dessen erster Teil über zwölf liegt, ist eindeutig und wird in jedem Fall als Tag-zuerst gelesen, weil er kein Monat sein kann. Zweistellige Jahre werden erweitert. Ein vierstelliger erster Teil bedeutet, dass die Datei eigentlich Jahr-zuerst ist.",
        "Jedes Ergebnis wird anschließend als echtes Datum geprüft. Ein regulärer Ausdruck akzeptiert 2026-02-31, ein Kalender nicht, und ein Datum, das in einen anderen Tag überläuft, ist schlimmer als ein abgelehntes. Ein unlesbarer Wert wird zu einem Problem an der Zeile, mit einer bei eins beginnenden Zeilennummer, die den Header mitzählt, sodass sie der Zeile entspricht, die der Nutzer in Excel sieht.",
      ],
    },
    {
      "heading": "Bereitstellen, anzeigen, dann schreiben",
      "body": [
        "Beim Hochladen der Datei wird nichts geschrieben. Der Import wird wie eine Scan-Session bereitgestellt: Zeilen werden geparst, Probleme pro Zeile aufgelistet, Duplikate innerhalb der Datei gezählt und verworfen, und Duplikate gegenüber dem Register werden vor jedem Speichern angezeigt und können Zeile für Zeile verworfen oder zusammengeführt werden. Dasselbe gilt für den täglichen Produktionsbericht, der aus einem Blatt befüllt werden kann und zuerst zur Prüfung in einer Vorschau erscheint.",
        {
          "steps": [
            "CSV hochladen",
            "Header-Zeile finden",
            "Parsen und normalisieren",
            "Probleme nach Zeile auflisten",
            "Duplikate anzeigen",
            "Pro Zeile entscheiden",
            "Schreiben",
          ],
          "caption": "Das Schreiben ist der letzte Schritt und geschieht nur für Zeilen, die ein Mensch gesehen hat.",
        },
        "Das ist der Unterschied zwischen einem Import, dem jemand vertraut, und einem, den man hinterher von Hand nachprüft. Ein Duplikat erst nach dem Schreiben zu entdecken heißt, es Wochen später in einem Bericht zu finden, und genau das war die Schwachstelle der Tabelle.",
      ],
    },
    {
      "heading": "Der Client darf seine eigene Nutzlast nicht beschreiben",
      "body": [
        "Der subtile Fehler lag nicht im Parsen. Das Speichern eines Tagesberichts enthielt ein kleines Objekt, das angab, welche Abschnitte des Berichts aus einem CSV-Import stammten, und der Speicherpfad nutzte es, um zwei Schutzmechanismen für von Hand eingegebene Zahlen zu lockern. Dieses Flag wurde direkt aus dem Request-Body gelesen. Ein Client, der behauptete, die Abschnitte seien importiert, bekam beide Schutzmechanismen erlassen, für Zeilen, die er frei erfinden konnte. Das Flag beschrieb die Nutzlast, also vertraute man ihr, sich selbst zu beschreiben.",
        "Die Lösung war nicht, die Funktion zu entfernen; ein Arbeitsblatt zu importieren ist die Art, wie das Lager einen Tag erfasst. Sondern den Server die Antwort selbst ermitteln zu lassen, statt sie ihm mitzuteilen. Das Blatt wird jetzt mit dem Speichern mitgeschickt, der Server parst es mit demselben Parser, den der Browser verwendet hat, und die freigegebenen Abschnitte sind die, die sein eigenes Lesen ergeben hat. Eine Behauptung ohne Blatt dahinter gibt nichts frei.",
        "Zwei Ablehnungen sind bewusst unterschiedlich. Ein Speichern ohne angehängtes Blatt stammt höchstwahrscheinlich aus einem älteren Browser-Tab, und auf die normalen Regeln zurückzufallen ist sicher. Ein Blatt, das einen anderen Tag nennt als den, der gespeichert wird, wird deutlich abgelehnt, denn ein stilles Zurückfallen würde die importierten Zeilen verwerfen und trotzdem Erfolg melden, und das Arbeitsblatt von gestern darf nicht die Zahlen von heute freischalten.",
      ],
    },
    {
      "heading": "Und auf dem Weg nach draußen",
      "body": [
        "Exporte gehen in dieselben Tabellen, und eine Tabellenkalkulation behandelt eine Zelle, die mit `=`, `+`, `-` oder `@` beginnt, als Formel. Namen und Seriennummern im Register werden von Hand eingetippt und aus den Tabellen anderer Leute importiert, sodass ein als `=HYPERLINK(...)` eingegebener Wert in dem Moment ausgeführt würde, in dem jemand den Export öffnet. Jede exportierte Zelle, die mit einem dieser Zeichen beginnt, oder mit einem Tab oder Wagenrücklauf, der eines davon verbergen könnte, bekommt einen vorangestellten Apostroph, den die Tabellenkalkulation als \"das ist Text\" liest und der in der Zelle unsichtbar ist. Eine einfache negative Zahl behält ihr Vorzeichen; `-5` ist ein Wert, keine Formel.",
        {},
      ],
    },
    {
      "heading": "Das allgemeine Muster",
      "body": [
        {
          "items": [
            "Die Datei akzeptieren, die die Leute schon haben. Lockerer Header-Abgleich und ignorierte Zusatzspalten kosten fast nichts und beseitigen den häufigsten Grund, warum ein Import scheitert.",
            "Datumsangaben so lesen, wie die Datei sie geschrieben hat, die eindeutigen Fälle nutzen, um den Rest aufzulösen, und gegen einen Kalender statt gegen ein Muster validieren.",
            "Probleme mit der Zeilennummer melden, die der Nutzer sieht, nicht mit dem Array-Index.",
            "Nie beim Hochladen schreiben. Bereitstellen, anzeigen, entscheiden, dann schreiben.",
            "Nie zulassen, dass ein Request beschreibt, was er enthält. Wenn eine Datei eine Berechtigung gewährt, liest der Server die Datei.",
            "Beim Export so sorgfältig escapen, wie beim Import validiert wird.",
          ],
        },
        "Dies ist ein Modul des Systems, das in der [RPOMS-Fallstudie](/work/rpoms) beschrieben wird. Dasselbe Prinzip, Probleme sichtbar zu machen, bevor etwas festgeschrieben wird, zieht sich auch durch die Verpackungs- und Lieferbildschirme.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
