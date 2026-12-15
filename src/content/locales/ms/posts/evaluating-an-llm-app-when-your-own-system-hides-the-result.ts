// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menilai Aplikasi LLM Apabila Sistem Sendiri Menyembunyikan Hasilnya",
  "description": "Menilai aplikasi LLM yang di-deploy tanpa data berlabel, dan tiga perkara yang menghasilkan ukuran munasabah tetapi salah: cache ikut kandungan, CDN dan fallback yang terlalu berkesan.",
  "tags": [
    "LLM",
    "Penilaian",
    "Caching",
    "Observability",
    "Kejuruteraan AI",
    "Pengujian",
  ],
  "seoTitle": "Mengukur Aplikasi LLM: Perangkap Cache, CDN dan Fallback",
  "sections": [
    {
      "heading": "Masalahnya: mengukur sistem yang dibina untuk pulih secara senyap",
      "body": [
        "Aplikasi LLM yang dibina dengan baik menyembunyikan kegagalan daripada penggunanya. Ia menyimpan hasil dalam cache, mencuba semula, beralih kepada penyedia lain dan memaparkan ralat yang mesra. Setiap satunya betul dalam production, dan setiap satunya boleh membuatkan penilaian berbohong. Artikel ini untuk sesiapa yang mengukur ciri LLM mereka sendiri yang sudah di-deploy, dan ia menerangkan tiga tempat di mana [ResearchForge](/work/researchforge) menghasilkan angka yang munasabah tetapi salah, serta apa yang menjadikan jawapan sebenar kelihatan.",
        "Latar belakangnya: projek universiti yang menganalisis PDF akademik dengan dua penyedia di sebalik satu antara muka, iaitu qwen3.6-27b daripada Groq sebagai penyedia utama yang dikonfigurasi dan claude-opus-5 daripada Anthropic sebagai fallback automatik. Penilaian dijalankan terhadap sistem yang telah di-deploy dengan lima kertas arXiv yang tersedia secara terbuka di bawah tiga konfigurasi, jumlahnya lima belas muat naik secara langsung.",
      ],
    },
    {
      "heading": "Apa yang perlu diukur apabila tiada ground truth",
      "body": [
        "Accuracy, precision, recall dan F1 memerlukan jawapan berlabel. Tiada satu kajian literatur yang betul bagi sesebuah kertas, dan projek ini tidak mempunyai set berlabel jurang penyelidikan yang betul, jadi sebarang metrik klasifikasi hanyalah rekaan yang dipersembahkan sebagai ketelitian. Tiada satu pun dilaporkan.",
        "Apa yang boleh diperhatikan tanpa ground truth masih memberitahu banyak perkara: sama ada setiap larian selesai, penyedia mana yang sebenarnya menghasilkannya, sama ada fallback dicetuskan, latensi, berapa banyak struktur yang terkandung dalam output, dan sama ada output tidak sah ditolak. Merentasi sepuluh larian yang selesai, analisis baharu bagi satu kertas penuh mengambil median 98.8 saat, antara 72.6 hingga 115.2. Kiraan output juga direkodkan, contohnya median sembilan jurang penyelidikan bagi setiap kertas, dengan kaveat yang jelas bahawa ia mengukur berapa banyak yang dihasilkan, bukan sama ada ia betul.",
        "Satu lagi hasil yang jujur wajar disebut di sini: tiada satu pun daripada sepuluh analisis melaporkan bukti yang tidak mencukupi. Itu dijangka bagi kertas yang lengkap dan tersusun baik, tetapi ia bermakna penilaian ini tidak pernah menguji laluan penolakan. Perlindungan itu disahkan oleh suite automatik, bukan oleh korpus ini.",
      ],
    },
    {
      "heading": "Perangkap pertama: cache menjawab soalan yang tiada siapa tanya",
      "body": [
        "ResearchForge menyimpan analisis dalam cache berdasarkan hash teks yang diekstrak daripada kertas, dengan sengaja bukan mengikut pengguna atau penyedia, supaya muat naik kedua bagi kertas yang sama menggunakan semula hasil pertama. Itu memang betul dalam production. Dalam penilaian yang memuat naik kertas yang sama di bawah konfigurasi penyedia yang berbeza, ini bermakna konfigurasi kedua boleh diberikan hasil daripada konfigurasi pertama.",
        "Ia berlaku dua kali. Sekali, dua kertas mengembalikan respons berjaya di bawah konfigurasi yang bertujuan menguji penyedia lain. Sekali lagi, fixture ujian cache itu sendiri masih tersimpan dalam cache daripada larian sebelumnya, jadi \"muat naik pertama\" itu bukan muat naik pertama. Kedua-duanya menghasilkan angka yang kelihatan baik.",
        "Kedua-duanya bukan kecacatan pada cache, yang berkelakuan seperti yang direka. Kedua-duanya ialah kecacatan dalam pengukuran, dibaiki dengan mengosongkan baris cache yang berkaitan sebelum mengukur. Pengajaran umumnya yang wajar diingati: pengoptimuman yang mengekalkan ketepatan boleh membatalkan eksperimen secara senyap. Setiap respons daripada cache membawa bendera `cache_hit`, dan penilaian patut menyemaknya sebelum mempercayai perbandingan latensi atau penyedia.",
      ],
    },
    {
      "heading": "Perangkap kedua: CDN menggantikan ralat yang menjelaskan segalanya",
      "body": [
        "Domain tersuai disajikan melalui content delivery network yang menggantikan badan ralat dari origin dengan mesej generik yang ringkas. Oleh itu, setiap analisis yang gagal kelihatan sama dan tidak membawa sebarang penjelasan, walau apa pun yang sebenarnya tidak kena.",
        "Menghantar permintaan yang sama terus ke origin aplikasi mengembalikan mesej sebenar daripada penyedia. Mesej itu menamakan had di sebalik keseluruhan hasil penilaian: tier percuma penyedia utama membenarkan 7,000 token input seminit, dan setiap kertas dalam korpus memerlukan lebih daripada itu dalam satu panggilan. Tanpa memintas CDN, penemuan utama itu akan kekal sebagai ralat generik.",
        {
          "label": "Peraturan praktikal",
          "text": "Apabila ralat kelihatan serupa di edge, hasilkan semula terhadap origin sebelum membuat teori. Aplikasi anda mungkin sedang memberitahu dengan tepat apa yang salah, satu hop lebih ke dalam.",
        },
      ],
    },
    {
      "heading": "Perangkap ketiga: fallback berfungsi terlalu baik sehingga menyembunyikan penyedia yang mati",
      "body": [
        "Ketiga-tiga konfigurasi hanya masuk akal apabila dibaca bersama:",
        {
          "head": [
            "Konfigurasi",
            "Selesai",
            "Oleh penyedia utama yang dikonfigurasi",
          ],
          "rows": [
            [
              "Claude utama, kedua-duanya diaktifkan",
              "5 daripada 5",
              "5 daripada 5",
            ],
            [
              "Groq utama, kedua-duanya diaktifkan",
              "5 daripada 5",
              "0 daripada 5",
            ],
            [
              "Groq sahaja, Claude dimatikan",
              "0 daripada 5",
              "0 daripada 5",
            ],
          ],
          "caption": "Penilaian langsung terhadap sistem yang di-deploy, lima kertas bagi setiap konfigurasi.",
        },
        "Baris kedua ialah yang berbahaya. Setiap kertas selesai, antara muka tidak menunjukkan ralat, dan pengguna tidak akan perasan apa-apa, tetapi tiada satu pun analisis itu ditulis oleh penyedia yang dipilih oleh pemilik. Fallback melakukan tepat seperti yang direka, dan dengan melakukannya secara sempurna, ia menjadikan penyedia yang tidak mampu menganalisis walau satu kertas pun tidak kelihatan. Konfigurasi ketiga ditambah semasa penilaian khusus kerana konfigurasi kedua telah beralih ke fallback setiap kali, yang bermakna ia telah mengukur fallback dan bukannya Groq.",
        "Kegagalan itu dapat dikesan atas satu sebab: setiap analisis yang disimpan merekodkan penyedia dan model mana yang sebenarnya menghasilkannya dan sama ada fallback digunakan, dan hasil dikumpulkan mengikut rekod itu, bukan mengikut konfigurasi. Mengumpulkan mengikut konfigurasi akan melaporkan bahawa kedua-dua penyedia berprestasi setanding sedangkan ia mengukur penyedia yang sama dua kali. Peraturan fallback itu sendiri ada dalam [Bila Tidak Patut Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "Apa yang akan saya lakukan dari awal pada masa akan datang",
      "body": [
        {
          "items": [
            "Kumpulkan setiap hasil mengikut apa yang direkodkan oleh sistem sebagai telah berlaku, jangan sekali-kali mengikut apa yang diminta oleh konfigurasi.",
            "Matikan, atau kosongkan, apa sahaja yang boleh menjawab daripada ingatan sebelum mengukur, dan semak bendera yang menyatakan ia telah berbuat demikian.",
            "Jalankan satu konfigurasi tanpa jaring keselamatan, supaya kadar kegagalan sesuatu komponen itu sendiri yang diukur, bukan kadar penyelamatnya.",
            "Baca ralat di origin, bukan melalui lapisan yang direka untuk menjadikannya sopan.",
            "Nyatakan ancaman terhadap kesahan: lima kertas berbahasa Inggeris daripada satu bidang, setiap satu dianalisis sekali bagi setiap konfigurasi, dinilai oleh saya sendiri dan bukan secara bebas.",
          ],
        },
        "Ringkasan jujur yang dihasilkan oleh penilaian ini ialah ResearchForge mempunyai dua penyedia dari segi seni bina tetapi satu penyedia dari segi kesannya, dan halaman projek menyatakan perkara itu. Cara cache berfungsi diterangkan dalam [Caching Analisis LLM Mengikut Hash Kandungan](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
