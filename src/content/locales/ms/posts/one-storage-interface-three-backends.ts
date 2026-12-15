// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Antara Muka Storan, Tiga Backend: Cara RPOMS Memilih Pangkalan Data",
  "description": "PostgreSQL di Vercel, MySQL di cPanel atau fail JSON pada laptop, dipilih mengikut pemboleh ubah persekitaran. Manfaat, kos dan pengajaran tentang pooler serta bacaan tergantung.",
  "tags": [
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Next.js",
    "Seni Bina",
    "Vercel",
  ],
  "sections": [
    {
      "heading": "Mengapa tiga",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, perlu berjalan di tiga tempat yang agak berbeza sepanjang hayatnya. Pada laptop tanpa sebarang pangkalan data, supaya keseluruhan sistem boleh dibangunkan dan didemonstrasikan secara luar talian. Pada hosting kongsi cPanel dengan MySQL, iaitu tempat banyak perniagaan kecil Malaysia sudah pun membayar untuk hosting. Dan pada Vercel dengan PostgreSQL di Supabase, iaitu tempat production akhirnya berada.",
        "Daripada memilih satu dan menyusahkan yang lain, lapisan storan ialah satu antara muka dengan tiga pelaksanaan, dan pilihan dibuat semasa permulaan berdasarkan pemboleh ubah persekitaran yang wujud: rentetan sambungan Postgres memilih Postgres, pemboleh ubah hos, nama dan pengguna MySQL memilih MySQL, dan ketiadaan semuanya memilih stor fail tempatan. Tiada apa-apa dalam antara muka, route API atau UI yang berubah antara ketiga-tiganya.",
        {
          "head": [
            "Backend",
            "Dipilih apabila",
            "Tempat ia berjalan",
          ],
          "rows": [
            [
              "PostgreSQL (Supabase)",
              "`DATABASE_URL` ditetapkan",
              "Vercel, production",
            ],
            [
              "MySQL",
              "`DB_HOST`, `DB_NAME`, `DB_USER` ditetapkan",
              "Hosting kongsi cPanel",
            ],
            [
              "Stor fail tempatan",
              "tiada satu pun ditetapkan",
              "pembangunan, demo luar talian",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Jadual dicipta apabila diperlukan, dan kos kemudahan itu",
      "body": [
        "Setiap stor mencipta jadual dan indeksnya pada penggunaan pertama, jadi deployment baharu tidak memerlukan langkah migrasi. Bagi sistem yang perlu didirikan pada akaun cPanel oleh seseorang yang mengikut fail teks, itu keputusan yang tepat.",
        "Ia mempunyai kos yang pada mulanya tidak saya sedari: mana-mana deployment yang menjalankan kod akan mengubah pangkalan data yang dihalakan kepadanya pada kali pertama ia menerima permintaan, termasuk preview. Cawangan yang mengubah stamp skema sesuatu stor mengubah pangkalan data. Jawapan akhirnya bukanlah membuang penciptaan apabila diperlukan tetapi memastikan preview tidak sekali-kali boleh dihalakan ke production, iaitu bahagian seterusnya.",
      ],
    },
    {
      "heading": "Deployment preview yang menolak pangkalan data production",
      "body": [
        "Sebelum sambungan pertama, pengawal persekitaran bertanya satu soalan: adakah jenis deployment ini dibenarkan membuka pangkalan data ini? Deployment preview atau pembangunan yang rentetan sambungannya menamakan projek production akan melontar ralat dan bukannya bersambung. Deployment production pada pangkalan data berlabel staging juga melontar ralat. Laptop yang dihalakan ke production melontar ralat. Setiap kes mempunyai satu override bernama untuk satu-satunya kegunaan yang sah, ditetapkan sebagai pemboleh ubah berskop dan bukannya nilai lalai.",
        "Rujukan mengatasi label: rentetan sambungan yang menamakan projek production ialah production walau apa pun label persekitaran yang ditulis oleh manusia, jadi label yang tersilap taip tidak boleh membuka production untuk preview. Dan apabila pengawal menolak, middleware menjawab setiap permintaan dengan 503 dan sebabnya, tidak sekali-kali rahsia, dan bukannya menyajikan halaman yang secara senyap dirender dengan nilai lalai dan kelihatan sekadar kosong. Bahagian terakhir itu dipelajari dengan menjalankan build production sebagai preview palsu dan melihatnya kelihatan baik sedangkan log menyatakan ia telah enggan bersambung.",
        "Stor fail mempunyai penolakan tersendiri. Di Vercel, deployment tanpa pemboleh ubah pangkalan data dahulunya menerima setiap simpanan ke dalam cakera yang lenyap pada cold start seterusnya. Kini ia gagal secara ketara, melainkan pemboleh ubah menyatakan bahawa demo pakai buang memang dimaksudkan.",
      ],
    },
    {
      "heading": "Apa yang diubah oleh transaction pooler",
      "body": [
        "Production bersambung melalui pooler mod transaksi Supabase pada port 6543. Transaction pooling bermakna sambungan diserahkan kepada klien untuk satu transaksi pada satu masa, yang menjadikannya selamat dibuka daripada fungsi serverless, dan ia juga bermakna prepared statement tidak disokong, kerana pernyataan seterusnya mungkin berjalan pada sambungan asas yang berbeza. Jadi klien Postgres dicipta dengan prepared statement dimatikan. Itu hanya satu baris, dan itulah satu baris yang gagal dengan cara yang mengelirukan jika ia tiada.",
        "Saiz pool ialah lima untuk tempoh yang lama, dan halaman yang bertanya tujuh soalan serentak bermakna dua daripadanya sentiasa beratur. Tidak berbahaya selagi semuanya pantas; memudaratkan apabila satu bacaan tersekat, kerana semua yang di belakangnya turut tersekat. Supabase melaporkan enam puluh sambungan tersedia dan tujuh digunakan, jadi ruang lebihan sentiasa ada. Kini saiznya sepuluh.",
        "Sambungan dipersarakan selepas seminit walau sesihat mana pun ia kelihatan. Pada Fluid Compute Vercel, instance boleh dibekukan antara permintaan, dan pooler memutuskan sambungan yang dianggapnya terbiar, tetapi klien tidak dimaklumkan tentang kedua-duanya. Ia menyimpan soket yang disangkanya terbuka padahal tidak, dan pertanyaan yang dihantar melalui salah satunya menunggu jawapan yang tidak pernah tiba.",
      ],
    },
    {
      "heading": "Setiap bacaan mempunyai tarikh akhir",
      "body": [
        "Pada asalnya, tiada satu pun yang mempunyainya. Pertanyaan yang tersekat, pada kunci atau pada salah satu soket mati itu, tersekat selama permintaan itu hidup, dan halaman kekal pada skeleton pemuatan dan tidak pernah selesai. Diukur terhadap laman live, halaman yang sama dipulangkan dalam 1.2 saat pada satu cubaan dan masih tergantung sembilan puluh saat kemudian pada dua cubaan berikutnya.",
        "Kini setiap bacaan berjalan di bawah tarikh akhir lapan saat dan kembali kepada apa yang akan ditunjukkan oleh pemanggil sekiranya bacaan gagal. Pangkalan data menjawab dalam milisaat satu digit apabila ia sihat, jadi tarikh akhir itu bukan had yang dicapai oleh bacaan biasa; ia wujud supaya bacaan yang tersekat berputus asa dan membenarkan halaman dirender tanpanya.",
        {
          "label": "Di mana fallback akan menipu",
          "text": "Bacaan laporan harian yang tamat masa dan memulangkan null menyatakan \"tiada laporan untuk hari itu\", dan pemanggil yang mempercayainya akan menawarkan borang kosong untuk hari yang sudah wujud. Jadi bacaan di mana ketiadaan dan kegagalan tidak boleh kelihatan sama mendapat nilai sentinel tersendiri, dan memutuskan sendiri apa maksud bacaan yang tidak berjawab.",
        },
      ],
    },
    {
      "heading": "Stor fail bukan mainan",
      "body": [
        "Memang menggoda untuk menganggap backend fail JSON sebagai kemudahan pembangunan dan membiarkannya rapuh. Ia ialah backend yang digunakan oleh setiap demo, jadi ia mendapat penjagaan yang sama. Penulisan adalah atomik: fail ditulis ke laluan sementara dan kemudian dinamakan semula, jadi proses yang dihentikan di tengah penulisan tidak boleh meninggalkan fail separuh ditulis yang dibaca sebagai kosong. Stok diterbitkan daripada sejarah penuh pelarasan dan penggunaan pada setiap backend, tidak sekali-kali disimpan sebagai jumlah berjalan, jadi angka yang kelihatan salah boleh dijejak kembali ke hari yang menghasilkannya.",
      ],
    },
    {
      "heading": "Apa yang akan saya beritahu seseorang yang melakukan perkara yang sama",
      "body": [
        {
          "items": [
            "Pilih backend daripada persekitaran, bukan daripada bendera konfigurasi, supaya deployment tidak boleh separuh dikonfigurasi ke backend yang salah.",
            "Jika jadual dicipta apabila diperlukan, tentukan dari awal deployment mana yang dibenarkan menyentuh pangkalan data mana, dan kuatkuasakannya dalam kod sebelum sambungan pertama.",
            "Baca dokumentasi pooler sebelum dokumentasi klien. Mod pooling menentukan ciri klien mana yang wujud.",
            "Beri setiap bacaan tarikh akhir dan fallback, dan beri bacaan di mana ketiadaan itu bermakna satu cara untuk menyatakan \"saya tidak tahu\".",
          ],
        },
        "Sistem asal semua ini diterangkan dalam [kajian kes RPOMS](/work/rpoms), termasuk modul mana yang live dan mana yang masih dimatikan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
