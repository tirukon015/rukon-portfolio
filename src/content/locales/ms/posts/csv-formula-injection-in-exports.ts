// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Suntikan Formula CSV dalam Eksport: Pembaikan Satu Apostrofi",
  "description": "Nama yang ditaip sebagai =HYPERLINK(...) dijalankan apabila eksport CSV dibuka dalam spreadsheet. Perlindungan sel kecil RPOMS untuk eksport klien dan server, dan apa yang dibiarkannya.",
  "tags": [
    "CSV",
    "Keselamatan",
    "Excel",
    "Suntikan Formula",
    "TypeScript",
  ],
  "seoTitle": "Mencegah Suntikan Formula CSV dalam Eksport",
  "sections": [
    {
      "heading": "Eksport ialah fail yang akan diklik dua kali oleh seseorang",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, mengeksport daftar router sebagai CSV: nombor siri, model, nama orang yang menerima setiap router, tarikh dan kotak. Nilai-nilai itu ditaip secara manual di lantai pengeluaran atau diimport daripada spreadsheet orang lain, seperti yang diterangkan dalam [Import CSV Berperingkat](/blog/staged-csv-import-for-operational-data). Dan eksport itu dibuka dalam Excel.",
        "Spreadsheet menganggap sel yang bermula dengan `=`, `+`, `-` atau `@` sebagai formula. Jadi nama seseorang yang dimasukkan sebagai `=HYPERLINK(...)`, atau nombor siri yang ditampal dari suatu tempat dengan `=` di hadapan, dijalankan sebaik sahaja seseorang membuka eksport itu. Inilah suntikan CSV atau formula, dan audit kesediaan pelancaran pada September 2026 menandakannya pada eksport ini (F-27). Data yang disimpan dalam pangkalan data tidak bermasalah; bahayanya sepenuhnya terletak pada cara ia ditulis keluar.",
      ],
    },
    {
      "heading": "Perlindungannya",
      "body": [
        {
          "caption": "Daripada kod sumber RPOMS, lengkap.",
        },
        "Setiap sel diberi tanda petik, dengan tanda petik dalaman digandakan, yang mengendalikan koma dan pemisah baris dalam nilai. Sel yang bermula dengan aksara formula mendapat apostrofi di hadapan, yang memberitahu spreadsheet untuk membaca sel itu sebagai teks sebagaimana adanya. Apostrofi itu tidak kelihatan dalam sel dan dibuang jika fail dibaca semula.",
        "Tab dan carriage return juga ada dalam senarai. Nilai yang bermula dengan salah satunya boleh menyeludup formula di sebalik apa yang kelihatan seperti ruang kosong di hadapan.",
      ],
    },
    {
      "heading": "Apa yang sengaja dibiarkannya",
      "body": [
        "Versi naif, iaitu meletakkan awalan pada apa sahaja yang bermula dengan `-`, merosakkan data: `-5` ialah nilai, bukan formula, dan meletakkan awalan padanya menukar nombor kepada teks yang tidak lagi boleh dijumlahkan. Jadi nombor biasa, sama ada negatif atau perpuluhan, mengekalkan tandanya dan tidak disentuh. Ujian mengunci kedua-dua arah; contohnya:",
        {
          "head": [
            "Input",
            "Ditulis sebagai",
            "Mengapa",
          ],
          "rows": [
            [
              "`=HYPERLINK(\"x\")`",
              "`\"'=HYPERLINK(\"\"x\"\")\"`",
              "formula dineutralkan, tanda petik digandakan",
            ],
            [
              "`@SUM(A1)`",
              "diberi awalan `'`",
              "aksara formula",
            ],
            [
              "`-5`",
              "`\"-5\"`",
              "nombor bertanda kekal sebagai nombor",
            ],
            [
              "nombor siri, tarikh, nama",
              "diberi tanda petik, selain itu tidak berubah",
              "nilai biasa tidak disentuh",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Satu perlindungan untuk klien dan server",
      "body": [
        "RPOMS mempunyai dua cara untuk mengeksport daftar: butang yang membina CSV dalam pelayar daripada apa yang ada di skrin, dan route server yang memulangkan fail sebagai muat turun. Perlindungan ini tiada import server-only, jadi kedua-duanya menggunakan fungsi yang sama. Dua pelaksanaan peraturan escape akhirnya akan bercanggah, dan yang salah ialah yang tiada siapa uji.",
        "Pusingan audit yang sama menjadikan label kotak boleh cetak melakukan escape pada apa yang dicetaknya, atas sebab yang sama dalam format berbeza: nilai itu datang daripada manusia, dan output ditafsirkan oleh sesuatu yang lain.",
        {
          "items": [
            "Beri tanda petik pada setiap sel CSV dan gandakan tanda petik dalaman.",
            "Letakkan apostrofi di hadapan sel yang bermula dengan `=`, `+`, `-`, `@`, tab atau carriage return.",
            "Kecualikan nombor biasa, supaya nilai negatif kekal sebagai nombor.",
            "Gunakan satu fungsi untuk setiap laluan eksport, dan uji kedua-dua apa yang diubahnya dan apa yang dibiarkannya.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Kajian kes LinkNest",
    },
  ],
};
