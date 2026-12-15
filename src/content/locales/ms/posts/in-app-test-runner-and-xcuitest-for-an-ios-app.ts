// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguji Aplikasi iOS dengan Test Runner Dalam Aplikasi, Launch Flag dan XCUITest",
  "description": "274 semakan logik berjalan dalam aplikasi melalui launch flag, semakan terakhir membuktikan tiada ujian membuka pangkalan data sebenar, dan enam aliran XCUITest memacu UI.",
  "tags": [
    "iOS",
    "Pengujian",
    "XCUITest",
    "Swift",
    "simctl",
    "SwiftData",
    "Pengasingan Ujian",
  ],
  "seoTitle": "Test Runner Dalam Aplikasi dan XCUITest untuk iOS",
  "sections": [
    {
      "heading": "Ujian yang tinggal di dalam aplikasi",
      "body": [
        "Kebanyakan projek iOS meletakkan ujian dalam bundle XCTest dan menjalankannya dari navigator ujian Xcode. [SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, bermula secara berbeza. Ujian pertamanya ialah fungsi Swift biasa yang dikompil ke dalam aplikasi itu sendiri, dijalankan dari skrin ujian kendiri dalam Settings. Nota projek merekodkan sebabnya sebagai menguji tanpa memerlukan Mac dan Xcode: semakan dibawa bersama aplikasi dan berjalan di mana sahaja aplikasi itu berjalan.",
        "Menjelang versi 1.4.0, pendekatan yang sama membawa 274 semakan merentasi dua belas suite, boleh dijalankan dari baris arahan dengan kod keluar proses, dan disertai sasaran XCUITest yang sebenar untuk UI. Ini ialah catatan tentang cara ia berfungsi, kosnya, dan satu pepijat yang ditangkapnya yang paling saya perlukan untuk ditangkap. Ia untuk pembangun iOS yang sedang memutuskan cara menguji aplikasi yang berat logik, terutamanya yang mempunyai data tempatan yang tidak boleh diusik langsung.",
      ],
    },
    {
      "heading": "Menjalankan suite daripada launch argument",
      "body": [
        "Setiap suite ialah fungsi yang memulangkan senarai keputusan, setiap satu dengan nama, lulus atau gagal, serta nilai yang dijangka dan nilai sebenar. Sebuah jadual memetakan setiap suite kepada launch flag:",
        {
          "caption": "Daripada TestKit.swift. Suite async dipacu hingga selesai dengan memutarkan run loop utama.",
        },
        "Semakan berlaku dalam `init` aplikasi, sebelum sebarang scene atau pangkalan data wujud. Jika flag ujian hadir, suite yang dipilih akan dijalankan, setiap keputusan dicetak sebagai baris `[TEST][suite] [PASS|FAIL]`, setiap suite mencetak satu baris `[SUITE_SUMMARY] <suite>: n/m PASSED`, dan proses keluar dengan 0 jika semuanya lulus dan 1 jika sebaliknya. Ini menjadikannya boleh digunakan dari terminal atau skrip:",
        {
          "caption": "Daripada README projek.",
        },
      ],
    },
    {
      "heading": "Apa yang diliputi oleh suite",
      "body": [
        "Suite berkembang fasa demi fasa dengan versi 1.4.0, dan setiap fasa dikawal oleh larian penuh sebelum fasa seterusnya bermula:",
        {
          "head": [
            "Suite",
            "Meliputi",
          ],
          "rows": [
            [
              "Sedia ada",
              "penghuraian, amaun, positif palsu, penyedia, tangkapan skrin rujukan sebagai teks, peraturan peniaga, penapis, penyelarasan, PayBook, sandaran, aliran kongsi",
            ],
            [
              "Keselamatan data",
              "mod selamat, stor rosak, skema beku, salinan pra-naik taraf, sejarah sandaran",
            ],
            [
              "Fasa 2 hingga Fasa 8 (tujuh suite)",
              "penukaran wang dan pembahagian, akaun, wang masuk dan keluar, perbelanjaan dikongsi, baki, garis masa, automasi, migrasi, pengukuhan",
            ],
            [
              "Pengesahan identiti",
              "PKCE, pertukaran Google, log masuk e-mel, refresh, luar talian, tamat tempoh",
            ],
            [
              "Sandaran awan",
              "muat naik, append-only, yang tidak berubah dilangkau, kegagalan dan cuba semula, gabungan pemulihan",
            ],
            [
              "Pengasingan ujian",
              "tiada suite yang membuka pangkalan data sebenar",
            ],
          ],
          "caption": "Larian yang direkodkan pada simulator iOS 27 pada 29 September 2026 melaporkan 274 daripada 274 semakan lulus merentasi dua belas suite.",
        },
        "Suite menggunakan bekas SwiftData dalam memori atau folder sementara. Suite pengesahan identiti dan awan berjalan terhadap tiruan dalam memori bagi API HTTP Supabase, yang berguna untuk menguji tingkah laku klien tetapi tidak menunjukkan sama ada pelayan sebenar bersetuju; [Menguji Tanpa API Berbayar atau Perkakasan](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie) membincangkan di mana tiruan seperti itu menipu. Semakan penghurai menggunakan teks OCR sintetik, jadi ia menguji peraturan, bukan sejauh mana rangka kerja Vision Apple membaca tangkapan skrin.",
      ],
    },
    {
      "heading": "Ujian yang membuka pangkalan data sebenar",
      "body": [
        "Versi 1.4.0 mengajar Share Extension untuk mencadangkan kategori yang dipelajari bagi sesuatu peniaga. Saya menambah carian itu pada fungsi yang menerapkan transaksi yang dihuraikan ke borang semakan. Ujian kendiri sedia ada memanggil fungsi itu, jadi larian ujian seterusnya membuka stor sebenar dan, kerana skema telah berubah, menaik tarafnya. Tiada apa-apa yang hilang, dan saya menghasilkan semula masalah itu pada salinan data V2, tetapi satu larian ujian baru sahaja memigrasikan pangkalan data pengguna.",
        "Pembetulannya ada dua bahagian. Fungsi itu dikembalikan kepada tanpa akses pangkalan data, dan cadangan itu dipindahkan ke laluan OCR sebenar. Kemudian saya menambah semakan yang menjadikan kesilapan ini mustahil berulang secara senyap. Larian ujian berlaku sebelum aplikasi membuka pangkalan datanya, jadi status stor masih pada nilai awalnya, iaitu mod selamat tanpa URL stor. Jika mana-mana suite telah membuka stor sebenar, status itu akan berubah:",
        {
          "caption": "Daripada TestKit.swift (mesej kegagalan dipendekkan di sini). Ia sentiasa dijalankan paling akhir.",
        },
        "Ia hanya satu semakan, tetapi ia yang paling saya percayai, kerana ia menguji sifat yang saya pentingkan secara langsung dan bukannya bergantung pada setiap suite untuk berkelakuan baik.",
      ],
    },
    {
      "heading": "XCUITest untuk aliran yang benar-benar digunakan orang",
      "body": [
        "Ujian logik tidak dapat memberitahu anda bahawa sesuatu butang wujud atau bahawa baki muncul pada skrin yang betul. Versi 1.4.0 menambah sasaran `SpenDropUITests` dengan enam aliran: lima tab mengikut urutan; menambah perbelanjaan; membahagikan perbelanjaan RM 30 dengan orang baharu dan melihat \"owes you RM 15.00\" dalam PayBook; mencipta dua akaun, merekod Money In dan pindahan, serta menyemak penapis dan jumlah akaun; kad aliran tunai dan paparan aliran tunai Breakdown; dan skrin Account dalam keadaan belum dikonfigurasi. Kawalan utama membawa pengecam kebolehcapaian supaya ujian tidak bergantung pada susun atur, dan setiap aliran melampirkan tangkapan skrin pada bundle keputusan.",
        "Ujian UI melancarkan aplikasi dengan `--ui-testing`. Dalam mod itu aplikasi mencipta pangkalan data sementara yang baharu pada setiap pelancaran, tidak memasukkan data sampel dan tidak menulis sandaran, jadi stor dan fail sandaran pengguna tidak pernah disentuh. Kesemua enam lulus pada 29 September 2026.",
      ],
    },
    {
      "heading": "Pertukarannya",
      "body": [
        "Runner dalam aplikasi mempunyai kos sebenar. Tiada integrasi navigator ujian dan tiada liputan kod, dan kod ujian dihantar dalam binari aplikasi. Sebagai balasan, semakan berjalan di mana sahaja aplikasi berjalan, tidak memerlukan apa-apa selain aplikasi itu, dan melaporkan melalui kod keluar proses, iaitu semua yang diperlukan oleh tugas CI.",
        "SpenDrop belum mempunyai CI; bilangan di atas adalah daripada larian yang direkodkan, bukan daripada pipeline. Versi 1.4.0 belum dijalankan pada iPhone fizikal, Share Extension dan automasi Wallet belum diuji semasa runtime untuk keluaran ini, tiada audit VoiceOver, dan tiada penanda aras prestasi. SpenDrop tidak berada di App Store. Apa yang dilindungi oleh suite keselamatan data diterangkan dalam [Migrasi SwiftData yang Tidak Boleh Kehilangan Data](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
  ],
};
