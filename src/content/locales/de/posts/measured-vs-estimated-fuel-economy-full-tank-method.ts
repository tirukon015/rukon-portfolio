// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Gemessen oder geschätzt: Verbrauch nur aus vollen Tankfüllungen berechnen",
  "description": "Wer eine Teilbetankung durch die gefahrene Strecke teilt, erhält einen sinnlosen Verbrauchswert. Wie DriveKeep km/L nur aus vollen Tankfüllungen misst und Schätzungen kennzeichnet.",
  "tags": [
    "Kraftstoffverbrauch",
    "TypeScript",
    "Next.js",
    "Berechnungs-Engine",
    "Datenqualität",
    "Fahrzeugbuch",
  ],
  "seoTitle": "Verbrauch aus vollen Tankfüllungen: gemessen vs. geschätzt",
  "sections": [
    {
      "heading": "Warum der Verbrauchswert eines Tankbuchs springt",
      "body": [
        "[DriveKeep](/work/drivekeep) ist ein Buch für den Betrieb eines Autos und eines Motorrads, das ich für mich selbst gebaut habe: Kraftstoff, Kilometerstand, Wartung und sonstige Kosten. Es begann als Tabelle mit Tankfüllungen und Reparaturen, und die Verbrauchsspalte dieser Tabelle war die am wenigsten vertrauenswürdige Zahl darin. In manchen Monaten stand dort 9 km/L, in anderen 25, für dasselbe Auto bei gleicher Fahrweise.",
        "Die Ursache kennt jeder, der seinen Verbrauch schon einmal von Hand erfasst hat. Wenn Sie die Strecke seit der letzten Tankfüllung durch die gerade gekauften Liter teilen, ist das Ergebnis nur dann aussagekräftig, wenn bei beiden Tankvorgängen bis zum Rand getankt wurde. Eine Teilbetankung von 10 Litern nach 300 km ergibt 30 km/L; ein Volltanken nach mehreren Teilbetankungen ergibt einen viel zu niedrigen Wert. Dieser Artikel richtet sich an alle, die ein Tankbuch bauen oder eine Berechnung, bei der manche Eingaben Messungen sind und andere nicht: wie DriveKeep entscheidet, wann der Verbrauch tatsächlich gemessen wurde, wie es schätzt, was es nicht messen kann, und wie der Bildschirm beides unterscheidet.",
      ],
    },
    {
      "heading": "Die Volltank-Regel im Code",
      "body": [
        "Jeder Tankvorgang erfasst, ob der Tank voll getankt wurde und ob davor ein Tankvorgang ausgelassen wurde (ein vergessenes Volltanken unterbricht die Kette genauso sicher wie eine Teilbetankung). Der Verbrauch eines Tankvorgangs wird nur berechnet, wenn voll getankt und nichts ausgelassen wurde; andernfalls ist er `null`, nicht null und keine Schätzung.",
        {
          "caption": "Aus der Web-Berechnungs-Engine von DriveKeep, src/lib/calculations.ts.",
        },
        "Für die Strecke selbst gilt dieselbe Disziplin. `calculateDistance` gibt `null` zurück, wenn es keinen vorherigen Stand gibt oder der neue Kilometerstand nicht höher ist als der vorherige; eine negative Zahl gibt es nie zurück. Beim Speichern lehnt die Web-API einen Kilometerstand, der niedriger ist als beim letzten Tankvorgang, mit 400 ab, sofern nicht ausdrücklich eine Option zum Zurücksetzen des Kilometerzählers gesendet wird, und markiert einen wahrscheinlich doppelten Tankvorgang mit 409: derselbe Kilometerstand oder derselbe Tag mit nahezu denselben Litern und Kosten.",
        "Der Durchschnitt des Fahrzeugs ist die Gesamtstrecke geteilt durch die Gesamtliter über bis zu zehn der letzten berücksichtigten Tankvorgänge, was lange Fahrten richtig gewichtet, statt Verhältnisse zu mitteln. Wird kein Tankvorgang berücksichtigt, ist der Durchschnitt `null`.",
      ],
    },
    {
      "heading": "Schätzen, was nicht gemessen wurde",
      "body": [
        "Zwei Werte auf dem Dashboard kann ein Buch niemals messen: wie viel Kraftstoff gerade im Tank ist und wie weit er reicht. DriveKeep schätzt sie, indem es einen Kraftstoffbestand durch die Tankhistorie fortschreibt, beginnend mit dem ältesten Eintrag:",
        {
          "steps": [
            "Erster Tankvorgang: ein voller Tank oder die getankten Liter",
            "Jeder spätere Tankvorgang: vorherige Schätzung − Strecke ÷ Durchschnittsverbrauch",
            "Die gekauften Liter addieren (oder beim Volltanken auf voll setzen)",
            "Zwischen 0 und der Tankkapazität begrenzen",
            "Die Strecke seit dem letzten Tankvorgang abziehen",
            "Reichweite = verbleibender Kraftstoff × Durchschnittsverbrauch",
          ],
          "caption": "Der Kraftstoffbestand in calculateFuelBalance und calculateVehicleStats.",
        },
        "Aus dem verbleibenden Kraftstoff leitet das Dashboard einen Tankfüllstand in Prozent, eine geschätzte Reichweite und einen Ziel-Kilometerstand für den nächsten Tankvorgang ab, mit \"Fuel Low\" bei 15% oder weniger und \"Reserve reached\" bei 30% oder weniger. Jeder dieser Werte hängt vom Durchschnittsverbrauch ab, und deshalb ist es so wichtig, dass der Durchschnitt nie erfunden wird. Gibt es keinen gemessenen Durchschnitt, sind Reichweite und Tankziel `null`, und die Karte bittet stattdessen um einen Tankvorgang. Warum es diese Regel gibt und was die Engine vorher stattdessen tat, ist Thema des Begleitartikels über Standardwerte, die wie Daten aussehen.",
      ],
    },
    {
      "heading": "ACTUAL und ESTIMATED auf dem Bildschirm",
      "body": [
        "Die Web-App versieht jeden Wert mit einem Badge: ACTUAL für den zwischen vollen Tankfüllungen gemessenen Verbrauch, ESTIMATED für verbleibenden Kraftstoff und Reichweite. Die Tankhistorie zeigt ein ACTUAL-Badge für Kilometer pro Liter nur bei Tankvorgängen, für die ein Verbrauch berechnet wurde. Eine Teilbetankung hat schlicht keinen Verbrauchswert.",
        "Diese Kennzeichnung ist das eigentliche Produkt, mehr als jedes Diagramm. Eine Zahl, der der Besitzer vertrauen kann, und eine Zahl, die eine vernünftige Schätzung ist, sehen in einer Tabelle identisch aus. Sobald sie gekennzeichnet sind, wird eine überraschende Reichweitenschätzung als Schätzung verstanden, und ein gemessener Verbrauchswert lässt sich von Monat zu Monat vergleichen.",
      ],
    },
    {
      "heading": "Wo die Regel noch zu locker ist",
      "body": [
        "Genau gelesen ist die Regel pro Tankvorgang schwächer als die Volltankmethode aus dem Lehrbuch. Die Lehrbuchmethode misst von einem Volltanken zum nächsten Volltanken und addiert dabei die Liter aller Teilbetankungen dazwischen. Die Regel von DriveKeep prüft, dass der aktuelle Tankvorgang voll ist und keiner ausgelassen wurde, teilt aber nur durch die Liter des aktuellen Tankvorgangs und misst die Strecke nur ab dem vorherigen Tankvorgang, egal welcher Art er war. Ein Volltanken nach einer Teilbetankung erhält daher einen Verbrauchswert, der über die falsche Spanne berechnet ist.",
        "Eine verwandte Lücke gibt es beim Kraftstoffbestand. Hat ein Fahrzeug einen Tankvorgang, aber noch keinen gemessenen Durchschnitt, wird der Verbrauch als null berechnet, sodass der geschätzte Füllstand nach dem ersten Volltanken bei vollem Tank bleibt, egal wie weit das Fahrzeug seitdem gefahren ist. Die Reichweite ist in diesem Zustand trotzdem `null`, weil sie den Durchschnitt braucht, aber der Tankfüllstand in Prozent wird angezeigt. Beide Korrekturen sind klein: Liter seit dem letzten Volltanken aufsummieren und keinen Füllstand liefern, solange kein Durchschnitt existiert.",
        "Der erste Tankvorgang wird ab dem anfänglichen Kilometerstand des Fahrzeugs gemessen, was nur stimmt, wenn der Tank voll war, als der Kilometerstand erfasst wurde.",
      ],
    },
    {
      "heading": "Verifizierung und Status",
      "body": [
        "Das Testskript der Web-Engine besteht auf dem neuesten Commit 21 von 21: 12 Szenarien, darunter Verbrauch im Kraftstoffbestand, die Formel für die Tankkapazität, die Reichweite in Abhängigkeit vom Kilometerstand und die Trennung zwischen Auto und Motorrad, plus 9 Regressionsprüfungen. Die Web-App ist live auf Vercel, deployt vom main-Branch, noch ohne Anmeldung. Die iOS-App hat ihre eigene Berechnungs-Engine, die laut Dokumentation dieselben Regeln anwendet; sie wurde für das Audit des Projekts weder gebaut noch ausgeführt (der Audit-Rechner läuft unter Windows) und hat keine automatisierten Tests.",
        "Wie der Kilometerstand überhaupt ins Buch gelangt, nämlich aus einem Foto des Kombiinstruments, behandelt ein eigener Artikel über Kilometerstand-OCR. Dieselbe Idee, dass ein fehlender Wert nicht stillschweigend zu einer Zahl werden darf, taucht im Fertigungskontext in [Leer ist nicht null](/blog/blank-is-not-zero-production-report-inputs) auf.",
      ],
    },
  ],
};
