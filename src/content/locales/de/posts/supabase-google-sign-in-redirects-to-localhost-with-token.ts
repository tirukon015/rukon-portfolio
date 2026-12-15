// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum die Google-Anmeldung über Supabase mit Token in der URL auf localhost landete",
  "description": "Google-Anmeldung auf eigener Domain schickte Nutzer mit Access-Token in der Adresszeile zu localhost:3000. Zwei Ursachen, Site-URL-Fallback und Implicit Flow, und die Fixes.",
  "tags": [
    "Supabase Auth",
    "OAuth",
    "PKCE",
    "Google-Anmeldung",
    "Next.js",
    "Sicherheit",
  ],
  "seoTitle": "Supabase-OAuth leitet zu localhost weiter: die Lösung",
  "sections": [
    {
      "heading": "Das Symptom",
      "body": [
        "Nachdem ich \"Continue with Google\" zu [ResearchForge](/work/researchforge) hinzugefügt hatte, endete eine Produktionsanmeldung auf der eigenen Domain bei `http://localhost:3000/?access_token=...`. Wenn Sie Supabase Auth mit einer eigenen Domain oder Preview-Deployments nutzen und dasselbe sehen: Es gibt zwei unabhängige Ursachen, und nur eine davon liegt in Ihrem Code. So wurde jede diagnostiziert und behoben, für ein Next.js-Frontend, das `@supabase/supabase-js` im Browser verwendet.",
        "Der erste Impuls war, nach einem fest eincodierten localhost zu suchen. Es gab keinen: Die Weiterleitung wurde bereits aus `window.location.origin` gebaut, und das war korrekt. Der Fehler lag eine Ebene höher.",
      ],
    },
    {
      "heading": "Ursache eins: Supabase setzt auf dem Rückweg die Site URL ein",
      "body": [
        "Supabase Auth akzeptiert beim Start des Flows jedes `redirectTo`. Ich habe das empirisch überprüft: Selbst eine offensichtlich ungültige Weiterleitung lieferte noch eine 302 zu Google. Die Weiterleitung wird erst auf dem Rückweg validiert, und steht sie nicht in der Allow-List für Weiterleitungen des Projekts, setzt Supabase stillschweigend die Site URL des Projekts ein.",
        "Die Site URL des Projekts war noch `http://localhost:3000`, und der Produktions-Callback stand nicht in der Allow-List. Das erklärt beide Hälften des Symptoms genau: Die Landung auf `/` statt auf `/auth/callback` ist die Ersetzung, und `localhost:3000` ist die Site URL. Dieselbe Fehlkonfiguration macht Links zur E-Mail-Bestätigung und zum Zurücksetzen des Passworts kaputt, die zuvor auf dieselbe Weise gescheitert waren.",
        "Ein fehlender Allow-List-Eintrag sieht also nicht wie ein Berechtigungsfehler aus. Er sieht wie eine localhost-URL aus. Die Lösung liegt im Supabase-Dashboard, nicht im Code: die Site URL auf den Produktions-Origin setzen und die exakten Callback- und Reset-URLs für Produktion und lokale Entwicklung in die Allow-List aufnehmen. Achten Sie auf den abschließenden Schrägstrich, denn der Abgleich mit der Allow-List ist exakt, und eine als `https://example.com//auth/callback` oder mit einem überzähligen Schrägstrich gebaute Weiterleitung passt stillschweigend nicht.",
        {
          "caption": "Aus app/src/lib/supabase.ts. Weiterleitungen werden aus dem laufenden Origin abgeleitet, mit einer optionalen Überschreibung für ein Deployment hinter einem Proxy.",
        },
      ],
    },
    {
      "heading": "Ursache zwei: Der Implicit Flow schreibt Tokens in die URL",
      "body": [
        "Das `access_token` in der Adresszeile war der zweite, separate Fehler. `flowType` war nie gesetzt worden, und das reine `@supabase/supabase-js` verwendet standardmäßig den Implicit Flow, der die Session zurückgibt, indem er Access-Token und Refresh-Token in die URL der Zielseite der Weiterleitung schreibt. Tokens in einer URL landen im Browserverlauf, können über einen `Referer`-Header an jedes Drittanbieter-Asset gelangen, das die Landingpage lädt, und sind für jeden sichtbar, der auf den Bildschirm schaut. (`@supabase/ssr` verwendet standardmäßig PKCE; `supabase-js` nicht, sich auf den Standard zu verlassen war also ohnehin wackelig.)",
        "Der Client wird jetzt mit `flowType: \"pkce\"` erzeugt. Der Provider gibt stattdessen einen einmalig verwendbaren `?code=` zurück, der ohne den im eigenen Speicher dieses Browsers gehaltenen Verifier wertlos ist. Nichts Geheimes steht je in einer URL.",
      ],
    },
    {
      "heading": "Die Callback-Seite wartet, statt den Code einzutauschen",
      "body": [
        "Die naheliegende Callback-Implementierung ruft `exchangeCodeForSession(code)` auf. In dieser Konfiguration ist das ein Fehler. Mit `detectSessionInUrl: true` erkennt der Client den Code bei der Initialisierung und löst ihn ein, bevor die Callback-Komponente gemountet ist, und ein Einmalcode kann nicht zweimal eingelöst werden. Der ausdrückliche Aufruf würde scheitern, und die Seite würde bei einer erfolgreichen Anmeldung einen Fehlschlag melden.",
        "Deshalb wartet `/auth/callback` über `onAuthStateChange` darauf, dass die Session erscheint, mit einem Timeout von 20 Sekunden, und leitet dann weiter. Dieser Ansatz ist außerdem unabhängig vom Flow, was wichtig ist, weil ein Bestätigungslink, der vor der Umstellung auf PKCE ausgestellt wurde, weiterhin funktionieren musste. Die Bestätigung der Registrierung wurde so geändert, dass sie zum selben Callback zurückkehrt statt zum Dashboard, sodass Bestätigung und Google-Anmeldung sich eine URL in der Allow-List teilen.",
      ],
    },
    {
      "heading": "Verhindern, dass der Rückweg zum Open Redirect wird",
      "body": [
        "Wohin der Nutzer vor der Anmeldung wollte, wird in `sessionStorage` gespeichert, nicht in `redirectTo`, sodass nur eine einfache URL in die Allow-List muss und das Ziel nicht über einen Query-String manipuliert werden kann. Schreiben und Lesen laufen beide durch eine einzige Prüfung:",
        {
          "caption": "Aus app/src/lib/supabase.ts (Kommentare ergänzt).",
        },
        "OAuth-Fehler kommen als URL-Parameter statt als Exceptions an, im Query-String oder im Hash, also werden beide geprüft und in Sätze übersetzt, die ein Mensch lesen kann. Der Aufbau der Weiterleitung und die Open-Redirect-Prüfung wurden als reine Funktionen ausgelagert, und 16 Vitest-Tests decken den Aufbau von Produktions- und lokalen Weiterleitungen ab, den Fall des abschließenden Schrägstrichs und die Ablehnung der Umgehungen über protokollrelative URLs und Backslashes.",
      ],
    },
    {
      "heading": "Checkliste",
      "body": [
        {
          "items": [
            "Die Site URL ist der Produktions-Origin, nicht localhost.",
            "Jede Callback- und Reset-URL, für Produktion und lokal, steht in der Allow-List für Weiterleitungen, genau so, wie der Code sie baut.",
            "`flowType: \"pkce\"` ist im Browser-Client ausdrücklich gesetzt.",
            "Der Callback löst keinen Code ein, den der Client bereits eingelöst hat.",
            "Rücksprungziele sind Pfade derselben Site, geprüft beim Schreiben und beim Lesen.",
          ],
        },
        "Das Routing über denselben Origin ließ den Rest des Deployments auf jeder Domain funktionieren, wie in [FastAPI und Next.js als zwei Dienste hinter einem Vercel-Origin betreiben](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin) beschrieben. Die Kontoseite des Systems behandelt die [ResearchForge-Fallstudie](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge-Fallstudie",
    },
  ],
};
