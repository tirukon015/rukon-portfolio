// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyimpan Foto Dimuat Naik dalam Postgres bytea, Dihidangkan kepada Admin Sahaja",
  "description": "Mengapa RPOMS AI menyimpan foto pemeriksaan dalam lajur bytea PostgreSQL dan bukannya bucket, cara ia dihidangkan melalui route berkawal admin, dan bila ia tidak lagi sesuai.",
  "tags": [
    "PostgreSQL",
    "bytea",
    "Supabase",
    "Next.js",
    "Storan Fail",
    "Keselamatan",
  ],
  "seoTitle": "Menyimpan Imej dalam Postgres bytea: Bila Ia Sesuai",
  "sections": [
    {
      "heading": "Nasihat biasa, dan mengapa saya tidak mengikutinya di sini",
      "body": [
        "Ini untuk sesiapa yang sedang memutuskan di mana aplikasi web kecil patut menyimpan imej yang dimuat naik pengguna. Nasihat standard ialah object storage: letakkan fail dalam bucket dan simpan kunci dalam pangkalan data. Untuk [RPOMS AI](/work/rpoms-ai), alat pemeriksaan router di mana sesiapa sahaja boleh memuat naik foto dan hanya pentadbir boleh melihatnya, saya meletakkan foto dalam PostgreSQL sebaliknya.",
        "Versi pertama memang mempunyai sempadan storan yang ditulis dalam istilah S3, dengan penyedia serasi S3 dan satu penyedia dalam memori. Pembinaan semula pada 20 September 2026 membuang kedua-duanya. Dua sebab menentukannya. Pertama, foto-foto itu bersifat peribadi. Bucket hanya satu polisi tersalah konfigurasi daripada menjadi awam, dan tujuan utama data ini ialah tiada sesiapa selain pentadbir melihatnya. Kedua, setiap foto milik tepat satu baris pemeriksaan, dan menyimpan kedua-duanya dalam satu pangkalan data bermakna satu transaksi, satu backup dan satu cerita kawalan akses.",
      ],
    },
    {
      "heading": "Jadualnya",
      "body": [
        {
          "caption": "Daripada db/migrations/003_surface_checker.sql.",
        },
        "Kekangan itu ialah pangkalan data menolak perkara mengarut, apa pun yang dilakukan aplikasi: hanya dua jenis kandungan, had 6 MB, dan dimensi positif. Setiap baris pemeriksaan merujuk fotonya dengan `ON DELETE SET NULL`. Oleh itu foto boleh dipadam atas sebab tempoh simpanan tanpa kehilangan rekod pemeriksaan, keputusannya atau jejak penaakulannya yang penuh.",
        "Apa yang masuk ke dalam `data` tidak pernah fail yang dimuat naik. Ia JPEG yang dikod semula pada pelayan daripada piksel yang dinyahkod, paling besar 1600 px pada sisi panjang dan kualiti 85, jadi ia tidak membawa EXIF atau GPS dan saiznya terhad. Butirannya ada dalam [Mengukuhkan Muat Naik Foto Awam](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding). Sama ada foto disimpan atau tidak ialah tetapan admin, dan nilai lalainya aktif.",
      ],
    },
    {
      "heading": "Menghidangkannya: satu route berkawal, tiada URL awam",
      "body": [
        "Tiada URL yang menghidangkan foto tanpa semakan kebenaran. Setiap bacaan melalui satu route handler:",
        {
          "caption": "Daripada src/app/api/admin/photos/[id]/route.ts.",
        },
        "Setiap header ada tugasnya. `private` menghalang cache kongsi dan CDN daripada menyimpan salinan. `nosniff` menghalang pelayar daripada mentafsir semula bait sebagai sesuatu selain jenis imej yang diisytiharkan. `default-src 'none'` bermakna walaupun fail yang disimpan entah bagaimana dibuka sebagai dokumen, ia tidak boleh memuatkan atau menjalankan apa-apa. Id disemak terhadap format tepatnya sebelum sebarang panggilan pangkalan data.",
        "Permintaan tanpa pengesahan atau bukan admin mendapat 404, bukan 401 atau 403. API admin tidak menghebahkan bahawa ia wujud. Satu ujian seni bina menyemak bahawa setiap route handler admin bermula dengan guard ini.",
      ],
    },
    {
      "heading": "Menutup pintu sisi pada Supabase",
      "body": [
        "Pangkalan data ialah Postgres di Supabase, yang juga mendedahkan jadual melalui Data API menggunakan kunci awam projek. Aplikasi menyambung terus sebagai pemilik jadual dan tidak pernah menggunakan API itu, jadi API itu semata-mata risiko. Row Level Security diaktifkan pada setiap jadual tanpa sebarang polisi langsung. Role API anonymous dan authenticated kemudian tidak boleh membaca apa-apa, manakala sambungan pemilik tidak terjejas. Itu salah satu corak yang dibandingkan dalam [Dua Cara Menggunakan Supabase Row Level Security](/blog/two-ways-to-use-supabase-row-level-security), dan mod kegagalan di sisi lain ada dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert).",
      ],
    },
    {
      "heading": "Bila ini tidak lagi idea yang baik",
      "body": [
        "Dokumentasi projek menganggarkan setiap foto yang disimpan kira-kira 150 hingga 400 KB. Pangkalan data Supabase peringkat percuma ialah 500 MB, jadi itu ruang untuk kira-kira 1,500 hingga 3,000 foto yang disimpan, tolak apa sahaja yang digunakan oleh schema lain, sebelum pembersihan atau perubahan pelan diperlukan. Had itu tidak mengapa untuk alat dalaman dalam fasa ujian. Ia tidak sesuai untuk perkhidmatan berisipadu tinggi.",
        "Kos lain turut datang bersamanya. Setiap bacaan foto melalui invocation fungsi dan bukannya CDN. Backup membesar mengikut bilangan foto. Nilai `bytea` yang besar juga menjadikan `SELECT *` yang cuai pada jadual foto mahal, satu lagi sebab untuk menyimpan bait imej di sebalik satu laluan bacaan. Jika RPOMS AI pernah mengendalikan volum barisan sebenar, berpindah ke bucket peribadi dengan URL bertandatangan dan jangka pendek ialah langkah seterusnya yang semula jadi. Ia belum sampai ke tahap itu: tiada model aktif dalam production, dan alat ini belum digunakan pada foto sebenar dari barisan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
