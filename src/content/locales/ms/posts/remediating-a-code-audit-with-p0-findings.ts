// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyelesaikan Audit Kod dengan 44 Dapatan, Enam Daripadanya P0, Tanpa Kehilangan Data",
  "description": "Bagaimana saya menyelesaikan audit forensik sistem operasi langsung: empat punca di sebalik 44 dapatan, laluan kedua yang menangkap regresi saya sendiri, dan apa yang saya pilih untuk tidak diubah.",
  "tags": [
    "Audit Kod",
    "Pemulihan",
    "PostgreSQL",
    "Keselamatan",
    "Hutang Teknikal",
    "Next.js",
  ],
  "seoTitle": "Menyelesaikan Audit Kod dengan Enam Dapatan P0",
  "sections": [
    {
      "heading": "Audit ke atas sistem yang sedang digunakan orang",
      "body": [
        "Pada 3 September 2026, audit forensik baca sahaja ke atas RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, merekodkan 44 dapatan merentasi 14 bidang: 6 dinilai P0, 14 P1, 15 P2 dan 9 P3. Ayat pembukaannya adil: sistem itu dibina dengan teliti, dan yang tiada bukan ketelitian tetapi atomicity, keadaan dihantar, dan simpanan yang tidak memakan tiga puluh round trip. Audit kedua, untuk kesediaan pelancaran, menyusul pada 23 September.",
        "Ini bukan senarai pembaikan. Ini cara saya menyelesaikannya pada sistem yang Laporan Pengeluaran Hariannya digunakan setiap hari, di mana peraturan yang mengatasi semua yang lain ialah tiada data perniagaan boleh hilang. Jika anda baru menerima audit dan sedang memutuskan di mana untuk bermula, inilah pendekatan yang berjaya.",
      ],
    },
    {
      "heading": "Kumpulkan dapatan mengikut punca, bukan mengikut seksyen",
      "body": [
        "Empat puluh empat dapatan kelihatan seperti empat puluh empat tugas. Apabila dikumpulkan mengikut punca, hampir kesemuanya ialah empat corak, dan setiap corak mempunyai satu jenis pembaikan:",
        {
          "head": [
            "Corak",
            "Contoh",
            "Jenis pembaikan",
          ],
          "rows": [
            [
              "Klien dipercayai untuk menerangkan permintaannya sendiri",
              "satu flag dalam body permintaan mematikan dua perlindungan tulis",
              "pelayan yang menentukan, daripada bukti yang disemaknya sendiri",
            ],
            [
              "Ketiadaan dan kegagalan ialah nilai yang sama",
              "bacaan yang tamat masa memulangkan `[]`, dan angka yang diterbitkan runtuh kepada angka hari ini sahaja",
              "bacaan yang gagal menimbulkan ralat atau memulangkan nilai yang berbeza",
            ],
            [
              "Satu operasi terdiri daripada beberapa pernyataan yang tidak terikat",
              "membungkus kotak boleh menetapkan router tanpa pernah merekodkan tarikh",
              "transaksi pendek, atau satu pernyataan tunggal",
            ],
            [
              "Kerja diukur dalam baris yang diambil",
              "mengambil sehingga 20,000 baris untuk memulangkan satu kiraan",
              "tanya soalan itu kepada pangkalan data: agregat",
            ],
          ],
        },
        "Melihat corak itu mengubah kerja tersebut. Daripada menampal satu tempat yang dinamakan audit, saya mencari setiap tempat lain dengan bentuk yang sama. Ia juga menjadikan penaakulan boleh disemak: setiap pembaikan boleh dinilai berdasarkan prinsip, bukan sekadar simptom.",
      ],
    },
    {
      "heading": "Keselamatan dan integriti dahulu, kemudian concurrency",
      "body": [
        "Commit pertama mengambil empat P0 yang berbentuk sama: sesuatu yang dikatakan klien dipercayai, atau sesuatu yang tidak dapat disemak dibiarkan lalu. Flag lembaran kerja dalam payload simpanan tidak lagi memberikan apa-apa melainkan pelayan sendiri menemui lembaran itu. Cookie sesi tidak lagi menjadi pemalar bagi setiap peranan. Bacaan yang gagal tidak lagi diterbitkan sebagai jumlah kelompok yang salah. Dan tuntutan pembinaan skema tidak lagi mengisytiharkan dirinya selesai sebelum ia bermula.",
        "Concurrency datang seterusnya. Dua admin pada hari yang sama telah menulis ganti kerja satu sama lain secara senyap; setiap simpanan kini membawa revisi baris dan yang lapuk mendapat 409, diterangkan dalam [Optimistic Concurrency untuk Upsert Postgres](/blog/optimistic-concurrency-postgres-upsert-revision-409). Satu-satunya pernyataan yang merosakkan dalam pangkalan kod, iaitu penamaan semula kotak yang memadam baris destinasi selepas hanya menyemak bahawa ia tidak memegang router, menjadi transaksi yang menolak destinasi yang membawa sebarang maklumat sendiri. Transaksi sengaja dipendekkan, dua pernyataan terhadap baris berkunci, kerana pool ialah sepuluh sambungan di belakang transaction-mode pooler dan sambungan yang dipegang ialah slot yang dipegang.",
      ],
    },
    {
      "heading": "Dikira, bukan dimasa",
      "body": [
        "Tiada connection string pangkalan data dalam persekitaran di mana pemulihan dilakukan, jadi aplikasi berjalan pada stor failnya. Jam randik terhadap stor fail tidak mengukur apa-apa yang penting, jadi kerja prestasi dilaporkan sebagai kiraan daripada kod, dengan prosedur untuk menukarkannya kepada masa sebenar pada deployment sebenar ditulis di sebelahnya:",
        {
          "head": [
            "Laluan",
            "Sebelum",
            "Selepas",
          ],
          "rows": [
            [
              "Simpan laporan: render pelayan bagi `/admin`",
              "2",
              "1",
            ],
            [
              "Tutup kotak 200 nombor siri dengan isu: round trip",
              "sehingga 402",
              "3",
            ],
            [
              "Nombor kotak seterusnya: baris diambil",
              "setiap kotak yang pernah digunakan",
              "1",
            ],
            [
              "Import 20,000 router",
              "gagal (had parameter bind)",
              "10 pernyataan berketul",
            ],
          ],
        },
        "Had yang jujur dimasukkan ke dalam laporan dengan kata-kata yang jelas: tiada apa-apa dalam laluan pertama itu telah dilaksanakan terhadap PostgreSQL sebenar. SQL telah disemak dan disemak jenisnya, tetapi transaksi dan cabang konflik upsert berkawal belum dijalankan. Had itu kemudian memakan diri, dalam bentuk pepijat ketepatan timestamp dalam pengawal itu, dan itulah sebabnya projek ini kini menguji SQL terhadap PostgreSQL dalam proses.",
      ],
    },
    {
      "heading": "Semak pemulihan anda sendiri setegas yang asal",
      "body": [
        "Selepas laluan pertama, saya menyemak branch itu seolah-olah ia milik orang lain. Ia menemui enam perkara, tiga daripadanya kesilapan saya:",
        {
          "items": [
            "Pembaikan yang tidak lengkap: pembungkusan dijadikan atomik dalam skrin interaktif tetapi dibiarkan sebagai dua pernyataan berasingan dalam laluan import pukal, yang melakukan perkara yang sama.",
            "Regresi daripada kelas yang tepat sama yang ingin dihapuskan oleh branch itu: lembaran kerja yang bertarikh hari lain ditolak, dan laluan itu terus berjalan dan melaporkan kejayaan, dengan admin melihat satu set angka sedangkan yang disimpan ialah set lain.",
            "Regresi kedua: memindahkan penggabungan tetapan ke dalam SQL membuang `try/catch` lama yang secara senyap membaiki nilai yang tidak boleh dihurai. Ia kini kembali kepada apa yang dihasilkan oleh laluan lama dengan tepat, dan merekodkannya dalam log.",
          ],
        },
        "Kemudian, probe manual ke atas aplikasi yang dibina menemui lima bacaan API yang terbuka kepada sesiapa sahaja, satu daripadanya kesilapan saya dari dua commit sebelumnya. Tiada satu pun daripada ini akan ditemui dengan membaca semula diff dengan niat untuk meluluskannya.",
      ],
    },
    {
      "heading": "Apa yang sengaja tidak saya ubah",
      "body": [
        "Audit itu berakhir dengan senarai perkara yang tidak boleh diubah, dan bahagian paling berguna dalam pemulihan ialah menghormatinya. Stok diterbitkan daripada sejarah dan bukannya disimpan sebagai baki, jadi menyunting atau memadam sesuatu hari tidak memerlukan pembalikan. Bacaan laporan menimbulkan ralat dan bukannya memulangkan null, jadi borang kosong tidak boleh disimpan menindih hari yang sebenar. Kunci tulis pengeluaran dihidupkan secara lalai. Perkara-perkara ini kelihatan seperti calon untuk dipermudahkan tetapi sebenarnya menanggung beban penting.",
        "Dua dapatan diserahkan semula sebagai keputusan perniagaan dan bukannya kejuruteraan. Sama ada \"Ready for Delivery\" patut turun apabila penghantaran keluar bergantung pada gudang mana stok yang dihantar itu datang, yang tidak direkodkan di mana-mana; meneka akan menggerakkan tiga angka yang diterbitkan serentak. Dan dua kiraan tangan bagi stok yang sama tidak sepadan; menyelesaikannya memerlukan kiraan semula, bukan perubahan kod. Item lain dibiarkan terbuka dan dinamakan, seperti peruntukan nombor kotak yang masih semak-kemudian-bertindak, setiap satu dengan sebab ia dibiarkan.",
        {
          "label": "Bagaimana ia berakhir",
          "text": "Pemulihan, pembaikan audit kedua, suite ujian, CI dan ciri-ciri kemudian dikeluarkan ke pengeluaran pada 28 September 2026 sebagai satu branch yang disahkan, dengan 958 ujian lulus, ujian pemeliharaan keseluruhan pangkalan data dan pelan keluaran bertulis.",
        },
        "Sistem ini terdapat dalam [kajian kes RPOMS](/work/rpoms). Ujian yang kini mengawal setiap laluan lahir daripada kerja ini: [Ujian yang Memanggil Setiap Laluan API Next.js Tanpa Sesi](/blog/testing-every-nextjs-api-route-refuses-without-session).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
