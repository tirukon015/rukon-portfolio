// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apabila Had Token Seminit Lebih Kecil daripada Satu Permintaan",
  "description": "Had tier percuma 7,000 token input seminit, dan kertas penyelidikan memerlukan 7,920 hingga 20,362 token setiap panggilan. Mengapa menunggu tidak membantu, dan bagaimana fallback menyembunyikannya.",
  "tags": [
    "LLM",
    "Groq",
    "Had Kadar",
    "Tier Percuma",
    "Kejuruteraan AI",
  ],
  "seoTitle": "Had Token Tier Percuma Lebih Kecil daripada Satu Permintaan",
  "sections": [
    {
      "heading": "Ralatnya: permintaan terlalu besar untuk token seminit",
      "body": [
        "Jika anda menghantar keseluruhan dokumen kepada model yang dihoskan pada tier percuma atau peringkat permulaan dan melihat ralat yang menyebut token input seminit, artikel ini untuk anda. Had itu mungkin langsung bukan masalah kadar. Dalam [ResearchForge](/work/researchforge), projek universiti yang menganalisis kertas penyelidikan, ternyata berapa lama pun menunggu tidak dapat membuatkan satu permintaan pun muat.",
        "Penyedia utama yang dikonfigurasi ialah Groq yang menjalankan qwen3.6-27b. Dengan penyedia fallback dimatikan, setiap kertas dalam penilaian gagal, dan teks ralat Groq sendiri memberikan sebabnya: permintaan terlalu besar untuk model itu pada tier on-demand organisasi, berbanding had token input seminit sebanyak 7,000.",
      ],
    },
    {
      "heading": "Angkanya",
      "body": [
        "ResearchForge menghantar keseluruhan kertas sebagai konteks dan bukan serpihan yang diambil, jadi setiap panggilan membawa teks penuh. Kiraan token di bawah ialah apa yang dilaporkan Groq sebagai diminta untuk satu panggilan bagi setiap kertas:",
        {
          "head": [
            "Kertas (id arXiv)",
            "Halaman",
            "Token input diminta",
            "Had seminit",
            "Melebihi sebanyak",
          ],
          "rows": [
            [
              "1903.10676",
              "6",
              "7,920",
              "7,000",
              "1.1x",
            ],
            [
              "1706.03762",
              "15",
              "11,745",
              "7,000",
              "1.7x",
            ],
            [
              "2004.04228",
              "13",
              "12,661",
              "7,000",
              "1.8x",
            ],
            [
              "1810.04805",
              "16",
              "18,498",
              "7,000",
              "2.6x",
            ],
            [
              "2005.11401",
              "19",
              "20,362",
              "7,000",
              "2.9x",
            ],
          ],
          "caption": "Daripada penilaian ResearchForge, dijalankan terhadap sistem yang di-deploy.",
        },
        "Malah kertas paling pendek, enam halaman, melebihi had. Satu kaveat pada baris itu: angkanya datang daripada larian diagnostik yang mula-mula mengenal pasti had tersebut, dibuat terus terhadap origin aplikasi. Cubaan kemudian untuk mengukurnya semula mengembalikan respons had kadar biasa, kerana probe berulang itu sendiri telah menghabiskan bajet seminit, jadi angka asal dikekalkan dan tidak diukur semula.",
      ],
    },
    {
      "heading": "Mengapa ini bukan masalah kadar",
      "body": [
        "Peruntukan seminit biasanya sesuatu yang anda penuhi dengan menunggu: jarakkan panggilan, patuhi kelewatan retry, dan bajet akan diisi semula. Penaakulan itu menganggap setiap permintaan muat dalam bajet dengan sendirinya. Satu permintaan sebanyak 7,920 token tidak akan pernah muat dalam peruntukan 7,000 token seminit, walau berapa lama pun sistem menunggu, kerana peruntukan itu disemak terhadap satu permintaan itu.",
        "Ini mengubah respons yang betul. Retry tidak berguna dan membuang masa. Backoff tidak berguna. Satu-satunya pembaikan ialah permintaan yang lebih kecil, yang bagi ResearchForge bermakna melepaskan konteks keseluruhan kertas dan penaakulan rentas bahagian yang menjadi tujuan kewujudannya, atau tier atau penyedia yang hadnya menerima keseluruhan kertas. Ini juga bermakna ralat itu tidak patut dilayan seperti 429 biasa yang mengajak pengguna mencuba lagi dalam seminit.",
      ],
    },
    {
      "heading": "Bagaimana fallback yang berfungsi menyembunyikannya",
      "body": [
        "Dengan kedua-dua penyedia diaktifkan dan Groq sebagai utama, kelima-lima kertas selesai. Setiap satu ditulis oleh fallback, claude-opus-5 daripada Anthropic, dan antara muka tidak menunjukkan sebarang masalah. Penyedia utama tidak menghasilkan walau satu analisis pun, dan tiada siapa akan tahu hanya dengan menggunakan produk itu.",
        "Ia hanya kelihatan kerana setiap analisis yang disimpan merekodkan penyedia mana yang sebenarnya menghasilkannya dan sama ada fallback digunakan, dan hasilnya dikumpulkan mengikut rekod itu. Penerangan penuh tentang cara penilaian itu dijalankan, termasuk CDN yang menyembunyikan teks ralat dan cache yang mengganggu pengukuran, ada dalam [Menilai Aplikasi LLM Apabila Sistem Sendiri Menyembunyikan Hasilnya](/blog/evaluating-an-llm-app-when-your-own-system-hides-the-result).",
      ],
    },
    {
      "heading": "Apa yang saya lakukan dengan penemuan ini",
      "body": [
        "Saya tidak memecahkan kertas untuk memuatkannya di bawah had, kerana itu bermakna mengorbankan sebab seni bina ini wujud semata-mata untuk menyelamatkan penyedia pada tier percumanya. Sebaliknya, hasilnya dinyatakan di tempat orang akan membacanya. Halaman projek menyenaraikan ResearchForge sebagai secara efektif satu penyedia: reka bentuk dua penyedia berfungsi dan fallback disahkan secara langsung, tetapi redundansi sebenar belum dicapai sehingga penyedia utama yang hadnya menerima keseluruhan kertas dikonfigurasi. Itu ada dalam roadmap sebagai perubahan konfigurasi, bukan perubahan kod, kerana menukar penyedia utama ialah tetapan pemilik.",
        "Semakan yang lebih luas murah untuk dijalankan sebelum membina apa-apa: ambil input realistik terbesar anda, kira tokennya, dan bandingkan dengan had setiap permintaan dan had seminit bagi tier yang anda rancang untuk gunakan. Jika satu permintaan tidak muat, tiada polisi retry yang dapat menyelamatkannya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
