// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Halaman yang Tergantung 300 Saat: Pipelining postgres.js Melalui Transaction Pooler Supabase",
  "description": "Postmortem pengeluaran: mengapa halaman Next.js di Vercel tidak selesai dimuatkan, bagaimana pipelining postgres.js melalui transaction pooler Supabase menyebabkannya, dan tiga had yang kini menghalangnya.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Supabase",
    "Supavisor",
    "Vercel",
    "Next.js",
    "Postmortem Insiden",
  ],
  "seoTitle": "Pipelining postgres.js Tergantung di Transaction Pooler Supabase",
  "sections": [
    {
      "heading": "Apa yang berlaku?",
      "body": [
        "[Sistem Router Retest & Distribution](/work/router-retest-distribution) ialah aplikasi Next.js di Vercel yang berkomunikasi dengan pangkalan data PostgreSQL-nya sendiri di Supabase melalui postgres.js. Beberapa minit selepas log masuk pengeluaran yang pertama, dashboard memaparkan skeleton pemuatannya dan tidak pernah selesai.",
        "Log permintaan bagi dua minit berikutnya mengandungi tujuh permintaan yang berakhir dengan \"Task timed out after 300 seconds\": tiga pemuatan dashboard, dua halaman pengedaran, halaman akaun dan dua permintaan ke halaman log masuk itu sendiri. Dalam minit yang sama, permintaan lain ke halaman yang sama memulangkan 200 dalam masa jauh kurang daripada satu saat, dan endpoint kesihatan, yang menjalankan query sebenar, terus menjawab dalam 4 ms.",
        {
          "label": "Jawapan ringkas",
          "text": "postgres.js secara lalai melakukan pipelining query pada sambungan yang sibuk, dan transaction-mode pooler Supabase tidak menyokong pipelining. Sambungan yang di-pipeline boleh dibiarkan menunggu mesej yang tidak pernah tiba; postgres.js tiada query timeout, jadi setiap permintaan yang mendapat sambungan itu menunggu sehingga Vercel mematikan function pada 300 saat.",
        },
      ],
    },
    {
      "heading": "Apa yang disingkirkan terlebih dahulu?",
      "body": [
        "Setiap penjelasan yang jelas disemak terhadap bukti sebelum ia digugurkan:",
        {
          "head": [
            "Hipotesis",
            "Bukti yang menyangkalnya",
          ],
          "rows": [
            [
              "Query yang perlahan atau tanpa indeks",
              "Pangkalan data hanya memegang seorang pengguna dan tiada baris operasi; halaman yang sama menjawab dalam masa kurang daripada satu saat dalam minit yang sama.",
            ],
            [
              "Kebenaran pangkalan data yang tiada",
              "Tiada ralat kebenaran di mana-mana; peranan aplikasi menjalankan setiap halaman.",
            ],
            [
              "Transaksi yang meminjam sambungan pool kedua",
              "Setiap callback transaksi menggunakan handle transaksinya sendiri; 24 pemuatan halaman serentak yang disahkan terhadap pool 5 sambungan pada PostgreSQL tempatan biasa semuanya memulangkan 200.",
            ],
            [
              "Ketidakpadanan rantau atau persekitaran",
              "Setiap function berjalan di rantau pangkalan data dengan connection string yang sama.",
            ],
            [
              "Gelung atau ralat di sisi klien",
              "Tiada ralat konsol; strim yang dirender pelayan cuma tidak pernah selesai.",
            ],
          ],
          "caption": "Hipotesis yang disingkirkan sebelum punca sebenar ditemui.",
        },
      ],
    },
    {
      "heading": "Mengapa pipelining rosak di belakang transaction pooler?",
      "body": [
        "Dashboard mengeluarkan enam query secara selari, gambaran keseluruhannya sembilan lagi dan layout dua. Dengan pool lima sambungan, lebihannya beratur di dalam postgres.js, dan postgres.js menghantar query yang beratur secara pipeline pada sambungan yang masih sibuk, sehingga 100 bagi setiap sambungan secara lalai. Satu instance merender 24 halaman dalam satu saat semasa prefetch selepas log masuk, semuanya melalui satu pool lima sambungan.",
        "Transaction-mode pooler Supabase (Supavisor, port 6543) menyerahkan sambungan pelayan kepada klien hanya sepanjang tempoh satu transaksi, dan dokumentasi postgres.js Supabase sendiri memberi amaran bahawa pipelining digabungkan dengan transaction mode boleh menyebabkan query tergantung atau memulangkan baris yang tidak sepadan. Ia juga menyatakan tiada suis yang berfungsi untuk mematikan pipelining: `max_pipeline: 0` merosakkan transaksi.",
        "Log pangkalan data mengesahkan keadaan tersekat itu. Tepat 300 saat selepas permintaan halaman yang tergantung bermula, PostgreSQL merekodkan unexpected end of file pada sambungan klien dengan transaksi yang masih terbuka: saat Vercel menamatkan function dan socket-nya ditutup.",
        {
          "steps": [
            "Lonjakan prefetch: banyak query selari pada satu instance",
            "postgres.js melakukan pipelining query yang beratur pada sambungan yang sibuk",
            "Transaction pooler tersalah susun mesej yang di-pipeline",
            "Satu backend menunggu mesej yang tidak pernah tiba",
            "Tiada query timeout: setiap permintaan pada sambungan itu menunggu 300 s",
          ],
          "caption": "Bagaimana satu sambungan tersekat menjadi tujuh permintaan yang tamat masa.",
        },
      ],
    },
    {
      "heading": "Bagaimana punca itu disahkan dan bukan sekadar diandaikan?",
      "body": [
        "Satu ujian terkawal di pengeluaran selepas memanaskan satu instance: 30 permintaan kesihatan serentak, setiap satu `select 1` tunggal. Dua puluh lapan menjawab dalam masa kurang daripada setengah saat, satu mengambil 3.9 saat dan satu 14.1 saat, pada instance yang melayan tiga permintaan serentak. Query yang remeh hanya terhenti apabila query beratur pada pool yang dikongsi, iaitu laluan pipelining. Permintaan berjujukan, permintaan selepas sepuluh minit melahu (enam probe, 0.16 hingga 0.44 saat) dan beban yang sama terhadap PostgreSQL tempatan biasa tidak pernah terhenti.",
      ],
    },
    {
      "heading": "Apakah pembaikannya?",
      "body": [
        "Perubahan konfigurasi dibuat dahulu: aplikasi kini bersambung melalui session-mode pooler Supabase, di mana setiap klien memiliki sambungan pelayan sepanjang hayat sambungan itu, jadi pipelining dan prepared statement berfungsi. Session mode mengehadkan klien serentak kepada saiz pool tier compute pangkalan data, 15 di sini, jadi pool bagi setiap instance diturunkan kepada tiga. Itu memberi ruang untuk lima instance, melebihi kira-kira tiga yang diperhatikan di bawah 30 permintaan serentak.",
        "Perubahan kod memastikan tiada kegagalan berbentuk ini pada masa hadapan boleh menunggu sehingga had platform:",
        {
          "items": [
            "Satu watchdog melumbakan setiap query yang di-await dengan timeout (15 saat secara lalai, 30 untuk transaksi). Apabila tamat masa, permintaan gagal dengan ralat `DB_TIMEOUT` yang jelas dan halaman \"sila cuba lagi\" dan bukannya skeleton yang tidak berkesudahan.",
            "Timeout yang sama mengitar semula pool: pool yang dikongsi digugurkan, ditutup di latar belakang, dan permintaan seterusnya membuka sambungan baharu, jadi sambungan yang mati tidak akan diserahkan lagi. Tiada permintaan pembatalan dihantar, kerana postgres.js mendokumenkan pembatalan sebagai tidak boleh diharap dan pool itu memang sedang diganti.",
            "Kitaran hayat sambungan di Vercel: idle timeout 10 saat dan jangka hayat maksimum 10 minit, dan selepas sesuatu query selesai, instance dikekalkan hidup dengan `after()` Next.js sehingga sambungan yang melahu telah ditutup. Socket pool yang dibiarkan terbuka semasa instance Fluid Compute dijeda sudah mati apabila disambung semula; inilah yang dilakukan oleh `attachDatabasePool` Vercel untuk `pg`, yang tidak menyokong postgres.js.",
            "Benteng terakhir platform: `maxDuration = 60` pada setiap halaman dan route handler, jadi tiada apa-apa boleh berjalan selama 300 saat walaupun watchdog terlepas sesuatu kes.",
          ],
        },
        "Tiada perubahan skema, keistimewaan, Row Level Security atau data yang terlibat.",
      ],
    },
    {
      "heading": "Bagaimana watchdog itu dilaksanakan dalam postgres.js?",
      "body": [
        "Query postgres.js bersifat malas: tiada apa-apa berjalan sehingga query itu di-await, dan fragmen query tidak pernah di-await secara bersendirian. Watchdog membalut function `sql` dalam `Proxy`, menggantikan `then` pada setiap query yang dipulangkan, dan memulakan pemasa hanya apabila query itu benar-benar di-await, jadi fragmen dan helper seperti `sql.json` melaluinya tanpa diusik dan ralat pangkalan data sebenar muncul tanpa diubah.",
        {
          "caption": "Teras watchdog: pemasa yang sentiasa dikosongkan, dan kitar semula pool apabila tamat tempoh.",
        },
        "Mengosongkan pemasa dalam `finally` adalah penting: timeout yang tidak pernah dikosongkan memastikan event loop terus sibuk selepas query sudah pun menjawab. Artikel berasingan membincangkan [apa yang tidak dilakukan oleh timeout `Promise.race`](/blog/promise-race-timeout-leaks-postgres-connections): ia menghentikan penantian, bukan query, sebab itulah pool dikitar semula dan bukannya digunakan semula.",
      ],
    },
    {
      "heading": "Bagaimana pembaikan itu disahkan?",
      "body": [
        "Ujian integrasi baharu berjalan terhadap PostgreSQL terbenam yang sebenar: query pantas, fragmen dan helper berkelakuan seperti sebelumnya, `pg_sleep(2)` di bawah timeout pendek gagal dengan `DB_TIMEOUT` dalam masa kurang daripada 1.5 saat, transaksi dihadkan, dan ralat sebenar dilalukan tanpa diubah. Keseluruhan suite, 163 ujian, lulus bersama lint, typecheck dan build pengeluaran.",
        "Di pengeluaran selepas deployment, sepuluh permintaan kesihatan serentak semuanya berjaya dengan latensi pangkalan data antara 88 dan 134 ms, halaman yang dilindungi terus mengubah hala ke halaman log masuk, dan tiada permintaan pada mana-mana laluan mencapai timeout 300 saat.",
      ],
    },
    {
      "heading": "Apa yang perlu anda semak jika menggunakan postgres.js dengan Supabase?",
      "body": [
        {
          "items": [
            "Mod pooler mana yang digunakan oleh connection string. Transaction mode (port 6543) dan pipelining postgres.js tidak sesuai bersama; session mode (port 5432) atau sambungan terus sesuai.",
            "Sama ada sebarang penantian pangkalan data dihadkan. postgres.js mempunyai `connect_timeout` tetapi tiada query timeout, jadi query yang tergantung menunggu selama yang dibenarkan oleh hos.",
            "Sama ada sambungan yang tamat masa boleh diserahkan semula. Menghentikan penantian tidak mencukupi jika socket yang sama kekal dalam pool.",
            "Apakah had maksimum platform itu sendiri, dan sama ada `maxDuration` yang lebih rendah akan menukar gantungan lima minit yang tidak kelihatan kepada ralat satu minit yang kelihatan.",
          ],
        },
        "Insiden RPOMS yang berkaitan, di mana pooler yang sama kehabisan sambungan semasa pertukaran syif, ditulis dalam [Kehabisan Connection Pool di Bawah Skala Serverless](/blog/supabase-connection-pool-exhaustion-supavisor-production).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek Router Retest & Distribution",
    },
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
