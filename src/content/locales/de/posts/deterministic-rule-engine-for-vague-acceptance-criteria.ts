// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vage Abnahmekriterien kodieren, ohne Schwellenwerte zu erfinden",
  "description": "Kriterien wie lang, mehrere und klein ohne Zahlen: wie eine reine Regel-Engine vage Wörter als Kategorien anwendet, Prüfungen sicher ordnet und UNCLEAR antwortet.",
  "tags": [
    "Regel-Engine",
    "TypeScript",
    "Geschäftsregeln",
    "Reine Funktionen",
    "AI Engineering",
    "Versionierung",
  ],
  "seoTitle": "Regel-Engine für vage Kriterien ohne erfundene Zahlen",
  "sections": [
    {
      "heading": "Kriterien in Worten, nicht in Zahlen",
      "body": [
        "Dieser Artikel richtet sich an alle, die schriftliche Abnahmeregeln eines Kunden in Code übersetzen, wenn diese Regeln qualitativ sind. In [RPOMS AI](/work/rpoms-ai), einem Werkzeug zur Prüfung von Router-Gehäusen, kamen die kosmetischen Kriterien als dreizehn Beispielfotos mit kurzen Notizen. Die Notizen verwendeten Wörter wie lang, mehrere, minimal, klein und sichtbar. Keines davon kam mit einer Zahl. Wie lang ist lang? Wie viele sind mehrere? Niemand hat es gesagt.",
        "Der verlockende Schritt ist, Zahlen festzulegen: etwa ein Kratzer über einer bestimmten Anzahl Millimeter gilt als lang, oder drei Spuren zählen als mehrere. Das habe ich nicht getan. Ein Schwellenwert, den ich erfunden hätte, sähe genauso aus wie einer, den der Kunde freigegeben hat, und jedes darauf gebaute Urteil trüge eine Entscheidung in sich, die niemand getroffen hat. Die Engine arbeitet daher in den Kategorien des Kunden, und wo die Beispiele eine Lücke lassen, sagt sie das.",
        "Das Vision-Modell liefert Beobachtungen in genau diesen Kategorien: eine Art von Spur, eine Anzahl, eine Ausdehnung von klein, mittel oder lang und eine Sichtbarkeit von schwach oder deutlich. Ein Urteil liefert es nie. Diese Trennung ist in [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes) beschrieben. Dieser Artikel handelt von der anderen Hälfte: dem Code, der entscheidet.",
      ],
    },
    {
      "heading": "Eine reine Funktion, damit sie sich wiederholen lässt",
      "body": [
        "`decide()` nimmt das Ergebnis der Fotoqualitätsprüfung, die Beobachtungen des Modells und die Qualifikation des Modells und gibt ein Urteil mit Begründungen zurück. Es macht kein I/O, liest keine Uhr und nutzt keinen Zufall. Dadurch lässt es sich erschöpfend testen, und jede gespeicherte Prüfung kann durch eine neue Version der Regeln wiederholt werden, um zu sehen, was sich ändern würde.",
        "Jede Entscheidung hält die Version des Regelwerks fest, unter der sie getroffen wurde, etwa `erth-rules-1.0.0`. Ändert ein Administrator die Wissensbasis, erhält die Version ein Revisionssuffix wie `+k3`. Zwei Urteile von verschiedenen Tagen lassen sich so immer auf genau die Regeln zurückführen, die sie erzeugt haben.",
      ],
    },
    {
      "heading": "Die Reihenfolge der Prüfungen ist das Sicherheitsmodell",
      "body": [
        "Die Engine prüft jede Möglichkeit, es eigentlich nicht zu wissen, bevor sie irgendetwas prüft, das ein Urteil ergeben könnte. Der Reihe nach:",
        {
          "items": [
            "Das Foto ist an der Qualitätsprüfung gescheitert: UNCLEAR, neu aufnehmen.",
            "Kein Modell, ein nicht erreichbares Modell oder ein fehlgeschlagenes Modell: UNCLEAR, nie eine Vermutung.",
            "Das Modell sagt, die Oberfläche ist nicht oder nur teilweise sichtbar: UNCLEAR, neu aufnehmen.",
            "Jeder Befund unter der Konfidenzuntergrenze von 0.5, sofern das Modell eine Konfidenz meldet: UNCLEAR.",
            "Erst dann werden die Regeln angewendet, und innerhalb davon hat eine Ablehnung Vorrang vor einem undokumentierten Fall, der wiederum Vorrang vor einer Annahme hat.",
          ],
        },
        "Diese letzte Rangfolge zählt, wenn ein Foto mehrere Arten von Spuren zeigt. Ein Gerät mit einer akzeptablen und einer ausschließenden Spur wird abgelehnt. Ein Gerät mit einer akzeptablen und einer undokumentierten Spur ist UNCLEAR, nicht angenommen. Eine Annahme wird nur erreicht, wenn nichts dagegen spricht.",
      ],
    },
    {
      "heading": "Regeln als Kategorien, mit UNDOCUMENTED als echtem Ergebnis",
      "body": [
        "Jede Art von Spur hat ihre eigene Regel, und jede Regel kann drei Ergebnisse liefern, nicht zwei: ACCEPTABLE, NOT_ACCEPTABLE oder UNDOCUMENTED. UNDOCUMENTED steht für eine Beobachtung, die zwischen die Beispiele des Kunden fällt. Vereinfacht lautet die Kratzer-Regel so:",
        {
          "caption": "Vereinfacht aus rule() in src/lib/erth/decide.ts.",
        },
        "Lesen Sie sie gegen die Beispiele. Die abgelehnten Beispiele zeigen mehrere deutlich sichtbare Kratzer und einen einzelnen langen sichtbaren. Ein angenommenes Beispiel zeigt eine kleine Linie. Mehrere deutliche Kratzer führen also zur Ablehnung, ein langer deutlicher Kratzer führt zur Ablehnung, und ein kleiner Kratzer wird angenommen. Ein mittlerer Kratzer, ein schwacher langer oder mehrere schwache passen zu keinem Beispiel. Sie werden nicht in die nächstliegende Kategorie gedehnt. Sie sind UNDOCUMENTED, und die Öffentlichkeit sieht „manuell prüfen“.",
        "Derselbe Ansatz zieht sich durch die anderen Arten. Eine Delle oder Klebebandreste führen schon durch ihr Vorhandensein zur Ablehnung, weil das die einzigen Beispiele sind. Mehrere Flecken führen zur Ablehnung, für einen einzelnen Fleck gibt es aber kein Beispiel, er ist undokumentiert. Deutlich sichtbare Verfärbungen führen zur Ablehnung, schwache, minimale Verfärbungen werden angenommen. „Nichts beobachtet“ ist die einzige abgeleitete Regel: Sie nimmt an, weil keine Ablehnungsbedingung greift. Der Code hält diese Grundlage ausdrücklich fest, und ein Administrator kann sie abschalten.",
        "Bevor irgendeine Regel läuft, werden Befunde derselben Art gruppiert und ihre Anzahlen summiert. Für die öffentliche Erklärung werden identische Befunde zu einer Zeile mit Anzahl zusammengefasst. Modelle listen dieselbe Art von Spur manchmal mehrfach auf, statt einmal mit einer Anzahl, und das Urteil sollte nicht von dieser Formulierung abhängen.",
      ],
    },
    {
      "heading": "Lücken werden zu einer Liste, nicht zu einer Vermutung",
      "body": [
        "Jeder UNDOCUMENTED-Fall entspricht einer Frage, die die Quelle offenlässt: wo die Grenze zwischen klein und lang liegt, wie viele Spuren als mehrere gelten, ob schwache Spuren zählen, ob zwei einzeln akzeptable Spuren zusammen zur Ablehnung führen, ob eine Delle in einer Zone genauso zählt wie in einer anderen. Diese werden in der Wissensansicht für Admins als offene Fragen festgehalten. Es sind die Fragen, mit denen man zum Kunden zurückgeht.",
        "Deshalb trennen die [Entscheidungszustände](/blog/four-kinds-of-unclear-decision-states-for-an-ai-check) CLIENT_RULE_INSUFFICIENT, eine Lücke in den schriftlichen Kriterien, von AI_UNCERTAIN, einem schwachen Modell. In der Referenzauswertung waren zwei der elf UNCLEAR-Antworten Regellücken. Kein Modell kann diese schließen. Das kann nur der Kunde, indem er sagt, was er gemeint hat.",
      ],
    },
    {
      "heading": "Änderungen, die es nur vorsichtiger machen können",
      "body": [
        "Administratoren können ein Kriterium deaktivieren oder eine belegte Klarstellung anhängen. Ein deaktiviertes Kriterium entscheidet nichts: Seine Fälle werden UNDOCUMENTED und damit UNCLEAR. Es gibt bewusst keinen Schalter, der ein UNCLEAR in ein Urteil verwandelt oder eine Ablehnung in eine Annahme umkehrt. Änderungen an der Wissensbasis sind append-only, versioniert und auditiert.",
        "Nach den Regeln kommen die Grenzen des Modells. Das [Qualifikations-Gate](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) macht aus jedem Urteil, das das Modell nicht nachgewiesen hat, ein UNCLEAR. Die Regeln sagen, was die Beobachtungen bedeuten würden. Das Gate sagt, ob man den Beobachtungen dieses Modells glauben kann. RPOMS AI hat kein Modell in Produktion aktiv und wurde nicht an echten Fotos von der Linie eingesetzt; bisher ist die Engine also nur auf dem Referenzsatz und in Tests gelaufen.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
