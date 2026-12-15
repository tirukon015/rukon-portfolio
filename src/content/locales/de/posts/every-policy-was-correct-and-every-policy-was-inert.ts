// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Jede Policy war korrekt, und jede Policy war wirkungslos",
  "description": "Ein Fehler in der Datenisolation, der die gesamte Testsuite bestand, ausgeliefert wurde und sich tadellos verhielt. Wie er gefunden wurde und warum die Anwendung nicht mehr vorsichtig sein muss.",
  "tags": [
    "PostgreSQL",
    "Row Level Security",
    "Sicherheit",
    "Testen",
    "Supabase",
  ],
  "sections": [
    {
      "heading": "Die Ausgangslage",
      "body": [
        "ResearchForge ist ein Universitätsprojekt, das ich für BIT4543 Artificial Intelligence gebaut habe: ein akademisches Paper hochladen, eine strukturierte Analyse erhalten und sie in einer Forschungsbibliothek ablegen. Sobald es eine Bibliothek gibt, gibt es Konten, und sobald es Konten gibt, dürfen die Paper eines Nutzers für einen anderen nicht sichtbar sein. Das ist die gesamte Sicherheitsanforderung, und sie klingt nach dem einfachen Teil.",
        "Die Datenbank ist PostgreSQL, gezielt wegen Row Level Security gewählt. Für jede Tabelle wurden Policies geschrieben. Jede sagte korrekt aus, dass eine Zeile dem Konto gehört, das sie besitzt. Ich habe sie geprüft. Sie waren richtig.",
      ],
    },
    {
      "heading": "Alles bestand",
      "body": [
        "Die Anwendung funktionierte. Registrierung funktionierte, Anmeldung funktionierte, die Bibliothek listete die richtigen Paper, die Analyse-Pipeline speicherte Ergebnisse beim richtigen Besitzer. Die automatisierte Testsuite bestand, einschließlich der Tests, die eigens für die Besitzverhältnisse geschrieben worden waren.",
        "Also wurde das Feature ausgeliefert. Es gab keinen fehlschlagenden Test, keinen Fehler in den Logs, keine Beschwerde von Nutzern und keinerlei Symptom. Jedes beobachtbare Signal besagte, dass die Isolationsgarantie funktionierte.",
        "Sie funktionierte nicht. Nicht teilweise, nicht sporadisch. Überhaupt nicht.",
      ],
    },
    {
      "heading": "Was tatsächlich falsch war",
      "body": [
        "Das Backend verband sich mit einem privilegierten Schlüssel mit der Datenbank. Diese Art von Schlüssel existiert genau dafür, Row Level Security zu umgehen, weil Migrationen und administrative Jobs alles sehen müssen.",
        "Jede Policy war also vorhanden, jede Policy war korrekt geschrieben, und jede Policy war wirkungslos. Die Datenbank bekam die Frage von einem Aufrufer gestellt, der die Antwort ignorieren durfte. Die Regeln waren in Ordnung; nur zog sie niemand zurate.",
        "Es lohnt sich, dabei zu verweilen, denn das ist kein Bug in irgendeiner Codezeile. Es gibt keine falsche Bedingung, die man im Review entdecken könnte. Beide Hälften sind für sich genommen vernünftig: eine korrekte Policy und eine funktionierende Datenbankverbindung. Der Fehler existiert nur in der Beziehung zwischen beiden, und das ist die am schwersten zu erkennende Art.",
      ],
    },
    {
      "heading": "Warum kein Test ihn fand",
      "body": [
        "Die Besitz-Tests waren echte Tests, und sie bestanden aus einem echten Grund: Sie verifizierten, dass die Anwendung die Identität jedes Aufrufers zuverlässig durch den Stack trägt. Das tut sie. Das war nie der kaputte Teil.",
        "Aber sie bildeten Row Level Security mit einem Stub nach. Ein Stub ist die Behauptung, dass sich die Datenbank so verhält, wie man glaubt, ausgedrückt in Code, der sich darin nicht irren kann. Wenn genau diese Annahme falsch ist, stimmt der Stub einem zu, selbstsicher, bei jedem einzelnen Lauf.",
        "Das ist die allgemeine Lehre, die ich daraus gezogen habe. Ein Test kann nur in dem Bereich fehlschlagen, auf den er schaut. Wenn die Garantie in einem System liegt, das Ihre Tests durch eine Attrappe ersetzen, haben Ihre Tests überhaupt keine Meinung zu dieser Garantie, ganz gleich, wie viele es sind.",
      ],
    },
    {
      "heading": "Wie er gefunden wurde",
      "body": [
        "Indem ich mich mit einem zweiten echten Konto anmeldete und nachsah, ob die Paper des ersten Kontos sichtbar waren.",
        "Das ist die gesamte Technik. Kein Tooling, kein Audit, keine clevere Abfrage. Zwei Konten, ein produktives System, eine Frage, von außen gestellt. Es dauerte ein paar Minuten und fand etwas, das Hunderte automatisierter Tests nicht hatten sehen können.",
      ],
    },
    {
      "heading": "Die Lösung",
      "body": [
        "Die Lösung bestand nicht darin, den Abfragen Besitzfilter hinzuzufügen. Sie bestand darin, die Zugangsdaten zu ändern, mit denen das Backend die Datenbank erreicht: Anfragen laufen jetzt als der angemeldete Nutzer, sodass PostgreSQL die authentifizierte Identität selbst auflöst und jede Policy automatisch anwendet.",
        "Die Eigenschaft, die daraus entsteht, ist die, die man haben will. Ein vergessener Besitzfilter liefert jetzt nichts statt alles. Das ist das Gegenteil davon, wie dieser Fehler normalerweise ausfällt, und es ist der Unterschied zwischen einer Garantie und einer Gewohnheit.",
        "Besitzspalten haben außerdem die authentifizierte Identität als Standardwert, sodass eine Zeile nicht ohne Besitzer eingefügt werden kann, selbst wenn der Anwendungscode vergisst, einen zu setzen. Isolation ist nicht mehr etwas, woran jede Abfrage denken muss, sondern eine Eigenschaft der Datenschicht.",
      ],
    },
    {
      "heading": "Was ich heute anders mache",
      "body": [
        "Fragen, welche Komponente eine Garantie tatsächlich durchsetzt, und dann diese Komponente verifizieren statt des Codes drumherum. Wenn die Antwort 'die Datenbank' lautet, ist ein Test, der die Datenbank stubbt, keine Verifikation.",
        "Testebenen getrennt halten und erwarten, dass jede findet, was die anderen nicht finden können. Unit-Tests bewiesen, dass die Anwendung die Identität korrekt weitergab. Nur ein Live-Szenario, ausgeführt als zwei verschiedene Personen gegen das produktive System, konnte beweisen, dass die Datenbank ihre eigenen Regeln anwendete.",
        "Privilegierte Zugangsdaten als bewusste Ausnahme behandeln, nicht als Standard. Der bequeme Schlüssel ist gerade deshalb bequem, weil er den Mechanismus überspringt, den man absichtlich eingebaut hat.",
        "Und misstrauisch sein gegenüber einem Sicherheitsfeature, das einem noch nie etwas verweigert hat. Eine Policy, die noch nie etwas blockiert hat, ist eine Policy, die man nicht getestet hat; sie ist nur eine Hypothese mit sauberer Syntax. Die zwei Arten, wie ich das Feature heute nutze, stehen in [Zwei Arten, wie ich Supabase Row Level Security nutze](/blog/two-ways-to-use-supabase-row-level-security).",
      ],
    },
  ],
  "related": [
    {
      "label": "Fallstudie ResearchForge",
    },
  ],
};
