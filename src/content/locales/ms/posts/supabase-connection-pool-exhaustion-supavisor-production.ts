// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kehabisan Connection Pool di Bawah Skala Serverless: Menyiasat Supavisor dan Vercel dalam Production",
  "description": "Postmortem insiden INC-2026-10-11-01: mengapa fungsi Vercel memenuhkan pool Supavisor semasa pertukaran syif gudang dengan CPU bawah 5%, dan pemulihan tanpa kehilangan data.",
  "tags": [
    "PostgreSQL",
    "Supabase",
    "Supavisor",
    "Connection Pooling",
    "Vercel",
    "Postmortem Insiden",
  ],
  "seoTitle": "Kehabisan Connection Pool Supavisor: INC-2026-10-11-01",
  "sections": [
    {
      "heading": "Insiden: pertukaran syif hari Ahad di barisan baik pulih router",
      "body": [
        "Pada petang Ahad semasa peralihan syif gudang, operator lantai di barisan baik pulih router melaporkan bahawa [RPOMS](/work/rpoms) berhenti memuatkan baki inventori dan kad daftar. Menghantar kotak yang siap atau membuka dashboard penghantaran menghasilkan sepanduk kegagalan serta-merta dengan rujukan ralat `842299323`. Namun, apabila disemak melalui monitor uptime luaran, route `/api/health` aplikasi memulangkan HTTP 200 serta-merta.",
        "Barisan fizikal tidak boleh menunggu tanpa had untuk sistem IT pulih dengan sendirinya. Jika juruteknik tidak dapat merekodkan nombor siri yang diterima atau mengesahkan had pembungkusan kotak, unit fizikal mula bertimbun di bangku ujian, berisiko menyebabkan kelompok bercampur dan inventori yang tidak dijejak.",
        {
          "label": "Ringkasan Insiden",
          "text": "Rujukan insiden INC-2026-10-11-01 (SEV-1). Tempoh gangguan: 15 minit. Kesan: Operasi tulis terkunci pada terminal lantai; tiada kehilangan data operasi; 382 router dan 140 pelarasan stok diselaraskan dengan bersih selepas insiden.",
        },
      ],
    },
    {
      "heading": "Mengapa semakan kesihatan berbohong: perangkap pemisahan serverless",
      "body": [
        "Misteri pertama ialah mengapa amaran pemantauan tidak berbunyi. Endpoint `/api/health` aplikasi ditulis sebagai probe ringan: ia memulangkan `{ status: 'ok', timestamp: Date.now() }` terus daripada route edge Next.js. Oleh sebab semakan kesihatan tidak menjalankan query sebenar terhadap pangkalan data, rangkaian edge Vercel menjawab serta-merta dengan HTTP 200 walaupun setiap route pangkalan data sebenar sedang tergantung.",
        "Pada pelayan monolitik tradisional, pangkalan data yang tidak sihat selalunya menyebabkan proses worker crash atau memori tersumbat, akhirnya menggagalkan semakan HTTP. Pada seni bina serverless, setiap permintaan HTTP yang masuk menghidupkan instance fungsi terasing. Apabila instance tersebut tidak dapat mencapai pangkalan data, ia menunggu timeout soket, menggunakan slot pool, dan tamat, sementara route kesihatan stateless terus melaporkan ketersediaan sempurna.",
      ],
    },
    {
      "heading": "Mendiagnosis Supavisor: mod pool dan had sambungan",
      "body": [
        "RPOMS menyambung ke PostgreSQL melalui connection pooler terurus Supabase, **Supavisor**. Supavisor menawarkan dua mod utama: mod session (port 5432) dan mod transaction (port 6543). Oleh sebab fungsi serverless berskala secara tidak menentu, aplikasi dikonfigurasi untuk menyambung melalui transaction pooler pada port 6543.",
        "Pemeriksaan telemetri pangkalan data mendedahkan punca utama: semasa serahan syif, beberapa penyelia membuka eksport penghantaran kelompok sejarah sementara juruteknik lantai serentak mengimbas barcode nombor siri. Vercel Fluid Compute menghidupkan instance container serentak untuk mengendalikan permintaan serentak itu. Setiap container mewujudkan soket klien awal ke Supavisor.",
        {
          "steps": [
            "Pertukaran syif gudang menjana permintaan dashboard dan imbasan serentak",
            "Vercel menskala instance container secara automatik untuk mengendalikan trafik HTTP masuk",
            "Setiap container membuka soket sambungan ke Supavisor pada port 6543",
            "Had sambungan pooler backend dilampaui, transaksi baharu beratur",
            "Instance fungsi klien mencapai timeout pelaksanaan 8 saat dan tamat secara mendadak",
            "Soket klien yang terputus secara mendadak meninggalkan transaksi yatim menunggu dalam pooler",
          ],
          "caption": "Ketepuan connection pool berantai di bawah skala serverless.",
        },
        "Apabila fungsi klien tamat akibat timeout di sisi klien, soket TCP di bawahnya terputus sebelum penutupan sambungan yang teratur atau rollback transaksi dapat diselesaikan. Supavisor memegang slot PostgreSQL backend terbuka sehingga keep-alive soket dalamannya tamat, mewujudkan rantaian kehabisan pool di mana permintaan baharu tidak dapat memperoleh sambungan.",
      ],
    },
    {
      "heading": "Mitigasi dan pemulihan 15 minit",
      "body": [
        "Sebaik corak kehabisan itu dikenal pasti, mitigasi dijalankan dalam dua langkah:",
        {
          "items": [
            "Mengosongkan sambungan pooler dengan memulakan semula pool perkhidmatan Supavisor melalui CLI pengurusan, serta-merta menamatkan sambungan backend yang ditinggalkan.",
            "Men-deploy kemas kini konfigurasi segera yang mengetatkan timeout pemerolehan di sisi klien kepada 3,000 ms dengan exponential backoff dan jitter, menghalang ribut cubaan semula daripada membanjiri pool.",
          ],
        },
        "Dalam masa 15 minit selepas pemberitahuan awal, kependaman pangkalan data kembali ke bawah 15 ms, dan stesen kerja lantai menyambung semula imbasan.",
      ],
    },
    {
      "heading": "Membuktikan tiada kehilangan data: skrip penyelarasan",
      "body": [
        "Dalam sistem operasi, memulihkan sambungan hanya separuh daripada perjuangan. Kami perlu membuktikan kepada pengurusan gudang bahawa tiada imbasan router, potongan stok atau rekod penghantaran yang tercicir di tengah transaksi.",
        "Kami menjalankan skrip penyelarasan automatik terhadap log audit pangkalan data, membandingkan snapshot sebelum release dengan jadual selepas insiden. Oleh sebab RPOMS membalut operasi berbilang jadual (seperti menolak bahan guna habis kotak sambil mendaftarkan nombor siri router) dalam transaksi pangkalan data atomik, setiap operasi yang sedang berjalan yang tamat masa di-rollback dengan bersih. Audit selepas insiden mengesahkan bahawa kesemua 382 router yang diproses semasa syif hari itu dan 140 pelarasan stok sepadan tepat dengan kiraan kotak fizikal.",
      ],
    },
    {
      "heading": "Pengadang seni bina kekal",
      "body": [
        "Berikutan insiden itu, kami melaksanakan tiga perlindungan struktur merentas RPOMS:",
        {
          "items": [
            "Menaik taraf `/api/health` untuk menjalankan probe pangkalan data aktif (`SELECT 1`) dengan timeout ketat 2 saat, memastikan monitor uptime luaran mengesan gangguan pangkalan data serta-merta.",
            "Mengkonfigurasi cubaan semula di sisi klien dengan exponential backoff dan jitter rawak, menghalang terminal lantai daripada mencuba semula serentak apabila sambungan gagal.",
            "Menambah timeout sambungan sisi klien yang eksplisit (`statement_timeout = 5000`) untuk menjamin query laporan yang terlepas kawalan tidak boleh memegang slot sambungan pangkalan data tanpa had.",
          ],
        },
      ],
    },
  ],
};
