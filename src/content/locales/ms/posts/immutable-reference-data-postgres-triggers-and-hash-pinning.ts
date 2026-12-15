// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Data Rujukan yang Tidak Boleh Disunting: Trigger Postgres, Penetapan Hash dan Sejarah Append-Only",
  "description": "Melindungi contoh yang menjadi ukuran sistem AI: trigger yang menolak UPDATE dan DELETE, hash SHA-256 yang disemak ujian, sejarah append-only, dan apa yang tidak dihalangnya.",
  "tags": [
    "PostgreSQL",
    "Trigger",
    "Integriti Data",
    "Append-only",
    "Vitest",
    "PGlite",
  ],
  "seoTitle": "Baris Tidak Boleh Diubah dalam Postgres dengan Trigger",
  "sections": [
    {
      "heading": "Mengapa sesetengah baris tidak boleh berubah",
      "body": [
        "Artikel ini untuk sesiapa yang sistemnya mengukur dirinya berbanding set rekod yang tetap: oracle ujian, set rujukan, senarai harga yang menjadi asas kontrak. Jika rekod itu boleh disunting, setiap ukuran yang dibuat berdasarkannya tidak lagi boleh disahkan.",
        "Dalam [RPOMS AI](/work/rpoms-ai), titik tetapnya ialah tiga belas foto rujukan, setiap satu dengan keputusan pelanggan sendiri. Foto-foto itulah keseluruhan asas bertulis bagi kriteria penerimaan, dan setiap model [dilayakkan](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) berdasarkannya. Jika ada apa-apa yang boleh mengubah satu keputusan secara senyap, sesuatu model boleh dibuat kelihatan lebih baik tanpa model itu berubah langsung. Jadi ia dilindungi secara berlapis, dan setiap lapisan meliputi cara berbeza sesuatu boleh menjadi salah.",
      ],
    },
    {
      "heading": "Lapisan pertama: trigger yang menolak UPDATE dan DELETE",
      "body": [
        "Rujukan disimpan dalam jadual dengan bendera `protected`. Trigger peringkat baris menolak sebarang kemas kini atau pemadaman baris yang dilindungi:",
        {
          "caption": "Daripada db/migrations/003_surface_checker.sql.",
        },
        "Semakan itu membaca `OLD.protected`, bukan `NEW`. Ini menutup jalan keluar yang jelas: anda tidak boleh mengemas kini baris kepada `protected = false` dahulu dan kemudian menyuntingnya, kerana kemas kini pertama itu sendiri ialah kemas kini baris yang dilindungi. Baris yang tidak dilindungi, iaitu tambahan draf untuk kemungkinan set rujukan masa depan, kekal boleh disunting. Sisipan seed menggunakan `ON CONFLICT (item) DO NOTHING`, jadi menjalankan semula migrasi tidak akan menulis ganti apa-apa.",
        "Corak yang sama, dalam bentuk paling ringkas, mengawal dua lagi jadual. Snapshot dataset, iaitu senarai beku contoh yang disahkan untuk penilaian, dan sejarah perubahan pengetahuan kedua-duanya mempunyai trigger yang menimbulkan ralat pada sebarang kemas kini atau pemadaman, tanpa syarat langsung. Bagi jadual-jadual itu, append-only ialah keseluruhan peraturannya.",
      ],
    },
    {
      "heading": "Lapisan kedua: hash ditetapkan dalam kod dan disemak dari cakera",
      "body": [
        "Trigger pangkalan data melindungi baris, tetapi imej itu sendiri disimpan dalam repositori. SHA-256 setiap imej asal ditetapkan dalam `gold-reference.ts`, dan suite ujian membaca setiap fail imej dari cakera dan mengira hashnya. Komen dalam ujian itu sendiri menjelaskan sebabnya: set rujukan yang boleh ditukar tanpa disedari sesiapa bukanlah set rujukan, dan komen yang menyebut \"immutable\" tidak melindungi apa-apa.",
        "Ujian juga menyemak struktur di sekeliling imej: tepat tiga belas contoh, bernombor 1 hingga 13 tanpa jurang, tiga diterima dan sepuluh ditolak, dan setiap baris hamparan sumber dipetakan tepat sekali. Baris pendua ialah cara salah ekstrak bersembunyi. Halaman References pentadbir mengesahkan semula hash secara langsung pada setiap muatan, jadi fail yang berubah kelihatan dalam sistem yang sedang berjalan dan bukan hanya dalam CI.",
        "Imej asal mempunyai anotasi yang dilukis ke dalam piksel, jadi penilaian menggunakan salinan terbitan dengan anotasi itu dipadamkan. Salinan itu juga ditetapkan hashnya. Proses terbitan ialah skrip yang boleh dijalankan semula, tetapi outputnya mesti sepadan dengan hash yang ditetapkan. Tiada sesiapa boleh menjana semula imej penilaian yang \"sedikit lebih baik\" secara senyap.",
      ],
    },
    {
      "heading": "Lapisan ketiga: tiada laluan kod yang menulis keputusan",
      "body": [
        "Perlindungan paling kukuh ialah sesuatu yang tiada. Keputusan yang dijangka ialah jawapan pelanggan, dan dengan sengaja tiada fungsi di mana-mana dalam pangkalan kod yang menulisnya. Tiada ramalan AI, tindakan penyemak atau perubahan set peraturan yang boleh mengubahnya. Keputusan semakan masuk ke sejarah semakan append-only yang berasingan, dan keputusan AI sendiri bagi sesuatu semakan juga tidak pernah ditulis ganti.",
        "Pemikiran yang sama digunakan apabila wujud dua dokumen sumber: buku kerja asal dan eksport HTML daripadanya. Kedua-duanya direkodkan, dengan penyelarasan yang jelas. Kesemua tiga belas keputusan sepadan, dan nota-notanya sepadan setelah ruang kosong dinormalkan. Senarai konflik kosong kerana kedua-duanya sepadan, bukan kerana tiada siapa menyemak. Ia wujud supaya sebarang percanggahan pada masa depan didedahkan untuk diputuskan oleh pelanggan. Tiada apa-apa dalam kod yang memilih pemenang.",
      ],
    },
    {
      "heading": "Menguji trigger terhadap enjin Postgres sebenar",
      "body": [
        "Trigger mudah tersilap secara halus dan tidak kelihatan apabila tiada, jadi ia diuji terhadap enjin PostgreSQL sebenar: PGlite, iaitu Postgres yang dikompil ke WebAssembly, berjalan dalam Vitest. Ujian pangkalan data memasukkan rujukan dan kemudian menegaskan bahawa UPDATE yang mengubah keputusan dan DELETE kedua-duanya gagal dengan mesej \"protected\". Ia juga menegaskan bahawa mengemas kini atau memadam snapshot dataset gagal dengan \"immutable\", dan sejarah pengetahuan adalah append-only. Persediaan umumnya diterangkan dalam [Menguji Postgres dalam Vitest dengan PGlite](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
        "Migrasi digunakan secara automatik pada penggunaan pertama pangkalan data. Ia dijejaki dalam jadual `schema_migrations` dan disirikan dengan `pg_advisory_xact_lock`, jadi dua instans yang bermula serentak tidak boleh sama-sama menggunakan fail yang sama. Masalah itu dibincangkan dalam [Persediaan Skema pada Cold Start Tanpa Perlumbaan](/blog/schema-setup-on-cold-start-without-a-race).",
      ],
    },
    {
      "heading": "Apa yang tidak dilindungi oleh semua ini",
      "body": [
        "Ini ialah kawalan terhadap pepijat aplikasi dan suntingan cuai, bukan terhadap pemilik pangkalan data yang berazam. Aplikasi bersambung sebagai pemilik jadual, dan pemilik boleh membuang trigger. Dalam PostgreSQL, trigger peringkat baris juga tidak dicetuskan pada `TRUNCATE`, dan migrasi tidak menambah kawalan berasingan untuknya. Ujian hash menjadi benteng terakhir di situ: rujukan yang berubah atau hilang akan menggagalkan suite dan muncul pada halaman References. Tetapi ia mengesan gangguan. Ia tidak menghalangnya.",
        "Bagi sistem dalaman yang kecil, pertukaran itu munasabah. Matlamatnya ialah nombor yang digunakan untuk menilai model tidak boleh berubah tanpa disedari sesiapa. Ia bukan perlindungan kalis gangguan terhadap orang yang mengendalikan pangkalan data. RPOMS AI telah di-deploy, tetapi tiada model yang aktif dalam production dan ia belum digunakan pada foto barisan sebenar. Perlindungan ini mengawal asas penilaian, iaitu bahagian yang digunakan hari ini.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
