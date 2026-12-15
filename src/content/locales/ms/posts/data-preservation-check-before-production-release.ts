// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membuktikan Keluaran Tidak Memadam Apa-apa: Get Kiraan Baris dan Ujian Pemeliharaan Seluruh Pangkalan Data",
  "description": "Cara RPOMS memeriksa bahawa keluaran atau migrasi tidak kehilangan data perniagaan: get kiraan baris yang gagal pada sebarang penurunan, skrip baca sahaja, dan ujian yang membandingkan setiap baris setiap jadual.",
  "tags": [
    "PostgreSQL",
    "Migrasi",
    "Integriti Data",
    "Kejuruteraan Keluaran",
    "PGlite",
    "Node.js",
  ],
  "seoTitle": "Membuktikan Keluaran Tidak Kehilangan Data Production",
  "sections": [
    {
      "heading": "\"Tiada data hilang\" sepatutnya bukti, bukan ayat",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, menyimpan satu-satunya salinan rekod pengeluaran program itu. Semasa saya menyelesaikan audit kod pada September 2026, syaratnya ialah tiada data perniagaan boleh dipadam, dipindahkan, ditetapkan semula atau ditulis ganti. Menulis \"tiada data hilang\" dalam laporan adalah mudah. Artikel ini tentang semakan yang membolehkan saya menyatakannya dengan bukti, sebelum dan selepas keluaran, dan dalam ujian yang dijalankan pada setiap push.",
        "Ia untuk sesiapa yang menghantar perubahan skema ke pangkalan data production yang kecil tanpa DBA, salinan staging, atau sandaran terurus sebagai sandaran.",
      ],
    },
    {
      "heading": "Bukti statik dahulu: grep baris yang ditambah",
      "body": [
        "Sebelum menjalankan apa-apa, branch pemulihan dibandingkan dan setiap baris yang ditambah diperiksa berbanding pernyataan yang memusnahkan data: `TRUNCATE`, `DROP TABLE`, `DROP COLUMN`, `DROP DATABASE`, `DROP SCHEMA`, dan sebarang `ALTER` pada lajur sedia ada. Tiada satu pun muncul. Branch itu memperkenalkan tepat satu `DELETE` terhadap data perniagaan, dan ia jauh lebih sempit daripada pernyataan yang digantikannya.",
        "Pemadaman sedia ada dalam codebase juga diaudit. Semuanya operasi satu rekod yang dimulakan pengguna di sebalik kebenaran, seperti super admin memadam laporan. Tiada satu pun tugas pembersihan dan tiada yang berjalan tanpa diminta. Setiap perubahan skema bersifat tambahan: lajur baharu dengan nilai lalai tetap, indeks baharu yang dibina secara serentak dalam migrasi, dan satu baris penanda.",
      ],
    },
    {
      "heading": "Get: tiada kiraan perniagaan boleh berkurang",
      "body": [
        "Semakan masa jalan ialah skrip yang merekodkan kiraan baris setiap jadual perniagaan serta jumlah kritikal: angka siap, diterima, pembungkusan dan dipersarakan, router dalam kotak, penghantaran, dan pelarasan stok bersih. Jadual ditemui daripada katalog dan bukannya senarai yang dikodkan keras, jadi jadual yang ditambah kemudian dimasukkan secara automatik.",
        {},
        "Peraturan ini sengaja tidak simetri. Kiraan yang naik ialah operasi biasa, gudang sedang bekerja. Kiraan yang turun, atau ukuran yang hilang, menggagalkan perbandingan dengan exit bukan sifar, menamakan apa yang turun dan sebanyak mana, supaya langkah deployment boleh berhenti padanya. Senarai semak deployment memanggilnya get: pada exit bukan sifar, berhenti, siasat, dan jangan promote.",
        "Skrip pendamping mencetak setiap jadual, lajur, indeks dan kekangan, supaya gambaran sebelum dan selepas boleh dibandingkan; satu-satunya perbezaan sepatutnya lajur dan indeks yang memang hendak ditambah oleh keluaran itu.",
      ],
    },
    {
      "heading": "Ujian pemeliharaan seluruh pangkalan data bagi setiap perubahan skema",
      "body": [
        "Kiraan membuktikan tiada apa-apa hilang. Ia tidak membuktikan tiada apa-apa berubah. Bagi keluaran konfigurasi model router, satu ujian melakukan perkara yang lebih kuat terhadap PostgreSQL dalam proses:",
        {
          "steps": [
            "Bina skema asas, kemudian setiap jadual yang dicipta oleh aplikasi untuk dirinya",
            "Buang ciri baharu dengan blok rollback migrasi itu sendiri",
            "Isi setiap jadual, termasuk kes-kes janggal",
            "Ambil gambaran setiap baris setiap jadual",
            "Gunakan perubahan melalui migrasi yang dijalankan secara manual dan melalui permulaan sejuk aplikasi",
            "Tegaskan setiap jadual memegang tepat baris yang dipegangnya, nilai demi nilai",
          ],
        },
        "Kes janggal ialah kes yang mungkin disalah urus oleh perubahan itu: dua peraturan pengesanan untuk satu model, nama model yang dieja dengan dua cara, peraturan yang menamakan model yang tidak wujud. Satu-satunya perbezaan yang dibenarkan ialah perubahan itu sendiri: lajur baharu (pautan peraturan diisi hanya di mana peraturan menamakan tepat satu model), dua indeks, satu foreign key dan tiga penanda skema. Sebelum keluaran, ujian itu juga ditunjukkan gagal apabila penulisan stok disuntik dengan sengaja, jadi larian yang lulus benar-benar bermakna.",
        "Cara pangkalan data dalam proses berfungsi ada dalam [Menguji SQL PostgreSQL Sebenar dalam Vitest Dengan PGlite](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Skrip operator yang tidak boleh menulis, dan menyatakan ke mana ia menghala",
      "body": [
        "Skrip yang menyentuh production hanya selamat jika ia jelas selamat, jadi ia mengikut tiga peraturan.",
        {
          "items": [
            "Baca sahaja pada server. Ia tidak mengandungi `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` atau `ALTER`, dan ia juga membuka sambungan dengan `default_transaction_read_only = on`, jadi PostgreSQL sendiri akan menolak penulisan walaupun satu ditambah kemudian.",
            "Nyatakan pangkalan data mana yang akan disentuh. Setiap skrip mencetak `Database: host:port/db` sebelum menyambung, dan tidak sekali-kali kata laluan, supaya kelayakan tidak berakhir dalam terminal, tangkapan skrin atau log.",
            "Muatkan konfigurasi seperti aplikasi, tolak fail yang berbahaya. Pemuat dua puluh baris membaca `.env.local` kemudian `.env` mengikut keutamaan Next.js, di mana pemboleh ubah yang sudah ada dalam persekitaran sebenar diutamakan. `.env.production` sengaja tidak dibaca, supaya skrip yang dijalankan secara manual tidak boleh sampai ke production secara senyap disebabkan nama fail.",
          ],
        },
        "Pemuat itu dua puluh baris dan bukannya pakej dotenv, atas sebab yang terpakai secara meluas: kebergantungan yang membaca rahsia ialah kebergantungan yang lebih baik tidak dimiliki. Skrip pemulihan, satu-satunya skrip yang menulis, pergi lebih jauh dan menolak sebarang sasaran yang menamakan projek production.",
      ],
    },
    {
      "heading": "Apa yang tidak dibuktikan oleh ini",
      "body": [
        "Semasa laporan pemulihan ditulis, tiada connection string tersedia dalam persekitaran itu, jadi skrip kiraan telah disemak dan diperiksa sintaksnya tetapi belum dijalankan terhadap pangkalan data langsung. Laporan itu menyatakannya, dan menjadikan menjalankannya sebagai langkah satu dan sembilan dalam senarai semak deployment. Get yang tidak pernah dijalankan terhadap data sebenar hanyalah rancangan.",
        "Kiraan dan ujian pemeliharaan juga tidak dapat menangkap nilai yang diubah oleh ciri yang kelihatan betul atas sebab yang salah dalam production. Ia hanyalah lantai, untuk diletakkan bersama sandaran yang diuji dan log audit tindakan yang memusnahkan. Keluaran yang disokong oleh semakan ini diterangkan dalam [kajian kes RPOMS](/work/rpoms), dan keputusan indeks di sebaliknya dalam [Mengapa Aplikasi Saya Tidak Lagi Mencipta Indeks Semasa Deployment](/blog/never-create-indexes-from-application-startup).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
