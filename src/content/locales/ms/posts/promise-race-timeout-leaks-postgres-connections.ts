// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Timeout Promise.race Tidak Membatalkan Query, dan Itu Mengosongkan Connection Pool Saya",
  "description": "Had masa bacaan berasaskan Promise.race meninggalkan query yang terus berjalan dan memegang sambungan pool-nya. Bagaimana ia memburukkan diri di Vercel, dan had yang membaikinya.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Connection Pooling",
    "Vercel",
    "Timeout",
    "Node.js",
  ],
  "seoTitle": "Mengapa Timeout Promise.race Membocorkan Sambungan Postgres",
  "sections": [
    {
      "heading": "Lapan saat pada setiap permintaan, daripada pangkalan data yang pantas",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, berjalan di Vercel terhadap Supabase PostgreSQL melalui postgres.js. Setiap bacaan mempunyai had masa lapan saat, dan alasannya diterangkan dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends). Pada akhir Ogos 2026 saya mengukur laman langsung dan mendapati `/admin` menjawab dalam 8.2 saat pada enam belas permintaan berturut-turut, setiap bacaan di dalamnya berputus asa pada had masa. Sementara itu `/api/settings`, yang menjalankan query tetapan yang sama dalam function berbeza dan oleh itu pool berbeza, menjawab dalam kira-kira satu perlima saat.",
        "Pangkalan data itu tidak pernah perlahan. Satu pool telah dipenuhi dengan sambungan yang tidak dapat menjawab. Ini untuk sesiapa yang pernah membalut panggilan pangkalan data dalam timeout `Promise.race` dan menyangka timeout itu membebaskan sesuatu.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya dilakukan oleh Promise.race",
      "body": [
        "Helper had masa melumbakan query dengan pemasa dan memulangkan fallback apabila pemasa menang:",
        {
          "caption": "Bentuk had masa asal, dipermudahkan.",
        },
        "Tiada apa-apa di sini yang membatalkan query. Halaman meneruskan dengan fallback-nya, tetapi query masih dalam perjalanan dan sambungannya masih dikeluarkan daripada pool. Audit kod meringkaskan akibatnya dalam satu baris: sepuluh daripadanya mengosongkan pool bersaiz sepuluh, semua yang di belakangnya menunggu dan tamat masa, dan setiap satunya membocorkan satu slot sendiri. Kegagalan itu menyuburkan dirinya sendiri.",
      ],
    },
    {
      "heading": "Dari mana datangnya query yang tersekat",
      "body": [
        "Query yang perlahan itu sebenarnya bukan query yang perlahan. Fluid Compute Vercel membekukan instance antara permintaan, dan membekukan pemasanya sekali, jadi pemasa yang sepatutnya menamatkan sambungan melahu tidak berbunyi. Sementara itu pooler menggugurkan sambungan yang dianggapnya melahu. Instance itu dicairkan semula sambil memegang socket yang disangkanya terbuka tetapi sebenarnya tidak. Query yang dihantar melalui salah satunya menunggu jawapan yang tidak akan tiba, dan TCP keep-alive mengambil masa jauh lebih lama untuk menyedarinya berbanding tempoh hayat yang dibenarkan untuk function itu.",
        {
          "steps": [
            "Instance dibekukan dengan sambungan melahu",
            "Pooler menutupnya",
            "Instance dicairkan; klien masih mempercayai socket itu",
            "Query yang dihantar melalui socket mati tidak pernah kembali",
            "Had masa berbunyi; sambungan kekal dikeluarkan",
            "Pool penuh; query yang sihat beratur dan turut tamat masa",
          ],
        },
      ],
    },
    {
      "heading": "Empat had, setiap satu menutup satu jurang",
      "body": [
        "Tiada satu tetapan pun yang membaiki ini, kerana timeout di lapisan aplikasi tidak dapat mencapai ke dalam driver atau pelayan. Pool kini dihadkan pada setiap lapisan:",
        {
          "head": [
            "Tetapan",
            "Dahulu",
            "Kini",
            "Sebab",
          ],
          "rows": [
            [
              "`max_lifetime`",
              "10 minit",
              "60 s",
              "pool yang mengumpul socket mati pulih dalam satu minit, bukan selepas sebahagian besar hayatnya",
            ],
            [
              "`idle_timeout`",
              "—",
              "5 s",
              "instance jarang memegang sambungan ketika ia dibekukan",
            ],
            [
              "`connect_timeout`",
              "10 s",
              "5 s",
              "sambungan yang gagal menimbulkan ralat dalam had masa 8 s dan bukan selepasnya",
            ],
            [
              "`statement_timeout`",
              "tiada",
              "7 s",
              "pelayan menamatkan query yang terlebih masa, di bawah had masa aplikasi",
            ],
            [
              "`idle_in_transaction_session_timeout`",
              "tiada",
              "10 s",
              "transaksi yang dibuka dan terhenti tidak boleh memegang slotnya",
            ],
          ],
        },
        "Butiran connect timeout mudah terlepas pandang. Pada sepuluh saat ia tidak pernah berbunyi dahulu: bacaan berputus asa pada lapan, meninggalkan promise-nya dan membiarkan sambungan dikeluarkan, jadi setiap kali terhenti ia menelan satu slot pool dan bukannya menimbulkan ralat yang boleh dituntut semula oleh pool. Pada lima, ia jatuh dalam had masa.",
        "Statement timeout sengaja ditetapkan di bawah had masa aplikasi supaya pangkalan data memenangi perlumbaan itu. Apabila pelayan membatalkan query, promise driver ditolak, sambungan terus kembali ke pool, dan pemanggil mendapat ralat sebenar untuk dilog dan bukannya fallback yang kelihatan seperti keputusan kosong.",
        {
          "caption": "Daripada klien Postgres RPOMS, komen dibuang. Setiap nilai boleh ditindih melalui pemboleh ubah persekitaran.",
        },
      ],
    },
    {
      "heading": "Bahagian yang bergantung pada pooler",
      "body": [
        "Dua timeout di sisi pelayan dihantar sebagai parameter permulaan. Pooler yang memajukannya akan menggunakannya bagi setiap sambungan. Sama ada pooler Supabase menerimanya dalam transaction mode ialah sesuatu yang belum saya sahkan, dan catatan insiden bulan September merekodkannya sebagai belum diuji. Jika ia menolak, had masa aplikasi masih ada sebagai benteng terakhir seperti sebelum ini, jadi tiada apa-apa yang lebih teruk daripada sebelumnya, tetapi pembaikan kebocoran itu kemudiannya hanya sebaik had jangka hayat dan sambungan.",
        "Semakannya ialah satu pernyataan pada deployment: `SHOW statement_timeout;`. Ia patut ada dalam mana-mana senarai semak keluaran yang mengubah tetapan ini.",
        {
          "items": [
            "Timeout JavaScript meninggalkan promise; ia tidak melepaskan sambungan.",
            "Letakkan `statement_timeout` di sisi pelayan di bawah had masa aplikasi, dan sahkan pooler memajukannya.",
            "Kekalkan `connect_timeout` dalam had masa bacaan, supaya sambungan yang gagal menjadi ralat dan bukannya slot yang bocor.",
            "Pada platform yang membekukan instance, hadkan jangka hayat sambungan dan masa melahu secara agresif; menyambung semula ke pangkalan data berdekatan hanya memakan milisaat.",
          ],
        },
        "Saiz pool dan mod pooler sama pentingnya; hari kedua-duanya tidak sepadan diceritakan dalam [postmortem EMAXCONNSESSION](/blog/supabase-session-pooler-emaxconnsession-postmortem). Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
