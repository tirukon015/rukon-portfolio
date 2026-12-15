// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Supabase-Session in proxy.ts von Next.js 16 auffrischen, ohne dort zu autorisieren",
  "description": "Next.js 16 hat Middleware in Proxy umbenannt. proxy.ts frischt nur das Supabase-Session-Cookie für Admin-Routen auf; jede Seite und API-Route prüft die Autorisierung selbst.",
  "tags": [
    "Next.js 16",
    "proxy.ts",
    "Supabase Auth",
    "Cookies",
    "Autorisierung",
    "TypeScript",
  ],
  "seoTitle": "Next.js 16 proxy.ts mit Supabase Auth",
  "sections": [
    {
      "heading": "Das Problem: ein Session-Cookie, das Server Components nicht aktualisieren können",
      "body": [
        "[rukon-link](/work/rukon-link), meine QR-Linkseite, hat einen privaten Admin-Bereich für ihre Analytics und den Posteingang für Kontaktanfragen, mit Anmeldung über Supabase Auth. Supabase rotiert Refresh-Tokens, und die neuen Tokens müssen in die Cookies des Browsers zurückgeschrieben werden. Eine Server Component kann Cookies lesen, aber nicht setzen. Etwas, das vor dem Rendern der Seite läuft, muss diesen Schreibvorgang übernehmen, und in Next.js 16 ist das der Proxy. Dieser Artikel richtet sich an alle, die eine Supabase-Cookie-Auffrischung auf Next.js 16 umstellen, und an alle, die versucht sind, ihre Autorisierung in dieselbe Datei zu packen.",
      ],
    },
    {
      "heading": "Middleware heißt jetzt Proxy",
      "body": [
        "Laut der Next.js-16-Dokumentation, die mit dem Projekt ausgeliefert wird: Middleware heißt jetzt Proxy, bei gleicher Funktionalität. Die Datei ist `proxy.ts` im Projektstamm (oder in `src`), und die exportierte Funktion heißt `proxy` oder ist der Default-Export. Der Dateiname `middleware` und der gleichnamige Named Export sind veraltet. Einen Unterschied sollten Sie vor der Migration kennen: Die Proxy-Runtime ist Node.js und nicht konfigurierbar, und der Upgrade-Guide empfiehlt, weiter `middleware` zu verwenden, wenn Sie die Edge-Runtime brauchen.",
        "Dieselbe Dokumentation ist eindeutig, wofür Proxy gedacht ist. Er eignet sich für optimistische Prüfungen wie berechtigungsbasierte Weiterleitungen, sollte aber nicht als vollständige Lösung für Session-Management oder Autorisierung verwendet werden. Der folgende Entwurf nimmt das wörtlich.",
      ],
    },
    {
      "heading": "Der Proxy: auffrischen, als privat markieren, sonst nichts",
      "body": [
        {
          "caption": "proxy.ts aus dem rukon-link-Repository.",
        },
        "Drei Details tragen die Last. Der Matcher beschränkt ihn auf die Admin-Seiten und die Admin-API, sodass die öffentliche Seite und ihr Analytics-Beacon nie für einen Aufruf des Auth-Dienstes bezahlen. Der Aufruf von `getUser()` löst die Auffrischung aus: Er verifiziert das Token bei Supabase, und wenn neue Tokens ausgestellt wurden, läuft `setAll`.",
        "Und `setAll` schreibt die neuen Cookies bewusst zweimal. Sie auf `request.cookies` zu setzen und `NextResponse.next({ request })` neu aufzubauen bedeutet, dass die Seite, die in diesem selben Request gerendert wird, die frischen Tokens sieht. Sie auf der Response zu setzen schickt sie an den Browser zurück. Nur Letzteres zu tun würde die Server Components dieses Requests das alte, möglicherweise abgelaufene Token lesen lassen.",
        "Die beiden Header gelten für jede Admin-Response: nie in einem gemeinsam genutzten Cache speichern und nie indexieren.",
      ],
    },
    {
      "heading": "Der serverseitige Client für Seiten und Actions",
      "body": [
        "Seiten, Server Actions und Route Handler verwenden einen zweiten Client, der an `cookies()` aus `next/headers` gebunden ist. Sein `setAll` versucht zu schreiben und ignoriert einen Fehlschlag stillschweigend, mit einem Kommentar, der den Grund erklärt: Beim Aufruf aus einer Server Component sind Cookies schreibgeschützt, und der Proxy hat sie bereits aufgefrischt. Diese Paarung, ein Proxy, der schreibt, und ein Server-Client, der in Components nur liest, ist der gesamte Session-Mechanismus.",
      ],
    },
    {
      "heading": "Die Autorisierung steckt in jeder Seite und Route",
      "body": [
        "Der Proxy entscheidet nie, wer hinein darf. Jede Admin-Seite und Server Action ruft `requireAdmin()` auf, das bei fehlgeschlagener Prüfung auf die Login-Seite weiterleitet, und jede Admin-API-Route ruft `getAdmin()` auf und gibt 401 zurück. Beide verwenden den an Cookies gebundenen Client und `getUser()`, das das Token bei Supabase verifiziert, statt dem Inhalt des Cookies zu vertrauen.",
        {
          "caption": "Aus lib/server/admin.ts.",
        },
        "Angemeldet zu sein genügt nicht: Der Benutzer muss die eine konfigurierte Admin-E-Mail-Adresse haben, und diese muss bestätigt sein. Das ist hier wichtiger als üblich, weil dieses Supabase-Projekt mit einer anderen App geteilt wird und seine Benutzerliste daher nicht nur zu rukon-link gehört.",
        "Die Autorisierung aus dem Proxy herauszuhalten hat einen praktischen Nutzen über das Befolgen der Dokumentation hinaus. Ein Matcher, der eine Route übersieht, oder eine künftige Route außerhalb von `/admin` kann nicht zu einer ungeschützten Seite werden, weil die Prüfung in dem Code steckt, der die Daten ausliefert, und nicht in einem vorgeschalteten Filter. Die Metadaten des Admin-Layouts markieren es außerdem als noindex, und Admin-Bereich und API sind in `robots.ts` für Suchmaschinen ausgeschlossen. Das Projekt wird auf der [rukon-link-Projektseite](/work/rukon-link) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
