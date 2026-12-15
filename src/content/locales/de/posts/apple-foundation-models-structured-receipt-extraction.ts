// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Strukturierte Belegerfassung mit Apples Foundation Models und @Generable: ein Code-Rundgang",
  "description": "Wie der iOS-Code von DriveKeep Apples Foundation Models auf dem Gerät nach typisierten Belegfeldern fragt und sie mit Vision-OCR verbindet. Ein Rundgang durch nicht verifizierten Code.",
  "tags": [
    "Foundation Models",
    "Apple Intelligence",
    "Swift",
    "KI auf dem Gerät",
    "Strukturierte Ausgabe",
    "iOS 27",
    "OCR",
  ],
  "seoTitle": "Apple Foundation Models und @Generable für Belegdaten",
  "sections": [
    {
      "heading": "Bitte zuerst lesen: was dieser Artikel ist und was nicht",
      "body": [
        {
          "label": "Nicht verifizierter Code",
          "text": "Dies ist ein Rundgang durch Quellcode der iOS-App von DriveKeep. Diese App wurde für das Audit des Projekts weder gebaut noch ausgeführt (der Audit-Rechner läuft unter Windows, und das Projekt hat kein XCTest-Target), nichts hier ist also ein gemessenes Ergebnis. Ich behaupte nichts darüber, wie genau das Modell Belege liest, wie schnell es ist oder dass jeder API-Aufruf mit dem aktuellen SDK kompiliert. Betrachten Sie es als Entwurf, aus dem man lernen kann, nicht als Benchmark.",
        },
        "[DriveKeep](/work/drivekeep) ist mein Fahrtenbuch für ein Auto und ein Motorrad. Ein Tankvorgang beginnt mit einem Foto des Tankbelegs und einem des Kilometerzählers, und unter iOS werden beide auf dem Telefon gelesen. Belege sind kleine Finanzdokumente, sie ohne Netzwerkaufruf zu lesen ist also schon für sich eine Funktion. Apples Vision-Framework liefert den Text; ab iOS 27 fragt der Code zusätzlich Apples Foundation Models auf dem Gerät direkt nach den Feldern, als typisierte Werte statt als Text, der erst geparst werden muss. Dieser Artikel richtet sich an iOS-Entwickler, die das Foundation-Models-Framework für strukturierte Extraktion aus Bildern in Betracht ziehen.",
      ],
    },
    {
      "heading": "Die Ausgabe als Swift-Typ deklarieren",
      "body": [
        "Das Foundation-Models-Framework kann statt freien Textes eine Instanz eines mit `@Generable` markierten Swift-Typs erzeugen. DriveKeep deklariert zwei, einen pro Foto, mit lauter optionalen Feldern:",
        {
          "caption": "Aus ios/DriveKeep/Services/FoundationVisionService.swift.",
        },
        "Optionale Felder sind die wichtige Designentscheidung. Ein Beleg, auf dem kein Literpreis steht, sollte dafür `nil` liefern, keine Zahl, die das Modell erfunden hat, um ein Pflichtfeld zu füllen. Das Schema gibt dem Modell eine legitime Möglichkeit zu sagen: \"nicht vorhanden\".",
      ],
    },
    {
      "heading": "Ein Prompt, der Rechnen und Raten verbietet",
      "body": [
        "Der Request übergibt Foto und Anweisungsblock zusammen. Der Code baut den Prompt mit dem Bild als Anhang und ruft dann `respond(to:generating:)` mit dem Ergebnistyp auf:",
        {
          "caption": "Gekürzt aus extractReceiptWithFoundationModel; die ausgelassenen Zeilen beschreiben jedes Feld mit malaysischen Beispielen (PETRONAS, PRIMAX 95, \"JUMLAH\").",
        },
        "Regel 1 ist die interessante. Ein Sprachmodell, das nach Litern, Preis und Gesamtbetrag gefragt wird, berechnet bereitwillig einen fehlenden Wert aus den beiden anderen, und das Ergebnis sieht genauso aus wie ein vom Papier gelesener Wert. Liter × Preis gegen den Gesamtbetrag zu prüfen ist eine der besten Methoden, einen Lesefehler zu erkennen, und diese Prüfung ist wertlos, wenn das Modell die Zahlen bereits passend gemacht hat. (Die iOS-Ergebnistypen haben Felder für eine solche Prüfung, aber in diesem Code werden sie immer auf false gesetzt; der Parser der Web-App ist derjenige, der die drei Werte gegeneinander prüft.) Die Regeln 3 und 4 erfüllen dieselbe Aufgabe für fehlende Felder und für die vielen anderen Zahlen auf einem Beleg.",
        "Der Prompt für den Kilometerzähler ist eine Liste dessen, was zu ignorieren ist (Uhr, Tachometer, Drehzahlmesser, Tageskilometerzähler, Tankanzeige, Temperatur, Warnleuchten), plus die Anweisung, die Ziffern genau so zu lesen, wie sie angezeigt werden, nicht zu raten und keine Zahlen aus verschiedenen Bereichen des Armaturenbretts zu kombinieren.",
      ],
    },
    {
      "heading": "Absicherung: Kompilierzeit, OS-Version und Gerät",
      "body": [
        "Foundation Models ist nicht überall verfügbar, und der Code prüft auf drei Ebenen. `#if canImport(FoundationModels)` hält das Projekt mit einem SDK ohne das Framework kompilierbar (die Datei importiert außerdem bedingt ein UIKit-Overlay-Modul für den Bildanhang). `@available(iOS 27.0, *)` und `if #available` halten es von älteren Systemen fern, während die App selbst iOS 17 als Ziel hat. Und zur Laufzeit entscheidet `SystemLanguageModel.default.isAvailable`, ob genau dieses Gerät das Modell überhaupt ausführen kann; wenn nicht, wird der Grund aus `availability` protokolliert und der Code gibt `nil` zurück, sodass der Aufrufer auf Vision allein zurückfällt.",
        "Dieser Fallback ist der Kern der Architektur. Vision-OCR ist der Basispfad auf jedem unterstützten Gerät. Das Modell ist ein zusätzliches Signal, wo verfügbar, nie eine Voraussetzung.",
      ],
    },
    {
      "heading": "Modell und Vision verbinden",
      "body": [
        "Bei Belegen fragt der Validierungsservice das Modell nach seinem Ergebnis, führt Vision-OCR auf demselben Foto aus und führt beides Feld für Feld zusammen: Jedes Feld übernimmt den Wert des Modells, wenn es einen gibt, sonst den des Vision-Parsers, sodass ein Teilergebnis aus jeder Quelle erhalten bleibt. Die Ausgabe des Modells dient auch als Beleg bei der Fotoprüfung: Ein Bild, das wie ein Armaturenbrett, wie Essen oder wie eine Person aussieht, wird nur dann als \"kein Beleg\" abgelehnt, wenn das Modell auch keine Liter und keinen Gesamtbetrag gefunden hat.",
        "Beim Kilometerzähler ist das Modell eine Stimme unter mehreren. Der Code schneidet den mittleren Bereich des Kombiinstruments aus dem Foto aus (und einen breiteren Ausschnitt, falls der erste nichts liefert), fragt das Modell nach einem Wert und fügt ihn zusammen mit den Kandidaten aus Vision-OCR einem Konsens hinzu. Ein Wert, mit dem das Modell übereinstimmt, erhält mehr Gewicht, zwei Stimmen statt einer; Kandidaten, die eine Sieben-Segment-Prüfung bestätigt, werden aufgewertet; und der Gewinner muss Plausibilitätsprüfungen gegen den vorherigen Stand und eine Mindestpunktzahl bestehen, sonst wird er zur Prüfung zurückgegeben. Was auch immer gewinnt, füllt nur das bearbeitbare Prüfformular.",
      ],
    },
    {
      "heading": "Zwei Dinge, die ich ändern würde",
      "body": [
        "Erstens der Fallback für die Konfidenz. Liefert das Modell keine Konfidenz, setzt der Code 0.95 für Belege und 0.90 für Kilometerzähler ein. Das ist ein Standardwert, der sich wie Daten liest, genau das, was der Rest des Projekts zu beseitigen versucht hat (siehe [Standardwerte sind Behauptungen](/blog/removing-default-values-that-look-like-data)). Eine fehlende Konfidenz sollte fehlend bleiben oder als niedrig behandelt werden.",
        "Zweitens ist die Konfidenz, die ein Modell über sich selbst ausgibt, keine kalibrierte Wahrscheinlichkeit. Als Entscheidungshilfe in einem Konsens ist sie nützlich, nicht als Zahl, die man dem Nutzer zeigt. Dieselbe Vorsicht, ob ein Modell entscheiden oder nur beobachten darf, zieht sich durch [Ein Vision-Modell, das nur beobachtet](/blog/a-vision-model-that-only-observes).",
        "Die verifizierten Teile von DriveKeep sind im Web: die serverseitige OCR-Pipeline mit Tesseract.js, beschrieben in [Ein Foto des Kilometerzählers lesen](/blog/odometer-ocr-tesseract-sharp-preprocessing-plausibility), und die Berechnungs-Engine. Die Web-App ist auf Vercel live und ohne Anmeldung nutzbar; die iOS-App ist nicht veröffentlicht.",
      ],
    },
  ],
};
