// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Einen beschädigten Bildschirmbereich per Windows AppBar API (SHAppBarMessage) ausschließen",
  "description": "Wie man einen Laptop oder Monitor mit einer defekten, flackernden Pixelzeile rettet, indem eine versteckte Windows-AppBar den Arbeitsbereich des Systems zur Laufzeit verkleinert.",
  "tags": [
    "Windows",
    "Win32 API",
    "C#",
    "WPF",
    "Hardware-Hacks",
    "Desktop-Tool",
  ],
  "seoTitle": "Windows-Arbeitsbereich mit SHAppBarMessage verkleinern: WorkAreaGuard",
  "sections": [
    {
      "heading": "Der Hardwaredefekt: ein beschädigter Streifen im LCD-Panel",
      "body": [
        "In Refurbishment-Werkstätten stoßen Techniker häufig auf Laptops, deren LCD-Panel bis auf ein schmales vertikales oder horizontales Band aus toten Pixeln, Backlight-Bleeding oder starkem hochfrequentem Flackern intakt ist. Der Austausch des Panels verursacht erhebliche Hardwarekosten, doch die Arbeit mit einem flackernden 100-Pixel-Band am oberen oder unteren Bildschirmrand führt zu starker Augenbelastung.",
        "Fensterverwaltungs-Tools von Drittanbietern versuchen meist, Fenster über Window Hooks oder Polling-Schleifen neu zu positionieren. Sobald der Nutzer jedoch `Win + Up` drückt, um ein Fenster zu maximieren, maximiert die Windows-Shell die Anwendung auf die volle physische Bildschirmauflösung und überdeckt die beschädigten Pixel erneut.",
      ],
    },
    {
      "heading": "Den Windows-Arbeitsbereich verstehen",
      "body": [
        "In der Architektur von Windows wird der Bildschirm in zwei Konzepte unterteilt:",
        {
          "items": [
            "**Bildschirmgrenzen (`SM_CXSCREEN`, `SM_CYSCREEN`):** Die gesamte physische Auflösung des Grafikadapters (z. B. 1920 × 1080).",
            "**Arbeitsbereich (`SPI_GETWORKAREA`):** Der rechteckige Teil des Bildschirms, der für Anwendungsfenster verfügbar ist, ohne Systemreservierungen wie die Taskleiste.",
          ],
        },
        "Wenn eine Anwendung maximiert wird, begrenzt der Win32-Fenstermanager ihr Fensterrechteck direkt auf den Arbeitsbereich. Die Windows-Taskleiste reserviert ihren Bildschirmstreifen, indem sie sich über die Shell-API als **Application Desktop Toolbar (AppBar)** registriert.",
      ],
    },
    {
      "heading": "Eine AppBar mit SHAppBarMessage registrieren",
      "body": [
        "Um den beschädigten Bildschirmbereich dauerhaft zu reservieren, haben wir ein Tool mit der Win32-Shell-API `SHAppBarMessage` in C# WPF entwickelt.",
        "Die Anwendung erstellt ein rahmenloses Fenster, positioniert es über den beschädigten physischen Pixeln und registriert es mit `ABM_NEW` bei der Windows-Shell:",
        {},
        "Durch das Senden von `ABM_QUERYPOS` gefolgt von `ABM_SETPOS` teilt das Tool der Windows-Shell mit, dass eine eigene Toolbar einen bestimmten Streifen belegt (z. B. die unteren 120 Pixel). Windows berechnet `SystemParametersInfo(SPI_SETWORKAREA)` sofort neu und verkleinert den Arbeitsbereich des Desktops systemweit.",
      ],
    },
    {
      "heading": "Cursor-Koordinaten mit ClipCursor einschränken",
      "body": [
        "Das Verkleinern des Arbeitsbereichs verhindert, dass maximierte Fenster über die beschädigten Pixel reichen. Der Mauszeiger des Nutzers könnte jedoch weiterhin versehentlich in den flackernden Bereich wandern und ablenken.",
        "Für eine vollständige Begrenzung nutzt das Tool die native Win32-API `ClipCursor`. Solange die Aufteilung aktiv ist, wird das Bewegungsrechteck des Cursors exakt auf die Koordinaten des gültigen Arbeitsbereichs beschränkt. Ein globaler Hotkey (`Ctrl + Shift + F12`) schaltet sofort um, wann immer Videos im Vollbild abgespielt werden sollen.",
      ],
    },
    {
      "heading": "Wirkung und Einsatz",
      "body": [
        "Da das Hintergrund-Tool native Verträge der Windows-Shell statt fortlaufender Polling-Hooks nutzt, verbraucht es **0.0% CPU** und weniger als 8 MB Arbeitsspeicher, während es unauffällig im Infobereich der Taskleiste läuft. Es hat die Einsatzdauer von Testgeräten im Refurbishment erfolgreich verlängert, ohne kostspielige Panel-Austausche zu erfordern.",
      ],
    },
  ],
};
