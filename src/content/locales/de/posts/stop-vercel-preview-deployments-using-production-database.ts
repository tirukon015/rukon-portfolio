// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Verhindern, dass Vercel-Preview-Deployments die Produktionsdatenbank berühren",
  "description": "Jede Preview von RPOMS trug den Connection-String der Produktion. Ein Guard im Code verweigert diese Paarung nun, antwortet mit 503 samt Grund und ist von außen prüfbar.",
  "tags": [
    "Vercel",
    "Supabase",
    "Umgebungen",
    "Preview-Deployments",
    "Next.js Middleware",
    "Sicherheit",
  ],
  "seoTitle": "Vercel-Previews von der Produktionsdatenbank fernhalten",
  "sections": [
    {
      "heading": "Ein Connection-String für jedes Deployment",
      "body": [
        "Am 23. September 2026 habe ich etwas verifiziert, das ich schon eine Weile halb gewusst hatte. Jedes Vercel-Deployment von RPOMS, dem Betriebsmanagementsystem, das ich für eine Linie zur Router-Aufbereitung gebaut habe, trug dieselbe `DATABASE_URL`: die Produktion, die Preview-Aliase, die die Bediener nutzten, und jeder Feature-Branch. Die Folgen waren konkret. Der erste Kaltstart eines Branches veränderte das Produktionsschema, weil Tabellen bei Bedarf angelegt werden. Eine Test-Umbuchung auf einer Preview bewegte echten Bestand. Drei Tage später waren Previews, die sich den Connection-Pool der Produktion teilten, Teil [eines Ausfalls](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
        "Die erste Verteidigungslinie sind die Umgebungsvariablen: Preview sollte auf eine Staging-Datenbank zeigen. Das ist Konfiguration, und Konfiguration ist nur ein falsches Einfügen davon entfernt, falsch zu sein. Dieser Artikel handelt von der zweiten Linie, in der Anwendung selbst, damit eine Preview, der man den Produktions-String gibt, sich weigert, ihn zu benutzen. Eine Kurzfassung steht in [Eine Storage-Schnittstelle, drei Backends](/blog/one-storage-interface-three-backends); hier geht es um den vollständigen Mechanismus und wie ich ihn verifiziert habe.",
      ],
    },
    {
      "heading": "Drei Fakten, keiner davon geheim",
      "body": [
        "Der Guard ist eine reine Funktion über die Umgebung, die aufgerufen wird, bevor die erste Verbindung geöffnet wird. Er entscheidet anhand von drei Dingen:",
        {
          "items": [
            "Wo das Deployment läuft: `VERCEL_ENV` ist auf Vercel production, preview oder development und fehlt auf einem Laptop oder einem selbst gehosteten Server.",
            "Welche Datenbank der Connection-String nennt: Eine Supabase-URL enthält die Projektreferenz, und eine Variable listet, welche Referenzen Produktion sind, standardmäßig die, die die Produktion verwendet.",
            "Was laut Betreiber die Datenbank ist: eine Label-Variable neben der URL, für Datenbanken, deren URL keine Referenz enthält.",
          ],
        },
        {
          "head": [
            "Deployment",
            "Datenbank",
            "Urteil",
          ],
          "rows": [
            [
              "preview oder development",
              "Produktion",
              "verweigern (eine benannte Ausnahme pro Branch)",
            ],
            [
              "production",
              "als Staging gekennzeichnet oder etwas anderes",
              "verweigern",
            ],
            [
              "production",
              "nennt keine bekannte Produktionsreferenz",
              "erlauben, mit einer Warnung, die neue Referenz zu registrieren",
            ],
            [
              "Laptop oder Skript",
              "Produktion",
              "verweigern (eine benannte Ausnahme pro Befehl)",
            ],
            [
              "preview",
              "Staging",
              "erlauben",
            ],
          ],
        },
        "Jede Verweigerung hat genau eine bewusste Ausnahme für den einen legitimen Fall, gesetzt als eng begrenzte Variable, sodass eine Ausnahme eine Entscheidung ist, die jemand getroffen hat, und kein Standard. Die Preview-Ausnahme gab es für den Ecommerce-Build, der als Preview auf der Produktionsdatenbank lief, bis er ein eigenes Produktions-Deployment werden konnte. Wird die Ausnahme genutzt, meldet das Log bei jedem Start, dass jeder Schreibvorgang ein Produktions-Schreibvorgang ist.",
      ],
    },
    {
      "heading": "Die Referenz schlägt das Label",
      "body": [
        "Ein Label ist nur eine Variable davon entfernt, falsch zu sein, und das ist nicht hypothetisch: Die Preview-Variablen wurden später genau in diesem Zustand gefunden, der Produktions-Connection-String neben einem `staging`-Label. Also wurde die Regel verschärft, sodass der Connection-String gewinnt: Eine URL, die eine Produktions-Projektreferenz nennt, ist Produktion, egal was das Label sagt. Das Label entscheidet nur, wenn die URL keine bekannte Produktionsreferenz nennt.",
        {
          "caption": "Aus dem Umgebungs-Guard von RPOMS.",
        },
        "Weil die Funktion ein env-Objekt liest und ein Urteil zurückgibt, ist jede Kombination ein Unit-Test. Der erste Commit hatte dreizehn Tests über die Matrix, und die Regel \"Referenz schlägt Label\" bekam einen eigenen.",
      ],
    },
    {
      "heading": "Die Verbindung zu verweigern reichte nicht",
      "body": [
        "Um es zu prüfen, startete ich einen Produktions-Build lokal als vorgetäuschte Preview und gab ihm die Produktionsreferenz. Der Guard griff und protokollierte, dass er das Öffnen der Datenbank verweigerte. Und jede Seite lieferte 200. Lesevorgänge mit einem sicheren Standardwert fielen darauf zurück, die Site renderte also und sah bloß leer aus. Eine Preview, die stillschweigend Nullen zeigt, ist fast so irreführend wie eine, die Produktionsdaten zeigt.",
        "Also wanderte die Entscheidung auch in die Middleware. Sie wertet dieselbe Paarung einmal beim Laden des Moduls aus, und wenn sie verweigert wird, bekommt jeder Request eine 503 mit dem Grund: JSON für die API, sonst eine einfache Seite. Der Grund nennt kein Secret.",
        {
          "caption": "Vereinfacht aus der Middleware von RPOMS.",
        },
        "Dieselbe vorgetäuschte Preview antwortete dann mit 503 auf `/`, `/admin`, dem Ecommerce-Portal, der Report-API und der Anmelde-API, ohne das Passwort in irgendeiner Response oder einem Log. Derselbe Build, als Produktion gestartet, lieferte normal aus.",
      ],
    },
    {
      "heading": "Die Paarung von außen überprüfbar machen",
      "body": [
        "Umgebungsvariablen ändern sich ohne Codeänderung, und eine Vercel-Variable erreicht ein Deployment erst, wenn es neu gebaut wird. Nach jeder Variablenänderung muss also jemand jede Domain prüfen können, ohne sich anzumelden und ohne ein Secret zu sehen. Ein nicht authentifiziertes `/api/health` liefert nur Arten, nie eine URL oder einen Host:",
        {
          "caption": "Was der Produktions-Health-Endpunkt am 1. Oktober 2026 zurückgab.",
        },
        "Connection-String, Host, Zählungen und Zeiten bleiben hinter einer Diagnose-Route für Super-Admins. Ein kleines Skript, `npm run verify:env`, ruft den Health-Endpunkt jeder Domain ab, vergleicht Deployment und Datenbank mit der erwarteten Matrix und endet bei jeder Abweichung oder Verweigerung mit einem Exit-Code ungleich null, sodass es ein Release blockieren kann. Ein Test auf Routenebene stellt sicher, dass der Health-Endpunkt absichtlich offen bleibt und nie eine URL oder einen Host zurückgibt.",
      ],
    },
    {
      "heading": "Was noch nicht erledigt ist",
      "body": [
        "Der Guard schützt die Produktion vor Previews. Er gibt Previews keinen anderen Ort, an den sie gehen können. Eine separate Staging-Datenbank ist entworfen und ihr Bootstrap-SQL geschrieben, aber das Anlegen eines weiteren Datenbankprojekts scheiterte an Limits des Hosting-Tarifs und an Kontoberechtigungen, sie existiert also noch nicht. Bis dahin verweigert eine mit dem Guard gebaute Preview schlicht die Auslieferung, und die älteren Preview-Aliase, die vor dem Guard entstanden sind, sind die bekannte, als solche dokumentierte Ausnahme.",
        "Der Datei-Store hat eine entsprechende Verweigerung. Auf Vercel nahm ein Deployment ohne Datenbankvariable früher jedes Speichern auf eine Festplatte an, die beim nächsten Kaltstart verschwindet. Jetzt verweigert es mit einer Meldung, es sei denn, eine Variable besagt, dass eine Wegwerf-Demo beabsichtigt ist.",
        {
          "items": [
            "Im Code entscheiden, welche Arten von Deployments welche Datenbank öffnen dürfen, noch vor der ersten Verbindung.",
            "Dem Connection-String mehr vertrauen als jedem von Menschen geschriebenen Label.",
            "Wenn der Guard verweigert, jeden Request sichtbar verweigern. Eine Site, die mit Standardwerten rendert, verbirgt das Problem.",
            "Auf einem öffentlichen Health-Endpunkt die Paarung offenlegen, nie das Secret, und die Prüfung skripten.",
          ],
        },
        "Das System wird in der [RPOMS-Fallstudie](/work/rpoms) beschrieben.",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS-Fallstudie",
    },
  ],
};
