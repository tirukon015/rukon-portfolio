// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Persediaan Skema semasa Cold Start: Satu Pernyataan, Satu Pemenang dan Sentinel Pembinaan",
  "description": "Instance serverless yang mencipta jadual pada penggunaan pertama berlumba sesama sendiri dan memegang kunci eksklusif. Bagaimana RPOMS menuntut pembinaan skema dengan satu pernyataan SQL, dan pepijat versi pertama.",
  "tags": [
    "PostgreSQL",
    "Serverless",
    "Migrasi Skema",
    "Vercel",
    "Concurrency",
    "Supabase",
  ],
  "seoTitle": "Menjalankan Persediaan Skema Sekali Merentasi Instance Serverless",
  "sections": [
    {
      "heading": "Mengapa cold start menyebabkan laman tergantung",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, mencipta jadual PostgreSQL-nya pada penggunaan pertama dan bukannya melalui langkah migrasi berasingan. Pertukaran bagi pilihan itu diterangkan dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends). Artikel ini tentang satu akibat yang menjejaskan mana-mana aplikasi serverless yang melakukan perkara yang sama.",
        "Pada asalnya setiap cold start menjalankan semula keseluruhan persediaan: kira-kira empat puluh lima pernyataan, setiap satu round trip, beberapa daripadanya `ALTER TABLE`, yang mengambil kunci eksklusif. Dua pelawat yang tiba di laman yang melahu memulakan dua instance, kedua-duanya menjalankan pernyataan penguncian yang sama, dan mereka saling menunggu. Membuka halaman dalam dua tab lebih perlahan daripada membukanya dalam satu. Jika anda menjalankan `CREATE TABLE IF NOT EXISTS` dan yang seumpamanya semasa permulaan di Vercel atau mana-mana platform yang menskalakan instance, ini untuk anda.",
      ],
    },
    {
      "heading": "Satu cap bagi setiap stor",
      "body": [
        "Pembaikan pertama ialah mengingati apa yang telah dibina. Jadual kecil, `rpoms_schema`, memegang satu baris bagi setiap stor dengan cap. Naikkan cap setiap kali pernyataan persediaan berubah (dan sertakan cap jari mana-mana data benih, supaya perubahan data disedari tanpa sesiapa perlu ingat menaikkan nombor). Cold start terhadap pangkalan data yang sudah berada pada cap semasa kemudian hanyalah satu `SELECT`, dan kerja penguncian hanya berlaku apabila skema benar-benar berubah.",
        "Itu tidak mencukupi. Apabila cap berubah, setiap instance yang mengalami cold start sebelum yang pertama selesai memutuskan persediaan itu sudah lapuk dan turut menjalankannya. Yang kedua menunggu kunci yang pertama, yang ketiga menunggu yang kedua.",
      ],
    },
    {
      "heading": "Tuntut pembinaan dengan satu pernyataan",
      "body": [
        "Jadi hak untuk membina dituntut dahulu, dalam satu pernyataan yang hanya boleh dimenangi oleh satu pemanggil. Penanda hanya digerakkan jika ia belum terkini, dan hanya pemanggil yang pernyataannya memulangkan baris melakukan kerja itu:",
        {
          "caption": "Daripada penanda skema RPOMS. $building ialah cap ditambah akhiran \" :building\".",
        },
        "Mengapa bukan advisory lock, jawapan buku teks? Pengeluaran bersambung melalui transaction-mode pooler. Apa-apa yang dipegang merentasi pernyataan, advisory lock atau pemboleh ubah sesi, mungkin mendarat pada sambungan backend yang berbeza dan secara senyap langsung tidak berkesan. Satu pernyataan tunggal adalah atomik tidak kira pada sambungan mana ia dijalankan.",
      ],
    },
    {
      "heading": "Pepijatnya: tuntutan menyatakan \"sudah dibina\" sebelum ia sebenarnya",
      "body": [
        "Versi pertama tuntutan itu menggerakkan penanda terus ke cap baharu dan kemudian menjalankan pembinaan. Setiap instance lain bertanya sama ada penanda sama dengan cap semasa, jadi sejak saat pemenang membuat tuntutan, semua yang lain diberitahu skema sudah sedia sedangkan `ALTER`-nya masih berjalan. Gelung menunggu yang bertujuan menahan mereka tidak boleh berbunyi, kerana semakan pertamanya lulus. Deployment yang menaikkan cap menyebabkan setiap instance kecuali satu membuat query ke atas lajur yang belum wujud.",
        "Audit kod pada September 2026 menyenaraikan ini sebagai DB-05, dan pembaikannya tidak memerlukan lajur baharu atau pernyataan tambahan. Tuntutan itu menulis sentinel, iaitu cap ditambah \" :building\", yang sengaja bukan cap itu. Semua yang lain terus melihat \"tidak terkini\" sehingga pemenang selesai dan menulis nilai sebenar:",
        {
          "steps": [
            "Penanda terkini? Pulang",
            "Cuba menuntut: penanda menjadi \"stamp :building\"",
            "Menang: jalankan pembinaan, kemudian tulis cap sebenar",
            "Pembinaan gagal: kosongkan penanda, lontar semula ralat",
            "Kalah: semak setiap 150 ms, sehingga 20 kali, kemudian teruskan",
          ],
        },
      ],
    },
    {
      "heading": "Bertahan apabila proses dimatikan di tengah pembinaan",
      "body": [
        "Laluan kegagalan mengosongkan penanda supaya cold start seterusnya mencuba lagi. Tetapi proses yang dimatikan terus, seperti function yang dibekukan dan dituntut semula di tengah pembinaan, tidak pernah sampai ke laluan itu. Ia akan meninggalkan sentinel dalam rekod tanpa sesiapa dapat menuntutnya. Itulah tujuan syarat umur dalam tuntutan: selepas dua minit, tuntutan pembinaan dianggap ditinggalkan dan boleh diambil alih. Dua minit jauh lebih lama daripada pembinaan kira-kira empat puluh lima pernyataan dan cukup pendek untuk deployment pulih tanpa campur tangan sesiapa.",
        "Yang kalah menunggu, tetapi tidak selama-lamanya. Menunggu sebentar adalah betul kerana lajur yang ditambah oleh pembinaan mungkin lajur yang akan digunakan oleh query mereka. Menunggu tanpa had adalah salah kerana pembinaan yang gagal akan menjatuhkan setiap halaman bersamanya. Jadi mereka menyemak selama kira-kira tiga saat dan kemudian meneruskan.",
      ],
    },
    {
      "heading": "Peraturan yang tinggal untuk anda",
      "body": [
        "Cap menjadikan satu lagi perkara kelihatan: dua versi kod dengan cap berbeza, dihalakan ke satu pangkalan data, akan terus membina semula menindih satu sama lain. RPOMS pernah mempunyai pengeluaran, alias preview dan build Ecommerce berasingan semuanya pada pangkalan data yang sama, dan kenaikan cap pada satu branch mengubah skema pengeluaran pada permintaan pertamanya. Dua perubahan lahir daripada itu. Indeks tidak lagi dibina oleh aplikasi langsung, kerana `CREATE INDEX` biasa semasa cold start ialah masalah kunci yang sama pada skala lebih besar, dan preview ditolak akses ke pangkalan data pengeluaran.",
        {
          "items": [
            "Rekodkan apa yang telah dibina, bagi setiap stor, dan jadikan cold start terhadap pangkalan data terkini hanya memakan satu bacaan.",
            "Tuntut pembinaan dalam satu pernyataan bersyarat; elakkan kunci berskop sesi di belakang transaction pooler.",
            "Tulis sentinel pembinaan, bukan cap akhir, sehingga pembinaan kembali.",
            "Biarkan tuntutan yang ditinggalkan tamat tempoh, dan biarkan yang menunggu berputus asa dan bukannya tergantung.",
            "Jangan sesekali menjalankan dua branch dengan cap berbeza terhadap satu pangkalan data.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
