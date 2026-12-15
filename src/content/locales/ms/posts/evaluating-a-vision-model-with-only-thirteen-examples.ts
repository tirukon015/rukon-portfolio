// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menilai Model Penglihatan Apabila Anda Hanya Mempunyai Tiga Belas Contoh",
  "description": "Tiga belas foto berlabel bukan set ujian, tetapi masih boleh menjadi penilaian yang jujur. Memisahkan yang diketahui daripada yang diandaikan, membuang anotasi yang bocor, dan kawalan yang dibina dengan sengaja.",
  "tags": [
    "Penilaian Model",
    "Model Penglihatan",
    "Kejuruteraan AI",
    "Kebocoran Data",
    "Qwen2.5-VL",
    "Pengujian",
  ],
  "seoTitle": "Menilai Model Penglihatan pada Set Data Yang Sangat Kecil",
  "sections": [
    {
      "heading": "Data yang anda ada ialah data yang anda ada",
      "body": [
        "Ini untuk sesiapa yang perlu menilai model sebelum data berlabel sebenar wujud, sesuatu yang biasa dalam alat dalaman. Bagi [RPOMS AI](/work/rpoms-ai), alat pemeriksaan casing router, kriteria penerimaan klien datang sebagai tiga belas foto contoh dalam spreadsheet, setiap satu dengan nota ringkas dan keputusan ya-atau-tidak. Tiga diterima dan sepuluh ditolak. Tiada foto router bersih yang disahkan dan tiada kes sempadan.",
        "Tiga belas contoh tidak dapat menyokong angka ketepatan, dan tiada yang didakwa. Ia masih boleh menyokong penilaian yang jujur, jika anda tegas tentang apa yang sebenarnya diberitahu oleh setiap contoh. Skor itu sendiri ada dalam [Model Penglihatan Yang Hanya Memerhati](/blog/a-vision-model-that-only-observes). Artikel ini tentang kaedahnya.",
      ],
    },
    {
      "heading": "Empat jenis pengetahuan, diasingkan",
      "body": [
        "Set penilaian dalam `evaluation.ts` memberikan setiap kes jangkaan yang eksplisit, dan jangkaan datang dalam empat tahap kekuatan. Ia tidak pernah dicampur aduk.",
        {
          "head": [
            "Jenis",
            "Apa itu",
            "Apa yang boleh didakwanya",
          ],
          "rows": [
            [
              "Keputusan klien",
              "Salah satu daripada tiga belas rujukan",
              "Jawapan yang betul, kerana klien yang menulisnya",
            ],
            [
              "Foto disahkan",
              "Foto sebenar yang dibekalkan bersama keputusan dan nama orang yang memberikannya",
              "Jawapan yang betul, atas autoriti orang itu",
            ],
            [
              "Degradasi",
              "Rujukan yang dirosakkan dengan sengaja: dikaburkan, digelapkan, silau dicat di atasnya",
              "Hanya bahawa ia tidak boleh ACCEPTED, kerana kami sendiri menyembunyikan buktinya",
            ],
            [
              "Tiada",
              "Kategori tanpa sebarang imej yang disahkan",
              "Tiada apa-apa. Ia disenaraikan supaya jurang itu kelihatan, dan tidak pernah dijalankan dengan label rekaan",
            ],
          ],
        },
        "Baris ketiga ialah helah yang berguna. Anda selalunya tidak dapat mengetahui keputusan yang betul bagi imej yang didegradasi, tetapi anda boleh tahu jawapan mana yang salah. Router yang ditolak dengan silau dicat di atas calarnya tidak boleh kembali sebagai ACCEPTABLE, jadi jangkaannya ialah \"tidak diterima\" dan tidak lebih kuat daripada itu. Baris keempat memastikan laporan kekal jujur. Kategori \"jelas boleh diterima\" dan \"samar atau sempadan\" muncul dalam setiap laporan sebagai \"tidak dijalankan\", supaya tiada siapa membaca keputusan sebagai merangkuminya.",
        "Tiada apa-apa dalam set itu ialah label yang direka oleh sesiapa. Di mana kebenaran tidak diketahui, kes itu menyatakannya.",
      ],
    },
    {
      "heading": "Rujukan membocorkan jawapan",
      "body": [
        "Setiap imej rujukan mempunyai bulatan dan anak panah merah yang dilukis ke dalam pikselnya, menandakan kecacatan. Model yang ditunjukkan imej asal itu sedang diberitahu di mana untuk melihat. Sebarang skor padanya akan mengukur sama ada model perasan dakwat merah.",
        "Jadi penilaian menggunakan salinan terbitan dengan anotasi dipadamkan. Skrip Python ringkas mencari piksel yang sangat merah, mengembangkan mask, dan mengisinya daripada piksel jiran secara berulang, supaya model yang diuji perlu mencari kecacatan itu sendiri. Imej asal tidak pernah diubah. Salinan itu dikunci dengan hash seperti imej asal dan dianggap sebagai input penilaian sahaja: bukan data latihan, dan tidak pernah dipaparkan sebagai imej klien. Penaakulan yang sama mengecualikan imej asal sebagai data latihan. Model yang dilatih padanya akan belajar bahawa bulatan merah bermaksud kecacatan.",
      ],
    },
    {
      "heading": "Kawalan yang anda bina sendiri",
      "body": [
        "Kes paling bermaklumat dalam keseluruhan projek bukan rujukan langsung. Ia bingkai kelabu kosong tanpa router di dalamnya. Satu versi prompt melaporkan calar yang jelas kelihatan pada permukaan yang kelihatan sepenuhnya untuk bingkai itu. Satu kawalan itu menunjukkan bahawa prompt sedang memimpin model, lebih baik daripada yang ditunjukkan oleh tiga belas rujukan. Kisahnya ada dalam artikel terdahulu. Perkara tentang kaedahnya ialah kawalan dengan jawapan yang tidak samar mengesan kegagalan yang tidak dapat dikesan oleh set berlabel yang kecil.",
        "Penilaian boleh ulang kini merangkumi empat kawalan terdegradasi: silau di atas calar rujukan yang ditolak, kabur yang teruk, rujukan yang diterima pada kecerahan 7%, dan bingkai kosong. Terdapat juga kes untuk rujukan yang diterima yang dibesarkan kepada 1600 px yang dihantar oleh halaman awam, yang memeriksa bahawa laluan saiz production berfungsi dari hujung ke hujung. Kesemua empat kawalan terdegradasi dihentikan oleh get kualiti pada 22 September 2026.",
      ],
    },
    {
      "heading": "Jalankan laluan production, dan jadikannya boleh diulang",
      "body": [
        "Setiap kes melalui fungsi `runPipeline` yang sama yang digunakan oleh endpoint awam: get kualiti, had saiz, model, peraturan. Penilaian bagi laluan kod yang berbeza ialah penilaian terhadap sesuatu yang tidak dijalankan. Satu arahan, `npm run evaluate`, menjalankan keseluruhan set terhadap mana-mana endpoint Ollama dan menulis laporan.",
        "Setiap kes diberi skor dua kali daripada pemerhatian yang sama. Mentah ialah apa yang disimpulkan oleh peraturan tanpa had. Bergate ialah apa yang akan dilihat orang awam di bawah kelayakan yang dikira daripada rujukan yang sama. Melaporkan hanya angka bergate akan menyembunyikan betapa lemahnya model. Melaporkan hanya angka mentah akan menyembunyikan bahawa sistem tetap selamat.",
        "Determinisme menjadikan angka kecil boleh diulang. Pada suhu 0 dengan seed tetap, tiga belas keputusan mentah pada 22 September sepadan tepat dengan larian 20 September. Tiga belas contoh masih bising sebagai sampel dunia. Tetapi perbezaan antara dua larian pada mesin yang sama kemudiannya ialah perubahan sebenar, bukan hingar pensampelan.",
        {
          "label": "Perkakasan ialah sebahagian daripada persediaan",
          "text": "Model dan prompt yang sama mendapat skor berbeza pada Apple M4 dan pada Intel Iris Xe di bawah Vulkan. Hasil penilaian milik model, prompt dan mesin. Berpindah ke perkakasan baharu bermaksud menjalankannya semula.",
        },
      ],
    },
    {
      "heading": "Laporkan apa yang salah, termasuk dalam laporan itu sendiri",
      "body": [
        "Dua tabiat menjadikan keputusan boleh dipercayai untuk dibaca. Pertama: apabila lajur pemasaan laporan 22 September didapati terherot, oleh imej yang di-cache dan larian lint yang bersaing untuk CPU, laporan itu dikekalkan seperti yang dijana dengan nota \"baca ini dahulu\" di atas, seperti yang diterangkan dalam [nota penanda aras imej yang di-cache](/blog/benchmarking-ollama-vision-models-the-cached-image-trap). Kedua: setiap eksperimen yang ditolak direkodkan bersama hasilnya. Itu merangkumi prompt few-shot, senarai semak bagi setiap kategori, pemangkasan kepada router, dan model lebih besar yang terlalu perlahan. Jika tidak, orang seterusnya akan mencubanya sekali lagi.",
        "Apa yang boleh dilakukan oleh tiga belas contoh ialah menetapkan lantai. [Get kelayakan](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) menggunakannya untuk menghalang model yang jelas gagal pada contoh klien sendiri daripada bercakap bagi pihak klien. Apa yang tidak dapat dilakukannya ialah menyatakan bagaimana model berkelakuan pada foto pemeriksaan sebenar. RPOMS AI tiada model aktif dalam production dan tidak pernah digunakan pada foto sebenar dari barisan. Langkah seterusnya yang dirancang ialah mengumpul foto sebenar, meminta penyemak terlatih memberikan keputusan bagi setiap satu, dan menilai berbanding keputusan itu. Kod penilaian yang sama sudah menerima folder sedemikian.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
    {
      "label": "Menilai Aplikasi LLM Apabila Sistem Anda Sendiri Menyembunyikan Hasilnya",
    },
  ],
};
