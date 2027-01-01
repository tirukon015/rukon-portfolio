// Translated with Claude (Anthropic) at the owner's request, January 2027.
// Edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Entri Belum Diterjemah Menjadikan Tiga Halaman Utama noindex, dan CI Tetap Hijau",
  "description": "Postmortem daripada laman ini: peraturan fallback yang terlalu ketat mengeluarkan halaman utama bahasa Jerman daripada Google, sedangkan build menguji 235 daripada 940 halaman. Punca dan kawalannya.",
  "tags": [
    "SEO Teknikal",
    "Pengantarabangsaan",
    "Next.js",
    "CI",
    "Google Search Console",
    "Postmortem Insiden",
  ],
  "seoTitle": "Bagaimana Satu Terjemahan Hilang Menyebabkan noindex",
  "sections": [
    {
      "heading": "Apa yang berlaku?",
      "body": [
        "Laman ini wujud dalam bahasa Inggeris, Jerman, Melayu dan Bangla. Pada 21 Disember 2026 saya mengubah teks bahasa Inggeris beberapa projek, dan terjemahan baharunya akan menyusul. Sehingga terjemahan itu tiba pada 24 Disember, halaman utama bahasa Jerman, Melayu dan Bangla memberitahu enjin carian supaya tidak mengindeksnya.",
        "Google membaca halaman utama bahasa Jerman pada 22 Disember dan mengeluarkannya daripada indeks. Halaman utama bahasa Melayu dan Bangla belum pernah diindeks sebelum itu, jadi tiada apa-apa yang hilang. Tiada ralat muncul di mana-mana. Saya menemuinya dalam Search Console pada 1 Januari 2027.",
        {
          "label": "Jawapan ringkas",
          "text": "Halaman yang kekurangan terjemahan dianggap sebagai halaman bahasa Inggeris. Ini betul untuk artikel dan salah untuk halaman utama yang menyenaraikan banyak projek. Semakan automatik terlepas pandang atas dua sebab: ia mempercayai sitemap, dan dalam CI ia hanya melihat laman bahasa Inggeris.",
        },
      ],
    },
    {
      "heading": "Mengapa terjemahan yang hilang membawa kepada noindex?",
      "body": [
        "Jika artikel tiada versi bahasa Jerman, alamat bahasa Jerman menunjukkan teks bahasa Inggeris. Mengindeksnya akan meletakkan artikel bahasa Inggeris yang sama dalam Google dua kali. Jadi halaman seperti itu ditanda noindex, menamakan halaman bahasa Inggeris sebagai canonical, dan tidak dimasukkan dalam sitemap dan tag hreflang. Untuk satu artikel, ini betul, dan ia masih berfungsi begitu.",
        "Fungsi yang sama turut menilai halaman yang menyenaraikan perkara lain. Halaman utama dan senarai projek dikira sudah diterjemah hanya jika setiap projek di dalamnya sudah diterjemah. Dengan satu projek yang masih menunggu, jawapannya ialah tidak, dan seluruh halaman dikendalikan sebagai salinan bahasa Inggeris.",
        {
          "caption": "Peraturan untuk halaman senarai sekarang. Halaman utama menyemak teksnya sendiri dan projek-projek utama.",
        },
        "Satu entri yang dipaparkan dalam bahasa Inggeris pada halaman bahasa Jerman ialah kecacatan kecil. Halaman utama yang hilang daripada carian bukan perkara kecil.",
      ],
    },
    {
      "heading": "Mengapa ujian tidak mengesannya?",
      "body": [
        "Semakan laman membuka setiap alamat dalam sitemap bagi build production dan membandingkan tag canonical, hreflang dan robots. Dua perkara membuatkan ia senyap.",
        {
          "items": [
            "Ia mempercayai sitemap. Ketiga-tiga halaman utama itu dikeluarkan daripada sitemap oleh peraturan yang sama yang menandanya noindex, jadi kedua-duanya sepadan dan semakan lulus.",
            "Dalam CI, ia tidak pernah melihat bahasa lain. Ujian pangkalan data berjalan dahulu, dan ia berakhir dengan bahasa Jerman, Melayu dan Bangla dimatikan. Build selepasnya membaca tetapan itu dan menghasilkan laman bahasa Inggeris sahaja: 235 halaman daripada 940.",
          ],
        },
        "Kerosakan kedua terlindung oleh kejayaannya sendiri. Log menyatakan bahawa semua halaman lulus, tetapi tidak menyatakan berapa banyak halaman yang sepatutnya ada. Ia terbongkar apabila saya menambah bilangan minimum halaman bagi setiap bahasa dan larian CI yang seterusnya gagal.",
      ],
    },
    {
      "heading": "Apa yang berubah?",
      "body": [
        {
          "head": [
            "Kerosakan",
            "Kawalan",
          ],
          "rows": [
            [
              "Satu entri yang lewat mengubah seluruh halaman",
              "Halaman senarai mengikut majoriti entrinya",
            ],
            [
              "Sitemap dan halaman salah dengan cara yang sama",
              "Halaman utama setiap bahasa mesti boleh diindeks, walau apa pun kata sitemap",
            ],
            [
              "Halaman yang diuji lebih sedikit daripada yang wujud",
              "Bilangan minimum direkodkan bagi setiap bahasa; jika kurang, build gagal",
            ],
            [
              "Ujian meninggalkan tetapannya",
              "CI memulakan build daripada pangkalan data baharu dengan setiap bahasa dihidupkan",
            ],
            [
              "Laman langsung berbeza daripada build yang diuji",
              "Semakan yang sama berjalan terhadap production selepas setiap keluaran",
            ],
          ],
          "caption": "Setiap kawalan menjawab satu daripada kerosakan itu.",
        },
        "Selepas pembaikan, saya meminta Google mengindeks semula halaman utama bahasa Jerman. Itu satu permintaan, bukan hasil: sesuatu halaman hanya kembali apabila Search Console mengatakannya.",
      ],
    },
    {
      "heading": "Apa yang boleh anda periksa pada laman anda sendiri?",
      "body": [
        {
          "items": [
            "Tulis alamat yang mesti sentiasa boleh diindeks, dan uji setiap satunya mengikut nama. Peraturan yang membaca sitemap tidak dapat menyedari apa yang telah hilang daripada sitemap.",
            "Buat semakan itu mencetak berapa banyak halaman yang diujinya, dan gagal apabila bilangannya turun.",
            "Tanya bagaimana keadaan pangkalan data anda ketika build bermula. Set ujian meninggalkan kesan.",
            "Buka sumber halaman bagi halaman utama setiap bahasa dan cari noindex. Ia mengambil masa seminit, dan tiada apa-apa pada halaman itu sendiri akan memberitahu anda.",
          ],
        },
        "Cara semakan itu sendiri berfungsi diterangkan dalam [Menguji Portfolio Seperti Aplikasi Production](/blog/testing-a-portfolio-like-a-production-application).",
      ],
    },
  ],
  "related": [
    {
      "label": "Semua projek",
    },
  ],
};
