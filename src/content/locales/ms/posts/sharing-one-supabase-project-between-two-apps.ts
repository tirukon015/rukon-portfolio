// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Berkongsi Satu Projek Supabase antara Dua Aplikasi dengan Selamat",
  "description": "Aplikasi kedua dalam projek Supabase sedia ada: jadual berprefix, RLS aktif tanpa polisi, grant ditarik balik, akses pelayan sahaja dan semakan admin untuk senarai pengguna dikongsi.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Row Level Security",
    "Keselamatan",
    "Next.js",
    "Seni Bina",
  ],
  "seoTitle": "Dua Aplikasi, Satu Projek Supabase: Prefix dan RLS",
  "sections": [
    {
      "heading": "Masalahnya: satu projek percuma, dua aplikasi",
      "body": [
        "Aplikasi kecil selalunya tidak mewajarkan projek Supabase sendiri. [rukon-link](/work/rukon-link), halaman pautan QR saya, berada dalam projek Supabase yang sama dengan [DriveKeep](/work/drivekeep). Berkongsi tidak mengapa, tetapi ia mengubah dua andaian yang biasanya boleh anda buat: bahawa setiap jadual dalam schema ialah milik anda, dan bahawa setiap pengguna dalam sistem auth ialah pengguna anda. Artikel ini menerangkan cara rukon-link mengendalikan kedua-duanya, untuk sesiapa yang menambah aplikasi kedua pada projek Supabase sedia ada.",
      ],
    },
    {
      "heading": "Letakkan prefix pada semua yang dimiliki aplikasi",
      "body": [
        "Setiap jadual dan fungsi yang dicipta oleh rukon-link bermula dengan `link_`: `link_analytics_events`, `link_contact_requests`, `link_settings`, `link_daily_stats`, `link_dashboard()` dan `link_purge()`. Index dan kerja berjadualnya juga diberi prefix dengan cara yang sama. Komen pertama dalam migrasi menyatakan sebabnya, jadi alasan itu bergerak bersama schema.",
        "Prefix bukan keselamatan. Ia pemilikan yang boleh dibaca: sesiapa yang melihat senarai jadual boleh tahu jadual itu milik aplikasi mana, pembersihan boleh diskopkan kepada satu aplikasi dengan yakin, dan dua aplikasi tidak boleh sama-sama mencipta jadual bernama `settings`. Setiap kenyataan dalam migrasi juga ditulis supaya boleh dijalankan semula (`if not exists`, `on conflict do nothing`), yang lebih penting apabila pangkalan data turut memegang data orang lain.",
      ],
    },
    {
      "heading": "Tolak secara lalai: RLS aktif, tiada polisi, grant ditarik balik",
      "body": [
        "rukon-link tiada akaun pengguna akhir. Pelawat tidak pernah perlu membaca jadual-jadual ini, dan satu-satunya penulisan ialah peristiwa halaman dan permintaan hubungan, yang disahkan oleh pelayan terlebih dahulu. Jadi pelayar tidak mendapat sebarang akses langsung:",
        {
          "caption": "Bahagian penguncian dalam migrasi rukon-link.",
        },
        "Row Level Security yang diaktifkan tanpa polisi bermakna role yang berhadapan dengan pelayar tidak melihat sebarang baris dan tidak boleh menulis apa-apa. Menarik balik keistimewaan jadual juga ialah langkah berganda: jika seseorang kemudian tersilap menambah polisi yang longgar, role itu tetap tidak mempunyai keistimewaan. Dalam PostgreSQL, fungsi boleh dilaksanakan oleh `public` secara lalai, jadi ia ditarik balik secara eksplisit dan hanya diberikan kepada service role.",
        "Pelayan Next.js ialah satu-satunya klien. Ia menggunakan kunci service-role, yang memintas Row Level Security, hanya dalam kod pelayan, dan hanya selepas mengesahkan permintaan (untuk penulisan awam) atau mengesahkan admin (untuk bacaan). Kunci itu disimpan dalam pemboleh ubah persekitaran khusus pelayan dan modul yang menggunakannya mengimport `server-only`.",
      ],
    },
    {
      "heading": "Mengapa kunci pelayan betul di sini tetapi salah di tempat lain",
      "body": [
        "Ini bertentangan dengan apa yang saya lakukan dalam ResearchForge, di mana backend mencapai pangkalan data sebagai pengguna yang log masuk supaya Row Level Security menapis setiap query, dan di mana menyambung dengan kunci berkeistimewaan itulah kecacatannya, seperti yang diterangkan dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert). Perbezaannya ialah milik siapa data itu. ResearchForge menyimpan perpustakaan peribadi setiap pengguna, jadi polisi per pengguna ialah jaminannya. rukon-link langsung tiada baris milik pengguna: setiap baris ialah data pemilik laman, ditulis oleh pelayan bagi pihak pelawat. Tolak semua kepada pelayar ditambah laluan pelayan yang disahkan ialah model yang tepat untuk itu.",
        "Risiko berpindah sewajarnya. Dengan kunci pelayan, pepijat dalam route handler tidak ditangkap oleh pangkalan data. Itulah sebabnya setiap route awam mengesahkan setiap medan dan jadual-jadual mengulangi had penting sebagai kekangan CHECK.",
      ],
    },
    {
      "heading": "Senarai pengguna auth juga dikongsi",
      "body": [
        "Supabase Auth milik projek, bukan milik aplikasi. Dalam projek yang dikongsi, \"pengguna sudah log masuk\" hanya membuktikan mereka mempunyai akaun dalam projek itu, yang mungkin dicipta untuk mana-mana aplikasi yang menggunakan projek tersebut. Jadi rukon-link tidak pernah menganggap sesi sebagai kebenaran. Akses admin memerlukan e-mel pengguna yang log masuk sama dengan satu `ADMIN_EMAIL` yang dikonfigurasi dan telah disahkan, dan setiap halaman admin, server action dan route API menyemaknya, mengesahkan token dengan Supabase dan bukannya mempercayai cookie. Akaun admin dicipta secara manual dalam dashboard Supabase; langsung tiada borang pendaftaran dalam rukon-link.",
        "Dua perkara kecil terhasil daripada perkongsian. Jadual kedua-dua aplikasi boleh dilihat oleh sesiapa yang mempunyai akses dashboard kepada projek itu, jadi sempadan antara aplikasi ialah sempadan organisasi, bukan sempadan keselamatan. Dan migrasi untuk satu aplikasi berjalan pada pangkalan data yang bergantung kepada aplikasi lain, satu lagi sebab untuk memastikan setiap migrasi bersifat tambahan dan berprefix.",
        "Untuk halaman pautan peribadi, pertukaran itu berbaloi. Untuk dua aplikasi dengan pemilik berbeza atau tahap sensitiviti berbeza, projek berasingan ialah pilihan yang betul. Butiran projek ada di [halaman projek rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
