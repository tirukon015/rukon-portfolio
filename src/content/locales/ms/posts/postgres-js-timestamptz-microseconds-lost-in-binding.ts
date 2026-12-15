// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js Menggugurkan Mikrosaat daripada Parameter timestamptz Saya",
  "description": "Semakan revisi menolak setiap simpanan kerana timestamptz yang diikat melalui Date JavaScript dan kehilangan mikrosaatnya. Satu cast ::text tambahan membaikinya.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "timestamptz",
    "Node.js",
    "Penyahpepijatan",
  ],
  "seoTitle": "postgres.js Memotong Mikrosaat timestamptz",
  "sections": [
    {
      "heading": "Setiap simpanan ditolak sebagai \"orang lain telah menyimpan hari ini\"",
      "body": [
        "Dalam RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, menyimpan laporan harian dikawal oleh revisi: `updated_at` baris itu sendiri, dibaca sebagai teks apabila borang dimuatkan dan dibandingkan apabila ia disimpan. Cara kawalan itu berfungsi diterangkan dalam [Optimistic Concurrency untuk Upsert Postgres](/blog/optimistic-concurrency-postgres-upsert-revision-409). Catatan ini tentang mengapa, setelah di-deploy, ia menolak setiap cubaan, malah daripada seorang admin tunggal sejurus selepas muat semula.",
        "Jika anda menghantar string timestamp dengan ketepatan mikrosaat kepada postgres.js dan melakukan cast kepada `timestamptz` dalam query, perkara ini terpakai kepada anda.",
      ],
    },
    {
      "heading": "Perbandingan yang tidak mungkin benar",
      "body": [
        "Predikatnya ialah:",
        {
          "caption": "Sintaks tagged-template daripada postgres.js; nilai itu ialah parameter terikat, bukan teks yang diselitkan.",
        },
        "Tokennya ialah `updated_at::text`, string 29 aksara seperti `2026-09-06 04:57:54.791364+00`. Oleh sebab parameter itu di-cast kepada `timestamptz`, driver diberitahu untuk menghantar timestamp, dan ia menyirikan nilai itu melalui `Date` JavaScript untuk sampai ke sana. `Date` memegang milisaat. Mikrosaat sudah hilang sebelum PostgreSQL melihat nilai itu. Diukur secara baca sahaja terhadap pangkalan data langsung:",
        {
          "head": [
            "Parameter sebagai",
            "Apa yang diterima pelayan",
          ],
          "rows": [
            [
              "`$1::text`",
              "`2026-09-06 04:57:54.791364+00` (29 aksara)",
            ],
            [
              "`$1::timestamptz::text`",
              "`2026-09-06 04:57:54.791+00` (26 aksara)",
            ],
          ],
        },
        "`.791364` bukan `.791`, jadi predikat itu palsu, cabang update dalam upsert dilangkau, `RETURNING` tidak memberikan apa-apa, dan simpanan itu dilaporkan sebagai konflik. Ia bukan satu hari yang malang: revisi yang baru dibaca diterima untuk 0 daripada 64 baris laporan. Ia juga gagal dengan cara yang sama apabila prepared statement dihidupkan, jadi puncanya ialah cast, bukan connection pooler.",
      ],
    },
    {
      "heading": "Pembaikan: ::text::timestamptz",
      "body": [
        {},
        "Cast di tengah menetapkan jenis parameter sebagai teks, jadi driver menghantar aksara tanpa diusik dan PostgreSQL menghuraikannya sendiri, termasuk mikrosaat. Kesemua 64 baris kemudian diterima, dan revisi lapuk serta revisi null pada hari sedia ada masih ditolak, kedua-duanya diukur. Perlindungan concurrency tidak dilemahkan; satu baris berubah dan tiada migrasi diperlukan.",
        "Membandingkan `updated_at::text` dengan parameter juga berfungsi, tetapi ia membandingkan teks yang dirender, dan rendering bergantung pada `TimeZone` sesi. Cast kepada `timestamptz` membandingkan detik masa, dan token membawa offset-nya sendiri, jadi ia kekal betul tidak kira bagaimana mana-mana pihak dirender.",
      ],
    },
    {
      "heading": "Mengapa ujian dan diagnosis pertama saya sama-sama terlepas",
      "body": [
        "Pembangunan tempatan menggunakan stor berasaskan fail, yang tidak melaksanakan upsert berkawal itu dan kembali kepada upsert biasa. Setiap ujian \"simpan hari yang sama dua kali\" lulus tanpa pernyataan ini pernah dijalankan.",
        "Sebelum menemui cast itu, saya menyalahkan `updated_at` yang NULL dan menghantar pembaikan untuk itu. Lajur langsung itu ternyata `NOT NULL DEFAULT now()` tanpa sebarang baris null, jadi diagnosis itu memang salah, dan komen sumber kini menyatakannya. Yang menemui punca sebenar ialah dua skrip kecil baca sahaja yang dijalankan terhadap pangkalan data langsung: satu yang menghasilkan semula perbandingan simpanan itu, dan satu yang mencetak bagaimana parameter terikat tiba di bawah setiap cast. Kedua-duanya tidak mengandungi `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` atau `ALTER`.",
        "Dua ujian kini menguncinya. Satu menegaskan bentuk predikat dan gagal pada bentuk lama. Satu lagi menjalankan fungsi simpan sebenar terhadap PostgreSQL dalam proses melalui driver postgres.js sebenar, kerana kecacatan itu terletak pada cara driver menetapkan jenis parameter terikat dan mock tidak akan membuktikan apa-apa. Menyediakan data benih untuk ujian itu mengajar pengajaran yang sama sekali lagi: `${SEED}::timestamptz` juga menyimpan `.791` semasa masuk, dan itulah sebabnya draf pertama ujian itu gagal menghasilkan semula pepijat tersebut.",
        {
          "label": "Panduan umum",
          "text": "Jika sesuatu nilai mesti kekal tepat hingga ke mikrosaat, hantar ia sebagai teks dan lakukan cast dalam SQL. Apa-apa yang melalui Date JavaScript paling baik pun hanya milisaat.",
        },
        "Projek di sebalik ini ialah [kajian kes RPOMS](/work/rpoms). Untuk satu lagi cara masalah pangkalan data yang hanya berlaku di pengeluaran boleh bersembunyi di sebalik skrin ralat yang mesra, lihat [postmortem EMAXCONNSESSION](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
