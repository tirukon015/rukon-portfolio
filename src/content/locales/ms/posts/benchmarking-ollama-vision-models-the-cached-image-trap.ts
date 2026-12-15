// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Penanda Aras 21 Saat Yang Salah: Ollama Menggunakan Semula Imej Yang Telah Dikod",
  "description": "Angka kependaman model vision yang hanya separuh kos sebenar, kerana penanda aras menghantar imej yang sama dua kali. Cara ia dikesan, dibetulkan, dan apa yang diperlukan untuk penanda aras yang adil.",
  "tags": [
    "Ollama",
    "Penanda aras",
    "Kependaman",
    "Model Vision",
    "Qwen2.5-VL",
  ],
  "seoTitle": "Penanda Aras Vision Ollama: Perangkap Imej Di-cache",
  "sections": [
    {
      "heading": "Nombor yang kelihatan baik tetapi sebenarnya tidak",
      "body": [
        "Nota ini untuk sesiapa yang mengukur berapa lama model vision tempatan mengambil masa bagi setiap imej, terutamanya di bawah Ollama. Ukuran yang diterbitkan untuk [RPOMS AI](/work/rpoms-ai) pernah menyatakan bahawa analisis panas mengambil kira-kira 21 saat pada komputer riba Intel Iris Xe, dan pemprosesan imej mengambil 264 milisaat. Kedua-dua angka itu bacaan sebenar. Tetapi kedua-duanya tidak menggambarkan pemeriksaan sebenar.",
        "Kedua-duanya datang daripada menghantar imej yang sama dua kali. Permintaan pertama menanggung semua kos. Permintaan kedua mendapati Ollama telah menggunakan semula prompt yang baru diproses, termasuk imejnya, jadi ia melangkau kira-kira 27 saat pengekodan imej dan hanya menanggung kos penjanaan. Setiap pemeriksaan sebenar ialah foto baharu, jadi tiada pemeriksaan sebenar akan melihat angka 21 saat itu.",
      ],
    },
    {
      "heading": "Apa nombor yang jujur",
      "body": [
        "Penanda aras khusus pada 22 September 2026, dengan foto baharu bagi setiap permintaan dan tiada apa-apa lagi yang berjalan pada mesin, memberikan angka yang kini ada dalam dokumentasi. Pecahan penuhnya terdapat dalam [Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
        {
          "head": [
            "Ukuran",
            "Hasil",
          ],
          "rows": [
            [
              "Pengekodan imej, foto baharu",
              "26.5 hingga 29.5 s",
            ],
            [
              "Satu foto baharu, hujung ke hujung",
              "median 41 s, julat 38 hingga 82 s",
            ],
            [
              "Foto yang sama dihantar semula",
              "5 s",
            ],
          ],
        },
        "Baris terakhir sengaja dikekalkan dalam jadual, dilabel sebagai cache hit. Ia nombor yang berguna untuk diketahui. Jika hasil penanda aras menghampirinya, penanda aras itu mungkin sedang mengukur cache.",
      ],
    },
    {
      "heading": "Perangkap yang sama dalam larian penilaian",
      "body": [
        "Perangkap itu muncul kali kedua, di tempat yang kurang jelas. Penilaian boleh ulang pada 22 September menjalankan ketiga-tiga belas foto rujukan melalui saluran paip production. Tujuh daripadanya telah dihantar kepada model beberapa minit sebelumnya, semasa penanda aras prestasi, jadi ia melangkau sebahagian besar pengekodan. Satu mengambil 6 saat. Selain itu, typecheck dan lint projek sedang berjalan pada mesin yang sama semasa penilaian dan bersaing untuk CPU.",
        "Saya tidak menyunting laporan untuk menyembunyikan perkara ini. Laporan yang dijana disimpan seperti yang dihasilkan, dengan bahagian \"Baca ini dahulu\" di bahagian atas. Ia menyatakan bahawa keputusannya boleh dipercayai tetapi sebahagian masanya tidak, menyenaraikan dua herotan itu, dan menunjuk kepada penanda aras khusus sebagai sumber berautoriti untuk kependaman. Keputusan tidak terjejas: model berjalan pada suhu 0, dan keputusan sepadan sepenuhnya dengan larian terdahulu.",
      ],
    },
    {
      "heading": "Angka dari mesin lain membawa keraguan yang sama",
      "body": [
        "Lebih awal dalam projek ini, model berjalan pada Apple M4, dan angka kira-kira 5 saat setiap foto dilaporkan di sana. Ia tidak pernah diukur semula dengan imej baharu. Jadi dokumentasi kini menyatakan dengan jelas bahawa ia mungkin membawa kesan yang sama. Ia tidak dipetik sebagai kelajuan sebenar M4.",
      ],
    },
    {
      "heading": "Peraturan untuk menanda aras model vision tempatan",
      "body": [
        {
          "items": [
            "Hantar imej yang belum pernah dilihat oleh pelayan dalam setiap permintaan yang dimasa. Mengubah prompt tidak mencukupi jika imejnya berulang.",
            "Asingkan sejuk daripada panas. Memuatkan model selepas ia dinyahmuat mengambil 6.2 s pada mesin ini, yang berbeza daripada kos pengekodan.",
            "Jangan jalankan apa-apa lagi pada mesin. Build, linter dan tab pelayar semuanya bersaing untuk CPU dan GPU yang sama.",
            "Laporkan julat, bukan purata sahaja. Kes terburuk 82 saat datang daripada jawapan yang luar biasa panjang, dan itulah kes yang mencecah had masa.",
            "Pastikan pembetulan kelihatan. Dokumentasi menyatakan apa angka lama itu dan kenapa ia salah, supaya tiada sesiapa menemuinya semula daripada commit lama lalu mempercayainya.",
          ],
        },
        "Tabiat yang lebih luas ialah yang mendasari keseluruhan projek, diterangkan dalam [Model Vision Yang Hanya Memerhati](/blog/a-vision-model-that-only-observes): rekod apa yang diukur, termasuk kesilapan, kerana jika tidak orang seterusnya akan mengulanginya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
