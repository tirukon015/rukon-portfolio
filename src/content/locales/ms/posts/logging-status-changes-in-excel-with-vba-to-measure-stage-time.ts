// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Merekod Setiap Perubahan Status dalam Excel dengan VBA untuk Mengukur Masa Setiap Jabatan",
  "description": "Perubahan status oleh formula tidak mencetuskan Worksheet_Change. Cara penjejak stok merekodnya dengan Worksheet_Calculate dan membaca log dengan SUMIFS dan LOOKUP(2,1/…).",
  "tags": [
    "Excel",
    "VBA",
    "Jejak Audit",
    "SUMIFS",
    "Operasi",
    "Inventori",
  ],
  "seoTitle": "Rekod Perubahan Status dalam Excel dengan VBA (Masa Setiap Peringkat)",
  "sections": [
    {
      "heading": "Soalannya: berapa lama setiap jabatan memegang satu unit?",
      "body": [
        "Dalam operasi pembaikan semula, setiap laptop melalui peringkat yang sama: stok masuk, semakan perkakasan, semakan perisian, QC, e-dagang, disiarkan untuk jualan, terjual. Pihak pengurusan mahu tahu berapa lama setiap peringkat mengambil masa, bagi setiap unit dan setiap hari, tanpa meminta juruteknik menaip masa mula dan tamat.",
        "Stock Tracker dalaman, buku kerja Excel yang saya bangunkan dan selenggara (lihat [/work/itms](/work/itms)), menjawabnya dengan log append-only. Setiap perubahan status menulis satu baris dengan masa, status baharu, SKU kod bar unit itu dan pengguna Windows. Masa yang dihabiskan dalam status sebelumnya diisi semula pada baris sebelumnya bagi unit itu. Formula kemudian membaca log itu semula menjadi angka bagi setiap unit dan setiap hari. Artikel ini meliputi makro, formula yang membaca log, dan had melakukan ini dalam Excel.",
      ],
    },
    {
      "heading": "Mengapa Worksheet_Change tidak mencukupi",
      "body": [
        "Dalam penjejak ini, tiada siapa yang menaip status. Setiap jabatan menanda lajur penyelesaiannya sendiri, dan lajur status ialah IF bersarang yang menukar tanda-tanda itu menjadi peringkat. Itu baik untuk kualiti data, tetapi bermakna sel status tidak pernah menerima suntingan pengguna. Unit dikenal pasti melalui SKU kod bar yang diterangkan dalam [Menjana SKU Kod Bar dan Kumpulan dalam Excel](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin), dan SKU itu ialah kunci log.",
        "`Worksheet_Change` dicetuskan apabila pengguna atau makro mengubah kandungan sel. Ia tidak dicetuskan apabila hasil formula berubah. Event yang dicetuskan ialah `Worksheet_Calculate`, tetapi ia tiada `Target`: ia memberitahu anda bahawa sesuatu telah dikira semula, bukan apa. Jadi makro menyimpan ingatannya sendiri. Satu lajur tambahan pada setiap baris memegang status yang terakhir direkodkan, dan pada setiap pengiraan semula makro melalui setiap baris dan membandingkan.",
        {
          "steps": [
            "Jabatan menanda lajurnya",
            "Formula status dikira semula",
            "Worksheet_Calculate dicetuskan",
            "Bagi setiap baris: adakah status berbeza daripada status terakhir dalam cache?",
            "Isi semula tempoh pada baris log sebelumnya bagi SKU ini",
            "Tambah baris log baharu",
            "Kemas kini cache",
          ],
          "caption": "Lajur cache itulah yang menukar event Calculate menjadi pengesan perubahan bagi setiap baris.",
        },
      ],
    },
    {
      "heading": "Makro perekodan",
      "body": [
        "Teras makro itu, dipermudahkan. Versi sebenar juga menulis baris pertama apabila unit muncul sebagai stok masuk dan memastikan pengepala log wujud:",
        {
          "caption": "Dipermudahkan daripada penjejak. Pemalar menggantikan kedudukan lajur sebenar.",
        },
        "Tiga butiran penting. Pertama, event dimatikan semasa makro menulis, kerana menulis ke helaian itu sendiri boleh mencetuskan pengiraan semula lain dan memasuki semula pengendali. Laluan ralat melalui `CleanExit`, jadi kegagalan tidak boleh meninggalkan event dalam keadaan dinyahdayakan untuk baki sesi, yang akan menghentikan semua perekodan secara senyap. Kedua, tempoh ditulis pada baris sebelumnya, bukan baris baharu. Minit sesuatu baris ialah masa yang dihabiskan dalam status baris itu, dan nilainya hanya diketahui setelah unit meninggalkannya. Ketiga, pengarangnya ialah `Environ$(\"USERNAME\")`, nama log masuk Windows. Log perubahan penjejak menambah ini pada 28 Oktober 2025 sebagai \"Update macro to reflect who made the status change\".",
        "Log ini melalui evolusi yang sama seperti seluruh buku kerja. Log perubahan menunjukkan cap masa jabatan berasaskan formula pada 12 Jun 2025, \"formulated time spent based on status changes\" pada 28 Jun, dan pada 30 Jun pertukaran kepada \"macro integration on time taken instead of Excel formula based on status log changes\". Versi lama makro masih ada dalam fail. Ia menambah ke jadual dan membiarkan formula jadual menghuraikan rentetan gaya \"0d 6h 44m\" kembali kepada minit. Versi baharu menulis minit secara terus.",
      ],
    },
    {
      "heading": "Membaca log semula: SUMIFS bagi setiap peringkat",
      "body": [
        "Dengan satu baris bagi setiap lawatan peringkat, masa bagi setiap peringkat untuk sesuatu unit ialah SUMIFS ke atas log. LET menamakan SKU sekali dan menambah kawalan `exists`, jadi unit tanpa baris log memaparkan kosong dan bukannya sifar. Sifar akan dibaca sebagai \"tidak mengambil masa\":",
        {},
        "Lajur perkakasan menjumlahkan dua status, stok masuk dan semakan perkakasan, kerana unit yang menunggu semakan pertamanya pada hakikatnya berada dalam baris gilir perkakasan. Menjumlahkan dan bukannya mengambil satu baris juga mengendalikan unit yang kembali ke sesuatu peringkat dua kali.",
      ],
    },
    {
      "heading": "Baris padanan terakhir: LOOKUP(2,1/…) berbanding MAXIFS",
      "body": [
        "Dua angka memerlukan entri log terkini bagi satu status untuk satu SKU dan bukannya jumlah: tarikh unit disiarkan untuk jualan, dan berapa lama ia kemudian menunggu sebelum terjual. Kedua-duanya menggunakan dua teknik berbeza.",
        "Bagi tarikh, `MAXIFS(Log[Change Timestamp], Log[Status], \"Posted\", Log[Barcode SKU], sku)` ialah jawapan yang kemas. Cap masa terkini ialah yang terbesar, dan MAXIFS menerima berbilang kriteria secara terus. Usia kemudiannya ialah `TODAY()` tolak tarikh itu selagi unit masih disiarkan.",
        "Bagi hari untuk terjual, nilai yang diperlukan bukan yang terbesar tetapi yang berada pada baris padanan terakhir: minit yang direkodkan pada baris \"Posted\", iaitu masa dari penyiaran hingga perubahan seterusnya, iaitu jualan. Ini menggunakan idiom LOOKUP lama:",
        {
          "caption": "Dibahagikan dengan 1,440 minit untuk mendapatkan hari.",
        },
        "Pembahagian itu menghasilkan tatasusunan yang bernilai 1 di mana kedua-dua syarat benar dan ralat #DIV/0! di tempat lain. LOOKUP yang mencari 2 dalam tatasusunan yang tidak pernah melebihi 1 akan jatuh ke entri numerik terakhir dan mengabaikan ralat, jadi ia memulangkan nilai daripada baris padanan terakhir. XLOOKUP dengan mod carian -1 melakukan kerja yang sama dengan lebih mudah dibaca di mana ia tersedia. Bentuk LOOKUP berfungsi dalam setiap versi dan tidak memerlukan kemasukan tatasusunan.",
      ],
    },
    {
      "heading": "Paparan harian, dan perangkap pengiraan",
      "body": [
        "Helaian pengurusan menukar log menjadi satu baris bagi setiap hari. `UNIQUE(INT(Log[Change Timestamp]))` menyenaraikan tarikh yang berbeza, kerana INT membuang masa dalam hari. COUNTIFS dengan `\">=\"&day` dan `\"<\"&day+1` mengira entri bagi setiap status dalam tetingkap itu, dan AVERAGEIFS mengambil purata minitnya.",
        "Kiraan itu menganggap memasuki peringkat seterusnya sebagai menyelesaikan peringkat sebelumnya: \"perkakasan selesai\" ialah bilangan unit yang berpindah ke semakan perisian pada hari itu. Itu cara yang munasabah untuk mengira penyelesaian. Namun ia mewujudkan perangkap untuk purata. Minit sesuatu baris milik status pada baris itu, jadi mengambil purata minit baris semakan perisian memberikan masa yang dihabiskan dalam semakan perisian, bukan dalam perkakasan. Apabila anda mengira peralihan sebagai penyelesaian, pastikan setiap purata membaca minit peringkat yang selesai, bukan peringkat yang dimasuki. Mudah tersasar satu lajur, dan hasilnya kelihatan sangat munasabah.",
      ],
    },
    {
      "heading": "Apa yang tidak dapat dilakukan pendekatan ini",
      "body": [
        "Wajar berterus terang tentang hadnya, kerana itulah sebab log seperti ini akhirnya memerlukan pangkalan data.",
        {
          "items": [
            "Makro mengimbas setiap baris pada setiap pengiraan semula. Dalam buku kerja dengan ribuan formula yang kerap dikira semula, itu beban yang berterusan, dan ia bertambah dengan senarai stok.",
            "Perubahan hanya direkodkan semasa makro berjalan. Salinan yang dibuka dengan makro dinyahdayakan, atau disunting dalam Excel untuk web di mana VBA tidak berjalan, mengubah status tanpa menulis baris log. Penjejak itu berpindah ke Microsoft 365 pada 31 Julai 2025, jadi ini had yang perlu diketahui. Saya tidak merekodkan bahawa ia menyebabkan sebarang jurang tertentu.",
            "`Environ(\"USERNAME\")` merekod log masuk Windows, bukan identiti yang disahkan. Log masuk mesin yang dikongsi muncul sebagai satu pengguna.",
            "Masa dalam peringkat semasa tidak direkodkan sehingga unit meninggalkannya, jadi kerja yang sedang berjalan tidak kelihatan dalam jumlah.",
            "Lajur cache ditemui melalui nombor lajur yang dikodkan secara tetap. Jika lajur disisipkan, makro akan menulis cachenya ke atas apa-apa yang berpindah ke kedudukan itu. Memetakan lajur mengikut teks pengepalanya mengelakkan kegagalan itu.",
          ],
        },
        "ITMS web yang menggantikan penjejak itu dibina oleh pembangun lain di syarikat tersebut. Ia menyimpan log audit perubahan medan dalam pangkalan datanya, dengan nilai lama, nilai baharu, masa dan pengguna log masuk yang membuat perubahan itu. Ini menghapuskan kebergantungan pada makro dan pada log masuk Windows.",
      ],
    },
  ],
};
