// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pemadaman yang Tidak Kembali: Tombstone dan Last-Write-Wins dalam Penyegerakan Luar Talian",
  "description": "Dalam penyegerakan luar talian, rekod yang dipadam kembali apabila salinan lain ditolak. Soft delete, senarai tombstone dan gabungan cap masa DriveKeep, serta masalah jamnya.",
  "tags": [
    "Penyegerakan Luar Talian",
    "Tombstone",
    "PostgreSQL",
    "Supabase",
    "Swift",
    "Penyelesaian Konflik",
  ],
  "seoTitle": "Pemadaman Penyegerakan Luar Talian dengan Tombstone",
  "sections": [
    {
      "heading": "Rekod yang kembali semula",
      "body": [
        "Penyegerakan luar talian dahulu mempunyai satu kegagalan klasik. Anda memadam satu pengisian pada telefon semasa luar talian. Sebelum telefon bersambung semula, satu penyegerakan menarik salinan data anda daripada pelayan, yang masih mengandungi pengisian itu, dan gabungan menambahkannya semula kerana, setakat yang dapat diketahui oleh gabungan, ia ialah rekod yang telefon belum ada. Atau peranti lain yang masih memegang baris itu menolaknya semula. Walau apa pun, pemadaman itu terbatal, dan pengguna memadam perkara yang sama dua kali lalu hilang kepercayaan terhadap aplikasi.",
        "`DELETE` biasa tidak dapat membetulkan perkara ini, kerana ketiadaan tidak membawa sebarang maklumat: \"saya tiada baris ini\" kelihatan sama sama ada ia telah dipadam atau tidak pernah tiba. Pembetulannya ialah menjadikan pemadaman sebagai sekeping data yang disegerakkan seperti data lain. Rekod pemadaman itu dipanggil tombstone. Artikel ini menunjukkan bagaimana [DriveKeep](/work/drivekeep), log bahan api dan penyelenggaraan saya, melakukannya di dua tempat, dan di mana peraturan konfliknya lebih lemah daripada yang disangka. Ia untuk sesiapa yang menulis penyegerakan antara aplikasi mudah alih dan PostgreSQL.",
      ],
    },
    {
      "heading": "Pada telefon: senarai tombstone yang kekal selepas aplikasi dilancar semula",
      "body": [
        "Dalam aplikasi iOS, memadam rekod melakukan dua perkara: ia membuang rekod daripada stor tempatan dan menambah tombstone, iaitu id dan jadual rekod serta masanya, ditanda sebagai belum selesai. Memadam kenderaan mencipta tombstone untuk kenderaan itu dan semua yang bergantung padanya: pengisian, item penyelenggaraan, perbelanjaan dan semakan odometernya. Tombstone ditulis ke fail tersendiri di sebelah data, kerana pemadaman belum selesai yang hilang apabila aplikasi dilancar semula bermakna rekod yang kembali.",
        "Penyegerakan kemudian berjalan dalam urutan tetap, dan urutan itulah intinya:",
        {
          "steps": [
            "Muat naik rekod belum selesai (baris gilir luar talian)",
            "Muat naik lampiran belum selesai",
            "Tolak tombstone: tetapkan deleted_at pada baris pelayan",
            "Muat turun baris jauh dan gabungkan",
          ],
          "caption": "Daripada SyncManager.swift. Pemadaman dihantar naik sebelum apa-apa diturunkan.",
        },
        "Menolak tombstone sebelum memuat turun bermakna pelayan sudah tahu tentang pemadaman itu ketika telefon meminta data. Di Supabase, pemadaman ialah kemas kini yang menetapkan `deleted_at`, bukan `DELETE` SQL, jadi setiap peranti lain melihat baris itu sebagai telah dipadam dan bukannya melihatnya lenyap. Satu komen dalam skema menyatakan perkara itu dengan tepat, dan skema menambah indeks separa pada `deleted_at IS NULL` supaya pertanyaan baris hidup kekal murah.",
      ],
    },
    {
      "heading": "Gabungan: langkau, buang atau bandingkan cap masa",
      "body": [
        "Setiap baris jauh melalui satu fungsi gabungan generik. Peraturannya muat dalam beberapa baris:",
        {
          "caption": "Daripada DataStore.swift.",
        },
        "Baris yang telah diberi tombstone oleh peranti ini diabaikan walaupun pelayan masih memegangnya sebagai hidup, yang meliputi penolakan tombstone yang gagal. Baris yang dipadam di tempat lain dibuang secara tempatan. Jika tidak, `updatedAt` yang lebih baharu menang. Baris jauh digabungkan, tidak sekali-kali diganti secara borong: versi terdahulu menggantikan tatasusunan tempatan dengan tatasusunan daripada awan, yang secara senyap membuang mana-mana rekod yang belum dimuat naik.",
      ],
    },
    {
      "heading": "Dalam backend kendiri: jadual tombstone",
      "body": [
        "Backend Express DriveKeep, yang sudah dibina dan diuji tetapi belum disambungkan kepada mana-mana aplikasi, mengambil pendekatan yang sama dengan jadual khusus. Endpoint penyegerakannya menerima kelompok rekod dan tombstone. Rekod di-upsert dengan pengawal supaya salinan lama tidak boleh menimpa salinan yang lebih baharu:",
        {
          "caption": "Daripada backend/docs/SYNC_PROTOCOL.md.",
        },
        "Setiap tombstone menetapkan `deleted_at` pada baris, terhad kepada id pengguna pemanggil, dan direkodkan dalam jadual `sync_tombstones`, supaya klien kemudiannya boleh meminta setiap pemadaman sejak penyegerakan terakhirnya. Nama jadual datang daripada klien, jadi ia disemak berbanding senarai yang dibenarkan sebelum diletakkan dalam SQL. Reka bentuknya terdapat dalam migrasi `003_audit_and_sync_tombstones`; bagaimana bahagian lain API itu dilindungi diterangkan dalam [API Express 5 Berasaskan Postgres Tanpa Pelayan Pangkalan Data](/blog/express-5-pglite-api-jwt-security-tests).",
      ],
    },
    {
      "heading": "Titik lemahnya: jam siapakah updated_at?",
      "body": [
        "Last-write-wins hanya sebaik cap masa yang dibandingkannya, dan di sini cap masa itu datang daripada dua jam yang berbeza. Kedua-dua skema Supabase dan migrasi backend memasang trigger yang menetapkan `updated_at = now()` pada setiap kemas kini. Ini memastikan cap masa jujur untuk suntingan yang dibuat di pelayan, tetapi ia juga mengatasi cap masa yang dihantar oleh peranti. Jadi `updated_at` yang disimpan ialah masa pelayan bagi penulisan itu, manakala yang masuk dalam pengawal upsert, dan yang tempatan dalam gabungan telefon, ialah masa peranti. Telefon yang jamnya terlalu cepat atau terlalu lambat boleh menang atau kalah dalam konflik yang tidak sepatutnya.",
        "Pembetulan yang kukuh sudah diketahui: bandingkan nombor versi yang diberikan oleh pelayan dan bukannya masa (pendekatan dalam [Konkurensi Optimistik dengan Upsert Postgres](/blog/optimistic-concurrency-postgres-upsert-revision-409)), atau biarkan trigger melangkau baris yang cap masanya dibekalkan oleh penyegerakan. Perkara yang lebih kecil: sisipan tombstone backend menggunakan `ON CONFLICT DO NOTHING`, tetapi jadual itu tiada kekangan unik pada jadual dan rekod, jadi penolakan berulang boleh menyimpan pendua; tidak berbahaya untuk bacaan, tetapi tidak kemas untuk storan.",
        {
          "label": "Status",
          "text": "Tiada satu pun kod penyegerakan ini telah disahkan terhadap projek Supabase yang live. Aplikasi iOS belum dibina atau dijalankan untuk audit projek, dan penyegerakan awan dimatikan secara lalai. Ujian backend lulus 64 daripada 64 selepas migrate dan seed, tetapi ia tidak disambungkan kepada mana-mana aplikasi.",
        },
      ],
    },
  ],
};
