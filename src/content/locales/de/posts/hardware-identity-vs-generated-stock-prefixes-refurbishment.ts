// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Warum Hardware-Identität zählt: Wie generierte Bestandspräfixe doppelte Aufbereitungen in ITMS verbargen",
  "description": "Ein Architektur-Audit von Refurbishment-Systemen: warum fortlaufende Bestandspräfixe wie 'HP1' Phantombestand erzeugen und wie SMBIOS-Seriennummern einen manipulationssicheren Audit-Trail liefern.",
  "tags": [
    "Systemarchitektur",
    "Hardwareprüfung",
    "SMBIOS",
    "Bestandsverwaltung",
    "ITMS",
    "Refurbishment",
  ],
  "seoTitle": "Hardware-Identität vs. generierte Bestandspräfixe",
  "sections": [
    {
      "heading": "Das Symptom: ein aufbereiteter Laptop mit mehreren Identitäten",
      "body": [
        "Bei der Verwertung von Unternehmens-IT (ITAD) und der Aufbereitung von Laptops durchlaufen Geräte physische Stationen: Wareneingang, Hardware-Bewertung, Aufrüstung von Komponenten (RAM/SSD), Test und Verpackung. In [ITMS](/work/itms) erhielt jedes eingegangene Gerät ein fortlaufendes Bestandskennzeichen aus einem Markenpräfix und einer automatisch hochgezählten Ganzzahl, zum Beispiel `HP1`, `HP2` oder `DELL104`.",
        "Bei einer Architekturprüfung der Aufbereitungsdaten stießen wir auf ein systemisches Problem: Wenn ein Laptop als Garantiefall zurückkam, getauscht oder Monate später erneut geprüft wurde, scannten die Mitarbeiter im Wareneingang ihn als neues Gerät ein. ITMS vergab ein neues fortlaufendes Bestandskennzeichen (`HP84`). Für die Software waren `HP1` und `HP84` völlig getrennte Assets, was frühere Komponententausche, historische QC-Mängel und doppelte Aufbereitungen verbarg.",
      ],
    },
    {
      "heading": "Synthetische Kennzeichen vs. unveränderliche Hardware-Identität",
      "body": [
        "Die Ursache war eine grundlegende Vermischung von **Tracking-Kennzeichen** und **Entitätsidentität**.",
        {
          "head": [
            "Art der Kennung",
            "Quelle",
            "Unveränderlichkeit",
            "Fehlerbild im Betrieb",
          ],
          "rows": [
            [
              "Generiertes Bestandspräfix (`HP1`)",
              "Auto-Increment-Sequenz der Software",
              "Flüchtig / neu vergeben",
              "Verbirgt doppelte Bearbeitung; zerstört die Garantiehistorie",
            ],
            [
              "Barcode-Aufkleber am Gehäuse",
              "Physischer Papieraufkleber",
              "Empfindlich / löst sich ab",
              "Leicht zwischen Geräten vertauschbar; unlesbar, wenn zerkratzt",
            ],
            [
              "SMBIOS-BIOS-Seriennummer",
              "ROM-Firmware des Mainboards",
              "Unveränderliches Hardwaremerkmal",
              "Dauerhaft an das physische Silizium gebunden",
            ],
            [
              "System-UUID / Board-Seriennummer",
              "GUID des Mainboard-Chipsatzes",
              "Global eindeutige Hardware-Identität",
              "Garantiert kryptografische Eindeutigkeit auch über Neu-Flashen hinweg",
            ],
          ],
          "caption": "Vergleich von Identitätsstrategien im Hardware-Refurbishment.",
        },
        "Ein von Software generiertes Präfix beschreibt *einen Platz in einer Datenbanktabelle*. Es beschreibt nicht *den physischen Laptop auf der Werkbank des Technikers*.",
      ],
    },
    {
      "heading": "Die Brücke bauen: BBTech Laptop Tool",
      "body": [
        "Um diese Identitätsabweichung zu beheben, ohne die gesamte Datenbank der Webanwendung neu aufzubauen, haben wir das [BBTech Laptop Tool](/work/laptop-lifecycle-platform) entwickelt, ein portables Desktop-Tool auf Basis des .NET Framework, das direkt vom USB-Stick eines Technikers läuft.",
        "An einen zu prüfenden Laptop angeschlossen, fragt das Tool die Firmware des Systems über native Win32-WMI- und SMBIOS-Schnittstellen ab und liest vier unveränderliche Hardwaremerkmale aus:",
        {
          "items": [
            "`SerialNumber`: Die Seriennummer des Herstellers im BIOS-ROM des Systems.",
            "`SystemUuid`: Der 128-Bit-Universally-Unique-Identifier aus `Win32_ComputerSystemProduct`.",
            "`BoardSerialNumber`: Die Seriennummer des Mainboards.",
            "`HardwareFingerprint`: Ein deterministischer SHA-256-Hash aus CPU-Microcode, MAC-Adressen und Mainboard-Kennungen.",
          ],
        },
        "Das Tool erstellt eine Übertragungs-Payload (`ItmsDevicePayload`), in der die physische Hardware-Seriennummer als unveränderlicher Primärschlüssel dient. Prüft ein Techniker einen Laptop, der die Werkstatt bereits durchlaufen hat, erkennt das Tool sofort den vorhandenen Hardware-Fingerprint und verhindert das Anlegen doppelter Phantomdatensätze.",
      ],
    },
    {
      "heading": "Verschlüsseltes Journal auf dem Gerät",
      "body": [
        "Zusätzlich zur Übertragung an das zentrale System führt das Tool ein verschlüsseltes Audit-Journal auf dem Gerät in `C:\\ProgramData\\EnterpriseOrg\\LaptopTool\\`. Jeder Prüfdatensatz wird signiert und in ein Append-only-JSON-Journal geschrieben, das durch AES-256-Envelope-Verschlüsselung geschützt ist.",
        "Wird ein Gerät vor der Netzwerksynchronisation getrennt oder zur Auslieferung an den Kunden mitgenommen, bleiben die gesamte Prüfhistorie, die Techniker-ID und das QC-Urteil kryptografisch versiegelt auf dem physischen Gerät und bilden einen fälschungssicheren Hardware-Pass.",
      ],
    },
    {
      "heading": "Die wichtigste Lehre für Systemarchitekten",
      "body": [
        "Lassen Sie ein Softwaresystem, das physische Objekte verwaltet, niemals losgelöst von der physischen Realität eigene Primärschlüssel erfinden. Wenn Ihre Datenbankkennung nicht direkt auf ein unveränderliches Merkmal des verfolgten physischen Objekts abgebildet wird, wird Ihre Software zwangsläufig von der physischen Welt abweichen.",
      ],
    },
  ],
};
