// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengira Kerja Sekali: Serahan Mengikut Kuantiti, Penerimaan Mengikut Nombor Siri",
  "description": "Cara sistem Router Retest & Distribution merekod serahan mengikut kuantiti dan pemulangan mengikut nombor siri tanpa kiraan berganda, dengan trigger PostgreSQL dan kunci baris menghalang pemulangan berlebihan.",
  "tags": [
    "PostgreSQL",
    "Pemodelan Data",
    "Trigger",
    "Keserentakan",
    "Perisian Operasi",
    "Pembaikpulihan",
  ],
  "seoTitle": "Mengira Kerja Sekali: Kuantiti Keluar, Nombor Siri Masuk",
  "sections": [
    {
      "heading": "Bagaimana rupa aliran kerja di lantai pengeluaran?",
      "body": [
        "Di barisan pembersihan dan ujian semula router, penyelia menyerahkan kelompok router kepada kakitangan, kakitangan membersihkannya, dan penyelia mendaftar masuk semula setiap satu dengan kategori akhirnya. [Sistem Router Retest & Distribution](/work/router-retest-distribution) merekodkan kedua-dua arah, dan dua laporan harian datang daripada rekod tersebut: pencapaian pembersihan bagi setiap orang (mata berbanding sasaran) dan pengisihan (berapa banyak router dimuktamadkan, dihantar dan masih tersedia).",
        "Versi pertama mengimbas setiap nombor siri semasa keluar dan juga semasa kembali. Aliran kerja kemudiannya direka bentuk semula supaya serahan hanya merekodkan kuantiti bagi setiap tahap pembersihan dan pengimbasan nombor siri bermula apabila router kembali.",
      ],
    },
    {
      "heading": "Mengapa serahkan mengikut kuantiti tetapi terima mengikut nombor siri?",
      "body": [
        "Semasa serahan, yang penting ialah berapa banyak router bagi setiap tahap pembersihan yang diambil seseorang; unit individu yang mana tidak mengubah kerja atau mata sesiapa. Semasa pemulangan, identiti penting: setiap router mesti didaftarkan, diberikan model, diperiksa, dikategorikan, kemudian dibungkus dan dihantar tepat sekali.",
        "Jadi kedua-dua arah ialah rekod yang berbeza:",
        {
          "head": [
            "Rekod",
            "Granulariti",
            "Membawa mata?",
            "Fakta utama",
          ],
          "rows": [
            [
              "Distribution",
              "Satu baris bagi setiap pekerja, tahap dan penghantaran",
              "Ya, dibekukan semasa dicipta",
              "pekerja, tahap pembersihan, kuantiti, mata setiap router, jumlah mata, tarikh kerja",
            ],
            [
              "Receipt",
              "Satu baris bagi setiap nombor siri yang dipulangkan",
              "Tidak, mengikut reka bentuk",
              "router, disiapkan oleh, diperiksa oleh, kategori akhir, tarikh",
            ],
          ],
          "caption": "Kerja keluar dan kerja kembali dimodelkan secara berasingan.",
        },
        "Penyelia boleh memasukkan lima router pada satu tahap dan tiga pada tahap lain untuk orang yang sama dalam satu penghantaran; ia disimpan sebagai satu baris bagi setiap tahap, semua baris bersama-sama, dengan mata dikira serentak.",
      ],
    },
    {
      "heading": "Bagaimana itu menghalang mata daripada dikira dua kali?",
      "body": [
        "Jadual receipt tiada lajur mata. Pencapaian pembersihan dikira hanya daripada distribution, dan pengisihan hanya daripada receipt, jadi tiada laporan boleh menambah mata router yang sama dua kali, walau bagaimana pun kedua-dua jadual itu di-join kemudian. Ini jaminan struktur, bukan peraturan dalam kod aplikasi yang mungkin dilupakan oleh pertanyaan masa depan.",
        "Mata itu sendiri dilindungi dengan cara yang sama. Pangkalan data menguatkuasakan `total_points = quantity × points_per_router` dengan kekangan check, dan trigger update menolak sebarang perubahan pada pekerja, tahap, kuantiti, mata atau tarikh kerja sesuatu distribution. Entri yang salah dibatalkan dengan sebab dan dimasukkan semula; baris yang dibatalkan kekal, berhenti dikira, dan log audit merekodkan siapa yang melakukannya.",
      ],
    },
    {
      "heading": "Bagaimana sistem tahu berapa banyak router yang masih dipegang seseorang?",
      "body": [
        "Kerja tertunggak diterbitkan, tidak pernah disimpan: kuantiti yang diserahkan kepada seseorang (baris aktif sahaja) tolak receipt yang telah disiapkannya. Fungsi SQL kecil mengiranya, dan baris daripada aliran kerja berasaskan imbasan yang terdahulu dikira dalam formula yang sama, jadi sejarah sebelum reka bentuk semula masih seimbang.",
        {
          "caption": "Tertunggak = diserahkan − dipulangkan (dipermudahkan: fungsi production juga mengira baris legasi).",
        },
        "Lajur baki yang disimpan lebih pantas dibaca, tetapi ia boleh menyimpang daripada baris yang diringkaskannya. Dengan beberapa penyelia dan indeks separa pada baris aktif, kiraan terbitan itu murah, dan ia tidak boleh bercanggah dengan rekod. Penaakulan yang sama mendasari [penerbitan inventori daripada lejar](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) dalam RPOMS.",
      ],
    },
    {
      "heading": "Apa yang menghalang dua imbasan daripada memulangkan lebih daripada yang diserahkan?",
      "body": [
        "Receipt ditolak apabila pekerja yang menyiapkan tiada apa-apa yang tertunggak. Memeriksa perkara itu dalam kod aplikasi mempunyai race: dua penyelia yang mengimbas router terakhir untuk orang yang sama pada saat yang sama boleh kedua-duanya membaca \"satu tertunggak\" dan kedua-duanya memasukkan. Oleh itu, semakan terletak dalam trigger `before insert` pada jadual receipt, dan ia mengunci baris pekerja terlebih dahulu:",
        {
          "caption": "Pemulangan serentak untuk orang yang sama disirikan oleh kunci baris.",
        },
        "Transaksi kedua menunggu kunci, kemudian mengira semula selepas transaksi pertama di-commit, dan ditolak. Trigger yang sama menolak router yang dipersarakan dan router yang sudah ada dalam stok, dan begitulah imbasan pendua dikesan walaupun semakan pendua pelayar sendiri dipintas. Setiap imbasan juga membawa kunci idempotensi dengan kekangan unik, jadi cubaan semula rangkaian bagi imbasan yang sama tidak boleh mencipta receipt kedua.",
      ],
    },
    {
      "heading": "Bagaimana dengan data daripada aliran kerja lama?",
      "body": [
        "Reka bentuk semula menambah jadual dan lajur; ia tidak membuang apa-apa. Baris daripada aliran kerja berasaskan imbasan kekal sebagai sejarah baca sahaja: mata mereka masih dikira pada tarikh asal dan router yang dimuktamadkan masih boleh dihantar. Apabila router yang masih terbuka dalam tugasan lama diterima di bawah aliran kerja baharu, tugasan lama ditutup dan dipautkan kepada receipt baharu, jadi router itu dikira sekali.",
        "Pemadaman disekat oleh trigger pada setiap jadual, dan jadual append-only turut menyekat kemas kini. Suite ujian menggunakan migrasi reka bentuk semula ke atas data sedia ada, dan begitulah aliran kerja teras berubah tanpa menulis semula sebarang rekod sejarah.",
      ],
    },
    {
      "heading": "Bilakah pemisahan ini wajar ditiru?",
      "body": [
        {
          "items": [
            "Apabila identiti sesuatu item tidak penting di satu pihak serahan tetapi penting di pihak yang lain: rekodkan setiap pihak pada granulariti yang sebenarnya dimilikinya.",
            "Apabila nilai seperti mata atau wang milik satu event, letakkannya hanya pada jadual event itu, supaya join kemudian tidak boleh menggandakannya.",
            "Apabila invarian merangkumi beberapa baris (tertunggak mesti kekal tidak negatif), kuatkuasakannya dalam pangkalan data dengan kunci pada baris yang mewakili sumber dikongsi, bukan dalam kod aplikasi yang membaca kemudian menulis.",
          ],
        },
        "Maklumat lanjut tentang sistem ini, stesen imbasannya dan laporannya ada pada [halaman projek](/work/router-retest-distribution).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek Router Retest & Distribution",
    },
  ],
};
