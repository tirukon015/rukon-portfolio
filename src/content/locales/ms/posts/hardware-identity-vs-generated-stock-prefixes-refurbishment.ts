// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Identiti Perkakasan Penting: Bagaimana Prefix Stok yang Dijana Menyembunyikan Baik Pulih Berganda dalam ITMS",
  "description": "Audit seni bina sistem baik pulih perusahaan: mengapa menjana prefix stok berurutan seperti 'HP1' mencipta inventori hantu, dan bagaimana nombor siri SMBIOS menyediakan jejak audit kalis usik.",
  "tags": [
    "Seni Bina Sistem",
    "Pemeriksaan Perkakasan",
    "SMBIOS",
    "Pengurusan Inventori",
    "ITMS",
    "Baik Pulih",
  ],
  "seoTitle": "Identiti Perkakasan vs Prefix Stok Dijana dalam Baik Pulih",
  "sections": [
    {
      "heading": "Simptomnya: laptop baik pulih dengan pelbagai identiti",
      "body": [
        "Dalam IT asset disposition (ITAD) perusahaan dan baik pulih laptop, mesin melalui stesen fizikal: penerimaan, penggredan perkakasan, naik taraf komponen (RAM/SSD), pengujian dan pembungkusan. Dalam [ITMS](/work/itms), setiap mesin yang diterima diberikan tag rujukan stok berurutan yang terdiri daripada prefix jenama dan integer yang bertambah secara automatik—contohnya, `HP1`, `HP2` atau `DELL104`.",
        "Semasa menjalankan semakan seni bina terhadap rekod baik pulih, kami menemui masalah sistemik: apabila laptop dipulangkan di bawah waranti, ditukar, atau diperiksa semula beberapa bulan kemudian, operator penerimaan mengimbasnya sebagai unit baharu. ITMS memberikannya tag stok berurutan yang baharu (`HP84`). Bagi perisian, `HP1` dan `HP84` ialah aset yang berasingan sepenuhnya, menyembunyikan pertukaran komponen terdahulu, kecacatan QC dalam sejarah, dan baik pulih berganda.",
      ],
    },
    {
      "heading": "Tag sintetik berbanding identiti perkakasan yang tidak berubah",
      "body": [
        "Punca utamanya ialah percampuran asas antara **tag penjejakan** dengan **identiti entiti**.",
        {
          "head": [
            "Jenis Pengecam",
            "Sumber",
            "Ketidakbolehubahan",
            "Mod Kegagalan dalam Operasi",
          ],
          "rows": [
            [
              "Prefix Stok Dijana (`HP1`)",
              "Urutan auto-increment perisian",
              "Tidak tetap / Diberikan semula",
              "Menyembunyikan pemprosesan berganda; merosakkan sejarah waranti",
            ],
            [
              "Pelekat Barcode Casis",
              "Pelekat kertas fizikal",
              "Rapuh / Mudah tertanggal",
              "Mudah ditukar antara mesin; tidak boleh dibaca jika tercalar",
            ],
            [
              "Nombor Siri BIOS SMBIOS",
              "Firmware ROM papan induk",
              "Atribut perkakasan yang tidak berubah",
              "Terikat secara kekal pada silikon fizikal",
            ],
            [
              "UUID Sistem / Nombor Siri Papan",
              "GUID chipset papan induk",
              "Identiti perkakasan unik secara global",
              "Menjamin keunikan kriptografi walaupun selepas flash semula",
            ],
          ],
          "caption": "Perbandingan strategi identiti dalam operasi baik pulih perkakasan.",
        },
        "Prefix yang dijana perisian menerangkan *satu slot dalam jadual pangkalan data*. Ia tidak menerangkan *laptop fizikal yang berada di atas meja juruteknik*.",
      ],
    },
    {
      "heading": "Merekayasa jambatan: BBTech Laptop Tool",
      "body": [
        "Untuk menyelesaikan ketidakpadanan identiti ini tanpa membina semula keseluruhan pangkalan data aplikasi web dari awal, kami membangunkan [BBTech Laptop Tool](/work/laptop-lifecycle-platform), utiliti desktop .NET Framework mudah alih yang direka untuk berjalan terus daripada pemacu USB juruteknik.",
        "Apabila dipasang pada laptop yang sedang diperiksa, alat ini membuat query pada firmware sistem melalui antara muka asli Win32 WMI dan SMBIOS, mengekstrak empat atribut perkakasan yang tidak berubah:",
        {
          "items": [
            "`SerialNumber`: Nombor siri pengeluar yang disimpan dalam ROM BIOS sistem.",
            "`SystemUuid`: Universally Unique Identifier 128-bit daripada `Win32_ComputerSystemProduct`.",
            "`BoardSerialNumber`: Nombor siri papan induk.",
            "`HardwareFingerprint`: Hash SHA-256 deterministik yang menggabungkan mikrokod CPU, alamat MAC dan pengecam papan induk.",
          ],
        },
        "Alat ini mencipta payload penghantaran (`ItmsDevicePayload`) di mana nombor siri perkakasan fizikal berfungsi sebagai kunci primer yang tidak berubah. Jika juruteknik memeriksa laptop yang pernah melalui bengkel sebelum ini, alat ini serta-merta mengesan fingerprint perkakasan sedia ada dan menghalang penciptaan rekod pendua hantu.",
      ],
    },
    {
      "heading": "Jurnal tersulit pada peranti",
      "body": [
        "Selain penghantaran ke hulu, alat ini menyelenggara jurnal audit tersulit pada peranti dalam `C:\\ProgramData\\EnterpriseOrg\\LaptopTool\\`. Setiap rekod pemeriksaan ditandatangani dan ditulis ke jurnal JSON append-only yang dilindungi oleh envelope encryption AES-256.",
        "Jika mesin diputuskan sambungan sebelum penyegerakan rangkaian atau dibawa keluar untuk penghantaran kepada pelanggan, keseluruhan sejarah pemeriksaan, ID juruteknik dan keputusan QC kekal dimeterai secara kriptografi pada mesin fizikal, mencipta pasport perkakasan yang tidak boleh dipalsukan.",
      ],
    },
    {
      "heading": "Pengajaran utama untuk arkitek sistem",
      "body": [
        "Jangan sekali-kali benarkan sistem perisian yang mengurus objek fizikal mencipta kunci primernya sendiri secara terasing daripada realiti fizikal. Jika pengecam pangkalan data anda tidak dipetakan terus kepada atribut yang tidak berubah bagi objek fizikal yang dijejak, perisian anda pasti akan menyimpang daripada dunia fizikal.",
      ],
    },
  ],
};
