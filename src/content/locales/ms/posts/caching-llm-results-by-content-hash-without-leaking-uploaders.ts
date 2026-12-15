// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Cache Analisis LLM Mengikut Hash Kandungan Tanpa Merekod Siapa Memuat Naik Apa",
  "description": "Cache kongsi untuk analisis LLM yang mahal, dikunci dengan hash teks yang diekstrak. Cara kunci dipilih, apa yang tidak pernah di-cache, dan kenapa jadual cache tiada lajur pengguna.",
  "tags": [
    "LLM",
    "Caching",
    "SHA-256",
    "Supabase",
    "Row Level Security",
    "Privasi",
    "Python",
  ],
  "seoTitle": "Caching Hash Kandungan untuk Hasil LLM",
  "sections": [
    {
      "heading": "Masalahnya: membayar dua kali untuk jawapan yang sama",
      "body": [
        "Dalam [ResearchForge](/work/researchforge), menganalisis satu kertas kajian memerlukan tiga panggilan model berstruktur dan, untuk kertas penuh, kira-kira satu setengah minit. Apabila orang kedua memuat naik kertas yang sama, atau orang yang sama memuat naiknya sekali lagi dengan nama berbeza, kelakuan yang betul ialah menggunakan semula hasil pertama. Artikel ini untuk sesiapa yang menambah cache hasil di hadapan saluran paip LLM, dan kebanyakannya tentang dua cara ia boleh tersilap: memberikan seseorang analisis kertas yang tidak dimuat naiknya, dan menjadikan cache sebagai rekod siapa telah membaca apa.",
      ],
    },
    {
      "heading": "Apa yang menjadikan dua muat naik sebagai kertas yang sama",
      "body": [
        "Bukan nama fail. Satu kertas tiba sebagai `attention.pdf`, `Attention Is All You Need.pdf` dan `1706.03762v7 (1).pdf`, manakala dua draf yang tidak berkaitan boleh sama-sama dinamakan `paper.pdf`. Bukan juga bait PDF: menyimpan semula fail, membuang metadatanya atau memuat turunnya dari cermin lain mengubah bait sedangkan kertasnya kekal sama.",
        "Identitinya ialah SHA-256 bagi teks yang diekstrak selepas normalisasi yang sengaja dibuat kecil:",
        {
          "caption": "Daripada src/services/content_hash.py.",
        },
        "NFKC melipat ligatur, aksara lebar penuh dan ruang tanpa putus kepada bentuk biasanya, iaitu tempat dua eksport kertas yang sama paling kerap berbeza. Ruang kosong diruntuhkan kerana pengekstrak menghasilkannya hampir secara rawak. Dan itu sahaja. Ia tidak menukar kepada huruf kecil, membuang tanda baca atau membuang nombor, kerana setiap langkah normalisasi ialah keputusan bahawa dua perkara berbeza adalah sama. Cache hit yang terlepas berkos satu analisis. Hit palsu menunjukkan kepada seseorang analisis kertas yang tidak dimuat naiknya.",
        "Pengekodan dipin kepada UTF-8 kerana pembangunan dibuat pada Windows dan deployment pada Linux. SHA-256 dan bukannya hash bukan kriptografi yang lebih pantas, kerana perlanggaran akan memberikan analisis satu kertas untuk kertas lain, dan meng-hash dokumen sekali tidak berkos apa-apa berbanding tiga panggilan model.",
      ],
    },
    {
      "heading": "Kunci termasuk versi, diisytiharkan di satu tempat",
      "body": [
        "Kunci cache ialah pasangan `(content_hash, analysis_version)`. `ANALYSIS_VERSION` terletak bersebelahan fungsi hash dan dinaikkan apabila prompt, skema atau saluran paip berubah dengan cara yang akan menjadikan hasil lama salah. Baris lama tidak dipadam; ia hanya berhenti sepadan, jadi kenaikan versi boleh dibalikkan serta-merta. Satu ujian memastikan versi diisytiharkan di tepat satu tempat, kerana tujuannya ialah satu perubahan menamatkan setiap entri sekaligus.",
        "Dua perkara lagi tidak pernah menjadi kunci. Ekstrakan kurang daripada 200 aksara yang dinormalkan dianalisis tetapi tidak di-cache, kerana ekstrakan yang hampir kosong daripada dokumen berbeza akan menghasilkan hash yang sama. Dan hanya analisis yang lengkap dan disahkan skema ditulis: had kadar, tamat masa, gangguan penyedia, balasan yang cacat dan PDF yang tidak boleh dibaca tidak menulis apa-apa. Kegagalan yang di-cache akan diberikan kepada setiap muat naik kertas itu pada masa hadapan, menjadikan satu minit yang buruk sebagai jawapan salah yang kekal.",
      ],
    },
    {
      "heading": "Cache kongsi yang tidak dapat menjawab siapa memuat naik apa",
      "body": [
        "Bahagian lain ResearchForge mencapai PostgreSQL sebagai pengguna yang log masuk, jadi Row Level Security mengehadkan setiap bacaan dan tulisan kepada satu akaun; kisah untuk membetulkannya terdapat dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert). Cache ialah satu-satunya pengecualian yang disengajakan, dan penaakulannya bertentangan arah.",
        "Cache yang berguna dikongsi secara semula jadi: pengguna B mendapat manfaat daripada analisis pengguna A. Polisi bagi setiap pengguna akan merosakkannya. Polisi baca untuk semua pengguna yang disahkan lebih teruk lagi, kerana mana-mana akaun boleh menyenaraikan jadual itu dan membaca analisis setiap kertas yang pernah dimuat naik oleh sesiapa, termasuk kerja yang belum diterbitkan. Jadi `analysis_cache` mempunyai Row Level Security yang diaktifkan tanpa sebarang polisi, tiada kunci pelayar yang boleh menyentuhnya, dan backend mencapainya dengan kunci service-role, yang tidak pernah meninggalkan pelayan. Ia ialah kelas kecil yang berasingan daripada repositori per pengguna, jadi kedua-dua model akses tidak boleh dikelirukan.",
        {
          "items": [
            "Jadual itu tiada lajur pengguna, dan tidak boleh sekali-kali menambahnya. Ketiadaan itulah jaminannya: ia tidak dapat menjawab \"siapa memuat naik ini\" kerana ia tidak pernah merekodnya.",
            "Satu-satunya operasi ialah carian dan penulisan, kedua-duanya dikunci dengan hash yang terbukti dimiliki pemanggil. Anda hanya boleh mendapat analisis kertas yang sudah anda miliki.",
            "Setiap pengguna masih menyimpan salinan peribadi mereka sendiri dalam perpustakaan mereka. Penggunaan semula berlaku dalam cache; pemilikan kekal dalam perpustakaan.",
          ],
        },
      ],
    },
    {
      "heading": "Konkurensi, kegagalan dan provenans",
      "body": [
        "Dua orang yang memuat naik kertas baharu yang sama pada masa yang sama akan sama-sama terlepas cache dan sama-sama menganalisis. Daripada memegang kunci sementara model berjalan selama seminit, jadual itu mempunyai `UNIQUE (content_hash, analysis_version)` dan penulisan menggunakan `Prefer: resolution=ignore-duplicates` PostgREST, jadi pihak yang kalah dalam perlumbaan itu hanyalah no-op, bukan ralat atau baris pendua.",
        "Setiap kaedah cache gagal secara lembut. Tidak dapat dicapai, salah konfigurasi atau menyimpan baris yang tidak boleh dibaca semuanya menjadi miss, dan kertas dianalisis seperti biasa. Cache yang rosak sepatutnya menjadikan muat naik lebih perlahan, tidak pernah rosak.",
        "Hasil yang diguna semula mengekalkan provenans larian yang menghasilkannya: penyedia, model, sama ada fallback berlaku dan masa pemprosesan asal. Bendera `cache_hit` membezakan penggunaan semula daripada larian baharu. Melaporkan masa cache hit sebagai masa pemprosesan akan menyalahgambarkan kos kerja itu, dan menamakan model yang dikonfigurasikan sekarang akan menyalahgambarkan siapa yang menulisnya. Kenapa provenans penting diterangkan dalam [Bila Tidak Patut Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "Cara cache disahkan pada sistem yang di-deploy",
      "body": [
        "Satu dokumen ujian pendek dimuat naik tiga kali terhadap production: oleh pengguna A, sekali lagi oleh pengguna A, kemudian oleh pengguna B. Respons pantas sahaja tidak membuktikan tiada model dipanggil, jadi empat isyarat disemak.",
        {
          "head": [
            "Permintaan",
            "Kependaman",
            "cache_hit",
            "Model dipanggil",
          ],
          "rows": [
            [
              "Muat naik pertama, pengguna A",
              "32.4 s",
              "false",
              "Ya, tiga panggilan berstruktur",
            ],
            [
              "Dokumen sama, pengguna A",
              "3.2 s",
              "true",
              "Tidak",
            ],
            [
              "Dokumen sama, pengguna B",
              "2.7 s",
              "true",
              "Tidak",
            ],
          ],
          "caption": "Ujian cache terkawal pada deployment yang aktif.",
        },
        "Selain bendera dan kependaman, masa pemprosesan yang disimpan kekal pada 29,823 ms asal bagi kedua-dua hit, yang tidak boleh dipalsukan oleh larian baharu yang sekadar pantas, dan pembilang hit baris itu bertambah. Masih terdapat tepat satu baris cache, setiap pengguna mempunyai entri perpustakaan sendiri, pengguna B tidak dapat membuka kertas pengguna A melalui id, dan tiada apa-apa yang mengenal pasti pengguna A muncul dalam respons pengguna B.",
        "Tiada penjimatan kos didakwa di mana-mana dalam projek ini; pembilang hit mengira penggunaan semula dan tiada apa-apa diterbitkan daripadanya. Cache itu memang menyebabkan satu masalah sebenar, semasa penilaian dan bukan semasa penggunaan: kerana ia dikunci mengikut kandungan dan bukan konfigurasi, ia dua kali memulangkan hasil tersimpan ketika larian baharu sedang diukur. Cache berkelakuan seperti yang direka; pengukuran itulah yang perlu dibaiki dengan mengosongkan baris berkaitan terlebih dahulu.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
