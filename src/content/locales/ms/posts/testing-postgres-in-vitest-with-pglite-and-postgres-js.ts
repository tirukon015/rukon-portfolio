// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguji SQL PostgreSQL Sebenar dalam Vitest dengan PGlite dan Driver Sebenar",
  "description": "Tiada pelayan Postgres, tiada Docker, dan production tidak boleh disentuh. PGlite di sebalik soket loopback membolehkan driver postgres.js sebenar menjalankan SQL sebenar dalam Vitest dan CI.",
  "tags": [
    "PGlite",
    "Vitest",
    "PostgreSQL",
    "postgres.js",
    "Pengujian",
    "CI",
  ],
  "seoTitle": "Uji SQL Postgres Sebenar dalam Vitest dengan PGlite",
  "sections": [
    {
      "heading": "Pepijat yang tidak mungkin ditangkap oleh mock",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan baik pulih router, berjalan pada PostgreSQL dalam production, tetapi untuk tempoh yang lama ujiannya tidak pernah menyentuh PostgreSQL. Pembangunan tempatan menggunakan stor berasaskan fail, dan ujian dijalankan terhadapnya. Kemudian satu semakan revisi dalam penyimpanan laporan menolak setiap percubaan dalam production sedangkan setiap ujian tempatan lulus, kerana stor fail itu langsung tidak melaksanakan statement yang dikawal. Puncanya rupa-rupanya ialah [cara postgres.js mengikat parameter timestamptz](/blog/postgres-js-timestamptz-microseconds-lost-in-binding).",
        "Mock tidak akan membuktikan apa-apa: kecacatan itu terletak pada cara driver menetapkan jenis parameter terikat dan cara pelayan menghuraikannya. Saya memerlukan enjin sebenar dan driver sebenar. Tiada PostgreSQL pada mesin itu dan tiada Docker, dan menguji terhadap production tidak boleh diterima. Artikel ini untuk sesiapa dalam kedudukan yang sama yang mahukan ujian integrasi SQL sebenar tanpa menjalankan pelayan pangkalan data.",
      ],
    },
    {
      "heading": "PGlite di sebalik soket loopback",
      "body": [
        "PGlite ialah PostgreSQL yang dikompil ke WebAssembly, berjalan dalam proses yang sama dan dalam memori. Dengan sendirinya ia mempunyai API query tersendiri, yang bermakna menguji klien yang berbeza daripada yang digunakan production. Pakej pendamping `@electric-sql/pglite-socket` menyajikan instance PGlite melalui protokol wire PostgreSQL pada port tempatan, jadi klien postgres.js yang tulen menyambung kepadanya tepat seperti ia menyambung ke Supabase.",
        {
          "caption": "Dipermudah daripada persediaan ujian RPOMS. Tiada kata laluan, tiada TLS, tiada laluan ke mana-mana selain loopback.",
        },
        "Satu-satunya pilihan yang berbeza daripada production ialah `ssl`, yang ditinggalkan kerana soket loopback tidak mempunyainya. `prepare: false` dikekalkan, kerana production menyambung melalui pooler mod transaksi dan saya mahu ujian menggunakan tetapan driver yang sama.",
      ],
    },
    {
      "heading": "Menyerahkan pangkalan data ujian kepada kod aplikasi",
      "body": [
        "Aplikasi mendapatkan kliennya daripada satu modul tunggal. Dalam ujian, modul itu digantikan dengan modul yang memulangkan klien bersandarkan PGlite, jadi fungsi stor sebenar berjalan tanpa diubah:",
        {},
        "`vi.hoisted` penting kerana `vi.mock` diangkat ke atas import. Pemegang itu wujud sebelum factory mock dijalankan, dan `beforeAll` mengisinya sebaik sahaja pelayan soket aktif. Kod skema cold-start aplikasi itu sendiri kemudian membina jadualnya dalam pangkalan data ujian dengan cara yang sama seperti pada deployment baharu.",
      ],
    },
    {
      "heading": "Pengasingan disahkan, bukan diandaikan",
      "body": [
        "Harness ujian yang boleh dihalakan ke production oleh pemboleh ubah persekitaran yang tersasar adalah lebih teruk daripada tiada langsung. Jadi persediaan itu mengesahkan URL yang dibinanya: ia mesti mengandungi `127.0.0.1` dan tidak boleh mengandungi perkataan seperti `supabase` atau `pooler`. Terdapat juga skrip berasingan dengan pelaksanaan kedua bagi semakan pengawal simpanan yang enggan bermula jika `DATABASE_URL` ditetapkan, dan menolak sebarang hos yang bukan loopback.",
        "Satu lagi tabiat yang patut ditiru ialah mengikat ujian kepada kod yang dikeluarkan. Ujian pengawal simpanan membaca fail sumber stor, memotong badan fungsi, dan mengesahkan ia mengandungi predikat yang telah dibaiki dan bukan yang rosak. Ujian itu tidak boleh lulus selagi aplikasi menyatakan sesuatu yang lain, iaitu kegagalan tepat yang membenarkan pepijat asal terlepas ke production.",
      ],
    },
    {
      "heading": "Apa yang kini boleh diuji",
      "body": [
        "Merentasi projek, 17 fail ujian kini menjalankan SQL sebenar terhadap PGlite, daripada jumlah 958 ujian. Ia meliputi jenis tingkah laku yang tidak dapat diwakili oleh stor palsu:",
        {
          "items": [
            "upsert optimistic-concurrency: simpanan dengan revisi terkini berjaya, revisi lapuk dan revisi null pada hari yang sedia ada ditolak",
            "transaksi yang tidak boleh meninggalkan apa-apa, termasuk kegagalan lejar yang dipaksa yang membiarkan baki stok tidak terusik",
            "pemadaman penghantaran yang berjalan sebagai satu transaksi",
            "tetapan yang digabungkan dalam satu statement dengan jsonb `||`",
            "peraturan penomboran dan penggunaan semula permintaan, dijalankan melalui kedua-dua stor daripada satu jadual kes",
            "perubahan query untuk kelajuan, dibuktikan memulangkan tepat apa yang dipulangkan sebelumnya",
            "ujian pemeliharaan seluruh pangkalan data untuk satu perubahan skema",
          ],
        },
        "Yang terakhir membina pangkalan data berbentuk production, mengisi setiap jadual, menggunakan perubahan melalui kedua-dua migrasi yang dijalankan secara manual dan cold start aplikasi itu sendiri, dan mengesahkan setiap nilai sedia ada adalah sama selepas itu.",
      ],
    },
    {
      "heading": "Menjalankannya dalam CI tanpa pangkalan data",
      "body": [
        "Oleh sebab PGlite ialah dependency npm, workflow GitHub Actions tidak memerlukan service container. Ia menjalankan `npm ci`, typecheck, lint, ujian, build production dan `npm audit --audit-level=high` pada setiap push, dan pengepalanya menyatakannya dengan jelas: tiada pangkalan data diperlukan; ujian bersandarkan Postgres berjalan pada PGlite, dalam proses.",
        "Ujian PostgreSQL dilangkau dan bukannya gagal apabila PGlite tidak dapat diimport. Itu bermula sebagai pilihan praktikal (PGlite mula-mula dipasang tanpa disimpan ke `package.json`) dan ia masih bermakna mesin tanpanya menjalankan selebihnya suite. Kini ia ialah dev dependency yang diisytiharkan, jadi CI sentiasa menjalankannya.",
        {
          "label": "Had",
          "text": "PGlite ialah PostgreSQL satu sambungan dalam WebAssembly. Ia enjin sebenar dan SQL sebenar, tetapi ia bukan Supavisor, jadi tingkah laku pooler, had sambungan dan parameter permulaan seperti statement_timeout masih perlu disemak pada deployment sebenar.",
        },
        "Projek ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Pengawal concurrency yang dilindungi oleh ujian ini diterangkan dalam [Optimistic Concurrency untuk Upsert Postgres](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
