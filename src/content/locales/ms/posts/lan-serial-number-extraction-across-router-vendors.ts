// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengekstrak Nombor Siri Perkakasan Melalui LAN: UPnP, CSTECGI dan SNMP Merentasi Vendor Router Telco",
  "description": "Cara Multi-Vendor Network Hardware Diagnostic Tool mengekstrak nombor siri kilang yang sahih terus melalui Ethernet tanpa pengimbas kod bar, bagi router Kaon, Huawei dan TP-Link.",
  "tags": [
    "Rangkaian",
    "PowerShell",
    "UPnP",
    "SNMP",
    "Diagnostik Perkakasan",
    "Router Telco",
    "Win32",
  ],
  "seoTitle": "Membaca Nombor Siri Router Melalui LAN: UPnP, CSTECGI, SNMP",
  "sections": [
    {
      "heading": "Kesesakan di lantai: ribuan imbasan pelekat kod bar",
      "body": [
        "Pada barisan pembaikan semula router telco berjumlah tinggi, setiap unit yang dipulangkan mesti disemak, diuji dan dilog. Dahulu, juruteknik menggunakan pengimbas kod bar optik pegang tangan untuk mengimbas kod bar siri kecil yang dicetak pada pelekat label fizikal router.",
        "Dalam production, label fizikal kerap gagal: pelekat tercalar, pudar kerana haba, dikopek oleh pelanggan, atau terlindung oleh pendakap pemasangan. Juruteknik menghabiskan beberapa minit menjeling nombor siri bercetak yang sangat kecil atau menaip rentetan alfanumerik 16 aksara dengan tangan. Untuk mengautomasikannya, kami membina pengekstrakan siri LAN automatik terus ke dalam Multi-Vendor Network Hardware Diagnostic Tool.",
      ],
    },
    {
      "heading": "Hierarki penemuan: mencari router yang belum dikonfigurasi",
      "body": [
        "Sebelum menanya router untuk nombor sirinya, komputer mesti mencari alamat IPnya. Apabila router yang ditetapkan semula ke tetapan kilang tiba di meja kerja, DHCP kerap dinyahdayakan atau lambat berunding, menyebabkan laptop juruteknik berada pada alamat APIPA yang diberikan sendiri (`169.254.x.x`).",
        "Alat diagnostik melaksanakan hierarki penemuan berbilang peringkat tanpa mengubah tetapan rangkaian global Windows secara senyap:",
        {
          "steps": [
            "Semak default gateway aktif yang diberikan oleh DHCP",
            "Jika tiada gateway, tanya cache ARP Win32 aktif melalui LocalArp P/Invoke (SendARP)",
            "Hantar penemuan multicast SSDP M-SEARCH melalui port UDP 1900",
            "Jika pada APIPA (169.254.x.x), uji gateway calon yang diketahui (192.168.1.254, 192.168.1.1, 192.168.0.1)",
            "Paparkan sepanduk jambatan subnet sementara yang mencadangkan penetapan IP statik sekali klik",
          ],
          "caption": "Urutan penemuan router sasaran dalam keadaan rangkaian yang merosot.",
        },
      ],
    },
    {
      "heading": "Protokol pengekstrakan khusus vendor",
      "body": [
        "Router pengguna dan ISP menjalankan pelbagai susunan perisian tegar proprietari. Enjin diagnostik melaksanakan pengendali pengambilan yang disesuaikan mengikut model:",
        {
          "head": [
            "Vendor / Model Router",
            "Saluran Pengekstrakan Utama",
            "Saluran Sandaran",
            "Format Dijangka",
          ],
          "rows": [
            [
              "KAON Broadband (AR2140)",
              "XML UPnP Device Description (`/rootDesc.xml`)",
              "RPC HTTP CSTECGI (`/cgi-bin/cstecgi.cgi`)",
              "Awalan `KAON2140` + 8–12 aksara",
            ],
            [
              "ONT Huawei EchoLife / OptiXstar",
              "Maklumat peranti HTTP ASP (`/deviceinfo.asp`, `OntSN`)",
              "Pertanyaan MIB SNMP v2c (`1.3.6.1.2.1.1.1.0`)",
              "Awalan `HWTC` atau hex `48575443`",
            ],
            [
              "TP-Link (EX510 dan Archer AX20)",
              "XML perkhidmatan UPnP WANIPConnection",
              "API status HTTP tanpa pengesahan",
              "Rentetan alfanumerik 13 aksara",
            ],
          ],
          "caption": "Pecahan protokol vendor untuk pengekstrakan nombor siri perkakasan.",
        },
        "Bagi router Kaon AR2140, XML root description UPnP mendedahkan tag siri pengeluar `<serialNumber>` terus kepada pertanyaan tanpa pengesahan pada port 80 atau 1900. Bagi ONT GPON Huawei, menghuraikan pemboleh ubah javascript tanpa pengesahan (`var OntSN = 'HWTC...';`) dalam bingkai redirect log masuk awal menghasilkan nombor siri perkakasan sebelum cabaran pengesahan berlaku.",
      ],
    },
    {
      "heading": "Pengesahan ketat dan dasar tidak meneka",
      "body": [
        "Alat diagnostik pada barisan berdaya pemprosesan tinggi tidak boleh sekali-kali meneka. Jika pertanyaan memulangkan nilai pemegang tempat, merekodnya akan merosakkan rekod inventori.",
        "Enjin menerapkan penapis pengesahan yang ketat: ia menolak alamat MAC (kedua-dua yang berpembatas `00:1B:9E...` dan hex mentah), alamat IP, rentetan model (`AR2140`), aksara palsu berulang (`00000000`, `XXXXXXXX`), nombor berurutan (`12345678`), dan pemegang tempat generik (`UNKNOWN`, `N/A`). Huruf besar dan kecil alfanumerik dikekalkan dengan tepat.",
      ],
    },
    {
      "heading": "Suite ujian automatik dan pengesahan fizikal",
      "body": [
        "Enjin pengekstrakan siri disahkan oleh **84 penegasan automatik** merentasi dua suite ujian PowerShell, yang mensimulasikan endpoint XML UPnP tiruan, payload HTML, token penjanaan penggantian router, dan penyuntingan kelayakan. Ia menghapuskan pencarian kod bar secara manual untuk model yang disokong sambil mengekalkan pengawasan penuh pengendali.",
      ],
    },
  ],
};
