// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyimpan Analitik Selama 90 Hari: Ringkaskan, Kemudian Padam, Dengan pg_cron",
  "description": "Peristiwa analitik terperinci disimpan untuk tempoh tertentu, kemudian diringkaskan kepada jumlah harian dan dipadam oleh fungsi PostgreSQL berjadual. Tetapan pengekalan, job itu dan pertukaran zon waktu.",
  "tags": [
    "PostgreSQL",
    "pg_cron",
    "Pengekalan Data",
    "Supabase",
    "Privasi",
    "Analitik",
  ],
  "seoTitle": "Pengekalan Data Analitik Dengan Ringkasan pg_cron",
  "sections": [
    {
      "heading": "Masalahnya: analitik yang disimpan selama-lamanya menjadi liabiliti",
      "body": [
        "[rukon-link](/work/rukon-link), halaman pautan QR saya, merekod paparan halaman dan klik pautan bersama peranti, perujuk, lokasi anggaran dan alamat rangkaian yang di-hash. Butiran itu berguna untuk beberapa minggu dan selepas itu kebanyakannya hanya risiko: lebih banyak data untuk dilindungi tanpa sebarang manfaat. Halaman privasinya berjanji bahawa analitik terperinci dipadam selepas kira-kira 90 hari dan hanya jumlah harian disimpan. Artikel ini menerangkan cara janji itu ditunaikan di dalam PostgreSQL, untuk sesiapa yang mahukan polisi pengekalan yang berjalan tanpa memerlukan pelayan aplikasi yang sentiasa aktif.",
      ],
    },
    {
      "heading": "Pengekalan sebagai data, boleh disunting dari panel admin",
      "body": [
        "Tempoh pengekalan disimpan dalam jadual tetapan kunci/nilai yang kecil sebagai `jsonb`, diisi oleh migrasi dengan `on conflict do nothing` supaya menjalankannya semula tidak akan menulis ganti nilai yang telah diubah:",
        {
          "head": [
            "Tetapan",
            "Lalai",
            "Dibenarkan dalam borang admin",
            "Maksud",
          ],
          "rows": [
            [
              "analytics_retention_days",
              "90",
              "7 hingga 730",
              "Berapa lama peristiwa terperinci disimpan",
            ],
            [
              "contact_retention_days",
              "0",
              "0 hingga 3,650",
              "Berapa lama permintaan hubungan disimpan; 0 bermaksud sehingga dipadam secara manual",
            ],
          ],
        },
        "Halaman tetapan admin ialah server action yang menyemak admin yang log masuk dan mengesahkan nombor sebelum menyimpan. Halaman tetapan juga mempunyai butang yang menjalankan pembersihan serta-merta dan melaporkan berapa banyak peristiwa dan permintaan yang dibuangnya.",
      ],
    },
    {
      "heading": "Pembersihan: ringkaskan dahulu, kemudian padam",
      "body": [
        "Satu fungsi PL/pgSQL, `link_purge()`, melakukan kerja itu. Ia membaca kedua-dua tetapan, mengira titik potong pada permulaan hari, dan kemudian meringkaskan semua yang lebih lama daripada titik potong itu ke dalam jadual harian sebelum memadamnya:",
        {
          "caption": "Daripada link_purge() dalam migrasi rukon-link.",
        },
        "Oleh kerana insert dan delete berjalan dalam satu panggilan fungsi, kedua-duanya berkongsi satu transaksi: sama ada kedua-duanya berlaku atau tiada langsung, jadi peristiwa tidak pernah dipadam tanpa dikira. `link_key` di-coalesce kepada rentetan kosong kerana ia sebahagian daripada kunci primer dan tidak boleh null. Jika tempoh pengekalan hubungan ditetapkan, permintaan hubungan lama turut dipadam. Fungsi ini memulangkan bilangan baris yang dibuangnya.",
        "Apa yang kekal sengaja dibuat kasar: bagi setiap hari, setiap jenis peristiwa dan setiap pautan, bilangan peristiwa dan bilangan pelawat unik. Tiada hash, user agent, perujuk atau lokasi yang disimpan.",
      ],
    },
    {
      "heading": "Menjadualkannya dengan pg_cron, dan bertahan tanpanya",
      "body": [
        "Supabase menyertakan sambungan `pg_cron`, jadi job ini berjalan di dalam pangkalan data mengikut jadual, tanpa perkhidmatan cron luaran dan tanpa fungsi yang perlu dibangunkan. Migrasi menjadualkannya, dan ditulis supaya ia merosot dengan baik dan bukannya gagal:",
        {
          "caption": "Dipermudahkan daripada migrasi.",
        },
        "Membatalkan jadual job sedia ada dengan nama yang sama terlebih dahulu menjadikan migrasi selamat untuk dijalankan semula. Jika `pg_cron` tidak tersedia, migrasi tetap berjaya dengan notis, dan butang manual dalam panel admin menampung kekurangan itu. Job berjalan setiap hari pada 03:15 UTC, iaitu 11:15 waktu Malaysia, dan seperti fungsi papan pemuka, ia hanya diberikan kepada service role pelayan.",
      ],
    },
    {
      "heading": "Pertukaran zon waktu dan pengiraan, dinyatakan dengan jelas",
      "body": [
        "Papan pemuka berfungsi dalam zon waktu pemilik, Asia/Kuala_Lumpur. Pembersihan tidak. `created_at::date` dan `date_trunc('day', now())` kedua-duanya menggunakan zon waktu sesi pangkalan data, yang di Supabase ialah UTC melainkan telah diubah. Jadi \"hari\" yang diringkaskan ialah hari UTC, berbeza lapan jam daripada hari tempatan papan pemuka. Saya menyemak di mana perkara itu penting sebelum menulis ini, dan buat masa ini ia hampir tidak penting: papan pemuka membaca peristiwa terperinci untuk setiap julat, dan jadual harian hanya digunakan untuk menambah jumlah paparan halaman sepanjang masa, di mana hari mana sesuatu peristiwa direkodkan tidak membuat sebarang perbezaan.",
        "Namun, dua akibat tetap perlu diketahui. Julat papan pemuka yang menjangkau lebih jauh ke belakang daripada tempoh pengekalan tidak menunjukkan apa-apa untuk hari yang telah dibersihkan, kerana carta hanya membaca peristiwa terperinci; jumlahnya disimpan, tetapi belum ada yang memaparkannya mengikut hari. Dan lajur `visitors` adalah unik bagi setiap hari UTC. Menjumlahkan beberapa hari, atau kes jarang di mana upsert menambah pada baris sedia ada, memberikan jumlah lawatan harian yang dicampur, bukan bilangan orang unik merentas hari. Jika ringkasan ini kelak digunakan untuk carta, pembersihan sepatutnya mengumpul mengikut zon waktu tempatan yang sama seperti papan pemuka, dan carta sepatutnya menyatakan maksud jumlah pelawat yang dicampur.",
        "Meringkaskan dan memadam adalah mudah, dan ia menjadikan janji privasi dikuatkuasakan oleh pangkalan data dan bukan bergantung pada ingatan seseorang. Cara angka terperinci dikira terdapat dalam [Satu Fungsi SQL untuk Keseluruhan Papan Pemuka Analitik](/blog/one-postgres-function-for-a-whole-analytics-dashboard), dan persoalan kalendar mana yang digunakan untuk sesuatu soalan perniagaan terdapat dalam [Hari Perniagaan Bukan Hari Pelayan](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
