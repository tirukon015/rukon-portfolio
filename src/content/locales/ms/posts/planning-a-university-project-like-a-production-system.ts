// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Merancang Projek Universiti seperti Projek Sebenar: Pencapaian, Risiko dan Log Keputusan",
  "description": "Commit pertama ResearchForge tiada kod: pelan dengan pencapaian, daftar risiko, definisi siap dan keputusan bernombor. Apa yang dikesan oleh struktur itu, dan di mana pelan itu silap.",
  "tags": [
    "Perancangan Projek",
    "Projek Universiti",
    "Log Keputusan",
    "Pengurusan Risiko",
    "Dokumentasi",
  ],
  "seoTitle": "Merancang Projek Perisian Universiti seperti Production",
  "sections": [
    {
      "heading": "Untuk siapa artikel ini",
      "body": [
        "Jika anda memulakan projek perisian tahun akhir atau kerja kursus dan mahu ia berakhir sebagai sistem yang berfungsi dan di-deploy, bukannya demo yang pernah berjalan sekali pada laptop anda, tabiat perancangan lebih penting daripada framework. [ResearchForge](/work/researchforge) ialah projek saya untuk BIT4543 Artificial Intelligence di University of Cyberjaya: pembantu AI yang menganalisis kertas penyelidikan, yang saya bawa dari repositori kosong hingga menjadi aplikasi yang di-deploy dengan akaun dan data pengguna yang disimpan. Inilah rupa perancangannya, termasuk bahagian yang pelan itu silap.",
      ],
    },
    {
      "heading": "Commit pertama tiada kod",
      "body": [
        "Commit pertama, pada 11 Ogos 2026, mencipta struktur folder yang dikehendaki oleh kursus, fail peraturan kerja, README, templat pemboleh ubah persekitaran dengan pemegang tempat sahaja, `.gitignore` yang disemak untuk mengecualikan rahsia dan PDF, senarai kebergantungan yang dirancang tanpa sebarang versi dikunci lagi, lesen MIT, dan `PROJECT_PLAN.md`. Mesejnya berakhir dengan: tiada kod aplikasi, tiada penyedia AI, tiada pangkalan data, dan tiada data palsu.",
        "Pelan itu disusun dalam empat bahagian, iaitu struktur yang akan saya gunakan semula:",
        {
          "head": [
            "Bahagian",
            "Menjawab",
          ],
          "rows": [
            [
              "A hingga D",
              "Apa yang dibina: gambaran keseluruhan, keperluan universiti, ciri teras, ciri pilihan",
            ],
            [
              "E hingga K",
              "Bagaimana: seni bina, stack, strategi data, saluran paip, pangkalan data, cadangan API dan frontend",
            ],
            [
              "L hingga P",
              "Bagaimana ia dibuktikan dan dihantar: pengujian, penilaian AI, keselamatan, deployment, strategi GitHub",
            ],
            [
              "Q hingga S",
              "Urutan kerja dan apa yang boleh tidak kena: peta jalan, risiko, definisi siap",
            ],
          ],
        },
        "Apa sahaja yang ditanda \"keputusan diperlukan\" adalah terbuka secara eksplisit, dan tiada kod ditulis untuknya sehingga ia diputuskan.",
      ],
    },
    {
      "heading": "Pencapaian yang berakhir dengan bukti",
      "body": [
        "Peta jalan mempunyai tiga belas pencapaian, 0 hingga 12, dari persediaan hingga penilaian. Setiap satunya ditakrifkan untuk berakhir dengan ujian, commit dan henti untuk semakan sebelum yang seterusnya bermula. Pencapaian 1 ditutup pada hari yang sama dengan pelan: Python 3.12.10 dipasang dan disahkan, aplikasi FastAPI menjawab `GET /health`, sembilan ujian lulus, lint bersih.",
        "Bahagian yang berguna ialah apa yang diakui oleh rekod pencapaian itu. Ia mencatat satu semakan yang tidak dilakukan, iaitu pemasangan semula dari awal ke dalam persekitaran maya pakai buang, jadi kebolehulangan pada mesin kedua direkodkan sebagai belum terbukti dan bukannya diandaikan. Mencatat apa yang tidak anda sahkan ialah tabiat kecil yang membayar dirinya sendiri kali pertama orang lain mengklon repositori itu.",
        "Setiap pencapaian juga berkongsi definisi siap global: berjalan daripada checkout yang bersih, benar-benar diuji dengan output ditunjukkan, tiada rahsia di-commit, tiada laluan mutlak yang dikod keras, tiada data palsu atau hasil yang direka-reka, dokumentasi dikemas kini, di-commit dengan mesej yang jelas, dan kenyataan terus terang tentang apa yang berfungsi dan apa yang tidak.",
      ],
    },
    {
      "heading": "Daftar risiko yang benar-benar anda tutup",
      "body": [
        "Pelan itu menyenaraikan dua belas risiko dengan kebarangkalian, impak dan mitigasi. Dua ditutup pada hari pertama, dan kedua-duanya biasa sahaja, dan itulah intinya: Python yang dipasang pada mesin terlalu lama untuk pustaka AI, dan nama folder projek mengandungi ruang dan kurungan. Folder itu dinamakan semula sebelum sebarang persekitaran maya atau alatan wujud, jadi tiada laluan mutlak yang perlu dibaiki kemudian.",
        "Risiko lain membentuk binaan secara langsung. Halusinasi dalam output akademik dinilai kritikal, dan mitigasinya menjadi reka bentuk pembumian. PDF yang bersepah, imbasan dan susun atur dua lajur dinilai berkemungkinan, dan mitigasinya, \"kesan pengekstrakan yang hampir kosong dan gagal secara ketara\", hampir kata demi kata ialah apa yang dilakukan oleh kod pengambilan. Rahsia yang di-commit dinilai kritikal, dengan `.gitignore` sedia ada sejak commit pertama.",
      ],
    },
    {
      "heading": "Keputusan sebagai rekod bernombor yang boleh diterbalikkan",
      "body": [
        "Pilihan teknikal direkodkan sebagai keputusan bernombor bersama penaakulan, alternatif dan apa yang akan menjadikannya boleh diterbalikkan, dan bukannya dibuat secara senyap dalam kod. Rekod itu juga menunjukkan keputusan berubah, dan itulah tujuan log keputusan:",
        {
          "items": [
            "Model embedding (D6) diputuskan tiga kali pada hari yang sama apabila kos dan kekangan diteliti semula, berakhir dikunci pada Jina dengan 1,024 dimensi. Ia didokumentasikan, dan tiada embedding pernah dihasilkan, kerana retrieval tidak pernah dibina.",
            "Penyedia model bahasa (D5) kekal terbuka di sebalik antara muka sehingga 2 September, ditetapkan pada Google Gemini, dan digantikan dua hari kemudian oleh Anthropic dan Groq apabila had peringkat percuma Gemini terbukti tidak boleh digunakan. Oleh kerana kod analisis hanya bergantung pada antara muka, saluran paip, API dan frontend tidak berubah.",
            "Pustaka PDF dibiarkan secara rasmi belum diputuskan sementara menunggu penanda aras, dengan pypdf sebagai lalai kerja, dipilih sebahagiannya atas dasar pelesenan.",
          ],
        },
      ],
    },
    {
      "heading": "Di mana pelan itu silap, dan mengakuinya",
      "body": [
        "Pelan itu ialah reka bentuk retrieval-augmented generation, dengan pencapaian untuk chunking, embedding, retrieval dan soal jawab. Sistem yang dihantar menghantar keseluruhan kertas kepada model dan tiada langkah retrieval, kerana kertas yang diukur muat dalam tetingkap konteks dan analisis jurang memerlukan penaakulan merentas bahagian; penaakulannya terdapat dalam [Pelan Kata RAG. Kertas Kata Hantar Kesemuanya.](/blog/whole-document-context-instead-of-rag-for-paper-analysis). Pelan itu tidak ditulis semula secara senyap untuk dipadankan. Jadual kemajuannya menandakan retrieval, soal jawab dan eksport sebagai belum dibina, dan satu nota menyatakan bahawa laluan production tidak boleh diterangkan sebagai RAG.",
        "Peraturan yang sama terpakai pada dokumentasi secara umum. Dokumentasi ditulis semula berdasarkan kod dan bukannya pelan, dan pusingan pembetulan kemudian masih menemui kenyataan yang memang salah: endpoint live disenaraikan sebagai belum dilaksanakan, dan pangkalan data diterangkan sebagai tidak bersambung sedangkan ia sebenarnya live. Dokumentasi yang menerangkan niat seolah-olah ciri yang sudah wujud lebih teruk daripada tiada dokumentasi langsung.",
        "Tugas pelan bukanlah untuk betul. Tugasnya ialah menjadikan setiap penyimpangan daripadanya kelihatan dan disengajakan. Hasil yang di-deploy, dan apa yang masih tidak dapat dilakukannya, terdapat dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
