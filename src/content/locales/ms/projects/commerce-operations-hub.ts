// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Commerce Operations Hub: Prototaip Back-Office Runcit",
  "fullName": "Commerce Operations Hub: Prototaip Front-End untuk Back Office Runcit Berbilang Saluran",
  "tagline": "Prototaip front-end back office operasi runcit yang boleh diklik, pada data sintetik, dengan peraturan stok ditulis sebagai fungsi tulen.",
  "summary": "Prototaip peringkat reka bentuk untuk majikan saya: bahagian pentadbir sebuah platform perdagangan yang akan menghimpunkan pesanan, produk, inventori, pelanggan, saluran jualan dan kesihatan penyegerakan di satu tempat. Ia aplikasi Next.js 16 yang berjalan sepenuhnya dalam pelayar pada data sintetik yang dijana daripada seed. Tiada backend, pangkalan data, log masuk atau sambungan marketplace, dan demonstrasi awamnya untuk paparan sahaja. Yang sebenar ialah model domain dan peraturan perniagaannya: satu formula ketersediaan, stok komited yang diterbitkan daripada pesanan terbuka, dan bundle yang tidak memiliki stok sendiri.",
  "hrOverview": {
    "valueProposition": "Prototaip back office yang lengkap dan boleh diklik, digunakan untuk menunjukkan platform perdagangan yang dirancang sebelum sebarang backend dibiayai atau dibina.",
    "role": "Pembangun Tunggal (dibantu AI)",
    "roleScope": "Model domain, peraturan perniagaan, antara muka sembilan skrin dan binaan demonstrasi paparan sahaja. Front end sahaja, pada data sintetik. Dibina dengan ejen pengekodan AI.",
    "context": "Prototaip peringkat reka bentuk untuk sebuah syarikat teknologi Malaysia yang mantap.",
    "highlights": [
      "Satu formula ketersediaan digunakan oleh setiap skrin, dengan stok komited diterbitkan daripada pesanan terbuka dan bukan disimpan",
      "Data sintetik deterministik daripada penjana ber-seed dan jam yang ditetapkan, supaya demonstrasi sama pada mana-mana hari",
      "Mod paparan sahaja dikuatkuasakan dalam dua lapisan aplikasi, supaya demonstrasi awam tidak boleh kelihatan seperti menyimpan perubahan",
      "Antara muka sumber data dan saluran jualan ditakrifkan dari awal sebagai titik sambungan untuk backend pada masa hadapan",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Recharts",
    ],
  },
  "role": "Pembangun Tunggal (dibantu AI)",
  "period": "2026",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "confidentialNotice": "Ini prototaip yang dibina untuk majikan saya. Syarikat, saluran jualan dan angkanya tidak dinamakan di sini, dan setiap rekod yang dipaparkan oleh prototaip ini adalah sintetik.",
  "facts": [
    {
      "label": "Skrin, daripada pesanan dan inventori hingga kesihatan penyegerakan",
      "value": "9",
    },
    {
      "label": "Servis backend: ia berjalan dalam pelayar pada data sintetik",
      "value": "0",
    },
    {
      "label": "Formula ketersediaan, dikongsi oleh setiap skrin",
      "value": "1",
    },
  ],
  "previewFigure": {
    "alt": "Skrin inventori prototaip: jumlah untuk tersedia untuk dijual, dalam tangan, komited, stok rendah dan kehabisan stok, di atas jadual item dengan lajur dalam tangan, komited, tidak tersedia, penimbal dan tersedia serta status bagi setiap baris.",
    "caption": "Skrin inventori demonstrasi paparan sahaja, pada data sintetik. Nama dan logo syarikat telah dibuang daripada tangkapan; tiada perkara lain yang diubah.",
  },
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Recharts",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Next.js 16 App Router",
        "React 19",
        "TypeScript (ketat)",
        "Tailwind CSS 4",
        "Recharts",
        "Ikon Lucide",
      ],
    },
    {
      "label": "State & data",
      "items": [
        "React context dengan reducer",
        "Model domain bertaip",
        "Penjana data pseudo-rawak ber-seed",
        "Session storage untuk tetapan dan paparan tersimpan",
      ],
    },
    {
      "label": "Titik sambungan untuk backend",
      "items": [
        "Antara muka sumber data",
        "Antara muka adapter saluran jualan (simulasi)",
      ],
    },
  ],
  "highlights": [
    "Tersedia untuk dijual ialah stok dalam tangan, tolak komited, tolak tidak tersedia, tolak penimbal keselamatan, tidak pernah di bawah sifar, dan ia dikira dalam tepat satu fungsi",
    "Stok komited diterbitkan daripada pesanan terbuka merentas semua saluran, jadi ia tidak boleh tersasar daripada pesanan yang menyebabkannya",
    "Bundle tidak mempunyai stok sendiri: ketersediaannya ialah bilangan bundle lengkap terkecil yang dibenarkan oleh komponennya",
    "Wang disimpan dalam sen penuh dan sempadan hari menggunakan waktu Malaysia, supaya ralat pembundaran dan tarikh tidak masuk ke dalam laporan",
  ],
  "workflow": [
    "Penonton membuka gambaran keseluruhan dan melihat pesanan, kesihatan stok dan status saluran untuk tempoh yang dijana",
    "Pesanan boleh dicari, ditapis dan dibuka, termasuk sebut harga, pemulangan dan checkout yang ditinggalkan",
    "Inventori menunjukkan stok dalam tangan, komited, tidak tersedia dan tersedia bagi setiap item, serta menandakan apa-apa yang terlebih jual",
    "Kesihatan penyegerakan menunjukkan keadaan setiap saluran simulasi, peristiwa terkini dan amaran",
    "Sebarang kawalan yang akan mengubah data dilumpuhkan dan dilabel sebagai paparan sahaja",
  ],
  "sections": [
    {
      "heading": "Untuk apa ia dibina",
      "body": [
        "Majikan saya menjual melalui kedai dalam talian sendiri dan beberapa marketplace, di atas platform perdagangan yang dihoskan. Persoalan yang dibincangkan ialah sama ada platform itu patut digantikan dengan sesuatu yang dibina secara dalaman, secara berperingkat. Keputusan sebegitu sukar dibuat berdasarkan dokumen, jadi langkah pertama ialah prototaip yang boleh diklik oleh orang ramai: back office seperti rupa dan kelakuannya nanti, dengan data yang realistik, sebelum sebarang wang dilaburkan ke dalam backend.",
        "Entri ini ialah prototaip itu dan tidak lebih daripada itu. Platform pengganti masih satu rancangan. Tiada backend, pangkalan data, pengesahan, pembayaran atau integrasi marketplace yang wujud.",
      ],
    },
    {
      "heading": "Satu angka stok, dikira di satu tempat",
      "body": [
        "Peraturan yang menjadi asas seluruh reka bentuk ialah terdapat satu angka stok bagi setiap item dan tiada saluran jualan yang memilikinya. Tersedia untuk dijual ialah stok dalam tangan, tolak komited, tolak tidak tersedia, tolak penimbal keselamatan, dan tidak pernah di bawah sifar. Setiap skrin memanggil fungsi yang sama untuknya, dan fungsi kedua mengelaskan hasilnya sebagai sihat, rendah, ditempah atau habis.",
        "Stok komited tidak disimpan. Ia dikira daripada pesanan terbuka pada setiap saluran, dikembangkan melalui bundle kepada komponennya. Status pesanan dipetakan kepada kesan stok (ditempah, keluar, dipulangkan atau tiada), dan perubahan status menghasilkan perbezaan antara kedua-dua kesan itu. Sesuatu baris ditandakan sebagai terlebih jual apabila jumlah komited melebihi apa yang tersedia secara fizikal, iaitu situasi yang ingin dicegah oleh platform yang dirancang.",
      ],
    },
    {
      "heading": "Data demonstrasi yang sama setiap hari",
      "body": [
        "Demonstrasi yang berubah setiap kali dibuka sukar dibincangkan dan mustahil disahkan. Data di sini datang daripada penjana pseudo-rawak kecil yang ber-seed dan jam yang ditetapkan, jadi kira-kira sembilan puluh hari pesanan, campuran salurannya dan kesannya terhadap stok adalah sama pada setiap muatan dan setiap mesin. Pesanan terbuka hanya menempah stok yang benar-benar ada dalam seed inventori, kecuali satu kes terlebih jual yang diletakkan dengan sengaja supaya keadaan amaran boleh ditunjukkan.",
      ],
    },
    {
      "heading": "Demonstrasi awam yang tidak boleh mengelirukan",
      "body": [
        "Binaan demonstrasi ialah paparan sahaja, dan ini dikuatkuasakan dua kali di dalam aplikasi. Sebarang butang yang ditanda sebagai mengubah data dipaparkan dalam keadaan dilumpuhkan, dan store menggantikan setiap tindakan sedemikian dengan hasil yang disekat, jadi kawalan yang terlepas daripada lapisan pertama tetap tidak akan melakukan apa-apa. Sepanduk menyatakannya pada setiap halaman. Memaparkan borang yang kelihatan menyimpan tetapi senyap-senyap tidak menyimpan adalah lebih teruk daripada tidak memaparkan borang langsung.",
      ],
    },
    {
      "heading": "Bagaimana ia dibina",
      "body": [
        "Prototaip ini dibina dalam sehari pada penghujung November 2026 dengan ejen pengekodan AI menulis kebanyakan kod, berdasarkan keperluan dan peraturan yang saya tetapkan dan semak. Ia tidak mempunyai ujian automatik dan tiada CI. Saya menyenaraikannya kerana model domain dan peraturan di atas ialah bahagian sistem yang dirancang yang akan saya bawa ke hadapan tanpa perubahan, dan ia boleh dibaca dalam kod hari ini.",
      ],
    },
  ],
  "status": [
    {
      "label": "Antara muka back office sembilan skrin",
      "detail": "Di-deploy sebagai demonstrasi paparan sahaja pada data sintetik. Front end sahaja.",
    },
    {
      "label": "Peraturan stok dan pesanan",
      "detail": "Fungsi tulen yang digunakan oleh setiap skrin. Tidak dilindungi oleh ujian automatik.",
    },
    {
      "label": "Penyegerakan saluran jualan",
      "detail": "Disimulasikan dengan hasil yang telah ditetapkan di belakang antara muka adapter. Tiada marketplace yang disambungkan.",
    },
    {
      "label": "Backend, pangkalan data dan log masuk",
      "detail": "Tiada satu pun yang wujud. Antara muka sumber data menandakan di mana ia akan disambungkan.",
    },
  ],
  "limitations": [
    "Semuanya disimulasikan. Tiada angka pesanan, produk, pelanggan atau stok yang sebenar.",
    "Tiada ujian automatik dan tiada CI.",
    "Dibina dalam satu hari; ia belum melalui lelaran yang dilalui oleh sistem production.",
    "Peranan kakitangan hanyalah label, kerana tiada pengesahan.",
    "Repositori dan alamat demonstrasi adalah peribadi kepada majikan saya.",
  ],
  "roadmap": [
    "Backend di belakang antara muka sumber data, jika pelan berperingkat diluluskan",
    "Adapter saluran sebenar, bermula dengan satu marketplace",
  ],
  "links": [
    {
      "label": "Artikel: pratonton tema storefront secara tempatan",
    },
  ],
};
