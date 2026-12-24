// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS Print Engine: Cetakan Label melalui Web Bluetooth",
  "fullName": "Stesen kerja cetakan label offline-first untuk barisan baik pulih RPOMS",
  "tagline": "Imbas router, dan label yang betul dicetak: aplikasi pelayar yang memacu pencetak terma Bluetooth tanpa pelayan di tengah-tengah.",
  "summary": "Progressive Web App TypeScript dan React yang menjadikan mana-mana PC dengan Chrome dan Bluetooth sebagai stesen label untuk NIIMBOT B1 Pro. Pengimbas USB membaca nombor siri router, peraturan awalan dan panjang menamakan model, templat tetap 50 kali 30 mm dirender ke raster pencetak dan dicetak melalui satu sesi Web Bluetooth yang berterusan. Laluan cetakan tidak pernah menyentuh rangkaian, aplikasi dimulakan secara luar talian daripada cache dan IndexedDB, dan backend Node.js dan PostgreSQL menambah log masuk Google, peruntukan peranti dan penyegerakan. Di-deploy pada pelayan Ubuntu yang dihoskan sendiri di sebalik nginx, dengan modul kedua yang mencetak label peranti QR untuk sistem inventori syarikat teknologi itu, ITMS, dan pautan yang melaluinya RPOMS menghantar label router ke tab enjin yang sedang berjalan. Projek bebas saya sendiri: 430 ujian aplikasi lulus dalam CI pada 29 November 2026, dan 39 ujian backend dalam larian CI terakhir yang menjalankannya, pada 10 November 2026.",
  "hrOverview": {
    "valueProposition": "Stesen kerja pelayar offline-first yang memacu pencetak terma Bluetooth tanpa sebarang latensi pelayan di barisan pengeluaran.",
    "role": "Pembangun Tunggal",
    "roleScope": "Pemacu Protokol Perkakasan, Perender Canvas 2D, PWA Luar Talian & Backend",
    "context": "Program Kitaran Peranti Perusahaan (stesen kerja perkakasan)",
    "highlights": [
      "Menggantikan aplikasi telefon manual dan hamparan dengan stesen kerja pelayar satu imbasan terus cetak",
      "Pengenalpastian model secara deterministik daripada awalan dan panjang nombor siri kod bar tanpa panggilan rangkaian",
      "Seni bina PWA yang luar talian secara binaan, dimulakan dan mencetak daripada service worker dan IndexedDB",
      "Pengurusan sesi Web Bluetooth berterusan yang menghapuskan kertas ditarik balik dan suapan tersentak antara label",
      "Editor templat berasaskan kanvas dengan pembekuan hash raster automatik untuk menjamin penjajaran label fizikal",
      "Di-deploy dan berjalan pada pelayan Ubuntu yang dihoskan sendiri (nginx, systemd, PostgreSQL) dengan log masuk Google, halaman admin berasaskan peranan, had kadar log masuk dan log audit",
      "Halaman relay membolehkan aplikasi web lain menghantar label ke stesen kerja yang terbuka dan bersambung, dan begitulah ITMS syarikat teknologi itu mencetak label peranti",
      "Pengesahan: 430 ujian aplikasi lulus dalam CI pada 29 November 2026 dan 39 ujian backend dalam larian CI terakhir yang menjalankannya (10 November), dengan pencetak simulasi, semakan Chrome headless dan ujian storan PostgreSQL",
    ],
    "technologies": [
      "TypeScript",
      "React 19",
      "Web Bluetooth",
      "Canvas 2D",
      "IndexedDB",
      "Vite 8",
      "Workbox",
      "Vitest",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Pemacu Protokol Perkakasan, Perender Canvas 2D, PWA Luar Talian & Backend",
  "period": "September 2026 – kini (di-deploy; pengesahan perkakasan sedang berjalan)",
  "affiliation": "Program Sistem Perusahaan & Baik Pulih",
  "ecosystem": {
    "label": "Sistem berkaitan",
    "systems": [
      {
        "relation": "Sistem inventori syarikat, integrasi cetakan langsung",
        "summary": "Sistem pengurusan inventori syarikat teknologi itu, dibangunkan oleh pembangun lain dan disokong oleh saya. Ia mencetak label peranti melalui relay enjin ini; digabungkan dan di-deploy pada 4 Oktober 2026.",
      },
      {
        "relation": "Sistem induk, label router melalui pautan RPOMS",
        "summary": "Halaman Printing RPOMS membuka satu tab Print Engine yang dinamakan dan menghantar setiap imbasan yang disimpan sebagai permintaan label melalui saluran pihak pertama; tab yang memegang pencetak yang bersambung akan menjawab. Langsung di sisi enjin sejak 19 Oktober 2026.",
      },
    ],
  },
  "home": {
    "line": "Perkhidmatan cetakan berdiri sendiri yang menjadikan mana-mana PC dengan Chrome sebagai stesen label untuk NIIMBOT B1 Pro, digunakan oleh RPOMS dan ITMS.",
    "points": [
      "Dari pelayar ke pencetak melalui Web Bluetooth; laluan cetakan berfungsi secara luar talian",
      "Label QR SKU kod bar dan SKU kumpulan pada templat tetap 50 × 30 mm",
      "Halaman relay yang membolehkan aplikasi lain mencetak dan mendapatkan hasil sebenar kembali",
      "Backend Node.js, TypeScript dan PostgreSQL pada pelayan Ubuntu yang dihoskan sendiri",
    ],
  },
  "tech": [
    "TypeScript",
    "React 19",
    "Vite 8",
    "Web Bluetooth",
    "Canvas 2D",
    "IndexedDB",
    "Service worker (Workbox)",
    "Node.js 24",
    "PostgreSQL",
    "Google OpenID Connect",
    "nginx / Ubuntu",
    "Vitest",
  ],
  "techGroups": [
    {
      "label": "Aplikasi stesen kerja",
      "items": [
        "TypeScript",
        "React 19",
        "Vite 8",
        "Tailwind CSS v4",
        "Ikon Lucide",
      ],
    },
    {
      "label": "Enjin cetakan (teras tanpa framework)",
      "items": [
        "Web Bluetooth",
        "Protokol NIIMBOT B1 Pro",
        "Rendering Canvas 2D",
        "Pengekod Code 128",
        "qrcode",
        "Baris gilir cetakan",
        "Pemasa Web Worker",
        "Relay BroadcastChannel",
        "Pengesanan berstruktur",
      ],
    },
    {
      "label": "Luar talian & storan",
      "items": [
        "IndexedDB",
        "Service worker (melalui vite-plugin-pwa / Workbox)",
        "Manifest aplikasi web",
      ],
    },
    {
      "label": "Backend (pilihan)",
      "items": [
        "Node.js 24 http",
        "PostgreSQL (pg)",
        "Google OIDC dengan PKCE",
        "Sesi bertandatangan HMAC",
        "Token peranti",
      ],
    },
    {
      "label": "Hosting",
      "items": [
        "Pelayan Ubuntu dihoskan sendiri",
        "nginx",
        "systemd",
        "Skrip deploy, sandaran dan pemulihan",
      ],
    },
    {
      "label": "Pengesahan",
      "items": [
        "Vitest",
        "fake-indexeddb",
        "Pencetak simulasi",
        "Chrome headless (protokol DevTools)",
        "GitHub Actions",
      ],
    },
  ],
  "highlights": [
    "Satu imbasan mencetak satu label: Enter melengkapkan imbasan, tiada klik kedua, tiada pratonton dalam mod Fast dan tiada carian nombor siri di mana-mana",
    "Pengesanan model ialah awalan ditambah panjang dengan awalan terpanjang menang; nombor siri yang tidak dikenali dinyatakan begitu dan tiada apa-apa dicetak",
    "Satu sesi Bluetooth untuk keseluruhan syif: label dalam baris gilir dihantar sebagai satu tugas pencetak berterusan dan setiap satu ditanda selesai apabila pembilang halaman pencetak melepasinya",
    "Tugas yang diterima pencetak tetapi tidak disahkan ditanda Uncertain dan diserahkan kepada manusia; tiada apa-apa dicetak semula secara automatik",
    "Empat templat label yang dihantar dibekukan oleh ujian yang meng-hash JSON dan raster yang dirender; perubahan reka bentuk menggagalkan build",
    "Ujian pengawal gagal jika apa-apa dalam imbas → cetak membuat permintaan rangkaian",
    "Dimulakan dan merender daripada cache dengan rangkaian dicabut, dibuktikan oleh ujian Chrome headless automatik yang memutuskan sambungan dan memuat semula",
    "Google ialah penyedia identiti, RPOMS ialah pihak berkuasa: pengguna bermula sebagai belum diluluskan, pentadbir mengaktifkan mereka, stesen kerja diperuntukkan dengan token peranti ter-hash yang boleh dibatalkan",
    "Pautan RPOMS: halaman RPOMS membuka satu tab enjin yang dinamakan, yang menjawab permintaan label sendiri melalui BroadcastChannel pihak pertama daripada origin RPOMS dalam senarai yang dibenarkan; jawapan yang hilang dilaporkan sebagai tidak diketahui, tidak sekali-kali sebagai telah dicetak",
    "Routing templat berasaskan kategori: permintaan cetakan RPOMS boleh membawa kategori yang telah dipetakan oleh pentadbir kepada templat label; tanpa kategori, atau tiada yang boleh digunakan, label dicetak dengan pilihan templat lalai (ditambah 27 hingga 29 November 2026)",
    "Keluaran dikawal: migrasi ialah langkah berasingan yang diluluskan, deploy menjalankan typecheck, ujian dan build sebelum perkhidmatan dimulakan semula, pemulihan tidak pernah membuang pangkalan data langsung, dan endpoint kesihatan melaporkan commit yang di-deploy",
  ],
  "workflow": [
    "Imbas router",
    "Kesan model daripada nombor siri",
    "Tentukan dan render templat yang dibekukan",
    "Beratur di belakang apa sahaja yang sedang dicetak",
    "Cetak melalui sesi Bluetooth yang terbuka",
  ],
  "sections": [
    {
      "heading": "Gambaran Keseluruhan",
      "body": [
        "Di barisan baik pulih yang dijalankan oleh RPOMS, setiap router yang diproses mendapat pelekat dengan nama model dan nombor sirinya sebagai kod bar, dan setiap kotak yang dibungkus mendapat satu dengan nombornya sebagai kod QR. Pencetaknya ialah NIIMBOT B1 Pro, pencetak terma Bluetooth kecil untuk label 50 kali 30 mm. Print Engine ialah stesen kerja yang menghasilkan label tersebut: Progressive Web App yang berjalan dalam Chrome atau Edge, berkomunikasi dengan pencetak melalui Web Bluetooth, dan terus berfungsi apabila internet tidak.",
        "Ia dibina secara berdiri sendiri dahulu, dengan sempadan yang jelas untuk RPOMS, supaya protokol pencetak, rendering label dan baris gilir boleh diuji dan disahkan tanpa menyentuh sistem yang digunakan setiap hari. RPOMS telah menghantar label router merentasi sempadan itu sejak 19 Oktober 2026.",
      ],
      "figures": [
        {
          "alt": "Halaman Router RPOMS Print Engine: medan imbasan yang besar, kad status yang berbunyi NIIMBOT B1 Pro Not connected dengan butang Connect, dan baris gilir cetakan kosong di sebelahnya.",
          "caption": "Seluruh skrin pekerja: medan imbasan, keadaan pencetak, baris gilir. Tiada apa-apa yang teknikal.",
        },
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Laluan vendor ke pencetak ini ialah aplikasi telefonnya sendiri, yang dalam praktiknya disuap oleh hamparan yang menentukan model daripada nombor siri. Itu satu interaksi bagi setiap label, pada telefon, dengan logik model tersimpan dalam formula. Ia tidak sesuai untuk pekerja yang mengimbas satu router demi satu router, dan ia meletakkan ketepatan setiap label pada penyalinan manual.",
        "Keperluannya jelas: imbas nombor siri dengan pengimbas USB, dan label yang betul keluar. Secara berterusan, pada PC biasa, tanpa aplikasi vendor, hamparan atau pelayan antara imbasan dan pencetak.",
      ],
    },
    {
      "heading": "Kekangan yang membentuknya",
      "body": [
        "Web Bluetooth ialah satu-satunya cara untuk mencapai pencetak Bluetooth daripada pelayar tanpa pemasang, dan ia datang dengan had: pelayar Chromium di desktop sahaja, HTTPS atau localhost, dan pemilih peranti natif yang tidak boleh digayakan atau dibuka sendiri oleh halaman. Aplikasi direka mengikut had tersebut dan bukannya melawannya: pemilih itu milik Chrome, dan semua sebelum dan selepasnya milik aplikasi.",
        "Reka bentuk label dikunci sejak awal. Pemilik mempunyai templat yang sepadan dengan label yang sudah digunakan, dan arahan bagi setiap perubahan kemudian ialah output fizikal tidak boleh beralih. Kekangan itu menjadi ujian: JSON dan raster yang dirender bagi setiap templat yang dihantar di-hash berbanding garis asas, dan sebarang perbezaan menggagalkan suite.",
        "Percetakan perlu bebas daripada semua yang lain. Barisan tidak boleh berhenti kerana pelayan tergendala atau internet terputus, jadi laluan kritikal daripada imbasan ke pencetak adalah tempatan secara binaan, dan satu ujian membuktikan ia tidak membuat permintaan rangkaian.",
      ],
    },
    {
      "heading": "Cara ia berfungsi",
      "body": [
        "Perkhidmatan pengimbas yang terikat pada satu medan input melengkapkan imbasan pada Enter, Tab, ruang kosong, pemisah baris yang disisipkan atau jeda singkat selepas aksara berkelajuan mesin, jadi pengimbas dengan tetapan akhiran berbeza semuanya berfungsi dan orang yang menaip tidak pernah dihantar secara automatik. Aliran kerja mengesan model, menentukan templat dan merendernya dalam rantaian promise, jadi imbasan yang dibuat semasa label sedang dicetak diproses mengikut urutan dan bukannya hilang.",
        "Pengesanan ialah jadual peraturan: awalan nombor siri dan panjang tepat menamakan model, dan awalan padanan terpanjang menang. Tiada carian nombor siri dalam pangkalan data, dengan sengaja; barisan mencetak untuk mana-mana router yang sepadan dengan peraturan, dan nombor siri yang tidak dikenali menghasilkan mesej “No matching detection rule.” dan tiada apa-apa lagi.",
        "Baris gilir mengekalkan satu sesi pencetak terbuka. Label yang menunggu semasa pencetak sibuk dihantar sebagai satu tugas pencetak berterusan dengan dua halaman pandang ke hadapan, dan itulah yang menghalang kertas daripada disuap keluar dan ditarik balik antara label. Pemacu meninjau pembilang halaman pencetak dan melaporkannya; baris gilir menanda setiap label selesai apabila pembilang melepasinya. Jika sambungan terputus selepas pencetak menerima tugas, label yang tidak dicapai oleh pembilang ditanda Uncertain dan menunggu seseorang memilih Reprint atau Discard.",
      ],
      "figures": [
        {
          "alt": "Halaman Detection rules: borang untuk menambah peraturan dengan awalan, panjang dan nama model, medan ujian yang menunjukkan nombor siri dipadankan dengan Enterprise Dual-Band Wi-Fi 6 Gateway beserta awalan dan panjangnya, dan jadual peraturan semasa.",
          "caption": "Peraturan pengesanan: awalan ditambah panjang, awalan terpanjang menang. Medan ujian menunjukkan apa yang akan ditentukan oleh imbasan, tanpa mencetak.",
        },
      ],
    },
    {
      "heading": "Editor templat",
      "body": [
        "Pentadbir menyunting templat dalam editor berasaskan kanvas: label memenuhi skrin, bar alat ikon terapung menambah teks, imej, kod bar, kod QR, garisan dan segi empat, manakala lapisan dan sifat berada dalam laci yang kekal tertutup sehingga diperlukan. Bar alat kontekstual di atas elemen yang dipilih hanya memaparkan kawalan elemen itu. Medan dipaparkan sebagai cip yang mudah dibaca, Serial number dan Model, dengan sintaks templat itu sendiri disimpan di bawah Advanced.",
        "Editor hanya mengubah draf pentadbir. Templat yang dihantar tidak boleh berubah tanpa disedari, kerana ujian pembekuan membandingkan raster yang dirender dengan garis asas yang diterima pada setiap larian.",
      ],
      "figures": [
        {
          "alt": "Editor templat dengan label router memenuhi kanvas: logo penyedia telekomunikasi, pembahagi, teks model, kod bar Code 128 dan teks nombor siri. Bar alat terapung berada di atas label dan kawalan zum di bawahnya.",
          "caption": "Editor tanpa apa-apa dipilih: label ialah produknya, alat-alat terapung.",
        },
        {
          "alt": "Editor templat dengan teks model dipilih: bar alat kontekstual dengan kawalan fon, saiz, tebal dan penjajaran, laci lapisan terbuka di kiri, dan laci sifat terbuka di kanan menunjukkan medan Model sebagai cip.",
          "caption": "Memilih teks model: bar alat kontekstual, laci lapisan dan pemeriksa dengan cip medan dan bukannya sintaks templat.",
        },
      ],
    },
    {
      "heading": "Luar talian secara binaan",
      "body": [
        "Lawatan dalam talian pertama memasang service worker yang menyimpan cache keseluruhan build, termasuk fon dan logo yang diperlukan oleh templat. Templat, peraturan pengesanan, tetapan, sejarah cetakan dan perubahan yang belum disegerakkan disimpan dalam IndexedDB stesen kerja. Selepas itu, pekerja membuka aplikasi dan bekerja; dengan rangkaian dicabut, aplikasi dimulakan daripada cache, mengesan, merender dan mencetak daripada data tempatan.",
        "Ujian automatik membuktikannya: Chrome headless memuatkan aplikasi yang telah di-build dalam talian, menunggu worker, memutuskan rangkaian di peringkat protokol, memuat semula, dan menyemak bahawa halaman Router dimulakan, templat dirender daripada cache dan panel diagnostik melaporkan Offline Ready.",
      ],
      "figures": [
        {
          "alt": "Panel System pentadbir yang menunjukkan Offline Ready: YES, dengan baris untuk aset dalam cache, service worker, pangkalan data tempatan, peraturan pengesanan, templat, Bluetooth, penyegerakan tertunda dan penyegerakan terakhir, serta penunjuk Offline di pengepala.",
          "caption": "Semakan kesediaan pentadbir, ditangkap dengan rangkaian diputuskan: semua yang diperlukan oleh laluan cetakan berada secara tempatan.",
        },
      ],
    },
    {
      "heading": "Identiti, peruntukan dan penyegerakan",
      "body": [
        "Untuk sekumpulan stesen, backend pilihan pada pelayan Ubuntu syarikat sendiri menyediakan log masuk Google, kebenaran RPOMS, peruntukan peranti dan penyegerakan. Google ialah penyedia identiti; RPOMS menentukan siapa yang boleh mencetak. Pengguna baharu bermula sebagai belum diluluskan melainkan berada dalam senarai yang dibenarkan, pentadbir mengaktifkan mereka, dan log masuk aktif pertama secara senyap memperuntukkan stesen kerja dengan identiti peranti dan token ter-hash yang boleh dibatalkan. Sesi tempatan kemudian memastikan stesen boleh digunakan secara luar talian selama tiga puluh hari selepas semakan dalam talian terakhirnya.",
        "Penyegerakan bersifat local-first dan berjalan pada pemasanya sendiri, tidak sekali-kali pada laluan cetakan: penulisan tempatan berlaku dahulu, enjin menolak sejarah cetakan dan suntingan, kemudian menarik konfigurasi apabila pelayan mempunyai versi yang lebih baharu. Polisi konflik didokumenkan: templat menggunakan penulis terakhir menang mengikut cap masa dengan suntingan tempatan yang kalah disimpan di sebelah yang menang, peraturan menggunakan pelayan menang dengan sandaran tempatan, tetapan tidak pernah disegerakkan. Tanpa URL backend, aplikasi berjalan secara berdiri sendiri, dan begitulah kerja perkakasan dilakukan.",
        "Penyegerakan diperkukuh selepas build 19 Oktober, pada 27 dan 28 November 2026. Peristiwa yang ditolak pelayan lima kali akan diketepikan: disimpan bersama sebabnya, tidak lagi dihantar, dan tidak lagi menahan peristiwa yang lebih baharu. Kegagalan rangkaian tidak pernah dikira untuk itu. Stesen kerja yang tertinggal dengan data penyegerakan yang tidak akan dapat dihantar kini menawarkan satu tindakan dalam aplikasi yang perlu disahkan, yang membuang data penyegerakan yang belum dihantar dan menyegerakkan semula daripada pelayan, tanpa menyentuh sesi, identiti peranti, sejarah cetakan dan tetapan.",
      ],
      "note": "Backend dibina dan diuji terhadap penyedia identiti palsu dan storan dalam memori, kemudian di-deploy: ia kini berjalan pada pelayan Ubuntu yang dihoskan sendiri di sebalik nginx dan systemd, dengan storan PostgreSQL dan log masuk Google dikonfigurasi, dan endpoint kesihatannya melaporkan kedua-duanya. Ujian storan PostgreSQL juga dijalankan dalam CI terhadap Postgres 16 sebenar. Pusingan lengkap log masuk, pengaktifan dan peruntukan dalam production belum direkodkan.",
    },
    {
      "heading": "Label peranti dan relay cetakan untuk aplikasi lain",
      "body": [
        "Modul kedua datang daripada masalah yang berbeza. Percetakan label telah menjadi isu bagi ITMS, sistem pengurusan inventori syarikat teknologi itu, dan pengurus saya meminta saya menyelesaikannya. Modul ini mencetak kod QR bagi SKU kod bar setiap peranti bersama SKU kumpulan dan logonya. Ia mempunyai papan pemuka sendiri, halaman cetakan pantas dan terus, sejarah tugas, pencetak, templat dan tetapan, dan akses kepada setiap modul diluluskan bagi setiap pengguna oleh super admin dan dikuatkuasakan di pelayan.",
        "Operasi ketiga ditambah pada 27 dan 28 November 2026, untuk super admin sahaja: pereka label berdiri sendiri untuk label 50 kali 30 mm, dengan templat, larian cetakan dan sejarahnya sendiri. Ia tempatan sahaja. Datanya kekal di stesen kerja dan tidak pernah disegerakkan, jadi ia tiada API pelayan.",
        "Aplikasi web lain mencetak melalui halaman relay dan bukannya berkomunikasi terus dengan pencetak. Laman yang memanggil membuka relay dengan data label, relay menyerahkan tugas melalui BroadcastChannel origin yang sama kepada tab Print Engine yang sudah memegang sambungan Bluetooth, dan Web Lock memastikan tepat satu tab terbuka yang menjawab. Relay menunggu keputusan sebenar pencetak dan melaporkannya semula, dan ia terus menolak apabila tiada pencetak bersambung atau baris gilir dijeda, dan bukannya melaporkan tugas dalam baris gilir sebagai telah dicetak.",
        "Saya juga membina sisi lain integrasi itu dalam ITMS, aplikasi Next.js dan Supabase yang dibangunkan oleh pembangun lain di syarikat, yang saya sokong dan selenggara: perkhidmatan cetakan kecil yang mengesahkan SKU dan membuka relay, serta butang cetak pada borang peranti baharu, butiran peranti dan laci peranti. Print Engine itu sendiri, termasuk modul ini, ialah pembangunan bebas saya sendiri.",
      ],
      "note": "Perubahan ITMS telah digabungkan ke dalam ITMS dan di-deploy pada 4 Oktober 2026.",
    },
    {
      "heading": "Perkara yang tidak kena, dan pengajarannya",
      "body": [
        "Pencetak menyuap kertas keluar dan menariknya balik antara label. Puncanya ialah satu tugas pencetak bagi setiap label; pembetulannya ialah tugas berbilang halaman dengan pandang ke hadapan, dan percetakan berterusan menjadi lalai. Menyesuaikan dengan model sesi peranti itu sendiri lebih penting daripada sebarang pelarasan masa.",
        "Satu pengimbas tidak menghantar Enter, jadi enam nombor siri tiba sebagai satu nilai dan ditolak. Panel ujian pengimbas yang merekodkan peristiwa kekunci mentah menunjukkan apa yang sebenarnya dihantar oleh peranti, dan perkhidmatan imbasan kini menamatkan imbasan pada mana-mana akhiran yang digunakan oleh pengimbas.",
        "Build luar talian tidak menyimpan apa-apa dalam cache, secara senyap. Worker aktif, cache kosong, dan muat semula memaparkan halaman ralat Chrome. Menyambung ke service worker melalui protokol DevTools mendedahkan ralat Workbox tentang entri precache pendua untuk logo, disenaraikan sekali oleh glob dan sekali secara eksplisit. Sahkan apa yang disimpan oleh worker dalam cache, bukan sama ada ia didaftarkan.",
        "Gerbang prestasi menanda regresi pada metrik beberapa milisaat untuk kod yang sama. Larian tunggal sebesar itu hanyalah ketidaktentuan pemasa; gerbang kini membandingkan median tiga larian dan mengabaikan apa-apa di bawah lantai sepuluh milisaat.",
        "Label menjadi perlahan daripada kira-kira empat saat kepada tiga belas atau lebih setiap kali tab stesen kerja berada di latar belakang. Chrome mendikit pemasa dalam tab tersembunyi, dan rentak Bluetooth serta tinjauan status ialah pemasa biasa. Penantian tersebut kini berjalan dalam Web Worker khusus, yang tidak didikit dengan cara yang sama: lima puluh penantian sepuluh milisaat dalam tab tersembunyi turun daripada 49.5 saat kepada 0.84, dan label kembali kepada kira-kira empat saat.",
      ],
    },
    {
      "heading": "Pengujian dan pengesahan",
      "body": [
        "430 ujian aplikasi dan 39 ujian backend berjalan tanpa pencetak: B1 Pro simulasi menggunakan protokol yang didokumenkan, jadi pembingkaian, pengenalpastian, urutan cetakan, kod ralat, pemulihan sambungan terputus, baris gilir, kedua-dua aliran kerja, storan, kesediaan luar talian, pengesahan, penyegerakan dan backend semuanya diuji dalam Node. Ujian pembekuan templat dan pengawal tanpa rangkaian berjalan bersamanya, aliran kerja GitHub Actions gagal jika garis asas pembekuan berubah, dan ujian storan PostgreSQL berjalan terhadap perkhidmatan Postgres 16 dalam CI. Angka aplikasi adalah daripada larian CI 29 November 2026; angka backend adalah daripada 10 November, larian CI terakhir yang menjalankan ujian backend.",
        "Dua skrip Chrome headless menyemak apa yang tidak dapat dilakukan oleh ujian unit: permulaan luar talian, dan tingkah laku editor pada lebar desktop, tablet dan telefon. Alat penanda aras menjalankan saluran pada garis asas sebelum build dan pada tree semasa, dan gagal jika terdapat regresi.",
        "Pada pencetak sebenar, B1 Pro bersambung, mengenal pasti dirinya sebagai model 4097 dengan kepala 576 titik, dan mencetak label router dengan setiap pengakuan dalam satu sesi pada 24 September 2026. Larian berbilang label, pengimbas dan luar talian pada perkakasan ialah langkah pengesahan seterusnya, dan aplikasi itu sendiri merekodkan masa untuknya.",
      ],
      "figures": [
        {
          "alt": "Editor templat dengan senarai templat diruntuhkan menjadi rel ikon sempit di kiri, memberikan kanvas label lebar penuh.",
          "caption": "Salah satu keadaan yang disahkan oleh semakan UI headless: senarai templat diruntuhkan menjadi rel ikon sahaja, dengan kanvas mengambil semula lebarnya.",
        },
      ],
    },
  ],
  "status": [
    {
      "label": "Imbas terus cetak, pengesanan, baris gilir, templat, editor",
      "detail": "Lengkap dan diliputi oleh suite automatik. Disahkan pada pencetak sebenar sekali: sambungan, pengenalpastian dan satu label router dengan setiap pengakuan.",
    },
    {
      "label": "Percetakan berterusan pada pencetak fizikal",
      "detail": "Dilaksanakan dan diuji terhadap pencetak simulasi. Larian 10, 25, 50 dan 100 label serta larian susunan pengimbas pada B1 Pro ialah langkah pengesahan seterusnya; halaman ujian Hardware merekodkan masanya.",
    },
    {
      "label": "Permulaan dan percetakan luar talian",
      "detail": "Permulaan daripada cache dan IndexedDB dibuktikan oleh ujian headless automatik. Larian yang sama dengan pencetak bersambung belum direkodkan.",
    },
    {
      "label": "Log masuk Google, peruntukan dan penyegerakan",
      "detail": "Di-deploy dengan storan PostgreSQL dan log masuk Google dikonfigurasi, dan diuji dalam CI terhadap Postgres 16. Pusingan penuh log masuk, pengaktifan dan peruntukan dalam production belum direkodkan.",
    },
    {
      "label": "Modul label peranti dan relay cetakan",
      "detail": "Di-deploy bersama enjin: label peranti QR, akses per modul yang diluluskan oleh super admin, dan halaman relay yang melaporkan keputusan sebenar pencetak kepada laman yang memanggil.",
    },
    {
      "label": "Integrasi cetakan ITMS",
      "detail": "Cetak daripada borang peranti baharu, butiran peranti dan laci peranti, melalui relay. Digabungkan ke dalam ITMS dan di-deploy pada 4 Oktober 2026 (commit 0f67de6).",
    },
    {
      "label": "Deployment production",
      "detail": "Langsung sejak 29 September 2026 di print.rukon.dev, dan sejak Oktober juga di print.neksdev.tech dengan log masuk pada setiap nama hos, pada pelayan Ubuntu yang dihoskan sendiri: nginx, perkhidmatan systemd dan PostgreSQL. Endpoint kesihatan melaporkan storan PostgreSQL dan log masuk Google.",
    },
    {
      "label": "Keluaran 1.0.1: pautan RPOMS berbilang origin",
      "detail": "Dikeluarkan pada 9 November 2026 dan dihidangkan di print.rukon.dev (bundle aplikasi langsung melaporkan 1.0.1): beberapa origin RPOMS yang dipercayai, halaman Printing RPOMS dijawab daripada tab Print Engine yang dibukanya, dan enjin production yang menolak permintaan daripada halaman tempatan. Kerja akhir November (routing templat berasaskan kategori, pereka label berdiri sendiri dan pengukuhan penyegerakan) berada di master selepas tag 1.0.1.",
    },
    {
      "label": "Papan pemuka, deploy berkawal, migrasi yang diluluskan",
      "detail": "Papan pemuka statistik per akaun dengan bahagian RPOMS; gerbang deploy, migrasi sebagai langkah yang diluluskan secara berasingan, pemulihan yang tidak pernah membuang pangkalan data dan penyemak kemas kini; tolakan penyegerakan yang ditolak dengan 413 dipecahkan dan peristiwa bersaiz besar diketepikan. Dalam build production 19 Oktober.",
    },
    {
      "label": "Integrasi ke dalam RPOMS",
      "detail": "Halaman pautan RPOMS dan entri tab menjawab permintaan label router daripada origin RPOMS dalam senarai yang dibenarkan, langsung sejak 19 Oktober 2026; halaman Printing RPOMS menggunakannya sejak keluarannya pada 20 Oktober.",
    },
  ],
  "limitations": [
    "Web Bluetooth bermakna Chrome atau Edge di desktop atau Android; tiada Firefox dan tiada iPhone.",
    "Setakat 29 November 2026, larian CI di master gagal: langkah audit kebergantungan dan typecheck backend gagal, jadi ujian backend selepas typecheck tidak dijalankan, manakala typecheck, ujian dan build aplikasi lulus.",
    "Label sebenar telah dicetak pada B1 Pro, tetapi belum ada larian 10, 25, 50 atau 100 label, larian pengimbas atau larian luar talian pada perkakasan yang direkodkan.",
    "Token peranti dalam IndexedDB stesen kerja boleh dibaca oleh sesiapa yang mempunyai akses tempatan ke PC itu; mitigasinya ialah log masuk OS dan pembatalan di sisi pelayan.",
    "Repositori ini peribadi. Akses boleh diberikan atas permintaan.",
  ],
  "image": {
    "alt": "Tanda kata RPOMS Print Engine",
  },
  "links": [
    {
      "label": "Profil GitHub (repositori Print Engine adalah peribadi)",
    },
    {
      "label": "Baca artikel",
    },
  ],
};
