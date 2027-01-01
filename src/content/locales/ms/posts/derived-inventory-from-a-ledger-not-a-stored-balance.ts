// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Stok Yang Tidak Pernah Anda Simpan: Menerbitkan Inventori Daripada Lejar dan Laporan Harian",
  "description": "Mengapa RPOMS tidak menyimpan baki stok: baki dikira semasa dibaca daripada lejar dan laporan harian, jadi suntingan tidak memerlukan pembalikan dan setiap angka boleh dijejak.",
  "tags": [
    "Inventori",
    "Lejar",
    "Pemodelan Data",
    "TypeScript",
    "Operasi",
  ],
  "seoTitle": "Inventori Terbitan Daripada Lejar, Bukan Baki Tersimpan",
  "sections": [
    {
      "heading": "Masalah dengan baki yang disimpan",
      "body": [
        "Cara yang jelas untuk menjejak stok ialah lajur bernama `balance` yang anda tolak setiap kali sesuatu digunakan. Ia berfungsi sehingga seseorang menyunting laporan semalam, memadam laporan yang dimasukkan dua kali, atau menyimpan hari yang sama sekali lagi dengan angka yang dibetulkan. Setiap satu memerlukan pembalikan baki yang sepadan, dan pada hari satu pembalikan terlepas, angka itu salah dan tiada apa-apa merekodkan sebabnya. Begitulah tepatnya spreadsheet yang digantikan RPOMS menyimpang.",
        "RPOMS ialah sistem operasi yang saya bina untuk barisan pembaikpulihan router. Ia menyimpan stok router, pengecas, kabel LAN dan dua saiz kotak, dan tidak pernah menyimpan mana-mana daripadanya sebagai baki. Artikel ini menerangkan cara ia berfungsi, untuk sesiapa yang mereka bentuk inventori bagi operasi di mana orang yang memasukkan angka akan membetulkannya selepas itu.",
      ],
    },
    {
      "heading": "baki = dibukukan masuk − digunakan, dikira semasa dibaca",
      "body": [
        "Terdapat dua jenis rekod. Lejar memegang segala yang menambah stok atau membetulkannya: kelompok yang dibukukan masuk untuk sesuatu model, stok pembukaan, pelarasan manual, dan baris yang ditulis oleh pemindahan Ecommerce. Laporan pengeluaran harian memegang apa yang dilakukan barisan pada hari itu. Baki stok dikira daripada kedua-duanya setiap kali ia dibaca.",
        {
          "head": [
            "Item",
            "Digunakan oleh laporan sesuatu hari",
          ],
          "rows": [
            [
              "Router",
              "diterima + dipersarakan",
            ],
            [
              "Pengecas",
              "dibungkus",
            ],
            [
              "Kabel LAN",
              "dibungkus",
            ],
            [
              "Kotak kecil (karton router itu sendiri)",
              "dibungkus, dikira dari hari penjejakan kotak bermula",
            ],
            [
              "Kotak pembungkusan besar",
              "satu kaedah yang dipilih oleh Super Admin (lihat di bawah)",
            ],
          ],
          "caption": "Peraturan penggunaan, seperti dalam WORKFLOWS.md dan src/lib/inventory.ts.",
        },
        {
          "caption": "Penggunaan bagi setiap laporan. Medan tersimpan untuk router yang dipersarakan masih dinamakan rejected.",
        },
        "Peraturan ini terpakai pada peringkat model juga. Membukukan masuk kelompok menaikkan jumlah diterima model itu dan menulis baris lejar dalam transaksi yang sama. Apa yang diambil setiap laporan daripada setiap model ditolak apabila angka dibaca. Tiada apa-apa ditulis semula apabila laporan disimpan. Jadi menyimpan semula sesuatu hari, membetulkan angka atau memadam laporan tidak memerlukan pembalikan: aritmetik hanya dijalankan semula atas apa yang kini dinyatakan oleh laporan.",
      ],
    },
    {
      "heading": "Sentiasa keseluruhan sejarah, dan tidak pernah sifar senyap",
      "body": [
        "Dua peraturan memastikan penerbitan ini jujur.",
        "Pertama, ia sentiasa membaca setiap laporan yang pernah difailkan. Membaca hanya 30 atau 90 hari terakhir kelihatan seperti pengoptimuman yang jelas, tetapi ia membuang penggunaan di luar tetingkap itu dan menjadikan baki stok terlalu tinggi. Tiada apa-apa di skrin akan menyatakan hari mana yang dikira. Komen kod pada `getConsumption()` menyatakan peraturan ini supaya tiada siapa menambah tetingkap kemudian.",
        "Kedua, \"tiada apa-apa di situ\" dan \"tidak dapat dibaca\" ialah jawapan berbeza. Skrin admin boleh kembali kepada senarai kosong, tetapi dashboard yang diterbitkan menggunakan bacaan berasingan yang memulangkan nilai `UNREAD` yang eksplisit. Lejar yang tidak menjawab tepat pada masanya tidak boleh sekali-kali dipaparkan sebagai angka stok sifar, kerana sifar ialah angka yang meyakinkan dan orang akan bertindak berdasarkannya.",
      ],
    },
    {
      "heading": "Mengaitkan sesuatu hari dengan model tanpa bertanya",
      "body": [
        "Jumlah item dan jumlah setiap model mesti sepadan. Pada mulanya, penggunaan sesuatu hari hanya ditolak daripada model jika orang yang memfailkan laporan menandakan model mana. Pada suatu petang tiada siapa yang melakukannya. Jumlah router jatuh sebanyak 92 unit hari itu manakala model asalnya kekal di tempatnya, jadi angka item dan angka model bercanggah, tanpa apa-apa di skrin untuk menunjukkannya.",
        "Pembaikannya bukan borang yang lebih ketat. Jika hanya satu model sesuatu item masih ada stok, hari itu pasti datang daripada model itu, jadi server mengaitkannya tanpa bertanya. Dengan dua atau lebih model dalam stok, tiada cara untuk mengetahui bagaimana hari itu dibahagikan antara mereka, dan tekaan akan meletakkan angka dalam rekod yang tiada siapa masukkan, jadi laporan masih perlu menyatakan pembahagiannya dan borang memberitahu jika ia belum dinyatakan. Apa sahaja yang dinamakan oleh laporan dikekalkan tepat seperti yang diberikan: ini hanya mengisi kekosongan, ia tidak pernah mengatasi pilihan. Jika pengaitan tidak dapat dijalankan, laporan masih difailkan, kerana hari yang tidak dikaitkan boleh dibetulkan tetapi hari yang tidak dapat disimpan tidak boleh.",
        {
          "caption": "Teras autoAttributeAssets().",
        },
      ],
    },
    {
      "heading": "Bermula di tengah operasi: angka pembukaan dan tarikh mula",
      "body": [
        "Stok kotak ditambah ke sistem selepas beribu-ribu router sudah dibungkus. Mengira semua sejarah itu terhadap kotak akan menunjukkan defisit yang besar pada hari pertama. Jadi stok kotak mempunyai angka pembukaan pada tarikh mula, 28 Julai 2026, dan hanya pembungkusan dari tarikh itu dan seterusnya yang mengurangkan kotak. Ia model terbitan yang sama dengan had bawah: sejarah sebelum tarikh mula masih ada dan hanya tidak dikira untuk item itu.",
        "Kotak pembungkusan besar memerlukan lebih daripada itu, kerana kotak besar dikongsi oleh output beberapa hari. Mengiranya tanpa mengecaj kotak yang sama kepada dua hari memerlukan peraturan berasingan, yang digunakan pada jumlah berjalan dan bukannya pada setiap hari secara bersendirian.",
      ],
    },
    {
      "heading": "Apa kos stok terbitan, dan mengapa ia berbaloi",
      "body": [
        "Kosnya ialah kerja semasa membaca: setiap bacaan stok menyusuri setiap laporan. Operasi yang memfailkan satu laporan sehari menambah satu baris sehari, dan setiap baris dikurangkan kepada beberapa angka yang diperlukan untuk penggunaan, jadi kosnya meningkat perlahan. Manfaatnya ialah setiap angka boleh dijelaskan. Apabila sesuatu angka kelihatan salah, anda boleh menyenaraikan baris lejar dan laporan yang menghasilkannya dan mencari hari di mana ia berlaku, dan itulah tujuan utama menggantikan spreadsheet.",
        {
          "items": [
            "Simpan event, bukan jumlah. Penerimaan dan pembetulan masuk ke lejar, dan penggunaan datang daripada rekod kerja itu sendiri.",
            "Terbitkan semasa dibaca dan jangan tulis apa-apa semula, supaya pembetulan tidak memerlukan pembalikan.",
            "Baca keseluruhan sejarah, dan jadikan bacaan yang gagal kelihatan dan bukannya sifar.",
            "Isi hanya apa yang boleh diketahui dengan pasti, dan jangan sekali-kali mereka pembahagian.",
            "Gunakan tarikh mula dan angka pembukaan apabila anda mula menjejak sesuatu di tengah operasi.",
          ],
        },
        "Modul inventori dan laporan harian ialah sebahagian daripada [kajian kes RPOMS](/work/rpoms). Laporan harian dan potongan stoknya langsung dalam production. Skrin pengurusan inventori sudah lengkap tetapi ditahan di sebalik kunci tulis production. Artikel terdahulu tentang [penjejakan pengeluaran manual](/blog/common-problems-manual-production-tracking) menerangkan mod kegagalan spreadsheet yang dihapuskan oleh reka bentuk ini.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Commerce Operations Hub (prototaip)",
    },
  ],
};
