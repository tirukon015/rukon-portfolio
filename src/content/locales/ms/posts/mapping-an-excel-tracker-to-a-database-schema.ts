// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apa yang Kekal Apabila Penjejak Excel Menjadi Aplikasi Web",
  "description": "Memetakan helaian, formula dan makro penjejak stok Excel kepada jadual sistem web penggantinya: apa yang dibawa tanpa perubahan, dan apa yang perlu dijadikan eksplisit.",
  "tags": [
    "Excel",
    "Reka Bentuk Pangkalan Data",
    "Migrasi",
    "Inventori",
    "Supabase",
    "Alat Dalaman",
  ],
  "seoTitle": "Memetakan Penjejak Excel kepada Pangkalan Data Aplikasi Web",
  "sections": [
    {
      "heading": "Soalannya, dan kerja siapa ini",
      "body": [
        "Jika anda menyelenggara hamparan operasi, lambat-laun anda akan ditanya bagaimana rupanya sebagai aplikasi. Artikel ini menjawab soalan itu bagi satu kes sebenar, dengan membandingkan Stock Tracker dalaman, buku kerja Excel yang saya bangunkan dan selenggara sejak Julai 2025, dengan ITMS web yang menggantikannya pada 2026.",
        {
          "label": "Atribusi",
          "text": "ITMS web direka dan dibina oleh pembangun lain di syarikat itu semasa saya terikat dengan projek lain. Segala-galanya di bawah tentang jadual dan kodnya menerangkan kerja mereka, pada tahap tinggi, sebagaimana yang saya tahu daripada menyelesaikan masalah dan menyelenggara sistem itu bersama mereka. Bahagian saya ialah hamparan itu, dan pengetahuan tentang proses yang menjadi asas kedua-duanya.",
        },
        "Nilai perbandingan ini ialah ia menunjukkan idea hamparan mana yang sebenarnya domain, kerana ia kekal utuh, dan yang mana merupakan penyelesaian sementara untuk medium itu, kerana ia hilang. Halaman projeknya ialah [/work/itms](/work/itms).",
      ],
    },
    {
      "heading": "Konsep demi konsep",
      "body": [
        {
          "head": [
            "Dalam penjejak",
            "Dalam ITMS web",
          ],
          "rows": [
            [
              "Helaian Ref tersembunyi; satu named range bagi setiap jenama untuk model",
              "Jadual rujukan untuk jenama, model, CPU, generasi, RAM, storan dan sumber; setiap baris mempunyai id, nama dan kod pendek; baris model menunjuk kepada jenamanya",
            ],
            [
              "Satu baris pada Receiving serta baris yang ditarik formula pada Technician untuk unit yang sama",
              "Satu rekod peranti yang memegang foreign key kepada jadual rujukan, nombor model, nombor siri, SKU kod bar, kunci SKU kumpulan dan atribut yang ditambah kemudian dalam proses",
            ],
            [
              "Formula nombor siri: COUNTIF baris di atas, huruf selepas 99",
              "Skema boleh lihat yang sama, tetapi nombor siri seterusnya ialah yang tertinggi sedia ada tambah satu, dan ia disimpan pada rekod",
            ],
            [
              "SKU kod bar dan kunci kumpulan dibina oleh formula TEXTJOIN",
              "Peraturan SKU yang disimpan: senarai medan tersusun bagi setiap pengecam, digabungkan tanpa pemisah untuk kod bar dan dengan sempang untuk kunci kumpulan",
            ],
            [
              "Lajur status diterbitkan daripada tanda jabatan, serta senarai juntai bawah untuk pengecualian",
              "Status pada peranti, dengan nama peringkat yang sama: Incoming Stock, Hardware Check, Software Check, QC Check, E-Comm, Posted, Sold",
            ],
            [
              "Helaian StatusLog ditulis oleh makro VBA, pengarang daripada log masuk Windows",
              "Jadual audit yang merekod medan, nilai lama, nilai baharu, masa dan pengguna log masuk, untuk peranti, jualan dan tuntutan waranti",
            ],
            [
              "Tanda terjual, cap tarikh jualan, senarai juntai bawah tempoh waranti dan tarikh tamat EDATE",
              "Rekod jualan berasingan dengan tempoh warantinya, dan jadual berasingan untuk tuntutan waranti",
            ],
            [
              "Memadam baris",
              "Jadual dan halaman tong sampah, supaya peranti yang dipadam boleh ditemui semula",
            ],
          ],
          "caption": "Pemetaan tahap tinggi. Lajur sebelah kanan ialah reka bentuk pembangun lain itu.",
        },
      ],
    },
    {
      "heading": "Apa yang kekal: domain",
      "body": [
        "Nama peringkat kekal perkataan demi perkataan, begitu juga kedua-dua pengecam. Itulah bukti paling kukuh bahawa ia model sebenar operasi itu dan bukannya tabiat hamparan. Jabatan-jabatan masih berfikir dalam \"QC Check\" dan \"Posted\", label masih membawa SKU kod bar, dan e-dagang masih mengira mengikut kunci kumpulan. Idea bahawa tindakan setiap jabatan sendiri menggerakkan unit ke hadapan diterangkan dalam [Memodelkan Saluran Pembaikan Semula Berbilang Peringkat dalam Excel](/blog/modelling-a-refurbishment-pipeline-in-excel), dan ia sama benarnya bagi sistem web seperti bagi buku kerja.",
        "Malah skema nombor siri juga kekal: DE99 masih diikuti DEA0. Label yang sudah dilekatkan pada laptop perlu terus masuk akal, jadi kesinambungan pengecam ialah keperluan, bukan pilihan.",
      ],
    },
    {
      "heading": "Apa yang hilang: penyelesaian sementara untuk medium",
      "body": [
        "Perubahan struktur terbesar ialah hilangnya helaian kedua. Dalam buku kerja, unit yang sama wujud dua kali: ditaip pada Receiving, kemudian ditarik mengikut kedudukan ke Technician, di mana lebih banyak nilai ditaip di sebelah formula. Dalam pangkalan data, peranti ialah satu rekod yang memperoleh medan semasa ia bergerak, jadi tiada serahan mengikut kedudukan yang boleh tersasar.",
        "Data rujukan tidak lagi menjadi kontrak rentetan. Dalam buku kerja, senarai model ditemui dengan memadankan teks jenama kepada nama, dan menambah satu bermakna menggunakan Name Manager, seperti yang diterangkan dalam [Senarai Juntai Bawah Bergantung dengan INDIRECT dan Named Range](/blog/dependent-drop-down-lists-excel-indirect-named-ranges). Dengan foreign key daripada model kepada jenama, menambah model bermakna menyisipkan baris, dan kesilapan taip tidak boleh menyebabkan senarai tergantung. Kod pendek berasingan pada setiap baris rujukan juga menggantikan pemotongan bahagian SKU daripada nama paparan dengan LEFT.",
        "Log audit tidak lagi bergantung pada klien. Log penjejak hanya wujud semasa makro berjalan pada Excel desktop seseorang, dan ia mempercayai log masuk Windows, yang dianggap sebagai had utamanya dalam [Merekod Setiap Perubahan Status dalam Excel dengan VBA](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time). Dalam sistem web, pengarangnya ialah akaun yang log masuk, dan rekod perubahan disimpan dalam pangkalan data bersebelahan data.",
      ],
    },
    {
      "heading": "Apa yang perlu dijadikan eksplisit",
      "body": [
        "Hamparan melakukan banyak kerja secara senyap, dan aplikasi perlu menghuraikan setiap satunya. Pengiraan semula ialah yang paling jelas. Dalam Excel, menukar jenama serta-merta mengubah SKU, nama dan kunci kumpulan. Dalam borang web, nilai-nilai itu dikira dalam kod daripada medan yang dipilih dan peraturan yang disimpan, dan ia perlu dikira semula setiap kali input berubah. Ini termasuk memutuskan apa yang berlaku kepada pengecam yang sudah dicetak.",
        "Konfigurasi menjadi data. Komposisi SKU dahulunya ialah apa sahaja yang dinyatakan formula, jadi mengubahnya bermakna menyunting formula dan mengisinya ke bawah. Dalam sistem web ia peraturan yang disimpan, jadi ia boleh berubah tanpa perubahan kod. Kosnya ialah perubahan pada peraturan kini menjejaskan SKU yang dijana selepas itu, yang memerlukan keputusan yang dahulunya dibuat secara tersirat oleh pengisian formula ke bawah.",
        "Identiti menjadi keperluan. Buku kerja tidak tahu apa-apa tentang siapa yang menggunakannya selain nama log masuk. Aplikasi web memerlukan akaun, log masuk, tetapan semula kata laluan dan perlindungan laluan sebelum ia boleh melakukan apa-apa langsung. Itu kerja sebenar yang tidak pernah diperlukan oleh hamparan.",
      ],
    },
    {
      "heading": "Kegunaan pemetaan ini",
      "body": [
        "Bagi sesiapa yang merancang peralihan yang sama, kaedah praktikalnya ialah menyenaraikan setiap helaian, formula dan makro dalam buku kerja dan mengasingkan setiap satu ke dalam salah satu daripada tiga kumpulan: domain (kekalkan nama dan maksud dengan tepat), penyelesaian sementara (gantikan dengan struktur yang menjadikan masalah itu mustahil), atau tingkah laku tersirat (tuliskannya, kerana aplikasi tidak akan melakukannya secara percuma). Melakukannya untuk penjejak menghasilkan hampir tepat jadual di atas.",
        "Bagi saya ia mempunyai kegunaan kedua. Apabila ITMS web berkelakuan tidak betul, mengetahui tingkah laku hamparan mana yang digantikan oleh sesuatu ciri sering menjadi cara paling cepat untuk memahami apa yang dijangka pengguna. Pencetakan label ialah satu contoh. Penjejak mencetak label NIIMBOT daripada SKU yang dijananya, dan ITMS web sedang disambungkan kepada Print Engine saya sendiri, yang memacu jenis pencetak yang sama, melalui geganti yang diterangkan dalam [Membenarkan Aplikasi Web Lain Mencetak Melalui Tab yang Terbuka](/blog/cross-app-printing-broadcastchannel-web-locks). Integrasi itu berada pada satu branch dan belum digabungkan.",
      ],
    },
  ],
};
