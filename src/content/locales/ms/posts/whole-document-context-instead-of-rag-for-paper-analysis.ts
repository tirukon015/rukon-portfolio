// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pelan Menyatakan RAG. Kertas Penyelidikan Menyatakan Hantar Semuanya.",
  "description": "ResearchForge dirancang sebagai saluran retrieval. Kertas yang diukur muat sepenuhnya dalam tetingkap konteks, jadi ia menghantar teks penuh dan hanya memecahkan dokumen yang benar-benar terlalu besar.",
  "tags": [
    "LLM",
    "RAG",
    "Chunking",
    "Konteks Panjang",
    "Python",
    "Kejuruteraan AI",
  ],
  "seoTitle": "Bila Tidak Perlu Chunking: Konteks LLM Seluruh Kertas",
  "sections": [
    {
      "heading": "Patutkah anda memecahkan kertas sebelum bertanya kepada model tentangnya?",
      "body": [
        "Jika anda membina ciri LLM ke atas dokumen, nasihat lalai ialah memecahkannya kepada chunk, membuat embedding bagi chunk itu dan mendapatkan semula yang relevan. Itulah retrieval-augmented generation, dan ia jawapan yang betul untuk korpus yang besar. Untuk menganalisis satu dokumen pada satu masa, ia boleh menjadi jawapan yang salah, dan mahal. Beginilah saya sampai kepada kesimpulan itu dalam [ResearchForge](/work/researchforge), projek universiti yang membaca kertas akademik dan menulis ringkasan, analisis jurang penyelidikan dan ulasan literatur.",
        "Pelan projek, yang ditulis pada Ogos 2026 sebelum sebarang ciri wujud, ialah pelan RAG. Ia mempunyai pencapaian untuk chunking dan embedding, retrieval dan soal jawab, serta jadual pangkalan data untuk chunk vektor. Sistem yang dikeluarkan tidak melakukan mana-mana daripadanya untuk analisis. Ia menghantar keseluruhan kertas. Pelan itu kini membawa nota yang menyatakan laluan production ialah penjanaan berasaskan dokumen penuh dan tidak boleh digambarkan sebagai RAG, kerana itulah hakikatnya.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya diperlukan oleh analisis jurang",
      "body": [
        "Jurang penyelidikan selalunya ialah hubungan antara dua bahagian kertas yang berjauhan: had yang diakui dalam bahagian enam yang melemahkan dakwaan yang dibuat dalam bahagian tiga. Retriever yang memulangkan lima chunk yang paling serupa dengan soalan tidak akan secara konsisten meletakkan kedua-duanya di hadapan model, kerana tiada satu pun chunk itu menyerupai soalan dengan sendirinya. Penaakulan merentas bahagian itulah yang dimusnahkan oleh chunking, dan itulah perkara yang menjadi sandaran analisis jurang.",
        "Model yang dikonfigurasi sebagai fallback, claude-opus-5 daripada Anthropic, mempunyai tetingkap konteks 1,000,000 token. Kertas biasa hanyalah sebahagian kecil daripadanya. Jadi andaian kerjanya menjadi: jika kertas itu muat, hantar semuanya.",
      ],
    },
    {
      "heading": "Pengukuran yang memutuskannya",
      "body": [
        "Korpus penilaian lima kertas yang digunakan pada sistem yang di-deploy memberikan angkanya. Setiap kertas dianalisis sebagai satu bahagian, tanpa apa-apa dipotong:",
        {
          "head": [
            "Kertas (id arXiv)",
            "Halaman",
            "Aksara diekstrak",
            "Chunk",
          ],
          "rows": [
            [
              "1903.10676",
              "6",
              "23,767",
              "1",
            ],
            [
              "1706.03762",
              "15",
              "39,489",
              "1",
            ],
            [
              "2004.04228",
              "13",
              "46,601",
              "1",
            ],
            [
              "1810.04805",
              "16",
              "63,578",
              "1",
            ],
            [
              "2005.11401",
              "19",
              "69,097",
              "1",
            ],
          ],
          "caption": "Keputusan pengekstrakan daripada korpus penilaian ResearchForge: lima kertas yang tersedia secara terbuka.",
        },
        "Yang terbesar kurang daripada 70,000 aksara. Peralihan kepada chunking ditetapkan pada 400,000 aksara, kira-kira 100,000 token pada kadar biasa empat aksara setiap token, iaitu pecahan tetingkap yang sengaja dibuat konservatif. Aksara dan bukannya token, kerana mengira aksara tidak memerlukan dependency tokenizer.",
        "Konteks seluruh kertas mempunyai kosnya sendiri yang sebenar, dan ia muncul dalam penilaian yang sama: setiap panggilan membawa kertas penuh, yang menyebabkan setiap permintaan melebihi had token seminit bagi satu provider. Itu masalah kapasiti, bukan sebab untuk kehilangan penaakulan merentas bahagian, dan ia direkodkan sebagai had dan bukannya diselesaikan dengan chunking.",
      ],
    },
    {
      "heading": "Chunking bersyarat untuk dokumen yang benar-benar tidak muat",
      "body": [
        "Chunking masih wujud, sebagai langkah map yang hanya berjalan melebihi ambang. Setiap chunk diringkaskan secara berasingan dan ringkasan itu disambungkan menggantikan kertas, kemudian tiga panggilan analisis yang sama dijalankan ke atasnya. Laluan biasa tidak terusik: `chunk_text` memulangkan teks tanpa perubahan apabila ia muat, jadi pemanggil tidak perlu mengendalikannya sebagai kes khas.",
        {
          "steps": [
            "Ekstrak dan bersihkan teks",
            "Lebih panjang daripada 400,000 aksara?",
            "Tidak: analisis keseluruhan kertas",
            "Ya: pecahkan kepada chunk 40,000 aksara dengan pertindihan 2,000",
            "Ringkaskan setiap chunk",
            "Analisis ringkasan yang digabungkan",
          ],
          "caption": "Laluan kertas panjang dalam src/services/analysis.py.",
        },
        "Di mana sesuatu chunk berakhir lebih penting daripada saiznya. Memotong ayat separuh pada offset tetap ialah cara chunking merosakkan makna, jadi carian sempadan melihat ke belakang dari hujung ideal, dalam 20 peratus terakhir chunk, untuk pemisah perenggan dahulu, kemudian hujung ayat, dan barulah menerima offset tetap:",
        {
          "caption": "Daripada src/ingestion/chunking.py.",
        },
        "Chunk seterusnya bermula pada potongan sebenar tolak pertindihan, bukan pada yang dirancang, jadi pertindihan kekal sebenar apabila sempadan bergerak ke belakang. Pertindihan yang sama dengan atau lebih besar daripada saiz chunk ditolak terus, kerana setiap langkah ke hadapan akan menjadi sifar atau negatif dan gelung tidak akan pernah tamat.",
      ],
    },
    {
      "heading": "Butiran penamaan yang mengelakkan ratusan panggilan",
      "body": [
        "Reka bentuk retrieval dalam pelan mempunyai tetapan chunking tersendiri, `CHUNK_SIZE` dan `CHUNK_OVERLAP`, bersaiz untuk embedding pada kira-kira seribu aksara. Tetapan analisis pula sengaja dinamakan `long_paper_chunk_size` dan `long_paper_chunk_overlap`. Jika satu tetapan memacu kedua-dua pemecah, chunk analisis seribu aksara akan mencetuskan ratusan panggilan model untuk satu muat naik. Dua tugas berbeza, dua nama berbeza.",
      ],
    },
    {
      "heading": "Apa yang tidak dibina, dinyatakan dengan jelas",
      "body": [
        "Perancah retrieval daripada pelan masih ada dalam repositori: antara muka provider embedding, pelaksanaan Jina yang membina permintaan tetapi sengaja tidak membuat panggilan HTTP, dan jadual chunk vektor. Tiada apa-apa yang memanggilnya, dan kajian kes serta antara muka itu sendiri menyatakannya. Soal jawab berasaskan sumber merentasi kertas, di mana retrieval benar-benar layak mendapat tempatnya, telah dirancang tetapi belum dimulakan.",
        "Inti umumnya bukanlah bahawa RAG salah. Intinya ialah keputusan patut datang daripada saiz dokumen yang sebenarnya anda miliki dan jenis penaakulan yang diperlukan oleh tugas itu, diukur, dan bukannya daripada rajah seni bina yang dilukis semua orang dahulu. Cara tiga panggilan itu kekal berasaskan sumber apabila model mempunyai keseluruhan kertas ada dalam [Membuat LLM Mengaku Kertas Itu Tidak Menyatakannya](/blog/making-an-llm-admit-the-paper-does-not-say), dan deployment tempat ia berjalan ada dalam [Menjalankan FastAPI dan Next.js sebagai Dua Servis di Belakang Satu Origin Vercel](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
