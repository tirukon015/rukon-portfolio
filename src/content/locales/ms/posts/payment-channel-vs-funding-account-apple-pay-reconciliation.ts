// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple Pay Bukan Bank: Saluran Pembayaran, Akaun Sumber Dana dan Penyelarasan Rekod Berganda",
  "description": "Satu pembelian boleh tiba sebagai ketikan Apple Pay dan sekali lagi sebagai rekod bank. Mengasingkan cara anda membayar daripada sumber wang, dan menggabungkan pendua.",
  "tags": [
    "Pemodelan Data",
    "Penyelarasan",
    "Pengesanan Pendua",
    "Apple Pay",
    "SwiftData",
    "Kewangan Peribadi",
  ],
  "seoTitle": "Menyelaraskan Rekod Apple Pay dan Bank dalam Aplikasi Belanja",
  "sections": [
    {
      "heading": "Pembelian yang sama, direkodkan dua kali",
      "body": [
        "Dalam [SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, sesuatu perbelanjaan boleh tiba dari beberapa tempat: tangkapan skrin pengesahan pembayaran yang dikongsi, foto resit, kemasukan manual, atau ketikan Apple Pay yang direkodkan oleh automasi Shortcuts. Masalahnya, satu pembelian sebenar sering menghasilkan lebih daripada satu daripadanya. Anda mengetik telefon di kaunter, rekod Apple Pay masuk, dan sehari kemudian aplikasi bank anda menunjukkan debitnya sendiri untuk amaun yang sama. Kongsi kedua-duanya dan aplikasi yang naif akan mengira pembelian itu dua kali.",
        "Sebelum masalah itu dapat diselesaikan, ada satu masalah pemodelan. \"Apple Pay\" dan \"Maybank\" bukanlah dua jawapan alternatif kepada soalan yang sama. Artikel ini merangkumi kedua-duanya: bagaimana SpenDrop memodelkan pembayaran, dan bagaimana ia mengenal pasti dan menggabungkan rekod kedua bagi pembayaran itu. Ia untuk sesiapa yang membina penjejakan perbelanjaan, pemadanan suapan bank atau mana-mana sistem yang menerima peristiwa yang sama daripada lebih daripada satu sumber.",
      ],
    },
    {
      "heading": "Dua soalan, dua medan",
      "body": [
        "Sesuatu pembayaran menjawab dua soalan berasingan, dan aplikasi menyimpannya secara berasingan.",
        "Payment Channel ialah cara ia dibayar: Apple Pay, pembayaran QR, DuitNow QR, pindahan bank, perbankan dalam talian, kad, e-dompet, tunai, lain-lain atau tidak diketahui. Funding Account ialah dari mana wang itu datang: bank tertentu, baki e-dompet, atau tunai. Pembelian Apple Pay mempunyai saluran Apple Pay dan akaun sumber dana bank yang mengeluarkan kad itu. Pembayaran DuitNow QR daripada aplikasi bank mempunyai saluran DuitNow QR dan bank itu sebagai akaun sumber dananya.",
        "Mengasingkannya juga membetulkan laporan. Dengan satu medan \"kaedah pembayaran\", pecahan menunjukkan Apple Pay seolah-olah ia sebuah bank dan menyembunyikan bank mana yang sebenarnya membayar. Dengan dua medan, tab Breakdown boleh menjawab kedua-dua \"bagaimana saya membayar?\" dan \"akaun mana yang membiayai perbelanjaan saya?\". Pada skrin, perbelanjaan Apple Pay dipaparkan sebagai \"Apple Pay • CIMB\" dengan kedua-dua logo, dan parser mengisi awal nota dengan \"Paid via Apple Pay • CIMB\" apabila skrin menamakan bank di sebalik kad itu.",
        {
          "label": "Jangan sekali-kali meneka saluran",
          "text": "Komen sumber pada PaymentChannel menyatakan peraturannya: jika saluran tidak dapat dikenal pasti dengan pasti, gunakan Unknown. Nama kad seperti \"Visa Debit\" sahaja tidak cukup untuk menyatakan bagaimana ia digunakan, jadi ia menghasilkan Unknown. Unknown ialah nilai yang sah dan jujur; tekaan yang salah akan mencemarkan setiap laporan yang dibina di atasnya.",
        },
        "Tiga nilai saluran yang lebih baharu, DuitNow QR, Online Banking dan E-Wallet, ditambah tanpa menamakan semula mana-mana nilai mentah yang disimpan, jadi rekod sedia ada mengekalkan maknanya. Sejak versi 1.4.0, akaun sumber dana ialah rekod sebenar dan bukannya teks, dengan wang masuk dan keluar direkodkan bagi setiap akaun dan sengaja tanpa medan baki.",
      ],
    },
    {
      "heading": "Mencari rekod yang satu lagi",
      "body": [
        "Sebelum perbelanjaan disimpan daripada skrin semakan, aplikasi mencari perbelanjaan sedia ada yang mewakili pembayaran dunia sebenar yang sama. Oleh kerana kebenaran Apple Pay dan pengeposan bank boleh berselang sehari atau lebih, carian bermula secara luas: ia mengambil sehingga 20 perbelanjaan sedia ada dengan amaun yang sama tepat yang bertarikh dalam lingkungan 48 jam sebelum atau selepas yang baharu. Kemudian ia menggunakan empat peraturan mengikut urutan, dan yang pertama sepadan menang:",
        {
          "head": [
            "Peraturan",
            "Syarat (antara calon beramaun sama dalam ±48 j)",
            "Keyakinan",
          ],
          "rows": [
            [
              "1. Rujukan sama",
              "Kedua-duanya mempunyai rujukan transaksi dan ia sama (tidak peka huruf besar/kecil)",
              "1.00",
            ],
            [
              "2. Peniaga sama, hari sama",
              "Nama peniaga sepadan, atau satu mengandungi yang lain, mengabaikan \"Unknown\"; hari kalendar yang sama",
              "0.95",
            ],
            [
              "3. Apple Pay dan bank",
              "Rekod sedia ada ialah Apple Pay, atau mempunyai akaun sumber dana yang diketahui; hari kalendar yang sama",
              "0.90",
            ],
            [
              "4. Hampir dari segi masa",
              "Dalam lingkungan 2 jam antara satu sama lain",
              "0.85",
            ],
          ],
          "caption": "Daripada TransactionReconciliationEngine.findMatch.",
        },
        "Tetingkap ±48 jam hanyalah carian calon. Peraturan Apple Pay dan bank itu sendiri memerlukan kedua-dua rekod jatuh pada hari kalendar yang sama; komen kodnya menyebut 24 jam, tetapi semakannya ialah perbandingan hari yang sama. Jadi ketikan lewat pada hari Isnin dan pengeposan bank pada hari Rabu diambil sebagai calon tetapi hanya akan dipadankan jika kedua-duanya berkongsi rujukan atau ditangkap oleh peraturan lain di atas. Saya lebih rela terlepas pasangan itu dan membiarkan pengguna membuat keputusan daripada menggabungkan dua pembayaran yang benar-benar berasingan dengan amaun yang sama.",
        "Fungsi yang sama memacu amaran pendua, jadi tangkapan skrin yang dikongsi dua kali ditangkap oleh peraturan 1 apabila ia mempunyai rujukan, dan oleh peraturan 2 atau 4 apabila tiada. Rekod Money In dan Money Out mempunyai pengesan pendua sendiri dengan pendekatan yang sama.",
      ],
    },
    {
      "heading": "Menggabungkan tanpa kehilangan apa-apa",
      "body": [
        "Apabila padanan ditemui, skrin semakan tidak membuat keputusan. Ia memaparkan \"Existing Transaction Detected\" bersama sebabnya (contohnya, rujukan yang serupa sudah direkodkan) dan tiga pilihan: \"Reconcile with Existing (Recommended)\", \"Add as Separate Transaction\" dan Cancel.",
        "Penyelarasan tidak menggantikan rekod sedia ada. Ia hanya mengisi apa yang tiada pada rekod itu:",
        {
          "items": [
            "saluran pembayaran, jika yang sedia ada ialah Unknown",
            "akaun sumber dana dan instrumen pembiayaan, jika tidak diketahui atau kosong",
            "peniaga, jika ia \"Unknown\" atau kosong",
            "rujukan transaksi dan imej resit, jika tiada",
            "nota, ditambah dan bukannya ditimpa",
          ],
        },
        "Rekod itu kemudian ditandakan sebagai telah diselaraskan. Ketikan Apple Pay yang tahu peniaga tetapi tidak tahu bank, digabungkan dengan tangkapan skrin bank yang tahu bank dan rujukan, menjadi satu perbelanjaan yang tahu kesemuanya, dikira sekali.",
      ],
    },
    {
      "heading": "Fungsi yang tidak pernah dipanggil",
      "body": [
        "Versi terdahulu mempunyai rutin pembersihan yang mengimbas seluruh pangkalan data, mencari pasangan yang kelihatan seperti pendua, menggabungkannya dan memadam rekod kedua. Ia masih ada dalam kod sumber, ditanda deprecated, dengan komen yang menerangkan sebabnya: ia memadam perbelanjaan tanpa bertanya kepada pengguna, dan ia sengaja tidak dipanggil di mana-mana. Pengawalnya enggan menggabungkan mana-mana rekod yang membawa pembahagian, pembayar yang berbeza atau bayaran balik yang dipautkan, kerana memadam salah satu daripadanya akan memusnahkan hubungan yang terikat padanya secara senyap, dan dua ujian sengaja memanggilnya untuk menyemak bahawa ia tidak pernah menggabungkan perbelanjaan kongsi.",
        "Itulah peraturan yang kini diikuti oleh bahagian lain aplikasi. Semakan pendua memberi amaran dan menawarkan penggabungan; ia tidak pernah memadam dengan sendirinya.",
      ],
    },
    {
      "heading": "Had",
      "body": [
        "Pemadanan adalah berdasarkan amaun yang tepat, jadi rekod bank yang berbeza daripada amaun Apple Pay disebabkan yuran atau penukaran mata wang tidak akan ditemui. Pemadanan peniaga berasaskan subrentetan dan boleh tertipu oleh nama yang sangat pendek atau generik. Logiknya diliputi oleh pelari ujian dalam aplikasi, termasuk senario penyelarasan, dan semakan itu lulus pada simulator iOS 27 pada 29 September 2026; SpenDrop belum disahkan pada iPhone fizikal dalam versi 1.4.0 dan tiada di App Store.",
        "Bagaimana parser menentukan bank mana yang memiliki sesuatu tangkapan skrin pada mulanya, termasuk bank di sebalik Apple Pay, ialah masalah tersendiri; bahagian amaun dibincangkan dalam [RM Mana Satu Pembayarannya?](/blog/ignoring-advert-prices-when-reading-payment-screenshots), dan cara perbelanjaan serta aliran tunai dikira sebaik sahaja rekod disimpan diterangkan dalam [Perbelanjaan, Aliran Tunai dan Siapa Berhutang dengan Siapa](/blog/modelling-spending-cash-flow-and-who-owes-whom).",
      ],
    },
  ],
};
