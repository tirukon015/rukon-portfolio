// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Muat Naik Boleh Sambung dalam Drive Hos Sendiri: Satu Offset dan Compare-and-Set",
  "description": "Bagaimana Neks Cloud memuat naik fail sehingga 20 GB melalui tunnel dengan had permintaan 100 MB: ketulan 8 MB, offset milik pelayan, kemas kini compare-and-set, dan langkah selesai tanpa fail yatim.",
  "tags": [
    "Next.js",
    "PostgreSQL",
    "Muat Naik Fail",
    "Hos Sendiri",
    "Concurrency",
    "Node.js",
  ],
  "seoTitle": "Muat Naik Berketul Boleh Sambung dengan Next.js dan PostgreSQL",
  "sections": [
    {
      "heading": "Masalahnya: fail besar melalui pintu kecil",
      "body": [
        "[Neks Cloud](/work/neks-cloud) ialah drive awan peribadi yang saya jalankan di pelayan saya sendiri. Ia dicapai dari luar melalui Cloudflare Tunnel, dan tunnel pada pelan standard menolak sebarang body permintaan yang lebih besar daripada 100 MB. Drive peribadi perlu menerima fail yang jauh lebih besar daripada itu: video telefon, imej cakera, filem penuh.",
        "Oleh itu satu POST multipart tunggal tidak pernah menjadi pilihan. Dua lagi kekangan membentuk reka bentuknya. Container aplikasi itu kecil, jadi fail tidak boleh sesekali dipegang dalam memori. Dan sambungan rumah boleh terputus, jadi muat naik yang mencapai 90% dan kemudian kehilangan rangkaian mesti diteruskan dari 90%, bukan dari sifar.",
      ],
    },
    {
      "heading": "Protokolnya: empat permintaan dan satu nombor",
      "body": [
        "Keseluruhan protokol ialah empat route handler, dan keadaan yang dikongsi mereka ialah satu nombor: berapa banyak bait yang telah diterima pelayan dengan selamat.",
        {
          "steps": [
            "POST /api/uploads dengan nama, saiz dan folder: menyemak had dan memulangkan id muat naik serta saiz ketulan",
            "PUT /api/uploads/:id?offset=N dengan sehingga 8 MB bait mentah: menambah dan memulangkan receivedBytes baharu",
            "GET /api/uploads/:id pada bila-bila masa: memulangkan receivedBytes, iaitu cara klien menyambung semula",
            "POST /api/uploads/:id/complete: mengira checksum fail dan menukarnya kepada baris fail",
          ],
          "caption": "Protokol muat naik. Pelayan, bukan pelayar, yang memiliki offset.",
        },
        "Ketulan bersaiz 8 MB secara lalai, jauh di bawah had tunnel, dan konfigurasi menolak saiz ketulan melebihi 95 MB supaya tiada sesiapa boleh menetapkan nilai yang akan ditolak oleh tunnel. Saiz fail maksimum secara lalai ialah 20 GB. Muat naik yang tidak selesai tamat tempoh selepas 24 jam dan data separanya dibuang pada kali seterusnya sesiapa memulakan muat naik.",
      ],
    },
    {
      "heading": "Mengapa pelayan menolak ketulan pada offset yang salah?",
      "body": [
        "Ketulan hanya diterima jika offset-nya sama dengan bait yang sudah diterima. Selain itu ia mendapat 409 yang menyertakan nombor sebenar:",
        {
          "caption": "Daripada chunk handler dalam perkhidmatan muat naik.",
        },
        "Satu peraturan itu menjadikan cubaan semula selamat. Jika ketulan telah ditulis tetapi responsnya hilang, pelayar mencuba semula dengan offset lama, pelayan menjawab 409 dengan offset baharu, dan pelayar melompat ke hadapan. Jika ketulan itu tidak ditulis, cubaan semula diterima. Dalam kedua-dua kes, bait yang sama tidak boleh mendarat dua kali dan tiada jurang boleh muncul.",
        "Klien juga sama ringkasnya. Pada 409 yang membawa `receivedBytes`, ia menyelaraskan semula dan meneruskan. Pada ralat rangkaian, 5xx atau 429, ia menunggu (1 s, berganda, maksimum 15 s), bertanya kepada pelayan di mana kedudukannya, dan meneruskan dari situ. Ia berputus asa selepas enam kegagalan berturut-turut, dan ketulan yang berjaya menetapkan semula kiraan. Tiga fail dimuat naik pada satu masa.",
      ],
    },
    {
      "heading": "Dua penulis, satu muat naik",
      "body": [
        "Semakan offset membaca satu baris dan kemudian menulis fail, jadi dua permintaan untuk muat naik yang sama boleh kedua-duanya lulus semakan sebelum salah satunya selesai. Terdapat dua pengawal, satu murah dan satu yang masih kukuh dengan beberapa instance aplikasi.",
        "Yang murah ialah set dalam proses bagi id muat naik yang mempunyai ketulan sedang dalam perjalanan; ketulan kedua untuk id yang sama ditolak serta-merta. Yang tahan lama ialah kemas kini yang memajukan pembilang, yang hanya memadankan baris itu jika tiada orang lain telah menggerakkannya:",
        {
          "caption": "Compare-and-set dalam SQL: klausa WHERE ialah kuncinya.",
        },
        "Bait itu sendiri distrim daripada permintaan terus ke dalam fail staging pada offset itu, melalui strim pengira kecil yang membatalkan penulisan jika ketulan melebihi saiz yang dibenarkan. Tiada apa-apa yang di-buffer. Catatan seni bina projek merekodkan muat naik 200 MB yang menaikkan memori aplikasi daripada 78 MiB kepada 119 MiB; saya belum mengukur semula angka itu untuk artikel ini.",
      ],
    },
    {
      "heading": "Had disemak sebelum bait pertama dan sekali lagi di hujung",
      "body": [
        "Memulakan muat naik menyemak tiga perkara: fail di bawah saiz maksimum, cakera mempunyai ruang untuknya ditambah margin 256 MB, dan kuota pengguna membenarkannya. Semakan kuota berjalan di dalam transaksi yang terlebih dahulu mengunci baris pengguna itu sendiri dengan `SELECT ... FOR UPDATE`. Setiap operasi yang mengubah apa yang disimpan pengguna mengambil kunci yang sama, jadi dua muat naik yang dimulakan pada saat yang sama tidak boleh kedua-duanya menyelit di bawah kuota yang hanya ada ruang untuk satu.",
        "Kuota disemak kali kedua apabila muat naik selesai, kerana muat naik boleh mengambil masa sejam dan akaun mungkin telah penuh pada masa itu.",
      ],
    },
    {
      "heading": "Menyelesaikan tanpa fail yatim",
      "body": [
        "Penyelesaian ialah tempat fail di cakera dan baris dalam pangkalan data perlu bersetuju, dan kedua-duanya tidak berada dalam transaksi yang sama. Urutan kerja dipilih supaya kegagalan pada mana-mana titik tidak meninggalkan apa-apa.",
        {
          "items": [
            "Fail staging di-flush ke cakera, dibaca sekali untuk mengira SHA-256 dan saiz sebenarnya, dan dipindahkan ke tempat akhirnya dengan rename. Rename dalam satu sistem fail adalah atomik, jadi pembaca tidak pernah melihat separuh fail.",
            "Saiz yang disimpan mesti sama dengan saiz yang diisytiharkan pada permulaan, atau muat naik ditolak.",
            "Jenis fail dikesan daripada bait pertama kandungan, bukan daripada nama yang dihantar pelayar.",
            "Satu transaksi, di bawah kunci pengguna, memadam sesi muat naik, menyemak semula folder dan kuota, menyelesaikan nama pendua (`photo.jpg` menjadi `photo (1).jpg`) dan menyisipkan baris fail bersama checksum-nya.",
            "Jika transaksi itu tidak di-commit, blok `finally` memadam objek yang disimpan dan sesi itu.",
          ],
        },
        "Memadam sesi dalam transaksi yang sama yang mencipta fail itulah yang menjadikan klik dua kali pada Finish tidak berbahaya: permintaan kedua tidak menemui sesi untuk dipadam dan berhenti.",
        "Fail akhir disimpan di bawah kunci legap (id pengguna, shard dua aksara dan UUID), dan nama hanya wujud dalam pangkalan data. Oleh itu namakan semula dan alih ialah satu kemas kini baris dan tidak pernah menyentuh cakera.",
      ],
    },
    {
      "heading": "Apa yang tidak dilakukan oleh ini",
      "body": [
        {
          "items": [
            "Ketulan tidak dimuat naik secara selari dalam satu fail. Satu offset tunggal menolaknya mengikut reka bentuk; keselarian berlaku merentasi fail.",
            "Tiada checksum bagi setiap ketulan. Integriti disahkan sekali, ke atas keseluruhan fail, semasa penyelesaian.",
            "Pengawal dalam proses hanya meliputi satu instance aplikasi. Compare-and-set masih kukuh dengan beberapa instance, tetapi rate limiter dalam aplikasi yang sama juga dalam memori, jadi menjalankan lebih daripada satu instance belum disokong.",
            "Pelayar yang ditutup kehilangan tempatnya dalam baris gilir. Pelayan masih memegang muat naik separa selama 24 jam, tetapi halaman tidak menyimpan id muat naik merentasi muat semula.",
            "Muat naik keseluruhan folder belum dilaksanakan; direktori yang dilepaskan akan dilangkau.",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang saya pelajari daripadanya",
      "body": [
        "Bahagian yang akan saya guna semula ialah keputusan untuk membiarkan pelayan memiliki offset. Kebanyakan kes cubaan semula, sambung semula dan permintaan pendua tidak lagi istimewa sebaik sahaja satu-satunya tugas klien ialah bertanya \"di mana anda?\" dan menghantar bait seterusnya dari situ. Selebihnya ialah ketelitian biasa tentang urutan: semak had awal, semak semula lewat, dan tulis baris pangkalan data paling akhir.",
        "Bahagian video projek yang sama, yang memainkan fail besar itu dalam pelayar tanpa menukarnya terlebih dahulu, diterangkan dalam [transcoding atas permintaan yang boleh dicari](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid).",
      ],
    },
  ],
  "related": [
    {
      "label": "Neks Cloud",
    },
  ],
};
