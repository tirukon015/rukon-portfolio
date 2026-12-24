// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Build Production yang Menyemak Skema dan Bukannya Memigrasikannya",
  "description": "Sehingga Disember, build production RPOMS memigrasikan pangkalan data sebelum mengompil. Kini ia membuka satu transaksi baca sahaja, menyemak penanda skema, dan enggan membina jika pangkalan data belum bersedia.",
  "tags": [
    "PostgreSQL",
    "Migrasi",
    "Vercel",
    "Next.js",
    "Kejuruteraan Keluaran",
    "Operasi",
  ],
  "seoTitle": "Build Production yang Menyemak Skema, Bukan Memigrasikannya",
  "sections": [
    {
      "heading": "Patutkah build production menjalankan migrasi pangkalan data?",
      "body": [
        "Tidak. Build ialah sesuatu yang anda jalankan berkali-kali, pada banyak mesin, selalunya tanpa berfikir panjang: pratonton, cubaan semula selepas langkah yang tidak stabil, deployment semula untuk mengambil pemboleh ubah persekitaran. Migrasi ialah sesuatu yang anda jalankan sekali, dengan sengaja, selepas membaca apa yang akan diubahnya dan dengan sandaran di tangan. Meletakkan yang kedua di dalam yang pertama bermakna setiap build ialah peluang untuk mengubah pangkalan data production, dan orang yang menekan deploy mungkin tidak tahu pun ada migrasi yang tertunggak.",
        "[RPOMS](/work/rpoms), sistem operasi di belakang barisan pembaikpulihan router yang sedang beroperasi, sudah pun menghentikan aplikasi daripada mengubah skemanya sendiri semasa runtime; [artikel terdahulu](/blog/refusing-runtime-ddl-on-production-schema-stamps-and-a-gate) menerangkan cap yang membuatkannya menolak. Penolakan itu selamat tetapi bukan percuma. Dua kali pada November 2026 deployment production menjadi live sebelum migrasinya digunakan: aplikasi menolak, halaman demi halaman, untuk menyentuh skema yang tidak dikenalnya, dan satu ciri tidak tersedia selama dua puluh minit pada kali pertama dan selama dua hari pada kali kedua.",
        "Pembaikan pada 21 November mengalihkan semakan itu ke hadapan, daripada permintaan pertama kepada build. Perintah build menjadi tiga langkah: jalankan migrasi keluaran, semak skema, kemudian kompil. Semakannya betul; langkah pertama tidak. Ia bermakna deployment masih boleh membawa perubahan skema ke production sebagai kesan sampingan.",
      ],
    },
    {
      "heading": "Apa yang dilakukan build sekarang",
      "body": [
        "Sejak keluaran 15 Disember 2026, build production menjalankan gerbang skema dan kemudian build Next.js biasa, tiada apa-apa lagi. Langkah migrasi telah dibuang. Gerbang membuka satu sambungan, memulakan transaksi baca sahaja, membaca jadual yang merekodkan penanda skema bagi setiap bahagian sistem, dan membandingkannya dengan penanda yang diperlukan oleh kod. Jika sepadan, build diteruskan. Jika mana-mana tiada atau berbeza, build gagal dengan senarai apa yang diperlukan kod dan apa yang ada pada pangkalan data, dan tiada apa-apa di-deploy.",
        "Baca sahaja dikuatkuasakan oleh pangkalan data, bukan oleh niat baik: di dalam transaksi baca sahaja PostgreSQL menolak sebarang penulisan, jadi walaupun pepijat dalam gerbang tidak dapat mengubah satu baris. Migrasi menjadi apa yang sepatutnya dari awal: langkah berasingan yang dijalankan dan diluluskan oleh seseorang, sebelum build yang memerlukannya.",
        {
          "label": "Disahkan sebelum keluaran",
          "text": "Laluan build dijalankan terhadap PostgreSQL yang mencatat log dengan bendera persekitaran production ditetapkan. Log menunjukkan satu sambungan, daripada gerbang, satu SELECT di dalam transaksi baca sahaja, dan tiada pernyataan daripada build Next.js. Kiraan baris dan skema adalah sama sebelum dan selepasnya.",
        },
      ],
    },
    {
      "heading": "Apakah yang disemak oleh gerbang skema baca sahaja?",
      "body": [
        "Hanya sama ada pangkalan data telah menyusul dengan kod. Ia tidak memeriksa data, tidak membandingkan setiap lajur dan tidak cuba membaiki apa-apa. Setiap bahagian RPOMS yang memiliki jadual merekodkan penanda versi pendek apabila skemanya dicipta atau dimigrasikan, dan kod membawa penanda yang dijangka. Gerbang membandingkan kedua-dua senarai itu. Penanda yang tiada atau berbeza dalam pangkalan data bermakna pangkalan data dan kod tidak sependapat, biasanya kerana migrasi belum dijalankan, dan itulah satu-satunya perkara yang boleh ditolak dengan berguna oleh build. Pangkalan data yang tidak dapat dicapai juga ditolak: build production yang tidak dapat disemak tidak dibina.",
        "Mengekalkan semakan itu sempit adalah disengajakan. Gerbang yang cuba membezakan keseluruhan skema akan perlahan, rapuh dan tergoda untuk membaiki apa yang ditemuinya. Satu pertanyaan terhadap satu jadual kecil cukup pantas untuk berjalan pada setiap build production dan cukup mudah untuk dipercayai.",
      ],
    },
    {
      "heading": "Urutan sesuatu keluaran",
      "body": [
        "Gerbang menjadikan urutan keluaran eksplisit, dan build menguatkuasakannya.",
        {
          "items": [
            "Migrasi ditulis sebagai fail, disemak dan dicuba di staging.",
            "Seorang menjalankannya di production, dengan sandaran, dan merekodkannya.",
            "Build production berjalan, gerbang mendapati pangkalan data terkini, dan versi baharu di-deploy.",
          ],
        },
        "Jika langkah kedua dilupakan, langkah ketiga berhenti dengan sendirinya, sebelum sebarang trafik sampai kepada kod yang menjangkakan jadual yang tiada. Sebelum perubahan ini, melupakan langkah kedua akan diperbetulkan secara senyap oleh build, iaitu jenis pembetulan yang sepatutnya memerlukan seseorang.",
      ],
    },
    {
      "heading": "Selebihnya keluaran itu",
      "body": [
        "Keluaran yang sama menjadikan pecahan Inventory Balance pada papan pemuka berfungsi pada skrin sentuh: hover masih membukanya pada desktop, tekan menetapkan satu terbuka, dan tekan kedua, tekan di luar atau Escape menutupnya. Kesemua empat kad kini dibuka pada telefon, dan di bawah 1024 piksel pecahan dibuka di bawah kadnya sendiri dan bukannya terpotong olehnya pada iPhone Safari. Ia juga mengemas kini tiga kebergantungan yang ditandakan oleh audit kebergantungan.",
        "Suite penuh lulus sebelum cantuman: 3,692 ujian lulus, 131 dilangkau, merentas 287 fail ujian. Keluaran itu tidak mengubah skema pangkalan data, API atau tingkah laku backend, dan itulah maksudnya: keluaran paling selamat ialah yang kesannya pada production tepat seperti yang dinyatakannya.",
      ],
    },
  ],
};
