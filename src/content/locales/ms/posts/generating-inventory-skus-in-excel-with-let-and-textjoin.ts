// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menjana SKU Barcode dan Kumpulan dalam Excel daripada Lajur Spesifikasi",
  "description": "Cara tracker stok Excel membina nombor siri setiap jenama yang melepasi 99, SKU barcode dan kunci kumpulan varian daripada lajur spesifikasi dengan LET dan TEXTJOIN, dan di mana ID formula gagal.",
  "tags": [
    "Excel",
    "LET",
    "TEXTJOIN",
    "SKU",
    "Barcode",
    "Inventori",
  ],
  "seoTitle": "Menjana SKU Inventori dalam Excel dengan LET dan TEXTJOIN",
  "sections": [
    {
      "heading": "Masalahnya: setiap laptop memerlukan label sebelum banyak yang diketahui tentangnya",
      "body": [
        "Operasi laptop baik pulih menerima unit secara berkelompok, daripada lebih daripada satu sumber, dan setiap unit memerlukan label yang boleh diimbas pada hari ia tiba. Selepas itu, setiap jabatan mencari unit dengan mengimbasnya. Pasukan e-dagang juga memerlukan pengecam kedua: satu yang sama bagi setiap unit yang dijual sebagai listing yang sama, supaya Dell dengan 16 GB dan 512 GB boleh dikira sebagai satu produk di rak walaupun setiap unit mempunyai labelnya sendiri.",
        "Di sebuah syarikat teknologi Malaysia yang mantap, ini berjalan pada Stock Tracker dalaman, buku kerja Excel dengan makro yang saya kerjakan dan selenggara. Ia mula digunakan pada 1 Julai 2025 (halaman projek ialah [/work/itms](/work/itms)). Ia menjana tiga pengecam dengan formula dan tanpa makro: nombor siri setiap jenama, SKU barcode untuk label, dan kunci SKU kumpulan untuk varian e-dagang. Artikel ini menerangkan cara setiap satunya berfungsi, kes tepi yang ditemui, dan satu sifat yang menjadikan ID yang dijana formula berisiko. Contoh di bawah menggunakan nilai rekaan.",
      ],
    },
    {
      "heading": "Nombor siri setiap jenama yang terus berjalan melepasi 99",
      "body": [
        "Nombor siri ialah dua huruf pertama jenama ditambah kiraan berjalan bagi berapa banyak unit dengan prefix itu yang muncul di atas baris semasa. Versi pertama hanyalah prefix dan kiraan. Ia rosak secara visual pada 100: log perubahan tracker merekodkan kemas kini pada 1 Ogos 2025 untuk \"SKU update on over 100 units\" (DE99, kemudian DEA0, dan DEB0 pada 200). Ratusan dalam kiraan menjadi huruf, yang memastikan nombor siri kekal pendek:",
        {
          "caption": "Dipermudahkan daripada tracker. CHAR(65) ialah A, jadi 100 menjadi DEA0, 105 menjadi DEA5 dan 200 menjadi DEB0.",
        },
        "LET yang memastikan ini mudah dibaca. Tanpanya, `LEFT(Brand,2)` dan COUNTIF muncul tiga atau empat kali setiap satu dalam satu IF bersarang, dan perubahan pada satu salinan secara senyap terlepas yang lain. Dengan LET, setiap nilai perantaraan mempunyai nama, dan IF terakhir dibaca seperti peraturan yang dilaksanakannya.",
        "Skim ini mempunyai had yang wajar diketahui sebelum menirunya. Dua jenama yang namanya bermula dengan dua huruf yang sama akan berkongsi satu urutan. Senarai jenama dalam tracker tiada pasangan sebegitu, tetapi tiada apa yang menguatkuasakannya. Selepas Z (2,600 hingga 2,699), CHAR mengembalikan tanda baca, jadi skim ini mempunyai had atas. Nombor siri juga tidak dipad dengan sifar selepas huruf, jadi DEA5 dan DEA50 berbeza panjang. Itu tiada masalah untuk pengimbas, tetapi ia kelihatan salah dalam lajur yang diisih.",
      ],
    },
    {
      "heading": "SKU barcode: mencantumkan lajur spesifikasi dengan TEXTJOIN",
      "body": [
        "SKU label dibina daripada nombor siri dan lajur spesifikasi yang dipilih kakitangan penerimaan daripada drop-down: jenama, model, nombor model teks bebas, CPU dan generasi CPU. Formula hanya berjalan apabila jenama diisi, jadi baris yang separuh diisi kekal kosong dan tidak menghasilkan SKU separa yang mungkin dicetak seseorang.",
        {
          "caption": "Contoh rekaan: DE12 + LATI + 7400 + i7 + 8G menghasilkan DE12LATI7400i78G.",
        },
        "TEXTJOIN dengan `TRUE` sebagai argumen kedua melangkau sel kosong. SKU barcode tidak menggunakan pembatas, jadi ia tidak begitu penting di sini. Ia sangat penting untuk kunci kumpulan bersempang di bawah: dengan `&` dan sempang yang dikodkan terus, sel kosong meninggalkan sempang berganda dalam kunci, manakala TEXTJOIN hanya meninggalkannya.",
        "Nombor siri di hadapan itulah yang menjadikan SKU barcode unik. Bahagian spesifikasi hanya ada supaya seseorang boleh membaca secara kasar apa unit itu daripada label. Kebolehbacaan itu ada kosnya: nombor model yang panjang menolak SKU melebihi apa yang muat sebagai barcode 1D pada label terma kecil. Panduan pengguna tracker menerangkan sel maklumat yang bertukar merah apabila SKU terlalu panjang untuk dicetak sebagai barcode, dan menyuruh kakitangan memendekkan sel nombor model teks bebas. Pada 4 Ogos 2025, log perubahan menambah \"use of QR code for long SKU instead of barcode\". Kod QR memuatkan string yang sama dalam ruang yang jauh lebih kecil.",
      ],
    },
    {
      "heading": "Kunci SKU kumpulan: satu pengecam bagi setiap varian yang boleh dijual",
      "body": [
        "Pasukan e-dagang tidak perlu tahu unit yang mana. Mereka perlu tahu listing mana yang dimilikinya. Kunci kumpulan menggugurkan nombor siri dan hanya mengekalkan atribut yang dipilih pembeli, termasuk RAM, storan dan sama ada skrin sentuh, dicantum dengan sempang supaya kunci mudah dibaca:",
        {
          "caption": "Dipermudahkan. Contoh rekaan: SHP-LAT-7400-i7-8G-16-512-T. Bahagian pertama ialah lajur klasifikasi dua nilai dalam tracker.",
        },
        "Setiap unit dengan kunci yang sama ialah produk yang sama untuk tujuan listing. Ini menjadikan helaian ringkasan e-dagang satu formula pendek dan bukannya kiraan manual: `UNIQUE(FILTER(group keys, status is E-Comm or Posted))` menyenaraikan setiap varian sekali, dan COUNTIFS di sebelahnya mengira berapa banyak kunci itu yang kini berada dalam dua status tersebut. Log perubahan mencatatkan SKU kumpulan pada 17 Jun 2025, sebelum mula digunakan.",
        "Pemotongan lebar tetap mempunyai keanehan yang wajar diuji. `LEFT(RAM, 2)` menukar \"16GB\" kepada \"16\" tetapi \"8GB\" kepada \"8G\". Kedua-duanya masih unik, jadi pengumpulan berfungsi, tetapi kunci kurang konsisten daripada rupanya. Apabila membina kunci seperti ini, tuliskan setiap nilai yang benar-benar boleh muncul dalam setiap lajur dan semak apa yang dilakukan pemotongan kepada setiap satunya.",
      ],
    },
    {
      "heading": "Mengapa ID yang dijana formula rapuh",
      "body": [
        "Formula nombor siri mengira baris yang sepadan di atas baris semasa. Ini bermakna nombor siri ialah fungsi kedudukan baris, bukan fakta yang disimpan. Jika baris dipadam, atau jadual diisih, setiap nombor siri kemudian dengan prefix yang sama dikira semula. Label yang sudah dilekatkan pada laptop tidak. Saya tidak menemui rekod dalam buku kerja bahawa ini pernah menyebabkan masalah, dan operasi kebanyakannya menambah baris di hujung. Tetapi ia sifat formula itu, dan ia perkara pertama yang akan saya amaran kepada sesiapa yang meniru corak ini.",
        "Mitigasi biasa dalam Excel semuanya melibatkan menukar nilai yang dikira kepada nilai yang disimpan: tampal sebagai nilai sebaik sahaja ditetapkan, atau biarkan makro menulisnya apabila baris dicipta. Setiap satunya melepaskan perkara yang menjadikan formula itu menarik, iaitu tiada siapa perlu ingat untuk melakukan apa-apa.",
        {
          "label": "Panduan umum",
          "text": "Nilai yang dicetak dan dilekatkan pada objek fizikal tidak boleh sekali-kali dikira semula. Terbitkannya sekali, kemudian simpan.",
        },
      ],
    },
    {
      "heading": "Apa yang dibawa ke ITMS web",
      "body": [
        "Pada 2026, sebuah syarikat teknologi Malaysia yang mantap memindahkan aliran kerja ini ke aplikasi web. Ia dibina oleh pembangun lain di syarikat itu, bukan oleh saya; saya menyelesaikan masalah dan menyelenggaranya bersama mereka. Dua pengecam yang sama kekal, dan dua kelemahan tracker ditangani dalam reka bentuk itu. Skim nombor siri yang kelihatan adalah sama (prefix, kemudian huruf selepas 99), tetapi nombor siri seterusnya diterbitkan daripada nombor siri sedia ada tertinggi bagi prefix itu dan disimpan pada rekod peranti, jadi ia tidak bergantung pada susunan baris. Komposisi SKU barcode dan kunci kumpulan tidak lagi dikodkan terus dalam formula. Ia ialah senarai medan tersusun dalam konfigurasi, dicantum tanpa pemisah untuk barcode dan dengan sempang untuk kunci kumpulan.",
        "Pencetakan juga berpindah. Label dicetak daripada tracker pada pencetak NIIMBOT, dan sistem web mencetak kedua-dua SKU melalui [RPOMS Print Engine](/work/rpoms-print-engine), projek saya sendiri, yang memacu jenis pencetak yang sama melalui Web Bluetooth. Bahagian itu diterangkan dalam [Mencetak Label daripada Pelayar melalui Web Bluetooth](/blog/printing-labels-from-the-browser-over-web-bluetooth). Cara tracker kemudian menjejak setiap SKU melalui jabatan-jabatan diterangkan dalam [Merekodkan Setiap Perubahan Status dalam Excel dengan VBA](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time).",
      ],
    },
  ],
};
