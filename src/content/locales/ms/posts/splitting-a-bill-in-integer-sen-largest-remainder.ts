// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membahagi RM 10 kepada Tiga: Sen Integer dan Kaedah Baki Terbesar",
  "description": "Wang floating-point tergelincir dan pembahagian naif kehilangan satu sen. Sen integer pada satu sempadan dan kaedah baki terbesar, supaya bahagian sentiasa tepat jumlahnya.",
  "tags": [
    "Swift",
    "Wang",
    "Pembundaran",
    "Bahagi Bil",
    "Aritmetik Integer",
    "Pengujian",
  ],
  "seoTitle": "Membahagi Bil dengan Tepat dalam Swift Menggunakan Sen Integer",
  "sections": [
    {
      "heading": "Tiga orang, RM 10, dan satu sen yang hilang",
      "body": [
        "Versi 1.4.0 [SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, menambah bil kongsi. Anda membayar RM 10.00 untuk tiga orang, aplikasi merekod berapa hutang setiap orang, dan kemudian baki menunjukkan siapa berhutang dengan siapa. Aritmetiknya nampak remeh sehingga anda melakukannya: RM 10.00 dibahagi tiga ialah RM 3.333…, dibundarkan kepada RM 3.33 setiap seorang, dan tiga kali RM 3.33 ialah RM 9.99. Sen seseorang telah lenyap, dan setiap baki yang dibina atas bahagian itu kini tersasar sedikit.",
        "Floating point memburukkannya. `Expense.amount` sedia ada dalam aplikasi ialah `Double`, dan `0.1 + 0.2` bukan `0.3` dalam floating point binari. Menjumlahkan banyak nilai sedemikian akan tergelincir, dan membandingkannya untuk kesamaan tidak boleh dipercayai.",
        "Artikel ini untuk sesiapa yang menulis logik wang dalam Swift atau bahasa lain: cara memastikan jumlah kekal tepat, dan cara membahagi jumlah supaya bahagian-bahagiannya sentiasa menjumlah semula kepadanya.",
      ],
    },
    {
      "heading": "Tukar sekali, pada satu sempadan",
      "body": [
        "Menukar `Double` yang disimpan bermakna migrasi data pada setiap rekod sedia ada, jadi model mengekalkannya. Sebaliknya, semua logik kewangan baharu berfungsi dalam sen integer (unit kecil), dan terdapat tepat satu tempat di mana `Double` atau string yang ditaip menjadi integer:",
        {
          "caption": "Daripada Money.swift. Menukar kembali kepada Double hanya untuk paparan.",
        },
        "Teks yang ditaip tidak pernah melalui `Double` langsung; ia melalui `Decimal`, yang mewakili \"100.99\" dengan tepat. Ujian mengunci kes-kes tepi: 100.99 menjadi 10099, `0.1 + 0.2` menjadi 30, 19.999 menjadi 2000, dan \"RM 1,234.5\" menjadi 123450. Peraturan untuk selebihnya codebase ditulis dalam komen header fail: tukar di sini, jangan sekali-kali dengan matematik ad-hoc.",
      ],
    },
    {
      "heading": "Kaedah baki terbesar",
      "body": [
        "Membahagi dalam integer mudah jika anda menerima bahawa bahagian tidak akan semuanya sama. Kaedah baki terbesar (kadangkala dipanggil kaedah Hamilton) melakukannya dalam dua langkah: beri setiap orang nilai lantai bahagian tepat mereka, kemudian agihkan sen yang berbaki, satu demi satu, kepada orang yang bahagian tepatnya mempunyai pecahan terbesar.",
        "SpenDrop menggunakan fungsi yang sama untuk pembahagian sama rata (setiap pemberat ialah 1) dan untuk pembahagian mengikut bahagian (pemberat dari 1 hingga 99):",
        {
          "caption": "Daripada SplitCalculator.swift. Hanya pembahagian integer dan modulo; tiada floating point di mana-mana.",
        },
        "Baki dikira sebagai integer, `(total × weight) mod weightSum`, jadi membandingkan \"bahagian pecahan\" tidak pernah melibatkan pecahan. Susunannya deterministik, jadi bil yang sama sentiasa dibahagi dengan cara yang sama.",
      ],
    },
    {
      "heading": "Siapa yang mendapat sen tambahan",
      "body": [
        "Dengan pemberat yang sama, setiap baki adalah sama, jadi pemutus seri menentukan segala-galanya. Peraturannya ialah keputusan produk: apabila saya yang membayar, sen berbaki diberikan kepada saya dahulu, jadi rakan tidak pernah diminta membayar balik satu sen lebih daripada bahagiannya. Apabila orang lain yang membayar, ia diberikan mengikut urutan senarai. Ujian menunjukkan kedua-duanya:",
        {
          "head": [
            "Pembahagian",
            "Hasil (sen)",
            "Sebab",
          ],
          "rows": [
            [
              "RM 30.00 sama rata, 4 orang",
              "750, 750, 750, 750",
              "terbahagi tepat",
            ],
            [
              "RM 10.00 sama rata, 3 orang, saya bayar (saya yang kedua)",
              "333, 334, 333",
              "satu sen berbaki diberikan kepada saya",
            ],
            [
              "Sama, orang lain bayar",
              "334, 333, 333",
              "baki mengikut urutan senarai",
            ],
            [
              "RM 100.00 sama rata, 7 orang, saya bayar",
              "1429 ×4, 1428 ×3",
              "4 sen berbaki: saya dahulu, kemudian urutan senarai; jumlahnya tepat 10000",
            ],
            [
              "RM 30.00 mengikut bahagian 1 / 1 / 2 / 1",
              "600, 600, 1200, 600",
              "terbahagi tepat",
            ],
            [
              "RM 10.00 mengikut bahagian 1 / 2",
              "333, 667",
              "baki yang lebih besar mendapat sen itu",
            ],
          ],
          "caption": "Kes daripada suite ujian Fasa 2 aplikasi.",
        },
      ],
    },
    {
      "heading": "Jumlah tepat: laporkan perbezaan, jangan betulkannya",
      "body": [
        "Kaedah pembahagian ketiga membolehkan anda menaip jumlah setiap orang. Di sini aplikasi melakukan sesuatu yang berbeza: jika jumlah-jumlah itu tidak menyamai jumlah keseluruhan, pengiraan gagal dengan perbezaan bertanda, dan editor memaparkannya (\"RM 2.00 left to assign\"). Ia tidak pernah melaraskan bahagian seseorang supaya seimbang, kerana nombor yang dilaraskan secara senyap ialah nombor salah yang tidak dipilih oleh pengguna. Bahagian RM 0 untuk saya dibenarkan; bahagian negatif, jumlah yang tiada, kurang daripada dua orang, tiada \"Me\", atau dua \"Me\" semuanya ralat pengesahan.",
        "Baki kemudian dikira daripada bahagian-bahagian ini semasa dipaparkan, tidak pernah disimpan. Oleh sebab setiap bahagian ialah integer dan setiap pembahagian menjumlah dengan tepat, baki seseorang ialah jumlah integer dan boleh dibandingkan dengan sifar secara boleh dipercayai, dan itulah yang menjadikan \"selesai\" benar-benar selesai. Cara perbelanjaan, aliran tunai dan baki ditakrifkan di atas bahagian-bahagian itu diterangkan dalam artikel tentang memodelkan bil kongsi.",
      ],
    },
    {
      "heading": "Rumusan",
      "body": [
        {
          "items": [
            "Pilih satu titik penukaran ke unit kecil integer dan pastikan setiap laluan lain melaluinya.",
            "Huraikan input pengguna dengan jenis perpuluhan, bukan float binari.",
            "Bahagi dengan nilai lantai ditambah baki terbesar, dan jadikan pemutus seri peraturan produk yang eksplisit dan diuji.",
            "Apabila bahagian yang dimasukkan pengguna tidak sepadan dengan jumlah, laporkan perbezaan dan bukannya melaraskannya.",
          ],
        },
        "Kalkulator pembahagian ialah Swift tulen tanpa kebergantungan SwiftData, sebab itulah ia boleh diuji secara menyeluruh dalam test runner dalam aplikasi; suite Fasa 2 dan Fasa 4 lulus pada simulator iOS 27 pada 29 September 2026. SpenDrop disahkan pada simulator dan tiada di App Store. Selebihnya release 1.4.0, termasuk cara model data diubah dengan selamat, ada dalam [Migrasi SwiftData yang Tidak Boleh Kehilangan Data](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
  ],
};
