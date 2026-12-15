// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memodelkan Saluran Pembaikan Semula Berbilang Peringkat dalam Excel",
  "description": "Mengikuti satu laptop melalui penjejak stok Excel: semakan kelengkapan semasa penerimaan, senarai serahan automatik, status daripada tanda jabatan, kiraan e-dagang dan waranti EDATE.",
  "tags": [
    "Excel",
    "Inventori",
    "Aliran Kerja",
    "XLOOKUP",
    "EDATE",
    "Dynamic Arrays",
  ],
  "seoTitle": "Saluran Inventori Berbilang Peringkat dalam Excel",
  "sections": [
    {
      "heading": "Masalahnya: satu unit, beberapa jabatan, satu buku kerja",
      "body": [
        "Laptop yang dibaik pulih di sebuah syarikat teknologi Malaysia yang mantap melalui penerimaan, semakan perkakasan, semakan perisian, kawalan kualiti, dan pasukan e-dagang yang menyiarkannya untuk jualan, sehingga ia terjual dan warantinya bermula. Setiap jabatan perlu melihat baris gilirnya sendiri, dan pihak pengurusan memerlukan kiraan dan masa merentasi semuanya. Sebelum adanya sistem web, semua ini berjalan dalam Stock Tracker dalaman, buku kerja Excel berdaya makro yang saya bangunkan dan selenggara sejak ia mula digunakan pada 1 Julai 2025 (halaman projek: [/work/itms](/work/itms)).",
        "Artikel ini mengikuti satu unit melalui buku kerja itu dan menunjukkan formula pada setiap langkah. Pengecam dan log audit mempunyai artikel tersendiri, jadi di sini ia hanya muncul di tempat saluran ini menggunakannya. Semua nilai contoh adalah rekaan, dan harga tidak dimasukkan.",
        {
          "steps": [
            "Penerimaan",
            "Serahan apabila lengkap",
            "Semakan perkakasan",
            "Semakan perisian",
            "Semakan QC",
            "E-Comm",
            "Posted",
            "Terjual, waranti bermula",
          ],
          "caption": "Peringkat-peringkat seperti yang dinamakan oleh penjejak.",
        },
      ],
    },
    {
      "heading": "Penerimaan: semakan kelengkapan sebelum apa-apa bergerak",
      "body": [
        "Kakitangan penerimaan memasukkan unit daripada senarai juntai bawah: sumber, jenama, model (bergantung pada jenama), CPU dan generasi, serta nombor model dalam teks bebas. Formula mengisi nombor siri, nama yang mudah dibaca dan SKU kod bar, seperti yang diterangkan dalam [Menjana SKU Kod Bar dan Kumpulan dalam Excel](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin).",
        "Lajur terakhir ialah pintu kawalannya. Ia hanya menyatakan unit sedia untuk bergerak setelah setiap sel wajib diisi:",
        {
          "caption": "Tujuh sel: nombor siri, sumber, jenama, model, nombor model, CPU dan generasi.",
        },
        "Baris yang separuh diisi tidak pernah sampai kepada juruteknik. Pembilang bagi setiap jenama di bahagian atas helaian (COUNTIFS bagi setiap jenama) memberikan pasukan penerimaan gambaran pantas tentang apa yang telah tiba. Kotak imbasan mencari unit mengikut kod barnya dengan XLOOKUP. Selepas permintaan pengguna pada Ogos 2025, ia juga memulangkan alamat sel unit itu dengan `ADDRESS(MATCH(...))`, supaya kakitangan boleh terus melompat ke baris tersebut.",
      ],
    },
    {
      "heading": "Serahan: baris gilir yang dibina formula pada helaian seterusnya",
      "body": [
        "Helaian juruteknik tidak menyalin baris. Lajur SKUnya menarik unit ke-k yang ditanda \"To be check\" daripada penerimaan, dan setiap atribut lain dicari menggunakan SKU itu:",
        {
          "caption": "Dipermudahkan. k datang daripada ROWS($L$3:L4), yang bertambah satu bagi setiap baris.",
        },
        "RAM dan SSD dimasukkan di sini dan bukannya semasa penerimaan, kerana juruteknik yang mengesahkannya. Nama paparan kemudian dibina semula dengan `TEXTJOIN(\" / \", TRUE, name, ram, ssd)`.",
        "Corak ini mempunyai satu risiko sedia ada yang wajar diketahui. Lajur yang dicari ialah formula yang dikunci pada kedudukan dalam baris gilir, tetapi lajur yang ditaip oleh juruteknik (tanda, RAM, nota) ialah nilai biasa yang terletak di sebelahnya. Jika unit yang lebih awal dalam penerimaan tidak lagi melepasi pintu kawalan, atau baris disisipkan di atasnya, bahagian formula beralih satu baris manakala bahagian yang ditaip tidak. Saya tiada rekod perkara itu berlaku, tetapi itulah jenis ketidakpadanan yang menjadi sasaran rombakan Januari 2026, yang diterangkan dalam log perubahannya sebagai \"to minimize human error\". Pendekatannya ialah memindahkan suntingan ke helaian kemas kini yang berasingan.",
      ],
    },
    {
      "heading": "Status daripada tanda jabatan",
      "body": [
        "Setiap jabatan mempunyai lajur tanda (perkakasan, perisian, QC, e-dagang), dan ada tanda terjual. Status diterbitkan daripada tanda-tanda itu dan bukannya ditaip, jadi jabatan yang melakukan kerja merekodkannya dengan menanda lajurnya sendiri:",
        {
          "caption": "Pseudokod IF bersarang. Setiap ujian menyemak sel tanda untuk tanda semak.",
        },
        "Status menamakan baris gilir tempat unit sedang menunggu, bukan kerja yang baru dilakukan: setelah perkakasan ditanda, unit berada dalam \"Software Check\". Pemformatan bersyarat mewarnakan setiap status, jadi juruteknik boleh mengimbas lajur itu untuk mencari warnanya. Perubahan status itulah yang direkodkan oleh makro perekodan dalam [Merekod Setiap Perubahan Status dalam Excel dengan VBA](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time).",
        "Dalam salinan April 2026, lajur status juga membawa senarai juntai bawah status. Senarai itu termasuk keadaan pengecualian seperti menghantar unit keluar atau menyumber luar pembaikan, yang tidak dapat dinyatakan oleh tanda, dan hanya sebahagian baris yang masih memegang formula itu. Status yang dipacu tanda dan status yang dipilih secara manual wujud bersama, yang biasa bagi buku kerja yang telah berdepan pengecualian sebenar.",
      ],
    },
    {
      "heading": "E-dagang: mengira varian, dan usia",
      "body": [
        "Pasukan e-dagang bekerja daripada helaian ringkasan yang mengira varian yang boleh dijual dan bukannya unit. Ia menyenaraikan setiap kunci SKU kumpulan yang mempunyai sebarang unit dalam status E-Comm atau Posted sekali sahaja, dan mengiranya:",
        {
          "caption": "Tanda + di dalam FILTER ialah OR bagi dua syarat.",
        },
        "Setelah disiarkan, tarikh siaran unit itu datang daripada log audit (`MAXIFS` cap masa log bagi SKU itu dan status Posted). Usia ialah `TODAY()` tolak tarikh itu selagi unit masih disiarkan, dan pemformatan bersyarat pada sel SKU menggunakan nilai usia itu. Helaian kemas kini juga memecahkan stok mengikut jenama dan peringkat, jadi kiraan bagi setiap jabatan kelihatan dalam satu grid.",
      ],
    },
    {
      "heading": "Terjual: tarikh yang dicap dan waranti EDATE",
      "body": [
        "Jualan dibuat daripada butang Sold (makro yang meminta kod bar, ditambah dalam versi 7 sebelum mula digunakan) atau dengan menanda lajur terjual. Satu event helaian sepatutnya mencap tarikh hari ini ke dalam sel tarikh jualan apabila tanda ditetapkan, tetapi hanya jika sel itu kosong, jadi membetulkan tanda kemudian tidak mengalihkan tarikh jualan. Dalam salinan April 2026, nombor lajur yang dikodkan secara tetap dalam pengendali itu telah tersasar daripada lajur terjual, satu mod kegagalan yang dibincangkan dalam [Mengapa VBA Saya Memetakan Lajur Mengikut Nama Pengepala](/blog/vba-map-columns-by-header-name-not-column-number).",
        "Tempoh waranti ialah senarai juntai bawah dengan nilai \"3 Months\", \"6 Months\" dan \"12 Months\". Tarikh tamat membaca nombor daripada teks dan menambahnya dengan EDATE:",
        {},
        "Dua butiran kecil wajar ditiru. Menambah ruang sebelum FIND bermakna nilai tanpa ruang, seperti \"12\" sahaja, masih boleh dihurai dan bukannya memulangkan ralat. `- 1` terakhir menjadikan waranti tiga bulan yang dijual pada 15 Mac tamat pada 14 Jun, bukan 15 Jun. EDATE juga mengendalikan hujung bulan dengan betul, sesuatu yang tidak dilakukan dengan menambah blok 30 hari.",
        "Pihak pengurusan melihat jualan pada senarai terjual, yang dibina dengan corak INDEX/SMALL(IF(...)) yang sama seperti baris gilir juruteknik tetapi ditapis pada tanda terjual, dan helaian harian yang mengira penyelesaian bagi setiap jabatan daripada log. Apabila sebuah syarikat teknologi Malaysia yang mantap memindahkan saluran ini ke dalam ITMS web pada 2026, yang dibina oleh pembangun lain di syarikat itu, nama peringkat yang sama turut dibawa. Bagaimana bahagian lain buku kerja dipetakan kepada jadual pangkalan data dibincangkan dalam artikel berasingan dalam siri ini.",
      ],
    },
  ],
};
