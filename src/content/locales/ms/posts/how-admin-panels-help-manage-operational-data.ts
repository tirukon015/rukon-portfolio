// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Bagaimana Panel Admin Membantu Mengurus Data Operasi",
  "description": "Apa yang sebenarnya perlu dilakukan oleh panel admin yang direka dengan baik untuk sistem pengeluaran atau operasi, melangkaui skrin CRUD.",
  "tags": [
    "Sistem Admin",
    "Kejuruteraan Perisian",
    "Data",
  ],
  "sections": [
    {
      "heading": "Apakah panel admin untuk data operasi?",
      "body": [
        "Panel admin untuk sistem operasi ialah antara muka yang digunakan kakitangan untuk memasukkan, membetulkan dan menyemak data yang dihasilkan oleh proses fizikal: laporan, registry, stok, penghantaran. Di situlah peraturan operasi dikuatkuasakan, jadi ia menentukan sama ada data boleh dipercayai kemudian.",
      ],
    },
    {
      "heading": "Mengapa pasukan operasi memerlukan panel admin yang dibina khusus?",
      "body": [
        "Bagi alat operasi dalaman, panel admin bukan ciri sampingan, ia sebahagian besar produk itu. Sesiapa yang menggunakannya setiap hari akan menilai keseluruhan sistem berdasarkan sejauh mana ia sesuai dengan aliran kerja sebenar mereka, bukan berdasarkan rupa dashboard.",
      ],
    },
    {
      "heading": "Bagaimana ia berfungsi dalam RPOMS",
      "body": [
        "Dalam RPOMS, bahagian admin meliputi laporan pengeluaran harian, registry nombor siri, pembungkusan, penghantaran, tenaga kerja, inventori dan sejarah laporan. Setiap satunya diskopkan kepada kerja tertentu di lantai dan bukan satu skrin kemasukan data generik, kerana kerja-kerja itu sendiri berbeza.",
        "Akses diberikan mengikut orang dan mengikut servis. Pada November 2026, Access Management menerima pratetap Supervisor untuk operasi harian, diasingkan daripada sempadan khas pemilik, dengan tindakan dikaitkan kepada individu dan bukan kepada peranan yang dikongsi.",
      ],
    },
    {
      "heading": "Skrin apakah yang diperlukan oleh panel admin operasi?",
      "body": [
        "Panel admin operasi memerlukan satu skrin bagi setiap kerja, dengan peraturan yang menjadi sandaran kerja itu dibina ke dalam skrin. Inilah skrin admin RPOMS dan apa yang ditolak oleh setiap satunya.",
        {
          "head": [
            "Skrin",
            "Kerja",
            "Peraturan yang dikuatkuasakan",
          ],
          "rows": [
            [
              "Daily Production Report",
              "Masukkan angka hari itu sekali",
              "Menyimpan mengemas kini dashboard dan menolak stok dalam langkah yang sama",
            ],
            [
              "Registry nombor siri",
              "Rekodkan setiap router mengikut nombor siri, model, penerima dan masa",
              "Nombor siri yang tidak dikenali oleh mana-mana peraturan disimpan, ditanda dan disenaraikan dahulu",
            ],
            [
              "Pembungkusan",
              "Imbas nombor siri ke dalam kotak bernombor",
              "Nombor siri yang tidak diketahui, belum diterima atau sudah dikotakkan ditanda, dan kotak tidak akan ditutup dengannya melainkan penutupan dipaksa secara sengaja",
            ],
            [
              "Penghantaran",
              "Bina penghantaran dengan mengimbas nombor kotak",
              "Ia tidak boleh disimpan sehingga muatan yang diimbas sepadan dengan kuantiti yang diminta",
            ],
            [
              "Inventori",
              "Lihat baki setiap item dan model",
              "Stok diterbitkan daripada tempahan dan penggunaan, tidak pernah disimpan sebagai baki",
            ],
            [
              "Tenaga kerja",
              "Bandingkan output setiap orang dengan sasaran",
              "Sasaran boleh ditetapkan mengikut jabatan, mengikut hari, atau untuk seorang pada satu hari",
            ],
            [
              "Sejarah laporan",
              "Cari hari yang lebih awal",
              "Boleh dicari mengikut tarikh dan kelompok, boleh dieksport ke PDF",
            ],
          ],
        },
        "Skrin penghantaran diterangkan secara terperinci dalam [Mereka Bentuk Modul Penghantaran: Imbas Kotak, Jangan Taip Nombor Siri, Bekukan Apa yang Keluar](/blog/delivery-module-scan-boxes-never-type-serials).",
      ],
    },
    {
      "heading": "Siapa yang dibenarkan mengubah apa?",
      "body": [
        "RPOMS bermula dengan empat peranan: viewer, Ecommerce, admin dan super admin, setiap satu dengan kelayakannya sendiri. Peranan yang kata laluannya tidak dikonfigurasi dimatikan sepenuhnya. Setiap penulisan konfigurasi hanya untuk Super Admin, dan hanya Super Admin boleh menerima penghantaran yang kurang daripada muatannya.",
        "Pelayan tidak menerima begitu sahaja jumlah yang diberikan admin. Bagi admin biasa, ia mengira semula Accepted, Cleaned, Packaged dan Completed daripada baris tenaga kerja, membekukan kelompok dan sasaran, dan hanya membenarkan output sedia ada bertambah. Model kebenaran yang hanya wujud dalam antara muka hanyalah cadangan. Semakan perlu dijalankan di tempat data ditulis.",
        "Satu had wajar dinyatakan: log masuk kata laluan dikongsi mengikut peranan masih wujud di samping akaun bernama yang ditambah pada November 2026, dan tindakan yang dilakukan melaluinya dikaitkan kepada peranan, bukan orang.",
      ],
    },
    {
      "heading": "Bagaimana panel admin menghalang dua orang daripada menulis ganti kerja satu sama lain?",
      "body": [
        "Dengan memberikan setiap rekod satu semakan dan menolak simpanan yang dibuat daripada semakan yang lapuk. Dua admin yang menyimpan hari yang sama dahulunya bermakna yang kedua secara senyap menggantikan yang pertama. Setiap simpanan kini membawa semakan baris itu, dan yang lapuk ditolak dengan mesej supaya memuat semula. Mekanisme itu diterangkan dalam [Optimistic Concurrency untuk Upsert Postgres](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
        "Dua perlindungan berkaitan berada di sebelahnya. Import diperingkatkan supaya masalah muncul sebelum apa-apa ditulis, diterangkan dalam [Import CSV Berperingkat](/blog/staged-csv-import-for-operational-data), dan tindakan yang memusnahkan direkodkan bersama apa yang ada sebelumnya, diterangkan dalam [Log Audit Append-Only yang Menyimpan Apa yang Dipadam](/blog/audit-log-with-before-snapshots-for-destructive-actions).",
      ],
    },
    {
      "heading": "Apa yang menjadikan panel admin sesuai dengan kerja?",
      "body": [
        "Reka setiap skrin admin berdasarkan tugas sebenar yang spesifik, bukan corak jadual-dan-borang yang generik.",
        "Sahkan berbanding realiti jika boleh. Skrin pembungkusan boleh menyemak nombor siri berbanding registry dan bukannya mempercayai kemasukan manual.",
        "Jadikan kesilapan kelihatan awal. Memperingkatkan import supaya pendua muncul sebelum apa-apa ditulis lebih baik daripada menangkapnya selepas itu.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Panel admin yang baik dinilai berdasarkan betapa sedikit geseran yang ditambahnya pada kerja yang memang perlu dilakukan, bukan berdasarkan betapa banyak yang boleh dilakukannya secara teknikal.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
