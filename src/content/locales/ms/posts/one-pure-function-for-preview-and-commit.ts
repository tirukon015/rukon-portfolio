// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pratonton dan Commit daripada Pelan yang Sama: Pemindahan Stok yang Boleh Diterbalikkan Tepat",
  "description": "Dalam RPOMS, satu fungsi tulen merancang pemindahan stok: pratonton memaparkannya, commit menjalankannya semula, dan pembatalan menyongsangkan pelan yang dibekukan dengan tepat.",
  "tags": [
    "Inventori",
    "Fungsi Tulen",
    "Transaksi",
    "TypeScript",
    "Peraturan Perniagaan",
  ],
  "seoTitle": "Pelan Sama untuk Pratonton dan Commit, serta Pembalikan Tepat",
  "sections": [
    {
      "heading": "Masalahnya: pratonton yang menipu, dan undo yang meneka",
      "body": [
        "Dalam RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, pasukan Ecommerce meminta stok dan seorang admin memindahkannya kepada mereka. Sebelum mengesahkan, admin melihat pratonton: berapa banyak router, pengecas dan kotak kecil yang akan keluar, dan angka stok mana yang akan berubah. Kemudian, sesuatu pemindahan mungkin dibatalkan, dan stok perlu dikembalikan.",
        "Kedua-dua langkah ini mempunyai kegagalan klasik. Jika pratonton dan commit dikira oleh kod yang berbeza, lambat-laun skrin menjanjikan satu perkara dan pangkalan data melakukan perkara lain. Jika pembalikan dikira daripada peraturan hari ini dan bukannya daripada apa yang sebenarnya berlaku, perubahan peraturan antara pemindahan dan pembatalan akan memulihkan amaun yang salah. Artikel ini menerangkan struktur yang menghapuskan kedua-dua masalah, untuk sesiapa yang membina operasi yang memaparkan pratonton perubahan dan kemudiannya membatalkannya.",
      ],
    },
    {
      "heading": "Satu fungsi tulen menghasilkan pelan",
      "body": [
        "`planDeduction(request, source, stock)` menerima permintaan, sumber stok yang dipilih oleh admin dan snapshot stok, lalu memulangkan `DeductionPlan`. Pelan itu mengandungi perubahan bertanda pada inventori mentah, penulisan bagi setiap model, perubahan pada setiap angka stok terbungkus, sama ada pemindahan itu mungkin, dan jika tidak, sebab-sebabnya dalam bentuk ayat. Fungsi itu tidak membaca apa-apa dan tidak menulis apa-apa.",
        {
          "steps": [
            "Ambil snapshot stok",
            "planDeduction()",
            "Pratonton merender pelan",
            "Admin mengesahkan",
            "Transaksi mengambil snapshot sendiri",
            "planDeduction() sekali lagi",
            "Laksanakan pelan",
            "Bekukan pelan yang dilaksanakan dalam baris peristiwa",
          ],
          "caption": "Fungsi yang sama dijalankan dua kali. Salinan daripada pelayar tidak pernah dipercayai.",
        },
        "Pratonton merender pelan. Commit tidak menerima pelan yang ditunjukkan kepada pelayar. Di dalam transaksi, ia mengambil snapshot sendiri dan memanggil fungsi yang sama sekali lagi, jadi pratonton hanyalah paparan, tidak sekali-kali tempahan. Jika stok berubah di antaranya, commit melihatnya dan menolak dengan mesej masalah daripada pelan itu sendiri. Oleh kerana kedua-dua panggilan menggunakan fungsi tulen yang sama, ia tidak boleh menggunakan aritmetik yang berbeza.",
        "Klien juga tidak pernah menghantar kuantiti aksesori. Permintaan menyatakan jenis (router, atau kotak berisi sepuluh) dan kuantiti. Pelayan menerbitkan bilangan router dan satu pengecas serta satu kotak kecil bagi setiap router daripada maklumat itu.",
      ],
    },
    {
      "heading": "Peraturan perniagaan ialah bentuk kod",
      "body": [
        "Stok boleh datang dari tiga tempat, dan perbezaan antaranya ialah keseluruhan peraturan pengiraan berganda:",
        {
          "head": [
            "Sumber",
            "Apakah ia",
            "Apa yang diubah oleh pelan",
          ],
          "rows": [
            [
              "Partner Inventory",
              "Router yang belum dibungkus dan tiada dalam mana-mana kotak",
              "Pengecas dan kotak kecil ditolak daripada stok mentah. Tiada router: router sudah digunakan ketika ia diterima.",
            ],
            [
              "Partner Storeroom",
              "Stok terbungkus di Syarikat Kitar Semula E-Waste No. 1 Malaysia",
              "Angka stok terbungkus sahaja. Semua delta mentah ialah sifar.",
            ],
            [
              "Company Storeroom",
              "Stok terbungkus di sebuah syarikat teknologi Malaysia yang mantap",
              "Seperti di atas, untuk sebuah syarikat teknologi Malaysia yang mantap.",
            ],
          ],
        },
        "Router keluar daripada stok mentah apabila laporan harian merekodkannya sebagai diterima. Pengecas dan kotak kecil keluar apabila router dibungkus. Jadi router yang belum dibungkus dan dipindahkan dari Partner Inventory membawa aksesorinya bersama buat kali pertama, manakala stok terbungkus sudah membayar untuk segala-galanya ketika ia dibungkus. Menolak mana-mana bahagiannya daripada stok mentah sekali lagi akan mengira unit fizikal yang sama dua kali.",
        "Kod menyatakannya sebagai tiga cabang, dan cabang storeroom langsung tiada delta mentah: `raw` semuanya sifar dan `variantWrites` kosong. Pelaksana tiada apa-apa untuk dilangkau dan tiada syarat untuk diterbalikkan secara salah, kerana ketiadaan itu terletak dalam pelan itu sendiri.",
        {
          "caption": "Dipermudahkan daripada planDeduction() dalam src/lib/ecommerce.ts.",
        },
        "Setiap sumber juga mempunyai penerangan ringkas yang dipaparkan di sebelahnya pada skrin, kerana memilih sumber yang salah ialah satu-satunya kesilapan yang tidak dapat dikesan oleh kod. Perancang menyemak apa yang boleh disemaknya: pengecas dan kotak kecil yang mencukupi untuk Partner Inventory, dan untuk storeroom, router model itu yang mencukupi serta jumlah keseluruhan yang mencukupi. Ia tidak akan mengaitkan pengecas dengan varian tertentu apabila lebih daripada satu boleh terpakai, kerana tiada apa-apa dalam RPOMS yang memetakan kadar pengecas kepada model router. Sebaliknya, ia mengurangkan jumlah item dan membiarkan pecahannya, peraturan yang sama yang digunakan oleh laporan harian dalam [Stok yang Tidak Pernah Disimpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
      ],
    },
    {
      "heading": "Bekukan apa yang dilaksanakan, kemudian songsangkan",
      "body": [
        "Apabila pemindahan di-commit, pelan yang dilaksanakan disimpan pada baris peristiwa TRANSFERRED. Pembatalan membina pembalikannya daripada salinan yang dibekukan itu, tidak sekali-kali dengan mengira semula daripada peraturan semasa:",
        {},
        "Itulah yang membuatkan pembalikan memulihkan tepat apa yang diambil oleh pemindahan dan tiada yang lain. Pemindahan storeroom tidak menulis sebarang pergerakan mentah, jadi pembalikannya juga tidak menulis apa-apa. Pemindahan Partner Inventory mengambil pengecas dan kotak kecil, jadi tepat itulah yang dikembalikan, sebagai baris lejar yang dilabel dengan nombor permintaan dan perkataan reversal. Jika peraturan tentang apa yang ditolak oleh pemindahan berubah bulan depan, pembatalan pemindahan lama masih membatalkan apa yang sebenarnya dilakukan oleh pemindahan itu.",
      ],
    },
    {
      "heading": "Apa yang memastikannya tepat di bawah konkurensi",
      "body": [
        "Dua admin yang memindahkan daripada storeroom yang sama boleh masing-masing membaca ketersediaan yang sama dan kedua-duanya commit. Oleh itu, setiap pemindahan terlebih dahulu mengunci satu baris yang dikongsi, `lock:transfer`, dengan `SELECT … FOR UPDATE`, jadi pemindahan dijalankan satu demi satu. RPOMS berjalan di belakang transaction pooler, di mana advisory lock peringkat sesi tidak tersedia, dan itulah sebabnya kunci itu ialah baris biasa. Mengunci hanya permintaan yang sedang dipindahkan tidak akan berkesan, kerana dua permintaan berbeza menggunakan stok yang sama. Pemindahan berlaku beberapa kali seminggu, jadi menyirikannya tidak menelan kos yang ketara. Idiom kunci baris yang sama mengeluarkan nombor permintaan, seperti yang diterangkan dalam [Nombor Permintaan Bulanan yang Tidak Pernah Melangkau](/blog/gapless-monthly-request-numbers-in-postgres).",
      ],
    },
    {
      "heading": "Coraknya",
      "body": [
        {
          "items": [
            "Kira perubahan sebagai data dengan fungsi tulen, dan render pratonton daripadanya.",
            "Jalankan semula fungsi itu di dalam commit terhadap snapshot transaksi itu sendiri. Pratonton bukan tempahan.",
            "Biarkan struktur pelan mengekod peraturan. Kes yang tidak boleh mengubah sesuatu angka sepatutnya tiada delta untuknya, bukan bendera yang menyuruh pelaksana melangkaunya.",
            "Simpan pelan yang dilaksanakan, dan bina pembalikan dengan menyongsangkan pelan yang disimpan itu, tidak sekali-kali daripada peraturan semasa.",
            "Terbitkan kuantiti di pelayan daripada apa yang benar-benar diputuskan oleh pengguna.",
          ],
        },
        "Ini sebahagian daripada modul Ecommerce [RPOMS](/work/rpoms), yang telah digunakan oleh pasukan Ecommerce untuk permintaan sebenar sejak September 2026.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
