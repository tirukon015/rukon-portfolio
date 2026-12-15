// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "SpenDrop: Aplikasi Kewangan Peribadi & OCR Resit",
  "fullName": "SpenDrop: kewangan peribadi tiga platform dan pemprosesan resit pada peranti (iOS, Android, Web)",
  "tagline": "Kongsi tangkapan skrin pembayaran, dapatkan rekod perbelanjaan. Local-first, simpanan bawah satu milisaat, dengan bil dikongsi dan penyegerakan berbilang platform.",
  "summary": "Ekosistem kewangan peribadi merentas platform yang merangkumi iOS natif (SwiftData, OCR Apple Vision), Android natif (Kotlin, Jetpack Compose, Room SQLite, Google ML Kit) dan Web PWA Next.js 16. Kongsi pengesahan pembayaran daripada Touch 'n Go, aplikasi bank atau Apple Pay, atau pilih foto resit, dan SpenDrop mengekstrak metadata kewangan pada peranti sebelum pengesahan. Ciri-cirinya termasuk outbox kekal local-first dengan kependaman simpanan 0.240 ms yang disahkan, Hybrid Split (menggabungkan peruntukan tetap individu dengan pengagihan baki automatik), aritmetik tepat dalam integer sen, dan korpus penilaian 9,811 kes ujian. Local-first dengan penyegerakan awan Supabase pilihan. Projek peribadi; disahkan pada simulator iOS, perkakasan Android (OPPO A57) dan web production.",
  "hrOverview": {
    "valueProposition": "Sistem kewangan peribadi tiga platform yang direka untuk penyimpanan bawah satu milisaat (0.240 ms) dan OCR resit pada peranti merentas iOS, Android dan Web.",
    "role": "Pembangun Tunggal",
    "roleScope": "Reka Bentuk Produk, Seni Bina iOS, Aplikasi Android Jetpack Compose, Aplikasi Web, Enjin OCR ML Kit/Vision, Ujian",
    "context": "Projek peribadi, dibina untuk pembayaran harian di Malaysia dan kesetaraan berbilang platform",
    "highlights": [
      "Kesetaraan tiga platform: iOS natif (SwiftData/SwiftUI), Android natif (Kotlin/Compose/Room) dan Web PWA Next.js 16",
      "Penyimpanan tempatan bawah satu milisaat: kependaman simpanan 0.240 ms pada peranti dengan penyegerakan outbox kekal di latar belakang aktif (PR #5)",
      "OCR pada peranti tanpa API awan: Apple Vision pada iOS, Google ML Kit pada Android, meliputi resit bank dan e-dompet Malaysia",
      "Korpus penilaian AI 9.8k: 9,811 kes ujian merentas set train, dev, holdout dan adversarial dengan oracle matematik integer sen yang bebas (PR #4)",
      "Hybrid Split: menggabungkan amaun tetap kumpulan, amaun tetap individu dan pengagihan baki automatik tanpa percanggahan pembundaran sen",
      "Pemisahan Akaun Sumber Dana daripada Saluran Pembayaran, dengan penyelarasan yang menggabungkan ketikan Apple Pay dengan debit bank yang tertangguh",
      "619 semakan dalam aplikasi iOS merentas 27 suite, 298 ujian JVM Android dan 52 ujian UI/Robolectric Android lulus; disahkan pada OPPO A57 fizikal",
    ],
    "technologies": [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Kotlin",
      "Jetpack Compose",
      "Room SQLite",
      "Google ML Kit",
      "Apple Vision",
      "Next.js 16",
      "Supabase",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Reka Bentuk Produk, Seni Bina iOS, Aplikasi Android Jetpack Compose, Aplikasi Web, Enjin OCR ML Kit/Vision, Ujian",
  "period": "September – Oktober 2026 (Web di-deploy; simulator iOS & APK Android tempatan)",
  "affiliation": "Projek peribadi",
  "facts": [
    {
      "label": "kependaman simpanan pada peranti",
      "value": "0.240 ms",
    },
    {
      "label": "kes ujian dinilai",
      "value": "9,811",
    },
    {
      "label": "ujian automatik merentas platform",
      "value": "572+",
    },
  ],
  "tech": [
    "Swift",
    "SwiftUI",
    "SwiftData",
    "Kotlin",
    "Jetpack Compose",
    "Room SQLite",
    "Google ML Kit",
    "Apple Vision",
    "Next.js 16",
    "Supabase",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Swift",
        "SwiftUI",
        "SwiftData",
        "Swift Charts",
        "PhotosUI",
      ],
    },
    {
      "label": "Tangkapan",
      "items": [
        "Share Extension (hos UIKit + SwiftUI)",
        "Bekas kongsi App Group",
        "Apple Vision (melalui VNRecognizeTextRequest)",
      ],
    },
    {
      "label": "Penghuraian",
      "items": [
        "Penghurai transaksi Malaysia berasaskan peraturan",
        "Klasifikasi calon amaun wang",
        "Pengesanan penyedia, peniaga dan kategori",
        "Pengesan pendua",
      ],
    },
    {
      "label": "Data & wang",
      "items": [
        "SwiftData VersionedSchema (V1 hingga V6)",
        "SchemaMigrationPlan",
        "Matematik wang dalam integer sen",
        "Sandaran tempatan dan eksport JSON",
      ],
    },
    {
      "label": "Akaun & awan (pilihan)",
      "items": [
        "Supabase Auth, Storage dan Postgres (RLS)",
        "Log masuk Google dengan OAuth PKCE",
        "ASWebAuthenticationSession",
        "Keychain",
      ],
    },
    {
      "label": "Pengesahan",
      "items": [
        "Pelari ujian dalam aplikasi dengan 619 semakan",
        "6 aliran XCUITest",
        "Diagnostik saluran paip imej",
        "Build simulator dengan xcodebuild",
      ],
    },
  ],
  "highlights": [
    "Berkongsi tangkapan skrin kepada SpenDrop membuka borang semakan yang sudah diisi: amaun, peniaga, penyedia, kategori, tarikh dan rujukan",
    "Resit dibaca pada telefon dengan Apple Vision; tiada apa-apa keluar dari peranti melainkan pengguna menghidupkan sandaran awan",
    "Setiap nilai RM diberi label, dan amaun iklan, baki, yuran serta pulangan tunai dikecualikan daripada pembayaran",
    "Bank pengirim dan bank penerima dibezakan dalam pindahan antara bank, dan Apple Pay dipautkan kepada bank di sebaliknya",
    "Tangkapan skrin yang sama dikongsi dua kali dikesan sebelum disimpan, dengan pilihan Tambah Juga yang jelas",
    "PayBook menyimpan orang dan butiran pembayaran mereka, menunjukkan siapa berhutang kepada siapa, dan merekod bayaran balik",
    "Bil dibahagi sama rata, mengikut bahagian atau mengikut amaun tepat, tidak kira siapa yang membayar, dan sentiasa tepat hingga ke sen",
  ],
  "workflow": [
    "Kongsi tangkapan skrin pembayaran",
    "OCR pada telefon",
    "Klasifikasikan amaun dan kesan penyedia",
    "Semak pendua",
    "Sahkan pada borang semakan",
    "Simpan ke stor kongsi",
  ],
  "shareImage": {
    "alt": "SpenDrop: kongsi tangkapan skrin pembayaran, dapatkan rekod perbelanjaan, dibaca pada telefon. Tangkapan skrin semakan Share Extension dan semakan dalam aplikasi.",
  },
  "previewFigure": {
    "alt": "Tiga tangkapan skrin iPhone bagi SpenDrop: papan pemuka dengan jumlah hari ini, minggu ini dan bulan ini; helaian kongsi iOS dengan SpenDrop dalam baris aplikasi; dan borang semakan Share Extension yang menunjukkan Payment Detected, RM 18.50, McDonald's, Food, Touch 'n Go.",
    "caption": "Papan pemuka, helaian kongsi, dan semakan sambungan yang sudah diisi. Simulator iPhone 17, data sintetik.",
  },
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "Kebanyakan pembayaran harian di Malaysia kini berakhir dengan skrin pengesahan: Touch 'n Go, aplikasi bank, DuitNow QR, Apple Pay. SpenDrop menukar skrin itu menjadi rekod perbelanjaan. Ambil tangkapan skrin, kongsikan kepada SpenDrop, semak borang yang diisinya, dan simpan. Perbelanjaan tunai dimasukkan secara manual dengan Quick Cash.",
        "Halaman ini mengikuti aplikasi iOS, salah satu daripada tiga klien bersama aplikasi Android natif dan aplikasi web Next.js 16. Ia aplikasi natif dengan Share Extension, ditulis dalam Swift dan SwiftUI dengan SwiftData untuk storan dan rangka kerja Vision Apple untuk OCR. Pembacaan dan penghuraian berjalan pada telefon, dan aplikasi ini local-first: ia berfungsi di luar talian tanpa akaun, dan tiada pakej pihak ketiga. Versi 1.4.0 menambah log masuk pilihan dengan sandaran awan ke Supabase. Ia disahkan pada simulator; ia tidak ada di App Store.",
      ],
      "figures": [
        {
          "alt": "Tiga tangkapan skrin iPhone bagi SpenDrop: papan pemuka dengan jumlah hari ini, minggu ini dan bulan ini serta baris yang ditag mengikut penyedia; helaian kongsi iOS dengan SpenDrop dalam baris aplikasi; dan borang semakan Share Extension yang menunjukkan Payment Detected, RM 18.50, dibayar kepada McDonald's, kategori Food, pembayaran Touch 'n Go, 16 September 2026.",
          "caption": "Dari papan pemuka ke helaian kongsi hingga rekod perbelanjaan yang sudah diisi. Aplikasi sebenar pada simulator iPhone 17; tangkapan skrin yang dikongsi adalah sintetik.",
        },
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Aplikasi perbelanjaan meminta anda menaip apa yang sudah ditunjukkan oleh telefon anda. Skrin pembayaran mengandungi amaun, peniaga, penyedia dan nombor rujukan, tetapi menyalinnya secara manual cukup lambat sehingga kebanyakan orang berhenti melakukannya. Tambahan pula, pengesahan pembayaran ialah data kewangan: menghantarnya ke pelayan untuk dibaca ialah pertukaran yang buruk demi kemudahan.",
      ],
    },
    {
      "heading": "Daripada tangkapan skrin kepada rekod perbelanjaan",
      "body": [
        "Share Extension menerima imej daripada helaian kongsi mana-mana aplikasi. Vision membaca teks pada telefon, pada imej yang dikecilkan kepada 1280 piksel supaya kekal dalam had memori sambungan, dan baris-baris itu disusun menjadi baris jadual. Penghurai berasaskan peraturan kemudian menentukan skrin apakah itu: penyedia mana, peniaga mana, kategori mana, tarikh dan masa, serta nombor rujukan. Sambungan memaparkan hasilnya sebagai borang semakan; tiada apa-apa disimpan sehingga pengguna mengesahkan.",
        "Aplikasi dan sambungan ialah dua proses berasingan, jadi kedua-duanya berkongsi satu stor SwiftData melalui App Group. Rekod perbelanjaan yang disimpan dari helaian kongsi muncul di papan pemuka apabila aplikasi dibuka seterusnya, dan semakan pendua dalam sambungan dapat melihat semua yang telah disimpan oleh aplikasi.",
      ],
      "figures": [
        {
          "alt": "Rajah seni bina: Share Extension dan aplikasi kedua-duanya menyalurkan data ke enjin kongsi pada peranti yang terdiri daripada OCR Vision, klasifikasi calon amaun, pengesanan penyedia dan peniaga, pengesan pendua dan skrin semakan, yang menyimpan ke stor SwiftData App Group yang dibaca oleh papan pemuka, analitik dan PayBook.",
          "caption": "Dua target mengkompil enjin yang sama dan berkongsi satu stor. Pembacaan dan penghuraian tidak pernah keluar dari telefon.",
        },
      ],
    },
    {
      "heading": "Memilih amaun yang betul",
      "body": [
        "Skrin pembayaran jarang mempunyai satu nombor sahaja. Pengesahan Touch 'n Go boleh memaparkan iklan penghawa dingin RM 450 di bawah pembayaran RM 18.50; resit menyenaraikan subjumlah, caj perkhidmatan dan jumlah; skrin bank menunjukkan baki. Penghurai melabel setiap nilai RM yang ditemuinya (jumlah, yuran, baki, pulangan tunai, diskaun, iklan) dan memilih daripada calon yang sah sahaja. Apabila beberapa calon masih tinggal, borang semakan memaparkannya sebagai alternatif satu ketikan; apabila hanya satu tinggal, baris itu disembunyikan.",
        "Skrin yang langsung bukan pembayaran, seperti baki, had kredit atau mata ganjaran, dikenal pasti dan tidak disimpan sebagai perbelanjaan, atau ditanda untuk disemak. Berkongsi tangkapan skrin yang sama dua kali dikesan melalui nombor rujukannya, atau melalui peniaga dan amaun yang sama pada hari yang sama dalam tempoh 48 jam, dan pengguna memutuskan sama ada untuk menambahnya juga.",
      ],
      "figures": [
        {
          "alt": "Tiga tangkapan skrin iPhone: semakan resit dengan RM 19.08 dipilih sebagai jumlah dan amaun lain ditawarkan sebagai amaun yang mungkin; semakan Touch 'n Go dengan RM 18.50 dipilih dan tiada harga iklan ditawarkan; dan amaran Possible Duplicate Expense bagi rujukan transaksi yang sama dengan Cancel dan Add Anyway.",
          "caption": "Jumlah dipilih dan alternatif kekal satu ketikan sahaja; RM 450 iklan tidak pernah ditawarkan; perkongsian berulang dikesan.",
        },
      ],
    },
    {
      "heading": "Saluran pembayaran, akaun dan penyelarasan",
      "body": [
        "Satu pembayaran menjawab dua soalan berasingan, dan aplikasi ini memisahkannya. Saluran Pembayaran ialah cara ia dibayar: Apple Pay, pembayaran QR, DuitNow QR, pindahan bank, perbankan dalam talian, kad, e-dompet atau tunai. Akaun Sumber Dana ialah dari mana wang itu datang: bank, e-dompet atau tunai. Pengesanan dibuat secara berhati-hati: apabila skrin tidak menyatakannya, saluran kekal Unknown dan tidak diteka. Sejak 1.4.0, akaun sumber dana ialah rekod sebenar, dengan wang masuk dan keluar direkod bagi setiap akaun, dan sengaja tiada medan baki, kerana aplikasi ini merekod aktiviti dan bukan membaca data bank.",
        "Pembelian yang sama sering muncul dua kali: sekali sebagai ketikan Apple Pay dan sekali lagi, beberapa hari kemudian, sebagai rekod bank itu sendiri. Sebelum menyimpan, enjin penyelarasan mencari rekod perbelanjaan sedia ada dengan amaun yang sama dalam tempoh 48 jam. Apabila menemuinya, enjin menggabungkan kedua-duanya dan mengisi apa-apa yang tiada pada rekod pertama (saluran, akaun sumber dana, peniaga, rujukan) dan bukannya menambah rekod perbelanjaan kedua. Semakan pendua yang berasingan memberi amaran tentang rujukan berulang, atau peniaga dan amaun yang sama dalam masa yang berdekatan, bagi kedua-dua perbelanjaan dan rekod wang, dan tidak pernah memadam apa-apa dengan sendirinya.",
        "Kategori belajar daripada penggunaan: menyimpan atau membetulkan rekod perbelanjaan mengajar aplikasi, pada peranti, kategori yang dimiliki oleh sesuatu peniaga.",
      ],
    },
    {
      "heading": "Bahagian lain aplikasi",
      "body": [
        "Di sekeliling fungsi tangkapan terdapat bahagian lain aplikasi, dalam lima tab. Home menunjukkan perbelanjaan hari ini, minggu ini dan bulan ini, dengan aliran tunai dan baki apabila berkaitan. Transactions ialah satu garis masa boleh ditapis bagi perbelanjaan, wang masuk, wang keluar dan pindahan. PayBook menyimpan orang dan butiran pembayaran mereka, dengan baki yang dikira dan bayaran balik yang direkod. Breakdown, dibina dengan Swift Charts, memecahkan perbelanjaan dan aliran tunai mengikut kategori, saluran pembayaran, akaun dan peniaga. More menyimpan akaun, tetapan dan pelari ujian kendiri yang menjalankan semakan dalam aplikasi pada peranti. Tindakan Shortcuts, Log Apple Pay Purchase, membolehkan automasi transaksi Wallet menyerahkan ketikan Apple Pay terus kepada SpenDrop.",
      ],
      "figures": [
        {
          "alt": "Tiga tangkapan skrin iPhone: analitik dengan carta donat kategori serta kategori dan sumber pembayaran teratas; pelari ujian dalam aplikasi yang melaporkan All Tests Passed 48 of 48; dan PayBook yang menyenaraikan penerima bayaran dengan nombor akaun yang disembunyikan sebahagiannya.",
          "caption": "Analitik, larian ujian dalam aplikasi dan PayBook, daripada build sebelum versi 1.4.0, ketika suite mempunyai 48 semakan (kini 619).",
        },
      ],
    },
    {
      "heading": "Versi 1.4: wang dikongsi, data selamat dan sandaran pilihan",
      "body": [
        "Versi 1.4.0 menukar log perbelanjaan menjadi model kewangan peribadi yang kecil tanpa memanjangkan proses kemasukan biasa. Setiap nombor menjawab satu soalan: amaun sesuatu perbelanjaan sentiasa bil penuh, perbelanjaan ialah bahagian saya daripadanya, wang masuk dan wang keluar meliputi pendapatan, bayaran balik pembelian, pinjaman dan bayaran balik hutang, aliran tunai bersih ialah perbezaannya, dan baki seseorang menunjukkan siapa berhutang kepada siapa. Bil boleh dibahagi sama rata, mengikut bahagian atau mengikut amaun tepat, tidak kira siapa yang membayar, dan semua aritmetik ini berjalan dalam integer sen supaya pembahagian sentiasa tepat. Baki dikira semasa dipaparkan, tidak pernah disimpan.",
        "Data dilindungi sebelum mana-mana ciri itu dikeluarkan. Stor SwiftData beralih kepada skema berversi yang eksplisit dengan pelan migrasi, salinan diambil sebelum setiap naik taraf, dan stor yang tidak dapat dibuka meletakkan aplikasi dalam mod selamat yang tidak memadam apa-apa. Sandaran tempatan menyimpan sejarah bertarikh dan boleh dieksport ke JSON. Log masuk adalah pilihan: Google melalui OAuth PKCE atau e-mel, dengan sesi disimpan dalam Keychain, dan ia menambah sandaran awan append-only ke Supabase, dengan polisi Row Level Security yang ditulis untuk mengehadkan setiap baris kepada pemiliknya. Pemulihan menggabungkan data mengikut rekod dan mengambil salinan keselamatan tempatan terlebih dahulu.",
      ],
    },
    {
      "heading": "Apa yang tidak kena, dan pengajarannya",
      "body": [
        "Iklan kelihatan seperti pembayaran. Pengesahan Touch 'n Go boleh memaparkan sepanduk penghawa dingin RM 450 di bawah pindahan RM 22.00, dan mana-mana corak untuk amaun RM sepadan dengan kedua-duanya. Pembetulannya memberi setiap amaun makna sebelum sebarang amaun dipilih: kata kunci iklan, perkataan pada baris berjiran, dan kedudukan, menggunakan kotak sempadan Vision, kerana iklan terletak di bahagian bawah skrin. Susun atur ternyata isyarat yang lebih kuat berbanding teks sahaja.",
        "Pindahan antara bank menyebut dua bank. Resit CIMB ke Maybank menyebut kedua-duanya, dan rekod perbelanjaan itu milik CIMB. Padanan kata kunci sahaja adalah samar, jadi penghurai kini membaca skrin sebagai dokumen: ia mengumpul bank yang disebut selepas label penerima terlebih dahulu, kemudian membaca blok pengirim, dan tidak pernah mengaitkan pembayaran dengan bank yang hanya muncul sebagai penerima. Apple Pay dilayan dengan cara yang sama, sebagai pembalut kepada bank di sebaliknya.",
        "Resit yang dijajarkan dalam lajur masih menggagalkannya. Pada resit sintetik dengan label dan amaun yang berjauhan, Vision memulangkan \"TOTAL\" dan \"RM 19.08\" sebagai cerapan berasingan, jumlah kehilangan labelnya, dan satu item baris yang dipilih. Skrin semakan dengan betul menurunkan tahap kepada \"Possible Expense Detected\", dan kes ini direkod sebagai had yang diketahui dan bukannya disembunyikan.",
      ],
    },
    {
      "heading": "Ujian dan pengesahan",
      "body": [
        "Aplikasi ini membawa pelari ujiannya sendiri, dijalankan dalam memori atau dalam folder sementara supaya pangkalan data sebenar tidak pernah dibuka. Ia telah berkembang kepada 619 semakan merentas 27 suite, meliputi penghuraian, penyedia dan tangkapan skrin rujukan sebenar; keselamatan data, daripada mod selamat hingga skema beku dan sandaran; model wang, pembahagian dan migrasi; akaun serta wang masuk dan keluar; perbelanjaan dikongsi dan baki PayBook; garis masa bersatu; serta log masuk dan sandaran awan terhadap pelayan Supabase simulasi. Enam aliran XCUITest memandu aplikasi itu sendiri: tab, menambah perbelanjaan, pembahagian dengan baki PayBook-nya, akaun dengan wang masuk dan pindahan, paparan aliran tunai dan skrin akaun.",
        "Dokumen reka bentuk penyegerakan dalam repositori merekod pengesahan pada 8 Oktober 2026 pada simulator iPhone 17 Pro Max: 619 daripada 619 semakan dalam aplikasi lulus merentas 27 suite. Ujian UI tidak dijalankan dalam pengesahan itu; larian terakhir yang direkod ialah pada 29 September 2026 pada simulator iOS 27, ketika 6 daripada 6 lulus dan kedua-dua aplikasi dan Share Extension berjaya di-build. Semakan penghurai menyuap teks OCR sintetik, jadi ia menguji penghurai, bukan kualiti pengecaman Vision. Belum ada CI lagi, dan versi 1.4.0 belum disahkan pada iPhone fizikal.",
      ],
      "note": "Setiap tangkapan skrin di halaman ini adalah daripada aplikasi sebenar pada simulator, diambil sebelum versi 1.4.0. Tangkapan skrin pembayaran dan resit yang dibacanya ialah imej sintetik yang dibuat untuk ujian; PayBook menunjukkan penerima bayaran sampel terbina dalam aplikasi.",
    },
  ],
  "status": [
    {
      "label": "Tangkapan, penghuraian, semakan, pendua, sejarah, analitik, PayBook",
      "detail": "Berfungsi pada simulator; build terdahulu juga dijalankan pada iPhone pembangun. Tidak diterbitkan di App Store atau TestFlight.",
    },
    {
      "label": "Semakan dalam aplikasi dan ujian UI",
      "detail": "619 daripada 619 semakan dalam aplikasi merentas 27 suite direkod dalam pengesahan pada 8 Oktober 2026 pada simulator iPhone 17 Pro Max; ujian UI tidak dijalankan ketika itu, dan larian terakhir yang direkod ialah 6 daripada 6 aliran XCUITest pada 29 September 2026 pada simulator iOS 27. Versi 1.4.0 belum disahkan pada iPhone fizikal.",
    },
    {
      "label": "Pembahagian, wang masuk dan keluar, baki PayBook, akaun",
      "detail": "Dalam versi 1.4.0, disahkan pada simulator oleh semakan dalam aplikasi dan ujian UI.",
    },
    {
      "label": "Log masuk dan sandaran awan pilihan (Supabase)",
      "detail": "Dilaksanakan dengan log masuk Google (OAuth PKCE) atau e-mel dan sandaran append-only dengan polisi Row Level Security. Diuji terhadap pelayan simulasi; polisi itu belum dijalankan pada projek Supabase sebenar.",
    },
    {
      "label": "Tangkapan kamera pada iOS, amaun berbilang mata wang, CI",
      "detail": "Belum dilaksanakan: pada iOS, tangkapan dibuat daripada tangkapan skrin dan Photos (aplikasi Android mempunyai kamera resit dalam aplikasi), dan pilihan mata wang disimpan tetapi semua amaun dalam RM.",
    },
  ],
  "limitations": [
    "Penghurai dipacu kata kunci: susun atur yang tidak dikenali akan jatuh kepada \"Unknown\" dengan keyakinan rendah.",
    "Resit kertas yang dijajarkan dalam lajur boleh kehilangan label pada jumlah, jadi item baris mungkin dicadangkan sebaliknya.",
    "Satu tangkapan skrin sintetik membaca 9:42 PM sebagai 9:42 AM.",
    "Sesetengah simpanan tempatan masih mengabaikan ralat, dan memadam rekod perbelanjaan meninggalkan imej resitnya pada cakera.",
    "Sandaran awan dilindungi oleh HTTPS, log masuk dan Row Level Security tetapi tidak disulitkan hujung ke hujung, dan imej resit tidak disandarkan.",
    "Jumlah akaun ialah aktiviti yang direkod, bukan baki bank secara langsung.",
    "Aplikasi iOS hanya untuk iPhone, orientasi potret sahaja dan dalam bahasa Inggeris sahaja. Tiada CI pada mana-mana platform.",
    "Repositori ini peribadi. Akses boleh diberikan atas permintaan.",
  ],
  "roadmap": [
    "Sahkan log masuk dan sandaran awan pada projek Supabase sebenar dan iPhone fizikal",
    "Gantikan simpanan yang masih mengabaikan ralat dengan pengendalian ralat",
    "CI yang menjalankan build, semakan dalam aplikasi dan ujian UI",
    "Tangkapan kamera pada iOS, pindahan daripada Share Extension, dan sokongan mata wang",
    "Imej resit pilihan dalam sandaran, dan memadamnya bersama rekod perbelanjaannya",
  ],
  "links": [
    {
      "label": "Profil GitHub (repositori SpenDrop adalah peribadi)",
    },
  ],
};
