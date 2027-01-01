// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Eine ausfallsichere Schreibsperre in Produktion: nur benannte Module schreiben",
  "description": "Wie RPOMS fertige Module bis zur Freigabe in Produktion am Schreiben hindert: eine Middleware-Sperre, in Produktion standardmäßig aktiv, und eine Allowlist mit Abgleich nach Pfadsegment.",
  "tags": [
    "Next.js",
    "Middleware",
    "Feature Flags",
    "Read-only-Modus",
    "Sicherheit",
    "Vercel",
  ],
  "seoTitle": "Eine ausfallsichere Schreibsperre in Next.js für Produktion",
  "sections": [
    {
      "heading": "Fertig ist nicht dasselbe wie freigegeben",
      "body": [
        "RPOMS, das Betriebsmanagementsystem, das ich für eine Linie zur Aufbereitung von Routern gebaut habe, hat mehr Module, als das Programm bisher freigegeben hat. Das Dashboard und der Daily Production Report sind in Produktion live: Zahlen werden tatsächlich erfasst und Bestand wird tatsächlich abgebucht. Die Module für Seriennummernregister, Verpackung, Lieferung, Personal und Lagerbestand sind fertig, aber das Programm arbeitet noch an der Freigabe, also dürfen sie in Produktion nicht schreiben.",
        "Sie auf einem Branch zu halten hätte bedeutet, zwei Versionen des Systems zu pflegen. Stattdessen läuft überall derselbe Build, und eine Schreibsperre auf Deployment-Ebene entscheidet, welche Module Daten ändern dürfen. Das richtet sich an alle, die in einer Next.js-App einen ganz oder teilweise schreibgeschützten Modus brauchen, der sich nicht versehentlich einschalten lässt.",
      ],
    },
    {
      "heading": "Der Standard hängt davon ab, wo der Code läuft",
      "body": [
        "Die Sperre wird über eine einzige Variable gesteuert, `DEMO_MODE`, die überall, wo sie gesetzt ist, in beide Richtungen gilt: `0` entsperrt, alles andere sperrt. Interessant ist, was passiert, wenn sie gar nicht gesetzt ist:",
        {
          "caption": "Aus dem Quellcode von RPOMS.",
        },
        "Produktion sperrt sich selbst, denn eine vergessene Variable muss das System dort harmlos lassen, statt es stillschweigend live zu schalten. Preview- und lokale Deployments sperren standardmäßig nicht, denn dort wird gearbeitet, und eine Sperre, die man erst abschalten muss, bevor man irgendetwas testen kann, ist eine Sperre, die man sich angewöhnt, überall abzuschalten.",
      ],
    },
    {
      "heading": "Eine Allowlist mit Abgleich nach ganzem Pfadsegment",
      "body": [
        "Die Sperre nennt, was live ist, nicht was gesperrt ist. Ein später hinzugefügtes Modul bleibt gesperrt, bis jemand es in die Liste aufnimmt, statt live zu gehen, weil niemand daran gedacht hat, es zu blockieren.",
        {
          "caption": "Gekürzt aus dem Quellcode von RPOMS; die echte Liste hat zu jedem Eintrag einen Kommentar.",
        },
        "Der Abgleich nach Segmenten ist wichtig. Ein einfaches `startsWith(\"/api/report\")` würde auch einen anderen Endpoint entsperren, der nur mit denselben Buchstaben beginnt. Anmelden und Abmelden stehen auf der Liste, weil sie ein Cookie ändern, keine Produktionsdaten, und ohne sie könnte überhaupt nichts angezeigt werden. Das Ecommerce-Modul steht darauf, weil seine Anfragen und Umbuchungen echte Arbeit für ein echtes Team sind; seine Sicherheit kommt von Rollenprüfungen auf jeder Route und einer Transaktion um jede Umbuchung, nicht von dieser Liste.",
      ],
    },
    {
      "heading": "Ein einziger Engpass in der Middleware",
      "body": [
        "Jeder Request läuft durch eine Middleware, also wird die Sperre dort angewendet, nach dem Schutz der Datenbankumgebung:",
        {},
        "Die Antwort ist absichtlich eine 200 mit `ok: false`. Die Oberflächen wissen bereits, wie sie eine Ablehnung in dieser Form anzeigen, sodass ein blockiertes Speichern eine Meldung statt eines Fehlerzustands zeigt. Die Meldung ist als laufende Arbeit formuliert (\"dieses Modul befindet sich noch in Entwicklung und wird mit dem nächsten Release verfügbar sein\"), weil es genau das ist, und nicht so, als würde etwas vorenthalten.",
        "Gesperrte Seiten gehen einen Schritt weiter. Auf einem gesperrten Deployment liefert die Seite eines gesperrten Moduls einen Bildschirm \"in Entwicklung\", bevor sie irgendetwas liest, sodass die Zahlen des Moduls nie abgerufen werden und weder auf der Seite noch im Quelltext dahinter erscheinen können. Eine Sperre nur für Schreibzugriffe würde es immer noch erlauben, Daten zu lesen, die das Programm für dieses Publikum nicht freigegeben hat.",
      ],
    },
    {
      "heading": "Was die Sperre nicht ist",
      "body": [
        "Sie ist Defense in Depth, nicht die Zugriffskontrolle. Rollenprüfungen laufen weiterhin darunter in jeder Seite und Route, und die Sperre weiß bewusst nichts über Rollen. Außerdem blockiert sie nur Schreibzugriffe. Sie schützt keine Lesezugriffe, und sie so zu behandeln, als täte sie es, wäre ein Fehler: Eine spätere Prüfung der gebauten App fand mehrere API-Lesezugriffe ganz ohne Session-Prüfung, die die Sperre nie abgedeckt hatte. Diese wurden mit Session-Prüfungen geschlossen, und ein Test ruft jetzt jede API-Route ohne Session auf und erwartet eine Ablehnung.",
        {
          "head": [
            "Kontrolle",
            "Entscheidet",
            "Wo",
          ],
          "rows": [
            [
              "Umgebungsschutz",
              "ob dieses Deployment diese Datenbank öffnen darf",
              "vor der ersten Verbindung und in der Middleware",
            ],
            [
              "Schreibsperre",
              "ob dieses Modul auf diesem Deployment schreiben darf",
              "Middleware",
            ],
            [
              "Rollenprüfungen",
              "ob diese Person das tun darf",
              "jede Seite und Route",
            ],
          ],
        },
        "Ein Modul live zu schalten ist eine Zeile in der Allowlist und ein erneutes Deployment, oder `DEMO_MODE=0` für das gesamte Deployment. Sonst ändert sich nichts: Derselbe Code läuft dann real. Das System und der aktuelle Status seiner Module stehen in der [RPOMS-Fallstudie](/work/rpoms), und der Umgebungsschutz, der vor der Sperre läuft, ist in [Wie man Vercel-Preview-Deployments von der Produktionsdatenbank fernhält](/blog/stop-vercel-preview-deployments-using-production-database) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
