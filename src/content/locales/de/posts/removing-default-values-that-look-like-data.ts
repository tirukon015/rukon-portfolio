// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Defaults sind Behauptungen: Platzhalterzahlen entfernen, die wie Messwerte aussahen",
  "description": "Ein zu 75 % voller Tank, 10 km/L Verbrauch, eine fest codierte Benutzer-ID: Defaults in DriveKeep, die wie echte Daten wirkten, was sie ersetzte und dieselbe Regel in SpenDrop.",
  "tags": [
    "Datenqualität",
    "Leerzustände",
    "Produktdesign",
    "Swift",
    "TypeScript",
    "Null-Handling",
  ],
  "seoTitle": "Warum Standardwerte Nutzer als echte Daten täuschen können",
  "sections": [
    {
      "heading": "Ein neues Auto mit einem zu 75 % vollen Tank",
      "body": [
        "Wer in einem frühen Build von [DriveKeep](/work/drivekeep), meinem Logbuch für Kraftstoff und Wartung, ein neues Fahrzeug anlegte, sah sofort ein gesund wirkendes Dashboard: einen etwa zu drei Vierteln vollen Tank, einen Verbrauchswert, eine geschätzte Reichweite und einen vorgeschlagenen Kilometerstand für die nächste Betankung. Nichts davon war gemessen. Das Fahrzeug hatte überhaupt keine Betankungen.",
        "Jede dieser Zahlen stammte aus einem Default, den jemand, nämlich ich, eingetippt hatte, damit eine Ansicht rendert, während die echte Berechnung noch entstand. Solche Defaults fühlen sich wie ein Gerüst an. Auf dem Bildschirm sind sie Behauptungen. In diesem Artikel geht es darum, sie zu finden und zu entfernen, und um die Regel, die sie ersetzt hat. Er richtet sich an alle, die Dashboards, Rechner oder Formulare bauen, in denen ein Wert fehlen kann.",
      ],
    },
    {
      "heading": "Was die Defaults waren",
      "body": [
        "Der Ehrlichkeitsdurchgang des Projekts fand im September 2026 über drei Commits statt. Ihre Nachrichten listen auf, was entfernt wurde, und es lohnt sich zu sehen, wie unauffällig jeder einzelne aussah:",
        {
          "head": [
            "Wo",
            "Default",
            "Was er erzeugte",
          ],
          "rows": [
            [
              "Durchschnittsverbrauch (iOS- und Web-Engine)",
              "25,0 km/L für Motorräder, 10,0 für Autos, wenn es keine Betankungshistorie gab",
              "eine Reichweite und ein Betankungsziel für ein Fahrzeug, das nie betankt worden war",
            ],
            [
              "Kraftstoffbilanz (beide Engines)",
              "ein voller Tank, wenn es keine Betankungen gab",
              "zusammen mit dem Verbrauchs-Default: ein Tank zu 100 % und 400 km Reichweite",
            ],
            [
              "Tankanzeige-Karte (iOS und Web)",
              "ein Tank zu 75 %, 75 % des Fassungsvermögens in Litern, 12 oder 15 km/L, wenn Statistiken fehlten",
              "eine Anzeige, die wie ein echter Füllstand wirkte",
            ],
            [
              "Statistikkarten (iOS)",
              "eine fest codierte Reichweite von 350 km",
              "ein Betankungsziel ohne Messung dahinter",
            ],
            [
              "Fahrzeug hinzufügen (iOS)",
              "ein 40-Liter-Tank, wenn die Eingabe nicht geparst werden konnte",
              "erfundene Fahrzeugdaten, die jede spätere Schätzung erbte",
            ],
            [
              "Aktueller Benutzer (iOS)",
              "eine fest codierte UUID aus lauter Nullen plus einer Eins im abgemeldeten Zustand",
              "die Synchronisierung hätte echte Datensätze in ein erfundenes Konto geschrieben",
            ],
          ],
          "caption": "Aus den DriveKeep-Commits b418d76, 72948d7 und e3df6f6.",
        },
        "Keiner davon war ein Bug im üblichen Sinn. Jeder sorgte dafür, dass seine Ansicht funktionierte. Der Schaden lag in der Kombination: Der Verbrauchs-Default und der Volltank-Default zusammen ergaben eine selbstbewusste Reichweite für ein Fahrzeug ohne Daten, und daraus wurde das Betankungsziel berechnet. Ein Default bleibt nicht dort, wo man ihn hinsetzt; er fließt in alles, was danach kommt.",
        "Der letzte ist die gefährlichste Sorte. Eine Fallback-Benutzer-ID, die nur verhindern soll, dass eine Ansicht abstürzt, wird in dem Moment, in dem die Synchronisierung läuft, zu einer Identität, unter der echte Datensätze geschrieben werden. Der Fix machte die ID optional und stoppte die Synchronisierung mit einem expliziten Zustand \"nicht authentifiziert\".",
      ],
    },
    {
      "heading": "Der Ersatz: Unbekanntes darstellbar machen",
      "body": [
        "Einen Default zu entfernen reicht nicht, wenn die Typen \"unbekannt\" nicht ausdrücken können. Die Engine-Funktionen geben jetzt `null` (in TypeScript) oder `nil` (in Swift) zurück, wenn es nichts gibt, woraus gemessen werden kann, und das Statistikmodell wurde so geändert, dass ein unbekannter Tankfüllstand, eine unbekannte Reichweite oder ein unbekannter Verbrauch ein zulässiger Wert ist und nicht etwas, um das jeder Aufrufer herum etwas erfinden muss.",
        {
          "caption": "Aus der Web-Engine von DriveKeep. Der Kommentar nennt den Grund, damit die nächste Person den Default nicht wieder einbaut.",
        },
        "Die Oberfläche sagt dann, was stimmt. Die Karten für Tank, Reichweite, Verbrauch und nächste Betankung zeigen \"Nicht verfügbar\", und die Empfehlung lautet \"Erfassen Sie eine Betankung, um die nächste zu schätzen.\" Ein Formular, das eine Tankgröße nicht parsen konnte, fragt danach, statt eine einzusetzen. Die Commit-Nachricht des letzten davon hält fest, dass der iOS-Build erfolgreich war und das Dashboard damals im Simulator \"Nicht verfügbar\" zeigte; für das spätere Audit des Projekts wurde die iOS-App seitdem nicht neu gebaut.",
        "Derselbe Durchgang entfernte das Befüllen mit Demodaten. Eine frische Installation füllte sich früher selbst mit Beispieldatensätzen, und die iOS-App hatte einen Button \"Reset Demo Data\". Beides ist weg, sodass der Bildschirm beim ersten Start ein echter Leerzustand ist, und ein Store, der nicht gelesen werden konnte, sagt das jetzt, statt den Nutzer einzuladen, ein Fahrzeug über Datensätzen anzulegen, die möglicherweise noch existieren.",
      ],
    },
    {
      "heading": "Der Preis ist ein weniger beeindruckender erster Bildschirm",
      "body": [
        "Ohne die Defaults sah ein neues Fahrzeug leerer aus. Der erste Eindruck wechselte von einem vollen Dashboard zu einer Spalte mit \"Nicht verfügbar\" bis zur ersten Volltankung, und ich halte das für richtig. Wer am ersten Tag eine Reichweite von 400 km sieht, vertraut der Reichweite auch am dreißigsten Tag, und die Zahl vom ersten Tag war Fiktion. Wie die gemessenen Werte dann berechnet und als ACTUAL oder ESTIMATED gekennzeichnet werden, steht in [Gemessen oder geschätzt](/blog/measured-vs-estimated-fuel-economy-full-tank-method).",
        "Defaults verstecken sich an Stellen, die eine Suche nach magischen Zahlen nicht findet. In der Betankungs-API der Web-App wird eine Betankung, deren Request das Volltank-Flag weglässt, als Volltankung behandelt, und das ist ein Default, der darüber entscheidet, ob der Verbrauch berechnet wird. Im iOS-Code für die Extraktion auf dem Gerät fällt ein Konfidenzwert, den das Modell nicht zurückgibt, auf 0,95 zurück. Beide verdienen dieselbe Prüfung, und keiner von beiden wurde bisher geändert.",
      ],
    },
    {
      "heading": "Dieselbe Regel in SpenDrop",
      "body": [
        "[SpenDrop](/work/spendrop), mein iOS-Ausgabentracker, wendet die Regel auf das Parsen an. Jeder Extraktor gibt lieber nichts zurück, als zu raten: Kein Händler ist besser als eine Überschrift, die für einen Händler gehalten wird. Der Zahlungskanal, also wie Sie bezahlt haben, bleibt \"Unbekannt\", wenn der Bildschirm es nicht sagt; ein Kartenname allein gilt nicht als Beweis dafür, wie sie verwendet wurde. Konten zeigen \"Erfasst Ein / Aus\" und haben bewusst kein Saldofeld, weil SpenDrop weiß, was erfasst wurde, nicht was die Bank hält. Die Begründung für die Kanalregel steht in [Apple Pay ist keine Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation).",
        {
          "label": "Eine Checkliste für Ihren eigenen Code",
          "text": "Suchen Sie nach Fallbacks (?? und || in TypeScript, ?? in Swift) bei jedem Wert, den der Nutzer als Tatsache lesen wird. Fragen Sie bei jedem: Wenn dieser Fallback angezeigt wird, weiß dann jemand, dass er nicht echt ist? Wenn nicht, machen Sie den Wert nullable, zeigen Sie \"Nicht verfügbar\" an und sagen Sie, was ihn verfügbar machen würde.",
        },
        "Die DriveKeep-Web-App ist live auf Vercel, ohne Anmeldung; ihre Engine-Tests bestehen 21 von 21. SpenDrop ist im iOS-Simulator verifiziert und nicht im App Store. Eine verwandte Idee aus einem anderen Bereich, dass eine leere Eingabe in einem Bericht nicht zu null werden darf, steht in [Leer ist nicht null](/blog/blank-is-not-zero-production-report-inputs).",
      ],
    },
  ],
};
