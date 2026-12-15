// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memberi Versi kepada Hamparan Operasi Seperti Perisian",
  "description": "Helaian Change History penjejak stok sebagai log keluaran: lapan lelaran sebelum go-live, siri 1.x selepasnya, versi atas permintaan pengguna, dan had changelog dalam fail.",
  "tags": [
    "Excel",
    "Pengurusan Perubahan",
    "Pemversian",
    "Alat Dalaman",
    "Operasi",
  ],
  "seoTitle": "Memberi Versi kepada Buku Kerja Excel dengan Log Perubahan",
  "sections": [
    {
      "heading": "Masalahnya: buku kerja yang digunakan setiap hari tiada sejarah keluaran",
      "body": [
        "Kebanyakan hamparan operasi berubah seperti dokumen kongsi berubah: seseorang menyuntingnya, dan tingkah laku lama hilang. Itu tidak mengapa untuk senarai. Ia tidak baik untuk buku kerja dengan formula yang menjana SKU kod bar dan makro yang menulis log audit. Apabila satu angka kelihatan salah, soalan pertama ialah \"apa yang berubah, dan bila?\", dan hamparan tiada jawapan melainkan seseorang menyimpannya.",
        "Stock Tracker dalaman, yang saya usahakan dan selenggara (halaman projek: [/work/itms](/work/itms)), menyimpannya: helaian Change History dengan versi, perubahan, status dan tarikh bagi setiap keluaran. Artikel ini membaca helaian itu sebagai log keluaran. Ia merangkumi apa yang dimungkinkan oleh log itu, dan apa yang tidak dapat dilakukan oleh log di dalam fail itu sendiri.",
      ],
    },
    {
      "heading": "Sejarahnya, seperti yang direkodkan",
      "body": [
        {
          "head": [
            "Versi",
            "Tarikh",
            "Perubahan (ringkasan)",
          ],
          "rows": [
            [
              "1",
              "11 Jun 2025",
              "Penjejak inventori juruteknik",
            ],
            [
              "2",
              "12 Jun 2025",
              "Cap masa berasaskan formula mengikut jabatan",
            ],
            [
              "3",
              "16 Jun 2025",
              "Dipecahkan kepada helaian Receiving, Technician dan E-Comm; SKU kod bar",
            ],
            [
              "4",
              "17 Jun 2025",
              "SKU kumpulan untuk e-dagang; tanda siap mengikut jabatan; harga kos dan harga jual",
            ],
            [
              "5",
              "25 Jun 2025",
              "Pemformatan bersyarat mengikut status; cari unit dengan mengimbas kod barnya",
            ],
            [
              "6",
              "27 Jun 2025",
              "Senarai terjual, kiraan harian jabatan, helaian masa-untuk-siap dan analisis jualan",
            ],
            [
              "7",
              "28 Jun 2025",
              "Makro kotak input terjual; masa yang diambil daripada perubahan status; tarikh jualan dan tarikh waranti",
            ],
            [
              "8",
              "30 Jun 2025",
              "Masa yang diambil dikira oleh makro daripada log status dan bukannya oleh formula",
            ],
            [
              "1.1",
              "1 Jul 2025",
              "Go-live penjejak",
            ],
            [
              "1.2",
              "31 Jul 2025",
              "Pelaksanaan ke dalam Microsoft 365",
            ],
            [
              "1.3",
              "1 Ogo 2025",
              "Skema SKU untuk lebih daripada 99 unit bagi setiap jenama (DE99, DEA0, DEB0)",
            ],
            [
              "1.4",
              "4 Ogo 2025",
              "Permintaan pengguna: tunjukkan sel sebenar item yang diimbas; kod QR untuk SKU panjang; salin item yang diimbas ke paparan juruteknik",
            ],
            [
              "1.5",
              "6 Ogo 2025",
              "Permintaan pengguna: butang makro untuk mengemas kini RAM dan SSD",
            ],
            [
              "1.6",
              "3 Sep 2025",
              "Panduan pengguna dan panduan \"How to add drop down\"",
            ],
            [
              "1.7",
              "28 Okt 2025",
              "Makro merekod siapa yang membuat setiap perubahan status",
            ],
            [
              "1.8",
              "7 Jan 2026",
              "Rombakan untuk meminimumkan kesilapan manusia; kemas kini dipindahkan ke helaian berasingan",
            ],
          ],
          "caption": "Daripada helaian Change History penjejak itu.",
        },
      ],
    },
    {
      "heading": "Apa yang ditunjukkan oleh log tentang cara alat itu dibina",
      "body": [
        "Lapan versi dalam masa kurang tiga minggu sebelum go-live ialah bentuk prototaip yang sedang disesuaikan dengan proses sebenar. Setiap versi menambah satu keupayaan yang ternyata diperlukan oleh operasi: helaian berasingan bagi setiap jabatan, kemudian pengecam, kemudian harga, kemudian pengimbasan, kemudian paparan pengurusan. Versi 8 menarik kerana ia menggantikan pendekatan versi 7 terhadap masalah yang sama, masa dalam peringkat, dengan memindahkannya daripada formula kepada makro. Log itu merekodkan keputusan reka bentuk, bukan sekadar ciri.",
        "Penomboran semula semasa go-live ialah pilihan yang paling menyerupai perisian dalam helaian itu. Versi 1 hingga 8 ialah pembangunan. Versi 1.1 pada 1 Julai 2025 ialah keluaran pertama yang diharapkan orang, dan semua selepasnya ialah perubahan kepada sistem yang sedang digunakan. Garis itu berguna kemudian. Soalan tentang data dari Mei 2025 ialah soalan tentang alat yang belum wujud lagi, bukan pepijat.",
        "Selepas go-live, sifat entri berubah. Dua daripada lima yang seterusnya memetik permintaan pengguna. Satu dipaksa oleh pertumbuhan: skema siri memerlukan bentuk baharu apabila sesuatu jenama melepasi 99 unit, seperti yang diterangkan dalam [Menjana SKU Kod Bar dan Kumpulan dalam Excel](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin). Satu, versi 1.6, ialah dokumentasi, dilayan sebagai keluaran seperti yang lain. Itu memang tepat, dan [Menulis Panduan Pengguna ke dalam Hamparan Itu Sendiri](/blog/documenting-an-excel-tracker-for-non-technical-users) merangkumi kandungan panduan itu. Yang terakhir, versi 1.8, ialah perubahan struktur yang bertujuan mencegah kesilapan dan bukannya menambah ciri. Itu biasanya tanda sesuatu alat telah mencapai had bentuknya.",
      ],
    },
    {
      "heading": "Mekanik kecil yang penting",
      "body": [
        "Helaian itu sendiri mempunyai beberapa kekurangan, dan setiap satu ialah pengajaran yang murah:",
        {
          "items": [
            "Nombor versi ditaip sebagai nombor. Excel menyimpan versi 1.1 sebagai nilai titik apung, 1.1000000000000001 dalam fail, dan akan memaparkan versi \"1.10\" sebagai 1.1. Formatkan lajur versi sebagai teks.",
            "Tarikh ditaip sebagai teks, seperti \"11th June 2025\". Ia mudah dibaca, tetapi tidak boleh diisih, ditapis atau dibandingkan. Gunakan tarikh sebenar dan format paparan.",
            "Lajur status tersasar. Kebanyakan baris menyatakan Completed. Satu mempunyai tarikhnya ditaip ke dalam sel status, dan yang terakhir langsung tiada status. Lajur status hanya berguna jika setiap baris menggunakan set nilai kecil yang sama.",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang tidak dapat dilakukan oleh changelog dalam fail",
      "body": [
        "Helaian Change History merekodkan niat. Ia tidak merekodkan perubahan itu. Tiada diff, jadi baris log seperti \"separating update into a different sheet\" tidak menyatakan lajur mana yang berpindah. Itulah jenis butiran yang kemudiannya penting bagi makro dengan nombor lajur tetap, seperti yang diterangkan dalam [Mengapa VBA Saya Memetakan Lajur Mengikut Nama Pengepala](/blog/vba-map-columns-by-header-name-not-column-number). Tiada rollback juga. Versi sebelumnya hanya wujud jika seseorang menyimpan salinan.",
        "Log itu juga bergerak di dalam fail yang diterangkannya. Penjejak itu dikongsi sebagai penyerahan mingguan, dan setiap salinan mingguan membawa salinan sejarahnya sendiri. Salinan yang saya baca dinamakan untuk satu minggu pada April 2026, dan entri terakhirnya dari Januari. Sama ada apa-apa berubah antara Januari dan April, log itu tidak dapat menyatakannya. Ia hanya sekini salinan yang kebetulan anda buka.",
        "Untuk hamparan yang perlu kekal sebagai hamparan, penambahbaikan yang murah ialah menyimpan setiap keluaran sebagai fail bertarikh di satu tempat dan menganggap fail-fail itu sebagai rollback, dan menulis helaian serta lajur yang berubah ke dalam setiap entri log. Untuk hamparan yang log perubahannya berbunyi seperti di atas, kesimpulan yang lebih kukuh ialah yang dicapai oleh sebuah syarikat teknologi Malaysia yang mantap pada 2026: pindahkan aliran kerja ke dalam aplikasi dengan kawalan versi sebenar. Aplikasi itu, ITMS web, dibina oleh pembangun lain di syarikat itu; saya menyelesaikan masalah dan menyelenggaranya bersama mereka.",
      ],
    },
  ],
};
