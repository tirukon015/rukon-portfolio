// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Etikettendruck in einer bestehenden Next.js-App, ohne den Drucker anzufassen",
  "description": "Die aufrufende Seite einer Druckintegration: SKUs so prüfen wie die Drucker-App, sie im URL-Fragment übergeben, blockierte Pop-ups erkennen und ungespeicherte Änderungen nicht drucken.",
  "tags": [
    "Next.js",
    "React",
    "TypeScript",
    "Etikettendruck",
    "window.open",
    "Integration",
  ],
  "seoTitle": "Etikettendruck in einer Next.js-App über eine Relay-Seite",
  "sections": [
    {
      "heading": "Das Problem: Eine Inventar-App braucht Etiketten, soll aber keinen Drucker besitzen",
      "body": [
        "Das Inventarsystem des Technologieunternehmens, [ITMS](/work/itms), ist eine Next.js-Anwendung, die ein anderer Entwickler im Unternehmen gebaut hat. Jedes Gerät darin hat eine Barcode-SKU und einen Gruppen-SKU-Schlüssel, und beide kommen auf ein QR-Etikett, das auf einem NIIMBOT-Thermodrucker gedruckt wird. Mein Vorgesetzter bat mich, den Etikettendruck zu lösen. Ich habe das mit der [RPOMS Print Engine](/work/rpoms-print-engine) umgesetzt, meinem eigenen unabhängigen Projekt, das die Bluetooth-Verbindung verwaltet, das Etikett rendert und mit dem Drucker kommuniziert.",
        "Blieb die andere Hälfte: Drucken in eine Anwendung einzubauen, die ich nicht geschrieben habe, mit möglichst kleinem Eingriff. Die Engine-Seite, eine Relay-Seite, die eine Anfrage an den offenen Print-Engine-Tab weitergibt und das tatsächliche Ergebnis des Druckers meldet, beschreibt [Eine andere Web-App über einen offenen Tab drucken lassen](/blog/cross-app-printing-broadcastchannel-web-locks). Dieser Artikel behandelt die aufrufende Seite: eine Service-Datei, zwei Button-Komponenten und einige Aufrufstellen, auf einem Branch des ITMS-Repositorys.",
        {
          "label": "Status",
          "text": "Der direkte Etikettendruck und der CSV-Export für ITMS wurden in main gemergt und in die Produktion auf Supabase deployt (Commit 0f67de6 am 2026-10-04).",
        },
      ],
    },
    {
      "heading": "Die Regel: ITMS baut einen Link und öffnet ihn, mehr nicht",
      "body": [
        "Die Service-Datei beginnt mit der Grenze in einem Kommentar: ITMS baut nur den Relay-Link und öffnet ihn; Bluetooth, Drucker, Etikett und Drucken gehören zur Print Engine. Diese eine Regel entschied alles Weitere. ITMS hat keinen Druckertreiber, keine Web-Bluetooth-Berechtigung, kein Etikettenlayout und keine Druckwarteschlange. Ändert sich das Etikettendesign, ändert sich ITMS nicht. Und ein Druckfehler kann keine Inventar-Ansichten kaputtmachen, denn das Schlimmste, was ITMS falsch machen kann, ist eine falsche URL zu öffnen.",
        "Die Adresse der Engine ist Konfiguration, mit einem Standardwert und entferntem abschließendem Schrägstrich, sodass derselbe Build auf eine Testinstanz zeigen kann:",
        {},
      ],
    },
    {
      "heading": "So prüfen, wie der Empfänger prüfen wird",
      "body": [
        "Die Print Engine bereinigt und prüft jeden Wert, den sie erhält. Würde ITMS anders prüfen, könnte ein Etikett in ITMS durchgehen und im Pop-up abgelehnt werden, und das ist der schlechteste Ort für einen Fehler. Deshalb übernimmt der Service die Regeln der Engine exakt: Steuerzeichen werden entfernt, Leerraum am Rand wird abgeschnitten, und jeder Wert ist auf dieselben 256 Zeichen begrenzt:",
        {
          "caption": "Aus dem ITMS-Druckservice auf dem Branch.",
        },
        "Jede Meldung nennt das fehlende Feld. \"Group SKU is missing\" sagt dem Nutzer, dass er das Gerät vervollständigen soll, während ein allgemeines \"cannot print\" ihn zu mir schicken würde.",
      ],
    },
    {
      "heading": "Die Daten ins Fragment legen und blockierte Pop-ups bemerken",
      "body": [
        "Die Relay-URL trägt beide SKUs im Hash, gebaut mit URLSearchParams, damit die Werte korrekt kodiert werden:",
        {},
        "Ein Fragment wird nie an einen Server gesendet, sodass die SKUs nicht in Server- oder Proxy-Logs landen, und die gecachte Relay-Seite kann offline laden. Beides wird auf der Engine-Seite erklärt.",
        "Das Relay öffnet sich als kleines Pop-up (`popup,width=440,height=360`), sodass der Bediener die Antwort des Druckers sieht, ohne ITMS zu verlassen. Pop-ups können blockiert werden, und ein blockiertes `window.open` gibt `null` zurück. Ohne diese Prüfung würde der Klick sichtbar nichts bewirken. Der Button prüft das und sagt es: \"Pop-up blocked: allow pop-ups for this site to print.\" Bei Erfolg sagt er nur \"Label sent to Print Engine.\", bewusst nicht \"Printed\". ITMS kann nicht wissen, ob das Etikett gedruckt wurde. Das Relay-Fenster, das den Auftrag bis zur eigenen Bestätigung des Druckers verfolgt, ist die Stelle, die das sagt.",
      ],
    },
    {
      "heading": "Nie drucken, was nicht gespeichert ist",
      "body": [
        "Auf der Detailseite eines Geräts und in der Geräte-Seitenleiste kann ein Nutzer Felder bearbeiten, die die SKUs vor dem Speichern ändern. Die bearbeiteten Werte zu drucken ergäbe ein Etikett für einen Datensatz, den es noch nicht gibt, und wenn er dann abbricht, ein Etikett für einen Datensatz, den es nie geben wird. Deshalb erhält der Druck-Button die gespeicherten SKUs und einen `blockedReason`, wenn die bearbeiteten davon abweichen:",
        {
          "caption": "Vereinfacht; der echte Vergleich normalisiert null zu einem leeren String.",
        },
        "Dafür brauchte es eine kleine Änderung im State-Hook der Seitenleiste: Er hielt den ursprünglichen Datensatz bereits, um ungespeicherte Änderungen zu erkennen, und gibt ihn jetzt zusätzlich als `savedDevice` zurück. State wiederzuverwenden, den der ursprüngliche Entwickler schon gebaut hatte, statt eine parallele Kopie anzulegen, hielt die Änderung bei einer Zeile.",
        "Das Formular für neue Geräte ist die Ausnahme und eine offene Frage. Dort wird die Gruppen-SKU jetzt zusammen mit der Barcode-SKU nach derselben gespeicherten Regel berechnet, sodass ein Etikett schon vor dem ersten Speichern gedruckt werden kann, wie es der alte Tabellen-Workflow erlaubte. Die laufende Nummer in dieser SKU ist eine Vorschau auf die nächste Nummer. Ob eine Vorschau von dem abweichen kann, was am Ende gespeichert wird, etwa wenn zwei Personen gleichzeitig Geräte derselben Marke annehmen, muss vor dem Merge mit dem Entwickler des Systems geklärt werden.",
      ],
    },
    {
      "heading": "Platzierung und ein Drucker-Button",
      "body": [
        "Druck-Buttons sitzen im Formular für neue Geräte, auf der Gerätedetailseite und in der Geräte-Seitenleiste. Die Seitenleiste wird auch außerhalb des Gerätebereichs verwendet, daher erscheint der Button dort nur auf Geräte-Routen. Der Kopfbereich der Geräte erhält einen Printer-Button, der die Druckerseite der Print Engine öffnet, denn den Drucker zu verbinden ist ein einmaliger Schritt pro Sitzung und sollte einen Klick von der Stelle entfernt sein, an der die Etiketten gebraucht werden.",
        "Die Druckfunktion besteht aus vier fokussierten Commits, getrennt von nicht zusammenhängenden Fixes auf demselben Branch. Lehnt der Entwickler einen Teil davon ab, lässt sich dieser Teil entfernen, ohne den Rest anzufassen. Wenn die Anwendung jemand anderem gehört, zählt das genauso viel wie der Code. Das darunterliegende Druckerprotokoll beschreibt [Etiketten aus dem Browser über Web Bluetooth drucken](/blog/printing-labels-from-the-browser-over-web-bluetooth).",
      ],
    },
  ],
};
