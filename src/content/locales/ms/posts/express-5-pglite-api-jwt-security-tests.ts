// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "API Express 5 Berasaskan Postgres Tanpa Pelayan Pangkalan Data: PGlite, JWT dan Ujian Keselamatan",
  "description": "Backend DriveKeep menjalankan PostgreSQL dalam proses dengan PGlite, menandatangani token HS256 dan mempunyai 17 semakan keselamatan. Kekuatannya dan apa yang perlu diubah dahulu.",
  "tags": [
    "Express 5",
    "PGlite",
    "PostgreSQL",
    "JWT",
    "Keselamatan API",
    "Node.js",
    "Pengujian",
  ],
  "seoTitle": "API Express 5 + PGlite dengan JWT dan Ujian Keselamatan",
  "sections": [
    {
      "heading": "Backend yang tidak memerlukan pelayan pangkalan data",
      "body": [
        "[DriveKeep](/work/drivekeep), log bahan api dan penyelenggaraan saya, ialah satu repositori dengan tiga bahagian: aplikasi iOS, aplikasi web Next.js, dan API backend yang berdiri sendiri. Backend ialah bahagian yang belum digunakan oleh mana-mana aplikasi. Ia dibina untuk menjadi satu API yang dikongsi oleh kedua-dua klien, dan ia lengkap serta diuji secara tersendiri, menjadikannya sesuatu yang berguna untuk diterangkan dengan jujur: rupa API Express 5 di atas PGlite, apa yang dilindungi oleh ujian keselamatannya, dan apa yang perlu diubah menurut pembacaan teliti kod sebelum ia didekatkan kepada mana-mana klien.",
        "Artikel ini untuk pembangun Node.js yang mahukan tingkah laku PostgreSQL sebenar dalam API kecil atau ujiannya tanpa menjalankan pelayan pangkalan data.",
      ],
    },
    {
      "heading": "PGlite: PostgreSQL dalam proses yang sama",
      "body": [
        "PGlite ialah PostgreSQL yang dikompil ke WebAssembly, berjalan di dalam proses Node.js. Halakan ia ke sebuah folder dan ia menyimpan data di situ; ciptanya tanpa folder dan ia berada dalam memori. Backend membalutnya dalam klien kecil dengan dua kaedah yang diperlukan oleh laluan:",
        {
          "caption": "Dipermudahkan daripada backend/src/db/client.ts.",
        },
        "Oleh kerana ia PostgreSQL sebenar, skema menggunakan ciri sebenar: kunci UUID, `timestamptz`, kekangan, jadual `users` yang memiliki setiap rekod, log audit, dan tombstone untuk pemadaman sync. Tiada apa yang perlu ditulis semula untuk berpindah ke PostgreSQL yang dihoskan kemudian; hanya klien yang berubah. Artikel berkaitan menunjukkan idea yang sama digunakan untuk ujian dalam projek lain: [Menguji Postgres dalam Vitest dengan PGlite](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Migrasi dengan lejar checksum",
      "body": [
        "Perubahan skema ialah fail SQL biasa, `001_initial_schema`, `002_receipt_attachments` dan `003_audit_and_sync_tombstones`, digunakan mengikut urutan oleh runner kecil. Ia merekodkan setiap fail yang telah digunakan dalam jadual `_schema_migrations` bersama checksum SHA-256 kandungannya, menggunakan setiap fail baharu dalam satu transaksi bersama baris lejarnya, dan membuat rollback jika gagal. Jika fail yang sudah digunakan kemudiannya disunting, checksum akan berbeza dan runner memberi amaran.",
        "Skrip sandaran, pemulihan dan pengesahan sandaran terletak di sebelahnya, dengan runbook dalam dokumentasi backend. Ia di luar skop artikel ini.",
      ],
    },
    {
      "heading": "JWT HS256 dalam kira-kira lapan puluh baris",
      "body": [
        "Pengesahan ialah modul JWT HS256 yang ditulis sendiri menggunakan `crypto` Node. Penandatanganan membina header dan payload, menambah `iat` dan `exp`, dan menandatangani dengan HMAC-SHA256. Pengesahan mengira semula tandatangan ke atas header dan payload yang diterima dan membandingkannya dalam masa malar:",
        {
          "caption": "Daripada backend/src/auth/jwt.ts.",
        },
        "Satu sifat wajar ditunjukkan. Pengesah tidak pernah membaca header token, jadi ia tidak pernah mempercayai `alg` dalam header. Serangan JWT klasik, `alg: none` atau menukar algoritma, tiada apa untuk dieksploitasi: setiap token disemak dengan HMAC-SHA256 dan rahsia pelayan, walau apa pun yang didakwanya. Middleware memerlukan `Authorization: Bearer <token>`, mengembalikan 401 berstruktur dengan kod `UNAUTHORIZED` jika tidak, dan meletakkan `sub` token pada permintaan sebagai id pengguna. Setiap query kemudian diskopkan kepada id itu.",
      ],
    },
    {
      "heading": "Apa yang disemak oleh suite keselamatan",
      "body": [
        "API diuji dengan memulakan aplikasi Express sebenar pada pelayan HTTP sementara dan membuat permintaan sebenar. Suite keselamatan mempunyai 17 semakan merentasi lapan senario:",
        {
          "head": [
            "Senario",
            "Hasil dijangka",
          ],
          "rows": [
            [
              "Tiada header Authorization",
              "401, kod UNAUTHORIZED",
            ],
            [
              "Token dengan tandatangan palsu",
              "401, \"Invalid signature\"",
            ],
            [
              "Token yang tamat tempoh 100 saat lalu",
              "401, mesej tamat tempoh",
            ],
            [
              "Pengguna B membaca, mengemas kini atau memadam kenderaan pengguna A",
              "404 setiap kali",
            ],
            [
              "SQL injection dalam parameter laluan",
              "400 daripada pengesah UUID",
            ],
            [
              "SQL injection dalam badan JSON",
              "201, disimpan sebagai nama literal; jadual masih wujud",
            ],
            [
              "Badan JSON yang rosak",
              "sampul ralat, tiada crash",
            ],
            [
              "Pengecam bukan UUID",
              "400 yang menerangkan format UUID",
            ],
          ],
        },
        "Akses rentas pengguna mengembalikan 404, bukan 403, jadi pemanggil tidak dapat mengetahui pun bahawa rekod pengguna lain wujud. Larian penuh ialah 12 semakan pangkalan data, 35 semakan API dan 17 ini: 64 daripada 64 pada commit terkini. Untuk disiplin yang sama digunakan pada setiap laluan aplikasi Next.js, lihat [Menguji Bahawa Setiap Laluan API Next.js Menolak Tanpa Sesi](/blog/testing-every-nextjs-api-route-refuses-without-session).",
      ],
    },
    {
      "heading": "Apa yang perlu diubah sebelum klien menggunakannya",
      "body": [
        "Membaca kod dengan teliti mendedahkan perkara yang tidak dilindungi oleh ujian, dan itulah sebabnya backend digambarkan sebagai sudah dibina, bukan sudah sedia:",
        {
          "items": [
            "Endpoint pembangunan, `POST /api/v1/auth/dev-token`, mengeluarkan token 30 hari untuk sebarang id pengguna dalam badan permintaan, tanpa pengesahan dan tanpa semakan bahawa pelayan berada dalam mod pembangunan. Pada pelayan yang boleh dicapai, ia membolehkan sesiapa bertindak sebagai sesiapa. Ia perlu dibuang atau dihadkan mengikut persekitaran.",
            "Rahsia JWT jatuh kembali kepada nilai pembangunan terbina dalam apabila `JWT_SECRET` tidak ditetapkan. Production sepatutnya enggan bermula.",
            "Pengesah hanya menolak token tamat tempoh jika ia mempunyai claim `exp`. Token yang ditandatangani pelayan ini sentiasa mempunyainya, tetapi `exp` yang tiada sepatutnya ditolak.",
            "Ujian JSON rosak menerima sama ada 400 atau 500. Badan yang tidak dapat dihuraikan ialah ralat klien dan sepatutnya ditetapkan kepada 400.",
            "Suite API dan keselamatan menjangkakan pangkalan data yang sudah dimigrasi dan di-seed. Pada checkout baharu, `npm test` lulus suite pangkalan data kemudian gagal dengan `relation \"users\" does not exist`; ia lulus 64 daripada 64 hanya selepas `npm run migrate` dan `npm run seed`. Pembaikannya ialah suite mencipta pangkalan data dalam memorinya sendiri, yang dipermudahkan oleh PGlite.",
          ],
        },
        "Secara berasingan, ESLint yang dijalankan ke atas seluruh repositori melaporkan 30 ralat dalam skrip CommonJS backend, kerana konfigurasi root tidak mengecualikannya; kod sumber web lulus lint tanpa ralat.",
        {
          "label": "Status",
          "text": "Backend tidak disambungkan kepada mana-mana aplikasi dan tidak di-deploy. Aplikasi iOS membuat sync ke Supabase, aplikasi web (langsung di Vercel, tanpa log masuk) menggunakan pangkalan datanya sendiri, dan menghalakan kedua-duanya ke satu backend ada dalam roadmap. Cara pemadaman sync backend berfungsi diterangkan dalam artikel tentang tombstone.",
        },
      ],
    },
  ],
};
