// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Zwei Windows-Bugs in einem Node-Launcher: \"C:\\Program\" und ein veralteter PATH",
  "description": "Ein Ein-Befehl-Launcher für Ollama, ein Gateway und cloudflared brach zweimal unter Windows: shell: true trennte den Node-Pfad am Leerzeichen, und ein neues Programm fehlte im PATH.",
  "tags": [
    "Node.js",
    "Windows",
    "child_process",
    "cloudflared",
    "Ollama",
    "Debugging",
  ],
  "seoTitle": "Node spawn unter Windows: shell:true und veralteter PATH",
  "sections": [
    {
      "heading": "Der Launcher und wo er brach",
      "body": [
        "Diese Notiz richtet sich an alle, die unter Windows mit `child_process.spawn` von Node andere Programme starten. [RPOMS AI](/work/rpoms-ai) hat einen einzigen Befehl, `npm run inference`, der drei Dinge der Reihe nach startet: Ollama, ein kleines Token-Gateway davor und einen Cloudflare Quick Tunnel zum Gateway. Danach gibt er die Werte aus, die in Vercel eingetragen werden. Das Setup wird in [Ein lokales Ollama für eine Vercel-App freigeben](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) beschrieben.",
        "Als der Befehl am 20. September 2026 zum ersten Mal auf dem Windows-Inferenz-Host lief, traten zwei Fehler auf, und beide wurden durch Ausführen des Befehls gefunden, nicht durch Lesen des Codes.",
      ],
    },
    {
      "heading": "Bug eins: shell: true und ein Pfad mit Leerzeichen",
      "body": [
        "Der ursprüngliche Helper startete jeden Kindprozess mit `shell: process.platform === \"win32\"`. Unter Windows braucht ein bloßer Befehlsname wie `cloudflared` die Shell, um ihn im PATH nachzuschlagen, also schien es vernünftig, die Shell einzuschalten.",
        "Das Gateway wird jedoch mit Nodes eigener ausführbarer Datei gestartet, `process.execPath`. Bei einer normalen Windows-Installation ist das `C:\\Program Files\\nodejs\\node.exe`. Wenn Node einen Befehl über die Shell ausführt, fügt es Befehl und Argumente zu einer Befehlszeile zusammen, und ein Pfad ohne Anführungszeichen wird an seinen Leerzeichen getrennt. cmd las den Gateway-Befehl als ein Programm namens `C:\\Program` mit Argumenten, und das Gateway startete nie.",
        "Die Lösung bestand darin, `shell` pro Befehl zu entscheiden, nicht pro Plattform. Die Shell nur für einen bloßen Namen verwenden, der eine PATH-Suche braucht. Nie für einen absoluten Pfad, den man bereits hat.",
        {
          "caption": "Vereinfacht aus scripts/start-inference.mjs.",
        },
      ],
    },
    {
      "heading": "Bug zwei: installiert, aber nicht im PATH dieses Terminals",
      "body": [
        "Mit dem korrigierten Gateway kam das Gateway hoch, der Tunnel aber stillschweigend nicht. cloudflared war gerade mit winget installiert worden, aber ein Installer aktualisiert den PATH, den künftige Shells lesen, nicht die Umgebung eines bereits geöffneten Terminals. Über den bloßen Namen aus diesem Terminal aufgerufen, wurde `cloudflared` nicht gefunden.",
        "„Schließen Sie das Terminal und öffnen Sie es neu“ ist der übliche Rat. Aber genau solche manuellen Schritte zu beseitigen ist der Zweck eines Ein-Befehl-Launchers. Deshalb löst der Launcher cloudflared jetzt so auf, wie er bereits Ollama auflöste: zuerst den PATH versuchen, dann bekannte Installationsorte, dann mit einer Meldung abbrechen, die den Installationsbefehl nennt.",
        {
          "caption": "Aus scripts/start-inference.mjs. Ein gefundener absoluter Pfad wird anschließend ohne Shell gestartet, sodass Bug eins nicht zurückkehren kann.",
        },
        "Die beiden Korrekturen verstärken sich gegenseitig. Ein bloßer Name geht für die Suche durch die Shell. Ein aufgelöster vollständiger Pfad, der unter Windows meist Leerzeichen enthält, nicht.",
      ],
    },
    {
      "heading": "Stille Fehler laut machen",
      "body": [
        "Beide Bugs hatten dieselbe Form: Ein Teil des Stacks kam hoch, und der nächste stillschweigend nicht. Der Launcher prüft jetzt jede Stufe, bevor er die nächste startet. Er wartet, bis Ollama auf seinem Port antwortet, verifiziert, dass das Modell tatsächlich heruntergeladen ist, und wartet, bis das Gateway antwortet. Ein 401 gilt dabei als gesund, weil es bedeutet, dass das Gateway läuft und eine nicht authentifizierte Probe ablehnt. Die Vercel-Werte gibt er erst aus, wenn er die öffentliche Adresse des Tunnels aus der Ausgabe von cloudflared gelesen hat, die auf stderr ankommt. Jeder Fehler nennt den Schritt und die Lösung.",
        "Die allgemeinere Lehre für plattformübergreifende Node-Skripte ist kurz. `shell: true` ist kein harmloser Windows-Kompatibilitätsschalter. Es ändert, wie Argumente geparst werden. Und „installiert“ heißt nicht „im PATH dieses Prozesses“. Der Windows-Host, für den das geschrieben wurde, wird in [Qwen2.5-VL 7B auf einer Intel Iris Xe betreiben](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan) beschrieben. RPOMS AI hat in Production kein aktives Modell und wurde noch nicht mit echten Fotos von der Linie verwendet. Der Launcher dient dem Test-Host.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projekt RPOMS AI",
    },
  ],
};
