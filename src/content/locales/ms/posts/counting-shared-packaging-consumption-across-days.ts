// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apabila Dua Hari Mengisi Satu Kotak: Mengira Bahan Guna Habis Bersama Tanpa Kiraan Berganda",
  "description": "Kotak pembungkusan yang diisi merentas dua hari mesti dicaj sekali. Cara RPOMS menerbitkan penggunaan kotak besar setiap hari daripada jumlah berjalan, dan bagaimana peraturannya berkembang.",
  "tags": [
    "Inventori",
    "Peraturan Perniagaan",
    "TypeScript",
    "Operasi",
    "Pemodelan Data",
  ],
  "seoTitle": "Mengira Bahan Guna Habis Bersama Tanpa Kiraan Berganda",
  "sections": [
    {
      "heading": "Masalahnya: satu kotak, dua hari",
      "body": [
        "Sesetengah bahan guna habis dipadankan satu lawan satu dengan kerja. Dalam RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, setiap router yang dibungkus menggunakan satu pengecas, satu kabel LAN dan satu karton kecil, jadi hari yang membungkus 150 router menggunakan 150 bagi setiap satu. Kotak pembungkusan besar, iaitu karton yang keluar bersama penghantaran, tidak begitu. Ia memuatkan beberapa router, dan kotak yang dimulakan pada petang Isnin mungkin disiapkan pada pagi Selasa.",
        "Jika penggunaan setiap hari dikira daripada angka hari itu sahaja, kotak yang dikongsi sama ada dikira dua kali atau langsung tidak, bergantung pada cara anda membundarkan. Dalam beberapa minggu, angka stok semakin menyimpang daripada rak. Artikel ini tentang menerbitkan angka harian bagi bahan guna habis yang dikongsi merentas hari, untuk sesiapa yang inventorinya mempunyai bentuk yang sama: palet, karton, gulungan atau dram yang diisi merentas syif.",
      ],
    },
    {
      "heading": "Peraturannya: satu bagi setiap sepuluh, tambah satu apabila baki mencapai tujuh",
      "body": [
        "Kotak besar memuatkan sepuluh router. Kotak yang hampir penuh telah dibuka, diisi dan dihantar, walau apa pun kiraannya. Kotak yang hanya berisi satu atau dua router akan disiapkan oleh kerja hari berikutnya, dan mengecaj kotak untuknya sekarang bermaksud mengecaj kotak yang sama sekali lagi apabila hari itu tiba. Jadi peraturannya ialah: satu kotak bagi setiap sepuluh yang lengkap, tambah satu lagi apabila baki telah mencapai tujuh.",
        {
          "caption": "src/lib/big-box.ts. 14 dan 15 mengambil satu kotak; 17 mengambil dua.",
        },
        "Ia sengaja bukan `Math.ceil`, yang akan mengambil kotak untuk baki satu, dan bukan pembundaran, yang akan mengambil satu pada lima. Ambang itu ialah pertimbangan tentang bila kotak yang separa diisi benar-benar telah meninggalkan rak. Ia terletak dalam pemalar bernama dengan komen yang menerangkannya, supaya orang seterusnya yang mengubahnya tahu apa yang sedang diubah.",
      ],
    },
    {
      "heading": "Gunakannya pada jumlah berjalan, kemudian ambil perbezaannya",
      "body": [
        "Bahagian penting ialah di mana peraturan itu digunakan. Ia tidak pernah digunakan pada satu hari secara bersendirian. Ia digunakan pada jumlah kumulatif, dan penggunaan satu hari ialah sebanyak mana hari itu menggerakkan jumlah tersebut:",
        {},
        "Ambil dua hari dengan 6 dan 8. Secara berasingan, 6 tidak mengambil kotak dan 8 mengambil satu. Secara kumulatif, 6 tidak mengambil apa-apa dan 14 mengambil satu, jadi Isnin dicaj 0 dan Selasa dicaj 1. Kotak yang diisi oleh kedua-dua hari dikira sekali, oleh hari yang menyiapkannya. Jumlah angka harian sentiasa sama dengan peraturan yang digunakan pada jumlah keseluruhan, dan sifat itulah yang menghalang penyimpangan.",
        "`wholeUnits` membundarkan ke bawah input dan menganggap apa-apa yang negatif, hilang atau bukan nombor sebagai sifar. Stok dibaca daripada apa sahaja yang ada dalam fail, termasuk hari yang disimpan sebelum validasi wujud dan angka yang masih sedang ditaip oleh admin dalam borang. Tanpa perlindungan itu, menolak dua jumlah boleh menghasilkan hari yang memulangkan kotak ke rak.",
      ],
    },
    {
      "heading": "Satu salinan aritmetik, di kedua-dua belah",
      "body": [
        "Sebelum laporan sesuatu hari diterbitkan, dialog pengesahan memberitahu admin stok apa yang akan diambil oleh hari itu, termasuk kotak besar, walaupun jawapannya tiada. Dashboard memaparkan angka yang sama selepas disimpan. Jika dialog dan dashboard masing-masing mempunyai salinan aritmetik sendiri, akhirnya mereka akan bercanggah tentang hari yang sama. Jadi peraturan itu terletak dalam satu modul yang sengaja bukan server-only, dan kedua-dua borang laporan dan pengiraan stok sisi server memanggilnya.",
      ],
    },
    {
      "heading": "Bagaimana peraturan ini terbentuk",
      "body": [
        "Peraturan ini melalui tiga versi antara 28 Julai dan 31 Ogos 2026, dan setiap versi terdahulu gagal dengan cara yang wajar diketahui.",
        {
          "head": [
            "Versi",
            "Kaedah",
            "Apa yang salah",
          ],
          "rows": [
            [
              "28 Jul 2026 (pertama)",
              "Router yang dibungkus dibahagi dengan angka per kotak yang disimpan dalam tetapan",
              "Tempat kedua yang menyimpan nombor yang sudah dimiliki skrin Pack. Lapan kotak yang ditutup dengan enam router setiap satu ialah lapan kotak, tetapi 48 ÷ 8 memberikan enam.",
            ],
            [
              "28 Jul 2026 (hari yang sama)",
              "Kira kotak yang benar-benar ditutup pada skrin Pack",
              "Betul semasa skrin itu digunakan. Apabila tidak, tiada apa-apa ditolak dan angka itu tidak bergerak sementara kotak meninggalkan bangunan.",
            ],
            [
              "31 Ogo 2026",
              "Super Admin memilih: kotak yang ditutup, atau diterbitkan daripada pembungkusan (lalai)",
              "Peraturan terbitan memerlukan tarikh garis asas, dan versi pertama membaca \"belum ada garis asas\" sebagai \"jangan terbitkan apa-apa\", jadi hari ini juga mengambil sifar kotak.",
            ],
          ],
        },
        "Kedua-dua bacaan diterbitkan semasa dibaca daripada rekod yang sudah wujud, iaitu tarikh dibungkus pada setiap kotak dan angka pembungkusan pada setiap laporan. Menukar kaedah tidak menulis semula sejarah, dan menukar kembali memulihkan angka sebelumnya dengan tepat. Tepat satu kaedah dijalankan: satu if/else menetapkan angka itu, kerana menambah kedua-duanya akan mengira setiap kotak penghantaran dua kali.",
        "Garis asas wujud kerana stok kotak bermula di tengah-tengah operasi dengan kiraan pembukaan. Pembungkusan sebelum garis asas mengekalkan penggunaan yang benar-benar direkodkan untuknya. Mengecaj semula hari-hari itu di bawah peraturan baharu akan menghasilkan defisit yang tiada siapa lihat di lantai pengeluaran. Pembaikan terakhir menjadikan garis asas yang hilang digantikan dengan hari semasa, dibaca pada server dan tidak sekali-kali diterima daripada pelayar, dan mengecapnya secara kekal kali pertama laporan difailkan. Selepas itu, hari ini diterbitkan seperti biasa, dan menyunting sesuatu hari menggantikan angkanya dan bukannya menambah kepadanya: 200 dibungkus kemudian dibetulkan kepada 110 mengambil 11 kotak, bukan 31.",
      ],
    },
    {
      "heading": "Corak umumnya",
      "body": [
        {
          "items": [
            "Bagi bahan guna habis yang dikongsi merentas tempoh, gunakan peraturan pada jumlah berjalan dan caj setiap tempoh dengan perbezaannya.",
            "Pilih peraturan pembundaran dengan sengaja. Namakan ambangnya dan tuliskan sebabnya.",
            "Bundarkan ke bawah input yang buruk sebelum menolak jumlah.",
            "Letakkan aritmetik dalam satu modul yang dipanggil oleh kedua-dua pratonton dan angka yang disimpan.",
            "Apabila anda mengubah cara sesuatu dikira di tengah-tengah operasi, kekalkan sejarah yang direkodkan sehingga garis asas dan gunakan peraturan baharu hanya selepasnya.",
          ],
        },
        "Ini dibina di atas model stok terbitan yang diterangkan dalam [Stok Yang Tidak Pernah Anda Simpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance), dan merupakan sebahagian daripada [RPOMS](/work/rpoms). Laporan harian dan potongan stoknya langsung dalam production; skrin Pack yang merekodkan kotak yang ditutup sudah lengkap tetapi berada di sebalik kunci tulis production. Apabila kaedah terbitan dijadikan lalai, skrin Pack tidak digunakan, dan angka yang diterbitkan secara agak kasar lebih baik daripada angka yang berhenti bergerak secara senyap.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
