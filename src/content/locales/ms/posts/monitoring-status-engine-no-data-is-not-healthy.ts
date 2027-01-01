// Translated with Claude (Anthropic) at the owner's request, January 2027.
// Edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Tiada Data Tidak Bermakna Sihat: Mereka Bentuk Enjin Status Sistem Pemantauan Pelayan",
  "description": "Cara Infrastructure Operations Center memutuskan bahawa pelayan terputus: status tidak diketahui bagi data yang hilang, kegagalan yang disahkan, pemulihan lebih perlahan dan insiden berkumpulan.",
  "tags": [
    "Pemantauan",
    "Prometheus",
    "PostgreSQL",
    "Node.js",
    "Pengurusan Insiden",
    "Pentadbiran Pelayan",
  ],
  "seoTitle": "Enjin Status Pemantauan: Tiada Data Bukan Sihat",
  "sections": [
    {
      "heading": "Apa yang perlu diputuskan oleh enjin status?",
      "body": [
        "[Infrastructure Operations Center](/work/infrastructure-operations-center) memantau pelayan yang saya jaga untuk majikan saya. Prometheus mengumpulkan angka, dan Blackbox Exporter memeriksa laman web dan port. Kedua-duanya tidak menjawab soalan pada paparan dinding: adakah pelayan ini dalam keadaan baik?",
        "Jawapan itu datang daripada satu proses Node.js yang kecil. Setiap 15 saat, ia membaca angka semasa, menentukan status bagi setiap semakan, menggabungkan semakan menjadi satu status bagi setiap pelayan, dan membuka atau mengemas kini insiden dalam PostgreSQL. Kebanyakan reka bentuknya bertujuan mengurangkan kesilapan, dalam kedua-dua arah.",
        {
          "label": "Jawapan ringkas",
          "text": "Anggap data yang hilang sebagai status tersendiri, jangan sekali-kali sebagai sihat. Perlukan lebih daripada satu sampel gagal sebelum menyatakan sesuatu terputus, dan lebih banyak lagi sampel lulus sebelum menyatakannya pulih. Kumpulkan kegagalan yang bergantung antara satu sama lain, dan biarkan manusia, bukan perisian, menutup insiden.",
        },
      ],
    },
    {
      "heading": "Mengapa data yang hilang menjadi status tersendiri?",
      "body": [
        "Halaman pemantauan yang hijau kerana tiada apa-apa yang melapor lebih buruk daripada tiada halaman langsung, kerana orang mempercayainya. Jadi setiap semakan memulangkan satu daripada tiga keputusan: baik, gagal atau tiada data. Tiada data menjadi status tidak diketahui, dan ia sentiasa membawa sebab yang boleh ditindaki:",
        {
          "head": [
            "Situasi",
            "Apa yang dipaparkan",
          ],
          "rows": [
            [
              "Prometheus sendiri tidak dapat dicapai",
              "Tidak diketahui: Prometheus tidak menjawab",
            ],
            [
              "Sampel terakhir terlalu lama",
              "Tidak diketahui: keputusan sudah lapuk, berserta usianya",
            ],
            [
              "Sasaran belum pernah di-scrape",
              "Tidak diketahui: belum ada keputusan scrape",
            ],
            [
              "Tugas sandaran belum pernah melapor",
              "Tidak diketahui: tiada laporan sandaran pernah diterima",
            ],
            [
              "Tiada semakan didaftarkan untuk pelayan itu",
              "Menunggu sambungan",
            ],
          ],
          "caption": "Setiap jenis kesunyian ada penjelasannya sendiri.",
        },
        "Terlalu lama ada takrifnya: tiga kali selang semakan itu sendiri, dengan minimum 90 saat. Tanpa peraturan itu, sampel baik yang terakhir daripada pelayan yang sudah mati akan mengekalkannya hijau.",
      ],
    },
    {
      "heading": "Berapa banyak kegagalan menjadi gangguan?",
      "body": [
        "Satu semakan yang hilang adalah perkara biasa dalam mana-mana rangkaian. Secara lalai, semakan mesti gagal dua kali berturut-turut sebelum dikira kritikal, dan lulus tiga kali berturut-turut sebelum dikira pulih. Pemulihan sengaja dibuat lebih perlahan: perkhidmatan yang asyik bermula semula akan lulus sekali-sekala.",
        "Butiran yang mudah terlepas pandang ialah apa yang dikira sebagai kegagalan kedua. Enjin berjalan setiap 15 saat tetapi sampel semakan diambil setiap 30 saat, jadi sampel yang sama dibaca lebih daripada sekali. Jika penilaian yang dikira, gangguan akan disahkan daripada satu semakan gagal sahaja. Hanya sampel yang lebih baharu daripada yang terakhir menggerakkan pembilang:",
        {
          "caption": "Pembilang bergerak pada sampel baharu, bukan pada setiap penilaian.",
        },
        "Di antara dua keadaan itu, halaman ini jujur tentangnya: \"Gagal, belum disahkan (1/2)\" semasa menurun, dan \"Lulus semula, 1/3 semakan pemulihan lulus\" semasa naik. Dalam ujian penerimaan, HTTP 500 simulasi menjadikan sasarannya kritikal dalam 28 saat.",
      ],
    },
    {
      "heading": "Bagaimana beberapa semakan menjadi satu status?",
      "body": [
        "Setiap pelayan mempunyai semakan wajib dan semakan pilihan. Semakan wajib yang paling teruk menentukan status. Semakan pilihan boleh menurunkan pelayan yang sihat kepada amaran dan tidak lebih daripada itu, jadi semakan tambahan yang perlahan tidak akan melaporkan pelayan yang berfungsi sebagai terputus.",
        "Dua status mengatasi semakan. Pelayan dalam tempoh penyelenggaraan yang dirancang menunjukkan penyelenggaraan, dan pelayan yang belum diluluskan oleh sesiapa untuk dipantau menunjukkan menunggu. Kedua-duanya tidak membuka insiden.",
      ],
    },
    {
      "heading": "Bagaimana mengelakkan sepuluh insiden untuk satu kerosakan?",
      "body": [
        "Apabila pelayan pangkalan data berhenti, aplikasi di atasnya turut gagal. Pelayan dan perkhidmatan dihubungkan dalam satu jadual dengan hubungan \"bergantung pada\" dan \"dihoskan pada\", dan satu query rekursif bergerak sehingga dua langkah ke kedua-dua arah sebelum insiden baharu dibuka.",
        {
          "items": [
            "Jika sesuatu yang menjadi kebergantungan pelayan ini sudah mempunyai insiden terbuka, pelayan ini menyertai insiden itu sebagai terjejas.",
            "Jika sesuatu yang bergantung pada pelayan ini gagal dalam sepuluh minit terakhir, pelayan ini menyertai insiden itu sebagai kemungkinan punca asal. Aplikasi sering disahkan terputus beberapa saat sebelum pangkalan data yang diperlukannya.",
            "Jika pelayan yang sama gagal lagi semasa insidennya masih terbuka, insiden itu dibuka semula dengan satu nota. Tiada insiden kedua dibuat.",
          ],
        },
        "Nota yang ditulis setiap kali berakhir dengan ayat yang sama: ini ialah korelasi, bukan punca yang disahkan. Dua perkara yang gagal serentak ialah bukti, dan perisian tidak sepatutnya menjadikannya kesimpulan.",
      ],
    },
    {
      "heading": "Siapa yang memutuskan bahawa insiden sudah berakhir?",
      "body": [
        "Apabila setiap pelayan yang terjejas lulus semakan pemulihannya, insiden itu menjadi terkawal. Ia tidak menjadi selesai. Untuk menyelesaikannya, perlu ada seorang manusia, ringkasan bertulis, dan punca utama yang ditanda sebagai disahkan, disyaki atau tidak diketahui. Jika ada semakan yang masih gagal, permintaan itu ditolak dengan 409, dan mengatasinya mesti dilakukan secara jelas.",
        "Laporan insiden mengikut peraturan yang sama. Ia membandingkan angka sebelum kegagalan dengan jurnal pelayan itu sendiri, arahan terkini, kemas kini dan mula semula, lalu melabelkan jawapannya sebagai diketahui, berkemungkinan atau tidak diketahui. Arahan mula semula yang ditemui dalam log ialah diketahui. Bagi pelayan yang berhenti tanpa melalui proses tutup, puncanya berkemungkinan bekalan elektrik terputus atau ranap. Jika agen tidak melaporkan sebab, laporan menyatakan begitu.",
      ],
    },
    {
      "heading": "Apa yang akan saya periksa dalam mana-mana sistem pemantauan?",
      "body": [
        {
          "items": [
            "Hentikan pengumpul data dan lihat papan pemuka. Jika ada yang kekal hijau, data yang hilang sedang dibaca sebagai berita baik.",
            "Gagalkan satu semakan sekali. Tiada sesiapa patut dipanggil.",
            "Hentikan satu pangkalan data dan kira insidennya.",
            "Tanya apa yang memantau sistem pemantauan itu. Sistem ini berjalan pada satu mesin dan tidak dapat melaporkan gangguannya sendiri, jadi semakan uptime luaran masih disyorkan; perkara itu disenaraikan sebagai had pada halaman projek.",
          ],
        },
        "Sistem ini berjalan dengan Docker Compose di belakang Cloudflare Tunnel, susunan yang sama seperti [Neks Cloud](/work/neks-cloud), projek pelayan rumah saya sendiri. [Kajian kes](/work/infrastructure-operations-center/case-study) meliputi selebihnya: senarai tugas setiap pelayan, kemas kini dan terminal daripada pelayar, serta hak akses.",
      ],
    },
  ],
  "related": [
    {
      "label": "Infrastructure Operations Center",
    },
    {
      "label": "Inspection Hub",
    },
  ],
};
