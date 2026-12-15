// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Nombor Permintaan Bulanan yang Tidak Pernah Melompat: Counter, Void dan Retry dalam PostgreSQL",
  "description": "Cara RPOMS mengeluarkan nombor permintaan bulanan tanpa jurang: baris counter yang dikunci, nombor dan baris dalam satu transaksi, nombor void dipulangkan, retry dijadikan selamat.",
  "tags": [
    "PostgreSQL",
    "Idempotency",
    "Penomboran Dokumen",
    "Transaksi",
    "TypeScript",
  ],
  "seoTitle": "Nombor Dokumen Bulanan Tanpa Jurang dalam PostgreSQL",
  "sections": [
    {
      "heading": "Masalahnya: nombor dokumen yang dibaca orang sebagai satu urutan",
      "body": [
        "Apabila pasukan Ecommerce meminta stok daripada line baik pulih melalui RPOMS, setiap permintaan mendapat rujukan dokumen seperti `ECR/2609/R/ABC/07`. Itu ialah prefix, tahun dan bulan (YYMM), R untuk router atau B untuk kotak, kod model tiga atau empat aksara, dan urutan dua digit yang bermula semula setiap bulan. Kod dalam contoh ini direka.",
        "Orang membaca nombor itu sebagai satu siri. Jika 06 dan 08 wujud dan 07 tidak, seseorang akan bertanya apa yang berlaku kepada 07. Sequence pangkalan data tidak dapat memberikannya: ia tidak pernah rollback, jadi insert yang gagal membazirkan satu nombor. Ia tidak bermula semula setiap bulan. Dan ia tidak tahu apa-apa tentang dokumen yang dibatalkan. Artikel ini menerangkan cara RPOMS mengeluarkan nombor ini, untuk sesiapa yang memerlukan nombor dokumen untuk manusia tanpa jurang.",
      ],
    },
    {
      "heading": "Bulannya waktu Malaysia, bukan UTC",
      "body": [
        "Tempoh diambil daripada hari perniagaan, bukan jam pelayan. Pelayan menggunakan UTC dan operasi berjalan mengikut waktu Malaysia, lapan jam lebih awal. Dengan urutan bulanan, ini bukan sekadar kosmetik: permintaan yang dibuat pada 07:00 pada 1 Oktober akan dinomborkan dalam bulan September. `businessToday()` yang sama yang memfailkan setiap tarikh lain dalam RPOMS menentukan tempoh, dan sempadan bulan dibina dengan ofset tetap `+08:00` kerana Malaysia tiada waktu jimat siang. Masalah yang lebih luas diterangkan dalam [Hari Perniagaan Bukan Hari Pelayan](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Nombor dan baris dalam satu transaksi",
      "body": [
        "Jika nombor dipilih di luar transaksi yang menulis permintaan, kegagalan selepas memilihnya meninggalkan jurang kekal. Jadi kedua-duanya berlaku dalam satu transaksi. Pernyataan pertama mencipta atau mengunci baris counter bulan itu, `seq:2609`. Upsert yang cabang konfliknya menulis semula nilai yang sudah ada mengambil kunci baris, sama seperti `SELECT … FOR UPDATE`, dalam satu round trip:",
        {},
        "Permintaan kedua untuk bulan yang sama kini menunggu di sini sehingga yang pertama commit. Bacaan nombor sedia ada bulan itu mesti pernyataan berasingan. Snapshot sesuatu pernyataan diambil apabila ia bermula, jadi bacaan yang digabungkan ke dalam pernyataan penguncian boleh mendahului permintaan yang di-commit oleh transaksi yang berlumba semasa transaksi ini menunggu, lalu memberikan nombor yang sama sekali lagi.",
        "Kemudian permintaan dimasukkan, dengan counter dikemas kini dalam pernyataan yang sama melalui CTE yang mengubah data. Counter kini hanya merekodkan nombor terakhir yang dikeluarkan, supaya jadual itu masuk akal apabila dibaca; ia tidak lagi menentukan apa-apa. Rollback di mana-mana sahaja membatalkan pilihan itu bersamanya. Had bulanan ialah 99, dan apabila kesemua 99 dipegang oleh permintaan aktif, insert ditolak dengan mesej dan bukannya mencetak `/100`.",
      ],
    },
    {
      "heading": "Permintaan yang di-void memulangkan nombornya",
      "body": [
        "Permintaan boleh di-void. Versi pertama membiarkan nombor yang di-void terbuang: void 09 bermakna permintaan seterusnya ialah 10, dan bulan itu dibaca sebagai siri dengan lubang di tempat pembatalan dahulu. Itu sebahagian besar tujuan penomboran itu.",
        "Peraturannya kini ialah nombor hanya dipegang oleh permintaan aktif. Baris yang di-void mengekalkan nombornya, kerana dokumen itu telah dikeluarkan dan sejarah perlu menyatakannya, tetapi ia tidak lagi memegang nombor itu untuk bulan tersebut. Nombor seterusnya ialah urutan bebas yang terendah, bukan yang tertinggi tambah satu. Kedua-duanya sama sehingga sesuatu di-void; selepas itu, hanya yang terendah menutup jurang. Void 05 daripada 09 memulangkan 05, bukan 10 yang kedua.",
        {
          "caption": "Teras nextRequestSequence(). Urutan dibandingkan, bukan nombor penuh, jadi 09 sudah diambil walau model apa pun yang memegangnya.",
        },
        "Permintaan yang dibuat di bawah format nombor lama tidak boleh dibaca sebagai urutan, tetapi ia masih milik bulan itu, jadi setiap satunya menempah tempat terendah yang belum diambil. Sebelas permintaan format lama dan tiada yang lain masih bermakna nombor seterusnya ialah 12.",
        "Pangkalan data juga perlu diubah. `request_number` adalah UNIQUE merentasi setiap baris, yang menjadikannya mustahil untuk menulis nombor yang dikeluarkan semula. Ia kini partial unique index ke atas baris aktif sahaja, yang menyatakan peraturan dengan tepat: sesuatu nombor boleh wujud sekali sebagai VOIDED dan sekali sebagai aktif, dan dua permintaan aktif masih tidak boleh berkongsi satu nombor.",
        {
          "caption": "Satu transaksi, index dahulu, supaya nombor aktif tidak pernah tanpa pengawal keunikan.",
        },
      ],
    },
    {
      "heading": "Retry mengembalikan permintaan pertama",
      "body": [
        "Pada sambungan yang perlahan, butang Submit ditekan dua kali, atau pelayar mencuba semula selepas tamat masa, dan cubaan pertama mungkin sudah di-commit. Tanpa perlindungan, ini menghasilkan dua permintaan dan menggunakan dua nombor.",
        "Borang menjana idempotency key dengan `crypto.randomUUID()` dan menyimpannya selagi kandungan borang tidak berubah. Menekan Submit semula dengan kandungan yang sama menghantar key yang sama. Mengubah mana-mana medan memulakan key baharu, kerana itu permintaan yang berbeza. Selepas berjaya, key dibuang.",
        "Pelayan mengendalikan key dalam dua lapisan. Sebelum melakukan apa-apa, ia mencari key itu dan mengembalikan permintaan sedia ada jika ada. Jika dua salinan berlumba melepasi semakan itu, partial unique index `uq_ecr_idempotency` (pada key, apabila ia tidak null) membenarkan tepat satu commit. Yang satu lagi gagal dengan ralat PostgreSQL 23505 pada kekangan itu, transaksinya rollback dan membawa nombor itu bersamanya, dan ia mengembalikan permintaan yang menang.",
        {
          "steps": [
            "Cari mengikut key → jumpa? kembalikan",
            "Kunci counter bulan",
            "Baca nombor aktif",
            "Urutan bebas terendah",
            "Insert permintaan + event",
            "23505 pada key? kembalikan pemenang",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang boleh diambil daripada ini",
      "body": [
        {
          "items": [
            "Jangan gunakan sequence pangkalan data untuk nombor yang dibaca orang. Pilih nombor di dalam transaksi yang menggunakannya.",
            "Kunci satu baris bagi setiap tempoh penomboran, dan baca nombor sedia ada dalam pernyataan berasingan selepas kunci.",
            "Tentukan maksud pembatalan. Jika nombor yang dibatalkan patut kembali, ambil nombor bebas terendah dan jadikan keunikan terpakai pada baris aktif sahaja.",
            "Jadikan retry selamat dengan key yang dipegang klien yang hanya berubah apabila kandungan berubah, dan unique index sebagai pengawal terakhir.",
            "Ambil tempoh daripada hari perniagaan, bukan jam pelayan.",
          ],
        },
        "Portal permintaan Ecommerce ialah sebahagian daripada [RPOMS](/work/rpoms). Pasukan Ecommerce telah menggunakannya untuk permintaan sebenar sejak September 2026. Idea kunci baris yang sama menyusun pemindahan stok secara bersiri, dan cara simpanan enggan menulis ganti versi yang lebih baharu diterangkan dalam [Optimistic Concurrency dalam PostgreSQL](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
