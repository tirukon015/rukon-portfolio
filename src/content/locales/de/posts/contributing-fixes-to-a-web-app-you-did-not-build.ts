// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ein Websystem warten, das ich nicht gebaut habe: kleine, klare Fixes",
  "description": "Drei kleine, gut reviewbare Fixes an einer fremden Next.js-Inventar-App: eine lazy geladene Excel-Bibliothek, ein doppelter Fetch und eine Reset-Password-Weiterleitung.",
  "tags": [
    "Next.js",
    "React",
    "Wartung",
    "Code-Review",
    "Dynamischer Import",
    "Supabase Auth",
  ],
  "seoTitle": "Eine Next.js-App warten, die man nicht selbst gebaut hat",
  "sections": [
    {
      "heading": "Die Ausgangslage: ein System, das ich betreue, aber nicht geschrieben habe",
      "body": [
        "Das Inventarsystem des Technologieunternehmens, [ITMS](/work/itms), ist eine Anwendung mit Next.js, TypeScript und Supabase, die ein anderer Entwickler im Unternehmen 2026 gebaut hat, während ich an anderen Projekten gebunden war. Seit dem Release behebe ich Störungen, korrigiere Fehler und mache Verbesserungen, und ich arbeite mit dem Entwickler zusammen, wann immer sich die Anwendung selbst ändern muss. Davor habe ich an dem Excel-Tracker gearbeitet und ihn gepflegt, den sie abgelöst hat; den Prozess kenne ich also gut, die Codebasis weniger gut.",
        "Diese Kombination prägt, wie ich Änderungen vornehme. Dieser Artikel geht drei kleine Fixes aus demselben Branch wie meine Druckintegration durch, die in [Etikettendruck in einer bestehenden Next.js-App](/blog/adding-label-printing-to-a-nextjs-app-through-a-relay-page) beschrieben ist. Er behandelt auch die Gewohnheiten, die solche Änderungen für den Entwickler des Systems leicht annehmbar machen. Nichts aus dem Branch wurde bisher gemergt.",
      ],
    },
    {
      "heading": "Fix 1: die Excel-Bibliothek erst laden, wenn jemand exportiert",
      "body": [
        "Die Tabellen in ITMS teilen sich ein Export-Panel, das die aktuellen Zeilen als .xlsx-Datei speichern kann. Das Panel importierte SheetJS ganz oben im Modul, sodass jede Seite, die eine Tabelle renderte, die Tabellenkalkulations-Bibliothek mitlieferte, ob jemand je auf Export klickte oder nicht.",
        "Der Fix verlegt den Import in den Klick-Handler. Ein dynamisches `import()` sagt dem Bundler, die Bibliothek in einen eigenen Chunk auszulagern, der bei der ersten Nutzung geladen wird:",
        {
          "caption": "Der Diff, gekürzt. Nach dem Import hat sich nichts geändert.",
        },
        "Der Rest der Funktion bleibt unverändert, weil das Namespace-Objekt eines dynamischen Imports dieselbe Form hat wie das statische. Den Größenunterschied habe ich nicht gemessen, deshalb nenne ich keinen. Die Richtung ist aber sicher: Eine große Bibliothek, die einem einzigen Button dient, wird nicht mehr mit jeder Tabelle geladen. Der Preis ist eine kurze Verzögerung beim ersten Export, was für eine Aktion, die man ein paar Mal am Tag ausführt, akzeptabel ist.",
      ],
    },
    {
      "heading": "Fix 2: die Geräteliste wurde beim ersten Laden doppelt abgerufen",
      "body": [
        "Gerätelisten kommen aus einem gemeinsamen Hook, `useDevices`. Der Hook rief die Liste beim Mount in seinem eigenen `useEffect` ab. Jede Seite, die ihn nutzte, rief zusätzlich `fetchDevices` in ihrem eigenen Mount-Effect auf: das Dashboard, die Gerätelisten, die Workflow-Ansicht, die Seite für Altgeräte und die Analytics-Seite. Jedes erste Laden schickte also dieselbe Anfrage zweimal.",
        "Es gab zwei Wege, das zu beheben: die Aufrufe der Seiten entfernen oder den des Hooks. Ich habe den des Hooks entfernt. Die Seiten übergeben unterschiedliche Argumente (manche eine Stufe, manche keine), und manche laden bei Bedarf erneut, also gehört die Entscheidung darüber, was geladen wird, zu den Seiten. Ihre Aufrufe zu entfernen hätte bedeutet, fünf Dateien zu ändern, um eine zu sparen. Der Hook behält an der Stelle, wo der Effect stand, einen Kommentar, damit der Vertrag festgehalten ist: Das initiale Laden wird von jeder Seite ausgelöst.",
        "Dieser Kommentar ist wichtiger, als er aussieht. Die neue Regel lautet, dass eine künftige Seite, die den Hook nutzt, beim Mount selbst laden muss, und wer den Hook als Nächstes liest, möglicherweise der ursprüngliche Entwickler, sollte das nicht neu herausfinden müssen.",
      ],
    },
    {
      "heading": "Fix 3: angemeldete Nutzer wurden von Reset-Password weggeleitet",
      "body": [
        "Die Middleware teilt Pfade in öffentliche (Login, Registrierung) und geschützte (Dashboard, Audit, Geräte) ein. Einen angemeldeten Nutzer, der eine öffentliche Seite aufruft, schickt sie zum Dashboard, was für Login und Registrierung richtig ist. `/reset-password` stand ebenfalls in der öffentlichen Liste, sodass ein angemeldeter Nutzer die Seite nie erreichen konnte. Bei einem Ablauf zur Passwortwiederherstellung besteht häufig bereits eine Sitzung, wenn der Nutzer ankommt; die Reset-Seite ist also genau der Ort, an dem ein angemeldeter Nutzer sein muss.",
        "Der Fix nimmt Reset-Password aus der öffentlichen Liste und gibt ihm einen eigenen Zweig, der die Anfrage durchlässt. Der explizite Zweig tut nichts, was der Durchfall-Fall nicht auch täte, aber er hält fest, dass Reset-Password bewusst weder öffentlich noch geschützt ist, was eine spätere Änderung an einer der beiden Listen sonst rückgängig machen könnte.",
      ],
    },
    {
      "heading": "Wie ich Änderungen für den Eigentümer des Codes annehmbar halte",
      "body": [
        "Keiner dieser Fixes ist raffiniert. Was sie leicht reviewbar macht, ist die Art, wie sie verpackt sind, und das ist eine Gewohnheit, die ich allen empfehle, die in der Codebasis eines anderen Entwicklers arbeiten:",
        {
          "items": [
            "Ein Anliegen pro Commit, mit einer Nachricht, die sagt, was und warum: \"remove duplicate initial device fetch\", mit der Begründung im Body. Jeder Commit kann für sich angenommen, zurückgenommen oder hinterfragt werden.",
            "Auf einem Branch arbeiten und den Eigentümer mergen lassen. Ich pushe keine Änderungen in eine Anwendung, für deren Struktur jemand anderes verantwortlich ist. Die Druckintegration und diese Fixes liegen genau aus diesem Grund auf einem Branch.",
            "Das Minimum ändern, im vorhandenen Stil. Der Export-Fix behält die Struktur der Funktion bei. Der Hook-Fix löscht drei Zeilen und fügt einen Kommentar hinzu. Keine fachfremde Umformatierung fährt mit und begräbt die eigentliche Änderung in einem Diff.",
            "Wiederverwenden, was da ist. Als die Druckarbeit die zuletzt gespeicherte Version eines Geräts brauchte, hielt der State-Hook des Drawers sie bereits für die Erkennung ungespeicherter Änderungen vor. Sie zurückzugeben war eine Zeile, während eine parallele Kopie des States eine neue Fehlerquelle gewesen wäre.",
            "Notizen dort hinterlassen, wo der nächste Leser nachsieht: im Code (der Hook-Kommentar) und in der Commit-Nachricht, nicht nur in einem Chat.",
          ],
        },
        "Das ist eine andere Art Wartung als die in [Warum Systemwartung nach dem Deployment wichtig ist](/blog/why-system-maintenance-matters-after-deployment), wo es um ein System geht, das ich selbst gebaut habe. Dort kann ich das Design ändern, wenn es falsch ist. Hier gehört das Design jemand anderem, und meine Aufgabe ist, es innerhalb dieses Designs besser funktionieren zu lassen und alles Größere mit seinem Entwickler zu besprechen, statt es stillschweigend umzuschreiben.",
      ],
    },
  ],
};
