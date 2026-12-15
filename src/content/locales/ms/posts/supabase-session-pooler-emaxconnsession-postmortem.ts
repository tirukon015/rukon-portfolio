// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apabila Session Pooler Supabase Kehabisan Slot: Postmortem EMAXCONNSESSION",
  "description": "Halaman admin aplikasi Next.js di Vercel memaparkan ralat umum selama kira-kira enam minit. Puncanya ialah pooler mod sesi Supabase mencapai had 15 klien, bukan kod.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Vercel",
    "Pengumpulan Sambungan",
    "Tindak Balas Insiden",
    "Next.js",
  ],
  "seoTitle": "Supabase EMAXCONNSESSION di Vercel: Satu Postmortem",
  "sections": [
    {
      "heading": "Simptomnya: halaman ralat umum dan tiada apa-apa di-deploy",
      "body": [
        "Pada 26 September 2026, halaman admin dalam RPOMS, sistem operasi yang saya bina dan kendalikan untuk barisan baik pulih router, mula memaparkan error boundary aplikasi dan bukannya kandungannya: \"Something went wrong. An error occurred while loading this page.\" Permintaan gagal pertama dalam log runtime Vercel adalah pada 11:39:11 waktu Malaysia, dan yang terakhir pada 11:44:45. Selama kira-kira enam minit, Daily Production Report tidak dapat dibuka atau dihantar.",
        "Tulisan ini untuk sesiapa yang menjalankan aplikasi Next.js di Vercel dengan Supabase, melihat ralat itu dan terus mencari pepijat. Tiada pepijat. Tiada apa-apa di-deploy pada hari itu, dan tiada skema atau data yang berubah. Setiap tarikh gagal, termasuk tarikh yang langsung tiada laporan. Kegagalan itu bergantung pada berapa banyak sambungan yang terbuka, bukan pada query atau baris yang terlibat.",
        "Halaman yang berjaya dimuatkan pun tidak sebenarnya baik. Bacaan yang direka untuk merosot secara terkawal dan bukannya melontar ralat (penggunaan stok, kiraan kotak, tetapan) secara senyap memulangkan nilai kosong dalam tempoh yang sama. Dari beberapa segi, itulah separuh simptom yang lebih berbahaya.",
      ],
    },
    {
      "heading": "Ralat itu hanya wujud dalam log pelayan",
      "body": [
        "Dalam production, Next.js membuang mesej ralat pelayan daripada apa yang dihantar ke pelayar. Klien menerima digest, iaitu satu nombor, dan error boundary tidak boleh menyatakan \"pangkalan data sibuk\" kerana ia tidak pernah mengetahuinya. Mesej sebenar ada dalam log runtime Vercel, sama sahaja pada production dan pada alias preview:",
        {},
        "Dua ujian kecil mengasingkan puncanya. Memuatkan `/admin` gagal untuk setiap tarikh. Memuatkan `/admin?new=1`, yang hanya melangkau bacaan laporan, dipaparkan dengan baik, dan query lain dalam permintaan yang sama berjaya. Pooler menolak sambungan baharu pada masa menyambung, sebelum sebarang statement dijalankan, jadi tiada apa-apa yang ditulis, hilang atau rosak. Log masuk terus berfungsi kerana cookie sesi disahkan dalam memori dan tidak memerlukan pangkalan data.",
      ],
    },
    {
      "heading": "Mod sesi berbanding mod transaksi",
      "body": [
        "Pooler Supabase, Supavisor, menyediakan dua mod. Kod dan setiap dokumen deployment menganggap transaction pooler pada port 6543, di mana klien memegang sambungan pelayan hanya sepanjang satu transaksi, jadi banyak klien berkongsi beberapa sambungan pelayan. Teks ralat menyatakan sambungan itu dilayan dalam mod sesi, di mana setiap sambungan klien mengikat satu sambungan pelayan sepanjang hayatnya, sama ada melahu atau sibuk.",
        {
          "head": [
            "",
            "Mod sesi",
            "Mod transaksi",
          ],
          "rows": [
            [
              "Port",
              "5432",
              "6543",
            ],
            [
              "Satu sambungan klien memegang",
              "satu slot pelayan sepanjang hayatnya",
              "satu slot pelayan untuk satu transaksi",
            ],
            [
              "Apa yang mengehadkan anda",
              "saiz pool (15 di sini)",
              "had klien (200 di sini) dan saiz pool",
            ],
            [
              "Prepared statement, SET sesi",
              "berfungsi",
              "tidak boleh diharapkan",
            ],
          ],
        },
        "Klien Postgres aplikasi membenarkan sehingga 10 sambungan bagi setiap instance pelayan. Dalam mod sesi, satu instance yang aktif boleh memegang 10 daripada 15 slot, dan dua instance aktif boleh melebihinya. Halaman tetapan projek mengesahkan saiz pool 15 dan had klien 200.",
      ],
    },
    {
      "heading": "Mengapa sebuah preview turut menjatuhkan production",
      "body": [
        "Production bukan satu-satunya pengguna pool itu. Satu alias preview yang digunakan oleh operator menjalankan build yang berbeza (stack trace merujuk chunk pelayan yang berbeza), namun kedua-duanya mengenai pool 15 slot yang sama dalam minit yang sama. Pada masa itu setiap deployment Vercel bagi RPOMS membawa connection string pangkalan data yang sama, jadi preview menggunakan bajet sambungan production. Preview gagal dahulu, pada 11:39:11, dan production menyusul pada 11:39:34.",
        "Saya tidak dapat membuktikan dengan tepat klien mana yang memegang 15 slot itu. Itu memerlukan `pg_stat_activity` atau metrik pooler sendiri pada pangkalan data production, dan saya tidak membuat query pada production semasa insiden. Calonnya ialah instance production dan preview yang aktif dengan sehingga 10 sambungan setiap satu, serta sebarang skrip atau sesi SQL editor yang terbuka pada projek yang sama. Rekod yang jujur menyatakan perkara itu, dan bukannya menuding satu punca.",
        "Itu juga sebabnya insiden ini wajar diletakkan bersama pengawal yang diterangkan dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends): preview yang boleh membuka pangkalan data production boleh melakukan lebih daripada mengubah skemanya. Ia boleh menghabiskannya.",
      ],
    },
    {
      "heading": "Mengapa halaman melontar ralat dan bukannya memaparkan borang kosong",
      "body": [
        "Memang menggoda untuk membuat bacaan laporan memulangkan `null` apabila gagal dan membiarkan halaman dipaparkan. Saya sudah pun membuang tingkah laku itu. Bacaan gagal yang kelihatan seperti \"tiada laporan untuk hari ini\" membuka borang kosong di atas hari yang sudah wujud, dan menyimpannya akan menulis ganti angka sebenar. Jadi bacaan laporan melontar ralat khusus \"laporan tidak tersedia\", `Promise.all` halaman itu ditolak, dan Next.js memaparkan error boundary yang terdekat.",
        "Semasa insiden, pilihan itu memang betul. Skrin ralat yang hodoh selama enam minit tidak merugikan apa-apa. Tulis ganti senyap pada satu hari production akan memerlukan pembetulan yang mungkin tiada siapa sedar perlu dibuat. Tiada kod aplikasi diubah sebagai tindak balas.",
      ],
    },
    {
      "heading": "Pembaikannya ialah konfigurasi, serta cara untuk melihatnya",
      "body": [
        "Gangguan itu pulih dengan sendirinya apabila sambungan dilepaskan, yang bermakna ia boleh berulang. Pembaikan kekal ialah menghalakan `DATABASE_URL` ke transaction pooler dan deploy semula, kerana pemboleh ubah Vercel ditetapkan ke dalam deployment ketika ia di-build. Pemboleh ubah itu ditanda Sensitive, jadi tiada siapa boleh membaca semula port yang dinyatakannya; mod itu disimpulkan daripada teks ralat sahaja.",
        "Kebutaan itulah bahagian yang boleh saya baiki dalam kod. Satu modul kecil menamakan mod pooler daripada hos dan port connection string, dan tidak memulangkan apa-apa lagi: tiada hos, tiada pengguna, tiada kata laluan, tiada rujukan projek.",
        {
          "caption": "Daripada kod sumber RPOMS. hostAndPort mengambil apa sahaja selepas @ terakhir dan tidak menggunakan new URL().",
        },
        "Ia sengaja tidak menggunakan `new URL()`. Kata laluan yang mengandungi `#`, `/` atau `?` yang tidak di-escape tidak menyebabkan constructor melontar ralat; sebaliknya ia memulangkan hos yang salah. Pada deployment Vercel, klien Postgres mencatat satu amaran semasa permulaan apabila modnya ialah sesi atau langsung. Endpoint kesihatan awam dan skrip semakan persekitaran kedua-duanya melaporkannya. Cara menyambung tidak berubah dalam apa jua keadaan.",
        "Hari ini endpoint kesihatan production melaporkan `\"pooler\":\"transaction\"`, jadi pertukaran itu sudah selesai dan boleh dilihat dari luar, dan itulah tujuannya.",
      ],
    },
    {
      "heading": "Apa yang akan saya semak dahulu pada masa akan datang",
      "body": [
        {
          "items": [
            "Baca log pelayan sebelum kod. Pelayar hanya mendapat digest.",
            "Semak mod pooler berbanding port yang anda sangka telah dikonfigurasi. `EMAXCONNSESSION` bermaksud mod sesi, apa pun yang dinyatakan dalam dokumentasi anda.",
            "Pastikan saiz pool klien didarab dengan jangkaan bilangan instance aktif kekal di bawah had bagi mod yang sebenarnya anda gunakan.",
            "Beri setiap persekitaran pangkalan datanya sendiri, supaya preview tidak boleh menghabiskan bajet sambungan production.",
            "Pasang amaran untuk `EMAXCONNSESSION` atau `XX000` dalam log, supaya kejadian seterusnya dilihat sebelum seseorang menghantar tangkapan skrin.",
          ],
        },
        "Sistem asal insiden ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Pada laman production, hanya papan pemuka dan Daily Production Report yang aktif pada masa itu, dengan modul lain di sebalik kunci tulis, sebab itulah kesan utamanya ialah satu borang yang tidak dapat dihantar selama enam minit.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
