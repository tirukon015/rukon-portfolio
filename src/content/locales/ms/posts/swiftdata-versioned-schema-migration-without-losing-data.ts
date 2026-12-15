// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Migrasi SwiftData Tanpa Kehilangan Data: VersionedSchema, Salinan Pra-Naik Taraf dan Mod Selamat",
  "description": "Migrasi tersirat SwiftData membuang satu jadual secara senyap. Bagaimana SpenDrop beralih kepada VersionedSchema, salinan pra-naik taraf dan mod selamat yang tidak pernah memadam.",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Migrasi Data",
    "Sandaran",
    "Keselamatan Data",
  ],
  "seoTitle": "Migrasi SwiftData Selamat: VersionedSchema dan Sandaran",
  "sections": [
    {
      "heading": "Naik taraf ialah titik di mana aplikasi local-first kehilangan data",
      "body": [
        "[SpenDrop](/work/spendrop) menyimpan segala-galanya pada telefon dalam stor SwiftData. Tiada salinan di pelayan melainkan pengguna log masuk dan menghidupkan sandaran, jadi jika kemas kini aplikasi merosakkan stor, data itu hilang begitu sahaja. Versi 1.4.0 menambah akaun, bil dikongsi, wang masuk dan keluar serta kategori yang dipelajari, yang bermakna jadual baharu dan medan baharu pada jadual sedia ada. Sebelum menulis mana-mana ciri itu, saya menghabiskan fasa pertama keluaran tersebut pada satu soalan: apa yang berlaku kepada pangkalan data pengguna sebenar apabila model berubah?",
        "Jawapannya lebih teruk daripada jangkaan saya, dalam dua cara. Artikel ini untuk pembangun iOS yang menggunakan SwiftData dan akan mengubah model yang sudah dikeluarkan, dan ia merangkumi kedua-dua masalah serta apa yang menggantikannya.",
      ],
    },
    {
      "heading": "Masalah pertama: kegagalan membuka memadam pangkalan data",
      "body": [
        "Kod bekas asal mempunyai laluan pemulihan. Jika stor tidak dapat dibuka, ia memadam fail `default.store` dan membina semula daripada sandaran JSON automatik aplikasi. Itu kedengaran munasabah sehingga anda menyemak bila sandaran itu ditulis: hanya selepas pemulihan atau import. Pada telefon pengguna biasa, ia mungkin berusia beberapa hari, dan migrasi yang gagal akan menggantikan data mereka dengan salinan lama secara senyap.",
        "Penggantinya, `openStoreSafely`, mempunyai satu peraturan: ia tidak pernah memadam. Jika stor tidak dapat dibuka, aplikasi bermula dalam mod selamat pada stor sementara dalam memori, membiarkan fail tepat di tempatnya, dan memberitahu pengguna bahawa tiada apa-apa yang dipadam. Satu-satunya tindakan yang kelihatan merosakkan, \"Move Aside & Use Backup\", memindahkan fail ke folder `SpenDropSafety/failed-open-…` yang bertarikh, dan hanya apabila pengguna memintanya.",
        {
          "caption": "Daripada ExpenseDataContainer.swift, tanpa logging.",
        },
        "Bahagian lain aplikasi menyemak `isPersistentStoreHealthy` sebelum menulis. Contohnya, tindakan Shortcuts yang merekod pembelian Apple Pay enggan berjalan dalam mod selamat dan meminta pengguna membuka aplikasi sebaliknya.",
      ],
    },
    {
      "heading": "Masalah kedua: SwiftData boleh membuang data tanpa ralat",
      "body": [
        "Penemuan kedua datang daripada satu ujian. Saya membuka stor yang dicipta dengan model berbeza, dengan jangkaan akan mendapat ralat. Ia berjaya. Migrasi tersirat (automatik) SwiftData telah membuang entiti yang tidak dikenalinya, berserta semua barisnya, dan tidak melaporkan apa-apa.",
        "Itu mengubah apa yang perlu dilindungi oleh strategi migrasi. Menangkap ralat tidak mencukupi apabila kes yang berbahaya tidak menghasilkan ralat. Dua perkara menggantikan tingkah laku tersirat itu.",
        "Pertama, skema dijadikan eksplisit. Model seperti yang dikeluarkan sebelum 1.4.0 dibekukan sebagai `SpenDropSchemaV1`, dengan salinan bersarang kelas model lama dan komen yang menyatakan supaya jangan sekali-kali menyuntingnya, kerana sebarang perubahan menjadikan stor sedia ada tidak dapat dikenali. V2 menambah jadual dan medan baharu, semuanya pilihan atau mempunyai nilai lalai. V3 menambah satu jadual berdiri sendiri untuk peraturan kategori yang dipelajari.",
        {
          "caption": "V1 ke V2 memerlukan peringkat tersuai kerana ia mencipta data; V2 ke V3 hanya menambah jadual.",
        },
        "V2 menyenaraikan jenis model semasa dan bukannya salinan yang dibekukan, jadi satu ujian menyemak cap jari V2 berbanding model yang dikeluarkan. Pada hari mana-mana jenis itu berubah, V2 mesti dibekukan dahulu, sama seperti V1.",
        "Kedua, dan lebih penting, stor disalin sebelum dibuka dengan skema yang berubah. Salinan itulah satu-satunya perlindungan terhadap pembuangan senyap: jika sesuatu hilang, salinan pra-naik taraf masih menyimpannya.",
      ],
    },
    {
      "heading": "Mengetahui bila skema berubah",
      "body": [
        "Salinan pra-naik taraf hanya berguna jika diambil pada saat yang tepat. Versi pertama merekod cap jari skema (setiap entiti, atribut dan hubungan, disusun menjadi satu rentetan) dalam UserDefaults yang dikongsi selepas setiap pembukaan yang berjaya, dan mengambil salinan setiap kali cap jari semasa berbeza.",
        "Kemudian satu ujian menukar fail stor, iaitu apa yang dilakukan oleh pemulihan, dan tiada salinan diambil. UserDefaults masih memegang cap jari model yang terakhir membuka stor, bukan stor yang kini berada pada cakera. Tetapan itu menyatakan tiada apa-apa yang berubah.",
        "Pembaikannya turut bertanya kepada stor itu sendiri. Core Data boleh membaca metadata stor tanpa membukanya, dan managed object model boleh menyatakan sama ada ia serasi dengan metadata itu. Salinan diambil jika mana-mana semakan menyatakan model telah berubah.",
        {},
        "Salinan itu termasuk fail `-shm` dan `-wal` di sebelah stor, dimasukkan ke `SpenDropSafety/pre-upgrade-<timestamp>/`, dan hanya tiga yang terbaharu disimpan.",
      ],
    },
    {
      "heading": "Sandaran yang menyimpan sejarah",
      "body": [
        "Sandaran automatik JSON ditulis semula serentak dengan ini. Kini ia dikemas kini selepas simpanan (dengan debounce), apabila aplikasi masuk ke latar belakang dan apabila ia kembali. Fail sebelumnya disimpan sekali sehari selama tujuh hari, dan secara berasingan setiap kali sandaran baharu akan mengandungi lebih sedikit rekod daripada yang terakhir, lima yang terakhir daripadanya. Peraturan kedua itu wujud kerana sandaran yang anda perlukan ialah yang dari sebelum sesuatu hilang.",
        "Import memadankan rekod mengikut id, tidak pernah menggabungkan orang mengikut nama, melaporkan kemungkinan pendua dan bukannya melangkaunya, serta menolak sandaran yang ditulis oleh versi aplikasi yang lebih baharu.",
      ],
    },
    {
      "heading": "Latihan pada salinan data sebenar",
      "body": [
        "Ujian unit dengan stor rekaan membuktikan mekanismenya; ia tidak membuktikan bahawa data saya sendiri terselamat. Jadi setiap migrasi dilatih pada simulator dengan salinan stor sebenar, dan keputusannya direkodkan dalam dokumentasi projek:",
        {
          "head": [
            "Latihan",
            "Keputusan",
          ],
          "rows": [
            [
              "V1 (stor asal, sebelum ciri keselamatan) ke V3",
              "23 perbelanjaan (jumlah RM 1,500.11), 10 orang dan 16 kaedah pembayaran dikekalkan; 5 akaun dicipta dan 22 perbelanjaan dipautkan, 1 \"Unknown\" dibiarkan tanpa pautan; salinan pra-naik taraf diambil",
            ],
            [
              "V2 (dengan pergerakan wang) ke V3",
              "id, jumlah, teks sumber dana, pautan akaun dan pergerakan sama bait demi bait; jadual peraturan ditambah; salinan pra-naik taraf diambil",
            ],
            [
              "Rollback",
              "aplikasi pra-1.4 membuka salinan pra-naik taraf dengan semua datanya",
            ],
            [
              "Mod selamat",
              "stor yang sengaja dirosakkan dibiarkan tanpa diusik, dan sandaran yang baik tidak ditulis ganti",
            ],
          ],
        },
        "Suite keselamatan data dalam test runner aplikasi itu sendiri merangkumi perkara yang sama dalam 18 semakan, termasuk \"Failed migration leaves database untouched\", \"Pre-upgrade copy keeps data an automatic migration drops\" dan \"Pre-upgrade copy taken when settings are out of sync with the store\". Kesemua 274 semakan dalam aplikasi lulus pada simulator iOS 27 pada 29 September 2026.",
        {
          "label": "Belum disahkan",
          "text": "Versi 1.4.0 telah disahkan pada simulator sahaja, bukan pada iPhone fizikal, dan SpenDrop tiada di App Store. Latihan itu menggunakan salinan stor, bukan naik taraf di tempat pada peranti.",
        },
      ],
    },
    {
      "heading": "Apa yang akan saya beritahu seseorang yang baru bermula dengan SwiftData",
      "body": [
        "Bekukan model pertama yang anda keluarkan sebagai `VersionedSchema` sebelum anda mengubah apa-apa, walaupun perubahan itu kelihatan sekadar menambah. Ambil salinan fail stor sebelum membukanya dengan skema baharu, dan tentukan perubahan itu daripada metadata stor itu sendiri, bukan hanya daripada sesuatu yang anda cache. Jangan sekali-kali memadam stor yang gagal dibuka; anda sentiasa boleh menawarkan untuk mengalihkannya kemudian. Dan uji kes di mana migrasi berjaya, kerana itulah kes yang kehilangan data.",
        "Lokasi storan juga sama penting: stor SpenDrop berada dalam bekas App Group yang dikongsi dengan Share Extension-nya, dan kemudian saya mendapati konfigurasi yang saya tulis untuknya tidak pernah menjadi yang digunakan, dan itu cerita lain. [Halaman projek SpenDrop](/work/spendrop) merangkumi selebihnya aplikasi. Untuk sebab penjagaan seperti ini berterusan selepas keluaran, lihat [Mengapa Penyelenggaraan Sistem Penting Selepas Deployment](/blog/why-system-maintenance-matters-after-deployment).",
      ],
    },
  ],
};
