// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS: Sistem Pengurusan Operasi Baik Pulih Router",
  "seoDescription": "Platform operasi kemudahan baik pulih router: imbasan penerimaan, pembungkusan berbilang kotak, penjejakan penghantaran QR dan lejar pengeluaran append-only.",
  "fullName": "Sistem Pengurusan Operasi Pengeluaran Router",
  "tagline": "Platform operasi, berbentuk seperti WMS/ERP, yang menggerakkan barisan baik pulih router perusahaan yang sedang beroperasi.",
  "summary": "Platform operasi yang menggantikan hamparan manual di barisan baik pulih router yang sedang beroperasi: laporan pengeluaran harian yang menolak stok semasa disimpan, penjejakan peringkat nombor siri daripada penerimaan ke dalam kotak bernombor dan keluar melalui penghantaran, dokumen penghantaran automatik yang dijana daripada templat Word pejabat, portal pengesahan QR pelanggan, bukti penghantaran elektronik (ePOD), pemantauan Control Center masa nyata, dan portal permintaan stok untuk Ecommerce. Direka, dibina, di-deploy dan diselenggara oleh saya seorang diri sebagai aplikasi Next.js, TypeScript dan PostgreSQL (Supabase): kira-kira 173,000 baris TypeScript, 62 halaman dan 157 pengendali laluan API, serta 3,692 ujian automatik yang lulus dalam CI.",
  "hrOverview": {
    "valueProposition": "Platform operasi full-stack untuk kemudahan baik pulih router perusahaan: imbasan penerimaan, pembersihan berpandukan audio masa nyata, pembungkusan berbilang kotak, penjejakan penghantaran QR dengan ePOD mudah alih, dan lejar pengeluaran append-only.",
    "role": "Ketua Sistem IT & Operasi",
    "roleScope": "Seni Bina Sistem IT, Kejuruteraan Full-Stack, Operasi Barisan Pengeluaran & Deployment",
    "context": "Program Kitaran Peranti Perusahaan (Cyberjaya, Malaysia)",
    "highlights": [
      "Menggantikan hamparan manual dengan satu platform operasi bersepadu yang meliputi penerimaan stok, penerimaan teknikal, pembungkusan kotak, penghantaran, penjejakan pelanggan dan laporan harian",
      "Keluaran production 4 November 2026: Delivery Tracking & Electronic Proof of Delivery (ePOD) dengan portal QR pelanggan, tangkapan tandatangan digital mudah alih, dan storan bukti blob peribadi",
      "Keluaran akhir November: akaun kakitangan dan pelanggan bernama dengan kod sekali guna melalui e-mel, pratetap akses Supervisor, papan pemuka yang dikemas kini secara langsung melalui Server-Sent Events, dan Dashboard yang boleh dimuat turun sebagai Daily Report PDF atau PNG",
      "Control Center dalam production sejak 6 November 2026, dengan lejar pengeluaran append-only yang ditulis oleh CTE terlipat di dalam pernyataan pergerakan router: tiada perjalanan pergi balik tambahan, dan tiada entri pendua semasa cubaan semula",
      "Kebolehjejakan peringkat nombor siri daripada imbasan kod bar penerimaan ke kotak bernombor, penghantaran, dan dokumentasi Delivery Order automatik yang dijana daripada templat Word pejabat",
      "Menyepadukan isyarat maklum balas audio masa nyata merentas enam modul imbasan gudang, meningkatkan daya pemprosesan imbasan dan menghapuskan keperluan mendongak menyemak skrin",
      "Registry diuji beban pada 250,000 router di staging (halaman pertama berindeks di bawah 1 ms); dump sandaran penuh dan pemulihan dibuktikan pada salinan production",
      "Seni bina kerja semula perkakasan berbilang kitaran yang menjejak router melalui pembaikan kedua tanpa kehilangan identiti penerimaan asal",
      "3,692 ujian automatik lulus merentas 287 fail ujian dalam CI (15 Disember 2026), termasuk SQL sebenar terhadap PostgreSQL dalam proses (PGlite)",
    ],
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS v4",
      "Zod",
      "Vitest",
      "PGlite",
    ],
  },
  "role": "Ketua Sistem IT & Operasi",
  "roleScope": "Seni Bina Sistem IT, Kejuruteraan Full-Stack, Operasi Barisan Pengeluaran & Deployment",
  "period": "Julai 2026 – kini",
  "affiliation": "Program Sistem Perusahaan & Baik Pulih",
  "ecosystem": {
    "label": "Ekosistem RPOMS",
    "systems": [
      {
        "relation": "Sistem berkaitan, program yang sama",
        "summary": "Pemeriksa permukaan router: gerbang kualiti foto, model visi yang hanya memerhati, dan enjin peraturan deterministik yang membuat keputusan. Repositori dan pangkalan data sendiri; tidak pernah bersambung dengan RPOMS. Telah di-deploy, tetapi belum ada model yang aktif dalam production.",
      },
      {
        "relation": "Subsistem, dipautkan dari halaman Printing",
        "summary": "Cetakan imbas-ke-label ke pencetak terma NIIMBOT B1 Pro terus dari pelayar melalui Web Bluetooth. Di-deploy secara berdiri sendiri; halaman Printing RPOMS menghantar setiap imbasan yang disimpan ke tab enjin yang sedang berjalan sebagai permintaan label.",
      },
      {
        "relation": "Sistem berkaitan, program yang sama",
        "summary": "Aplikasi operasi lantai untuk kemudahan uji semula dan pembersihan router: pengagihan oleh penyelia, mata produktiviti pembersih mengikut tahap kesukaran, dan penjejakan sasaran harian. Pangkalan data sendiri; tidak pernah bersambung dengan RPOMS.",
      },
    ],
  },
  "tech": [
    "Next.js 15 (App Router)",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL / Supabase",
    "Zod",
    "Vitest + PGlite",
    "Recharts",
    "ExcelJS / JSZip / jsPDF",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Next.js 15 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Base UI / shadcn",
      ],
    },
    {
      "label": "Data & persistensi",
      "items": [
        "PostgreSQL (Supabase)",
        "postgres.js",
        "MySQL (storan laporan)",
        "Storan fail JSON tempatan",
        "Zod",
      ],
    },
    {
      "label": "Antara muka & pelaporan",
      "items": [
        "Recharts",
        "next-themes",
        "i18n bertaip (en / ar, RTL)",
        "sonner",
      ],
    },
    {
      "label": "Dokumen & import/eksport",
      "items": [
        "JSZip (pengisian templat DOCX)",
        "ExcelJS",
        "jsPDF",
        "Papa Parse",
        "qrcode",
      ],
    },
    {
      "label": "Kualiti & platform",
      "items": [
        "Vitest",
        "PGlite",
        "ESLint",
        "GitHub Actions",
        "Vercel",
        "Node.js",
      ],
    },
  ],
  "highlights": [
    "Meliputi rantaian operasi dari hujung ke hujung: penerimaan stok, penerimaan teknikal, pembersihan dengan isyarat audio, pembungkusan, penjejakan penghantaran dengan ePOD, dan laporan harian",
    "Kebolehjejakan peringkat nombor siri daripada penerimaan melalui pembungkusan hingga kotak yang dihantar dan bukti penghantaran yang ditandatangani pelanggan",
    "Control Center Masa Nyata dengan lejar pengeluaran yang tidak boleh diubah, dilipat terus ke dalam pergerakan router melalui CTE RETURNING",
    "Portal pelanggan mudah alih (/cp/do/[id]) dengan kod QR kekal yang dilindungi PIN dan tangkapan tandatangan digital",
    "Penjanaan Delivery Order Word yang membenamkan kod QR pengesahan bait demi bait daripada templat dokumen sebenar pejabat",
    "Stok bahan guna habis ditolak secara deterministik daripada angka pengeluaran yang dimasukkan sekali, tidak pernah disunting secara manual",
    "Registry diuji beban pada 250,000 router; pemulihan sandaran production penuh disahkan",
    "3,692 ujian automatik lulus merentas 287 fail ujian dalam CI (15 Disember 2026), termasuk suite keserentakan PostgreSQL sebenar",
  ],
  "workflow": [
    "Stok direkodkan masuk dan diimbas ke dalam registry",
    "Penghalusan dan pembersihan dengan isyarat audio masa nyata",
    "Dibungkus ke dalam kotak bernombor dengan cetakan label terma",
    "Rekod lejar Control Center melalui CTE terlipat atomik",
    "Penghantaran dengan Delivery Order berkod QR",
    "Pengesahan portal pelanggan & tangkapan tandatangan ePOD mudah alih",
  ],
  "previewFigure": {
    "alt": "Papan pemuka RPOMS: diterima, dipersarakan, dibersihkan dan dibungkus hari ini dengan perubahan berbanding semalam, kemajuan kelompok pada 92 peratus, dan output setiap pekerja berbanding sasaran per orang.",
    "caption": "Papan pemuka, berjalan secara tempatan pada data demo sintetik. Setiap nama dan angka adalah rekaan.",
  },
  "sections": [
    {
      "heading": "Gambaran Keseluruhan",
      "body": [
        "RPOMS ialah platform operasi untuk program baik pulih router yang dijalankan oleh sebuah syarikat teknologi Malaysia yang mantap bersama Syarikat Kitar Semula E-Sisa No. 1 Malaysia dan sebuah penyedia telekomunikasi terkemuka Malaysia. Ia merekodkan pengeluaran setiap hari, menjejak setiap router mengikut nombor siri daripada penerimaan ke dalam kotak bernombor dan keluar melalui penghantaran, menyimpan stok router, pengecas, kabel dan kotak, dan menghasilkan dokumen penghantaran yang sudah digunakan oleh pejabat. Portal untuk pelanggan membolehkan bukti penghantaran elektronik dengan tandatangan digital, manakala build kedua yang dikunci daripada kod yang sama memberikan pasukan Ecommerce portal untuk meminta stok.",
        "Perbandingan dengan sistem gudang atau perancangan sumber adalah tentang bentuk, bukan skala. Ia bukan suite ERP komersial dan tidak cuba menjadi satu: tiada modul kewangan, perolehan atau HR. Apa yang dikongsinya dengan kategori itu ialah strukturnya, iaitu satu model data operasi yang dibaca oleh inventori, pengeluaran, penghantaran, tenaga kerja, Control Center dan pelaporan, jadi angka pada papan pemuka boleh dijejak kembali kepada peristiwa yang menghasilkannya.",
        "Ia satu aplikasi Next.js 15: kira-kira 173,000 baris TypeScript, 62 halaman dan 157 pengendali laluan API, serta 3,692 ujian automatik (angka setakat 15 Disember 2026). Setiap tangkapan skrin di halaman ini diambil daripada aplikasi itu yang berjalan secara tempatan pada data sintetik.",
      ],
      "figures": [
        {
          "alt": "Papan pemuka RPOMS menunjukkan kiraan diterima, dipersarakan, dibersihkan dan dibungkus hari ini dengan perubahan berbanding semalam, nota hari ini, kemajuan kelompok 2,206 daripada 2,400, dan penugasan tenaga kerja mengikut jabatan berbanding sasaran per orang.",
          "caption": "Papan pemuka baca sahaja. Empat angka hari ini berbanding semalam, kemajuan kelompok, dan output setiap orang berbanding sasaran per orang mereka.",
        },
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Barisan pengeluaran fizikal (penerimaan stok, penerimaan teknikal, pembersihan, pembungkusan, penghantaran) diselaraskan melalui hamparan yang dikongsi dalam pasukan. Ini menyukarkan untuk mengetahui, pada bila-bila masa, apa yang sebenarnya berlaku di lantai: berapa stok yang tinggal, siapa melakukan apa, kotak mana yang dimasuki sesuatu nombor siri, sama ada penghantaran sepadan dengan apa yang diimbas, atau sama ada laporan masih terkini.",
        "Hamparan tidak mengesahkan data. Ia tiada satu sumber kebenaran apabila seseorang menyimpan salinan peribadi untuk berjaga-jaga, dan tiada jejak audit apabila sesuatu angka kelihatan salah. Hamparan itu masih kelihatan dalam kod: peraturan pengesanan model diisi awal daripada formula Excel pasukan, dan baris registry diterangkan sebagai padanan web bagi baris dalam senarai ACCEPTED Excel.",
      ],
    },
    {
      "heading": "Konteks",
      "body": [
        "Program ini membaik pulih router terpakai secara berkelompok, setiap satu dengan sasaran. Itu masalah yang berbeza daripada pembuatan: unit tiba dalam keadaan yang tidak diketahui dan kuantiti yang tidak dapat diramal, dan setiap satu membawa nombor siri yang tidak dipilih oleh sistem.",
        "Operasi berjalan di lantai fizikal di Malaysia, dengan pasukan kecil, set bahan guna habis yang dikongsi, dua tapak gudang, dan dokumen penghantaran yang sudah dijangka oleh pelanggan dalam format tertentu. Kekangan tersebut membentuk perisian lebih daripada mana-mana spesifikasi.",
      ],
    },
    {
      "heading": "Pendekatan",
      "body": [
        "Peraturan pertama ialah perisian harus gagal ke arah yang selamat. Kata laluan yang tiada menyahdayakan log masuk itu dan bukannya beralih kepada nilai yang diketahui. Rahsia sesi yang tiada menghentikan aplikasi dalam production. Bendera deployment yang tiada membiarkan production dalam keadaan kunci tulis dan bukannya langsung secara senyap. Deployment pratonton yang dihalakan ke pangkalan data production enggan mula melayan.",
        "Peraturan kedua ialah setiap angka harus boleh dijejak. Stok diterbitkan daripada sejarah penuh pelarasan dan penggunaan dan bukannya disimpan sebagai jumlah berjalan, jadi angka yang kelihatan salah boleh dijejak kembali ke hari yang menghasilkannya.",
        "Peraturan ketiga ialah peraturan perniagaan berada di satu tempat. Aritmetik yang menentukan berapa banyak kotak pembungkusan digunakan oleh output sehari berada dalam satu modul yang dipanggil oleh borang laporan, inventori dan perancang Ecommerce, jadi ketiga-tiganya tidak boleh berbeza pendapat tentang hari yang sama.",
      ],
    },
    {
      "heading": "Peranan Saya",
      "body": [
        "Saya satu-satunya pembangun RPOMS. Daripada 779 commit pada cabang production (27 November 2026), setiap satu kecuali fail hak cipta yang dimuat naik ialah milik saya: model data, setiap modul, pengesahan dan kawalan akses, lapisan storan, ujian dan CI, pemulihan dua audit kod, runbook deployment dan staging, dan keluaran production.",
        "Saya bekerja sebagai Ketua Sistem IT & Operasi di sekitar RPOMS, jadi saya juga bekerja secara langsung dengan bahagian yang disokongnya: barisan pengeluaran, stok yang digunakannya, dan orang yang menjalankannya setiap hari. RPOMS memodelkan proses fizikal dengan cukup dekat untuk menjalankannya, dan itu hanya berjaya jika orang yang membinanya memahami proses itu, bukan sekadar skema di sebaliknya.",
      ],
    },
    {
      "heading": "Cara kerja mengalir",
      "body": [
        "Dua perkara dijejak secara selari. Daily Production Report merekodkan berapa banyak router yang diterima, dibersihkan dan dibungkus oleh setiap orang pada hari itu, dan stok ditolak daripada angka tersebut. Secara berasingan, skrin Registry, Pack dan Delivery mengikuti router individu mengikut nombor siri ke dalam kotak dan ke penghantaran.",
        "Pembersihan hanya direkodkan sebagai kiraan harian bagi setiap orang. Tiada keadaan pembersihan per nombor siri, dan sistem tidak berpura-pura ada. Di samping barisan utama, pasukan Ecommerce meminta stok, admin meluluskannya, menyediakan router yang tepat, dan memindahkannya, dan hanya pemindahan itu yang menolak apa-apa.",
      ],
      "figures": [
        {
          "alt": "Rajah aliran kerja. Laluan per nombor siri: router tiba, imbasan penerimaan, bungkus ke dalam kotak, gudang, penghantaran, dokumen. Di bawahnya Daily Production Report yang menyuap papan pemuka dan laporan tenaga kerja, dan aliran sampingan Ecommerce: permintaan, keputusan, sediakan router, pemindahan, batal atau sunting.",
          "caption": "Aliran kerja operasi seperti yang dilaksanakan. Hanya peringkat yang wujud dalam kod dilukis.",
        },
      ],
    },
    {
      "heading": "Daily Production Report",
      "body": [
        "Angka hari itu dimasukkan sekali. Menyimpan mengemas kini papan pemuka dan menolak stok dalam langkah yang sama: router mengikut diterima ditambah dipersarakan, pengecas dan kabel mengikut pembungkusan. Kelompok dan sasaran dibawa daripada laporan sebelumnya, dan Completed ialah kelompok setakat ini ditambah pembungkusan hari ini, jadi kemajuan berterusan dan bukannya bermula semula setiap hari.",
        "Bagi admin biasa, pelayan tidak mempercayai jumlah yang dihantar kepadanya. Ia mengira semula Accepted, Cleaned, Packaged dan Completed daripada baris tenaga kerja, membekukan kelompok dan sasaran, dan hanya membenarkan output sedia ada bertambah. Dua admin yang menyimpan hari yang sama tidak lagi menulis ganti satu sama lain: setiap simpanan membawa revisi baris, dan simpanan yang lapuk ditolak dengan mesej untuk memuat semula.",
      ],
      "figures": [
        {
          "alt": "Borang Daily Production Report: tarikh, nombor kelompok BATCH-07, sasaran 2,400, dan Completed ditanda Auto pada 2,206 dengan nota 2,012 sebelum ini dalam kelompok ini ditambah 194 dibungkus hari ini.",
          "caption": "Borang laporan. Completed dikira daripada kelompok setakat ini ditambah pembungkusan hari ini.",
        },
        {
          "alt": "Baris tenaga kerja pada laporan harian: tugas, orang, output, butang tambah untuk menambah output, sasaran pilihan dan nota, untuk kakitangan penerimaan, pembersihan dan pembungkusan.",
          "caption": "Baris tenaga kerja. Jumlah hari itu dijumlahkan daripada baris ini; admin biasa boleh menambah output tetapi tidak menulis semulanya.",
        },
      ],
    },
    {
      "heading": "Registry Nombor Siri dan Pembungkusan",
      "body": [
        "Setiap router direkodkan mengikut nombor siri, model, siapa yang menerimanya dan bila. Model dikesan daripada peraturan yang disimpan sebagai data (awalan dan panjang pilihan, awalan terpanjang dahulu), jadi model baharu memerlukan peraturan dan bukannya keluaran baharu. Nombor siri yang tidak dikenali oleh mana-mana peraturan disimpan, ditanda dan dipaparkan di bahagian atas senarai.",
        "Pembungkusan mengimbas nombor siri ke dalam kotak bernombor. Nombor siri yang tidak diketahui, tidak diterima atau sudah berada dalam kotak lain ditanda, dan kotak tidak akan ditutup dengannya melainkan penutupan dipaksa dengan sengaja. Kotak yang ditutup sebelum mencapai kapasitinya dinyatakan sedemikian dalam senarai, dan setiap kotak mencetak label dengan kod QR nombornya.",
      ],
      "figures": [
        {
          "alt": "Senarai Router Registry bagi router yang diterima dengan lajur nombor siri, model, orang, tarikh dan kotak. Dua baris dengan nombor siri yang tidak dikenali diserlahkan dan ditanda Invalid, dengan lencana berbunyi 2 need attention.",
          "caption": "Registry Nombor Siri. Dua nombor siri yang tidak dikenali oleh mana-mana peraturan ditanda dan bukannya dibuang.",
        },
        {
          "alt": "Membungkus kotak: tiga router yang diimbas ditanda sebagai Enterprise Dual-Band Wi-Fi 6 Gateway dan dua ditanda Not accepted, dengan amaran untuk membuang baris yang ditanda atau menanda Close with issues.",
          "caption": "Pembungkusan. Dua daripada lima imbasan ditanda, dan kotak tidak akan ditutup sehingga ia diuruskan.",
        },
        {
          "alt": "Senarai kotak yang dibungkus: nombor kotak dengan model, tarikh dibungkus, unit, Central Circularity Warehouse dan butang cetak. Kotak teratas menunjukkan 7/10 tidak lengkap.",
          "caption": "Kotak yang dibungkus. Kotak yang ditutup tidak penuh melaporkan dirinya; setiap satu membawa gudangnya dan label yang boleh dicetak.",
        },
      ],
    },
    {
      "heading": "Penghantaran dan dokumen",
      "body": [
        "Penghantaran dibina dengan mengimbas nombor kotak. Nombor siri di dalamnya datang daripada registry dan tidak pernah ditaip. Penghantaran tidak boleh disimpan sehingga muatan yang diimbas sepadan dengan kuantiti yang dimintanya; pelayan menguatkuasakan peraturan yang sama, dan hanya Super Admin boleh menerima muatan yang kurang. Menyimpan menulis penghantaran, kotaknya dan keadaan dihantar setiap router dalam satu transaksi.",
        "Delivery Order dijana daripada dokumen Word pejabat sendiri dengan butiran diisi, bukan dilukis semula. Word memecahkan satu baris teks merentas beberapa run, jadi pemegang tempat boleh terpecah di satu tempat dan utuh di tempat lain; penjana melakukan dua laluan tepat atas sebab itu. Penjejak dieksport ke Excel dalam susun atur lajur yang dijangka oleh helaian pelanggan.",
      ],
      "figures": [
        {
          "alt": "Membina penghantaran kepada pelanggan demo: blok pelanggan dan alamat penghantaran diisi daripada butiran yang disimpan, dua kotak yang diimbas berisi 10 router Enterprise Dual-Band Wi-Fi 6 Gateway, status 20 daripada 250 router, kurang 230, dan butang Save delivery dinyahdayakan.",
          "caption": "Membina penghantaran. Save kekal dinyahdayakan sehingga muatan sepadan dengan kuantiti; di sini ia kurang 230.",
        },
        {
          "alt": "Sejarah penghantaran dengan empat penghantaran demo; yang tertua dikembangkan untuk menunjukkan kotaknya dan nombor siri di dalam setiap satu, dengan butang muat turun DO dan Tracker.",
          "caption": "Sejarah penghantaran. Setiap penghantaran dibuka kepada kotak dan nombor sirinya, dengan Delivery Order dan penjejak hanya satu klik.",
        },
      ],
    },
    {
      "heading": "Inventori dan tenaga kerja",
      "body": [
        "Stok tidak pernah disimpan sebagai baki. Baki sentiasa ialah apa yang direkodkan masuk tolak apa yang digunakan, dikira semasa dibaca, bagi setiap item dan setiap model, jadi menyunting atau memadam laporan tidak boleh meninggalkan angka lapuk. Setiap pergerakan, termasuk yang ditulis oleh pemindahan Ecommerce, muncul dalam satu lejar.",
        "Output tenaga kerja diukur berbanding sasaran per orang yang boleh ditetapkan mengikut jabatan, mengikut hari, atau untuk seorang pada satu hari. Nama dipadankan tanpa mengira huruf besar kecil, dan ejaan yang dipaparkan ialah ejaan yang paling kerap digunakan untuk merekodkan pekerja itu.",
      ],
      "figures": [
        {
          "alt": "Halaman Inventory: kad untuk router, pengecas, kabel LAN, kotak kecil dan kotak pembungkusan besar, setiap satu dengan baki, ditambah dan digunakan, di atas borang pelarasan manual dan sejarah pelarasan termasuk dua baris yang ditulis oleh pemindahan Ecommerce.",
          "caption": "Inventori. Baki ialah ditambah tolak digunakan; lejar termasuk baris yang ditulis oleh pemindahan Ecommerce.",
        },
        {
          "alt": "Halaman Workforce: kad jabatan dengan output berbanding sasaran, kad pencapai terbaik, kedudukan pekerja mengikut jumlah output, dan aktiviti laporan terkini.",
          "caption": "Tenaga kerja. Penugasan berbanding sasaran per orang, dan kedudukan yang dibina daripada setiap laporan yang disimpan.",
        },
      ],
    },
    {
      "heading": "Konfigurasi model router",
      "body": [
        "Model router dahulunya diterangkan di beberapa tempat: varian stok dalam inventori, peraturan pengesanan dalam registry, kod permintaan dalam Ecommerce. Ia boleh menyimpang antara satu sama lain, dan ejaan kedua bagi model yang sama secara senyap menjadi model kedua. Model kini ialah satu rekod yang dibaca oleh ketiga-tiga modul. Nama baharu dipadankan dengan model sedia ada terlebih dahulu, jadi ejaan varian dipautkan kepada model yang sudah wujud dan bukannya menduakannya, dan peraturan pengesanan menunjuk kepada model melalui ID dan bukannya nama.",
        "Kesihatan konfigurasi dikira pada setiap permintaan dan tidak pernah disimpan: model tanpa awalan atau panjang nombor siri, peraturan yatim atau bercanggah, atau kod permintaan yang tiada, tidak sah atau belum disahkan ditanda pada tab Super Admin, pada jalur dalam setiap modul yang terjejas dan dalam senarai Needs attention dengan pembetulan di sebelahnya. Kod permintaan hanya dicetak selepas Super Admin mengesahkannya, model yang masih mempunyai peraturan tidak boleh dipadam daripada bawahnya, dan setiap penulisan konfigurasi adalah untuk Super Admin sahaja. Perubahan skema bersifat tambahan, dan satu ujian membina pangkalan data berbentuk production untuk membuktikan migrasi tidak mengubah sebarang nilai sedia ada.",
      ],
    },
    {
      "heading": "Permintaan stok Ecommerce",
      "body": [
        "Pasukan Ecommerce meminta router atau kotak bermeterai melalui portal yang hanya menunjukkan permintaan mereka sendiri dan tiada yang lain: tiada paras stok, tiada skrin admin. Setiap permintaan mendapat nombor berbentuk ECR/YYMM/R/CODE/NN daripada pembilang bulanan, dan cubaan semula rangkaian mengembalikan permintaan yang dicipta oleh percubaan pertama dan bukannya mencipta yang kedua.",
        "Admin meluluskan atau menolaknya, menyediakan router yang tepat mengikut nombor siri atau mengikut kotak (setiap satu disemak terhadap registry), dan memindahkannya daripada stok longgar atau stor. Klien tidak pernah menghantar kuantiti pengecas atau kotak; pelayan menerbitkannya. Pelan potongan yang sama memacu kedua-dua pratonton dan commit, dan pembatalan menterbalikkan pemindahan.",
      ],
      "figures": [
        {
          "alt": "Portal Ecommerce: pengepala Router Stock Request dengan jalur tiga langkah permintaan, semakan, pemindahan, kad ringkasan, borang permintaan baharu, dan jadual sejarah permintaan dengan permintaan demo yang belum diproses, diluluskan, ditolak dan dipindahkan.",
          "caption": "Portal Ecommerce, build berasingan daripada kod yang sama yang dihadkan kepada tugas ini sahaja.",
        },
        {
          "alt": "Paparan admin bagi permintaan yang dipindahkan: 20 router diminta, diluluskan dan dipindahkan dengan 0 tertunggak, 20 pengecas dan 20 kotak kecil diterbitkan, dan garis masa pemprosesan dimohon, diluluskan dan dipindahkan.",
          "caption": "Permintaan yang dipindahkan: router, pengecas dan kotak yang diterbitkan pelayan daripadanya, dan siapa melakukan apa, bila.",
        },
      ],
    },
    {
      "heading": "Papan pemuka dan pelaporan",
      "body": [
        "Papan pemuka menjawab bagaimana hari ini berjalan: empat angka berbanding semalam, kemajuan kelompok, tenaga kerja hari ini berbanding sasaran, trend, dan perbandingan dengan semalam, purata tujuh hari, minggu lepas, bulan ini atau julat tersuai, kerana perbandingan menyokong keputusan manakala kiraan mentah tidak. Ia menyegarkan dirinya sendiri, dan bertukar ke bahasa Arab dengan keseluruhan susun atur dicerminkan dari kanan ke kiri.",
        "Sejarah laporan boleh dicari mengikut tarikh dan kelompok dan dieksport ke PDF.",
      ],
      "figures": [
        {
          "alt": "Carta trend pengeluaran selama tujuh hari untuk diterima, dipersarakan, dibersihkan dan dibungkus, di atas jadual perbandingan hari ini berbanding semalam dengan perbezaannya.",
          "caption": "Trend dan perbandingan, dipotong daripada papan pemuka.",
        },
        {
          "alt": "Papan pemuka dalam bahasa Arab dengan susun atur dicerminkan dari kanan ke kiri: kad KPI, penugasan tenaga kerja, nota hari ini dan kemajuan kelompok.",
          "caption": "Papan pemuka yang sama dalam bahasa Arab. Susun atur dicerminkan; nama dan angka kekal seperti dimasukkan.",
        },
      ],
    },
    {
      "heading": "Seni Bina",
      "body": [
        "Satu aplikasi Next.js tanpa perkhidmatan backend berasingan. Halaman ialah server component yang membaca storan secara terus; penulisan melalui pengendali laluan yang menyemak peranan dan mengesahkan setiap badan permintaan dengan Zod. Satu middleware berada di hadapan setiap permintaan: ia menolak pratonton atau komputer riba yang dihalakan ke pangkalan data production, menerapkan kunci tulis production, menghadkan skop build Ecommerce, dan menetapkan pengepala keselamatan. Pengesahan sengaja diputuskan dalam setiap halaman dan laluan, bukan di situ.",
        "Satu antara muka storan, tiga backend, dipilih berdasarkan pemboleh ubah persekitaran yang wujud: PostgreSQL di Supabase dalam production, MySQL untuk laluan cPanel terdahulu (storan laporan sahaja), dan fail JSON atomik untuk kerja tempatan. Jadual Postgres dicipta atas permintaan di sebalik cap skema per storan, dan hanya satu instans yang bermula sejuk memenangi pembinaan, yang penting apabila beberapa deployment berkongsi pangkalan data. Setiap bacaan berjalan dengan tarikh akhir, dan di mana sandaran akan menjadi tidak jujur, pemanggil menerima nilai 'tidak dapat dibaca' yang tersendiri dan bukannya hasil kosong.",
      ],
      "figures": [
        {
          "alt": "Rajah seni bina: empat peranan, kemudian titik sekatan middleware, kemudian halaman dan 41 pengendali laluan API, kemudian modul logik domain, kemudian satu antara muka storan di atas PostgreSQL, MySQL dan storan fail tempatan, dengan Vercel, CI dan pangkalan data staging yang dirancang di bahagian bawah.",
          "caption": "Seni bina sistem. Hijau ada dalam kod hari ini; ambar bergaris putus dirancang; biru bertitik adalah luaran.",
        },
        {
          "alt": "Rajah aliran data: simpanan laporan harian, lejar inventori dan pemindahan Ecommerce menyuap peraturan penggunaan, yang menghasilkan baki stok yang dibaca oleh papan pemuka dan inventori; di bawahnya, rantaian nombor siri daripada registry ke kotak ke penghantaran ke delivery order.",
          "caption": "Bagaimana hari yang disimpan menjadi stok, dan bagaimana imbasan menjadi penghantaran.",
        },
      ],
    },
    {
      "heading": "Keputusan Teknikal",
      "body": [
        "Empat peranan (viewer, Ecommerce, admin, super admin), setiap satu dengan kelayakannya sendiri. Peranan yang kata laluannya tidak dikonfigurasi dimatikan sepenuhnya. Sesi ialah kuki bertandatangan HMAC-SHA256 yang membawa peranan, masa ia dikeluarkan dan ID sesi, dibandingkan dengan fungsi selamat masa, httpOnly, sameSite dan secure dalam production. Sesi viewer luput selepas dua puluh empat jam; sesi kakitangan bertahan tujuh hari. Percubaan log masuk didikit bagi setiap alamat.",
        "Kotak pembungkusan besar tidak dikira dengan fungsi siling. Satu kotak bagi setiap sepuluh unit yang dibungkus, ditambah satu lagi apabila bakinya mencapai tujuh, kerana kotak yang hampir penuh sudah pun dibuka dan dihantar, manakala baki yang lebih kecil akan disiapkan oleh kerja hari berikutnya dan jika tidak akan dikira dua kali.",
        "Hari perniagaan ditentukan dalam Asia/Kuala_Lumpur dan bukannya daripada jam pelayan. Pelayan yang di-deploy menggunakan UTC, yang tidak akan menukar hari sehingga pukul lapan pagi waktu tempatan, cukup lama untuk pembungkusan awal pagi direkodkan di bawah hari sebelumnya.",
        "Terjemahan ditaip berdasarkan bahasa Inggeris sebagai sumber, jadi rentetan yang ditambah dalam bahasa Inggeris menggagalkan build sehingga setiap kamus lain menyediakannya.",
      ],
    },
    {
      "heading": "Cabaran kejuruteraan",
      "body": [
        "Kebanyakannya datang daripada dua audit baca sahaja terhadap kod, yang pertama merekodkan 44 dapatan, enam daripadanya dinilai P0.",
        "Tulis ganti senyap: dua admin yang menyimpan hari yang sama bermakna yang kedua menggantikan yang pertama tanpa jejak. Setiap simpanan kini membawa revisi baris, dan simpanan yang lapuk ditolak dengan 409.",
        "Bendera 'ini datang dari CSV' yang dihantar klien melonggarkan peraturan tambah sahaja. Pelayan kini menghurai semula lembaran kerja yang dilampirkan dan menentukan sendiri bahagian mana yang dibekalkannya, dan menolak lembaran kerja yang bertarikh untuk hari lain.",
        "Setiap deployment pratonton dikonfigurasi dengan pangkalan data production. Pengawal kini membuatkan pratonton menolak pangkalan data production dengan 503, kerja mengalir melalui cabang staging, dan skrip penyegaran sehala menyalin production ke staging dengan nama dianonimkan.",
        "Deployment yang berkongsi satu pangkalan data berlumba membina skema semasa permulaan sejuk, sambil memegang kunci eksklusif. Pembinaan kini dituntut dengan satu pernyataan dan sentinel, dan lajur baharu berada di sebalik kunci penanda masing-masing supaya dua versi kod tidak terus membatalkan kerja satu sama lain.",
        "Stok kotak bermula di pertengahan operasi, dengan beribu-ribu router sudah dibungkus. Mengiranya akan menghasilkan defisit yang tidak dapat dijelaskan oleh sebarang rekod kemasukan yang betul, jadi stok kotak bermula daripada angka pembukaan pada tarikh tetap dan hanya pembungkusan selepas itu dikira.",
        "Satu insiden production, didokumenkan sebagai insiden: selama kira-kira enam minit panel admin memaparkan halaman ralat. Puncanya bukan kod tetapi kumpulan sambungan yang habis, kerana production dan pratonton berkongsi pooler mod sesi Supabase, yang membenarkan lima belas sambungan. Production kini bersambung melalui transaction pooler, yang dilaporkan oleh endpoint kesihatan awamnya, dan kod mengesan pooler mana yang digunakan deployment hanya daripada hos dan port, memberi amaran apabila production berada pada pooler yang salah, dan menggagalkan semakan persekitaran kerananya.",
      ],
    },
    {
      "heading": "Pengujian dan pengesahan",
      "body": [
        "3,692 ujian automatik merentas 287 fail ujian, ditulis dengan Vitest (larian CI 15 Disember 2026; 131 lagi dilangkau di sana). Fail pangkalan data menjalankan SQL sebenar terhadap PGlite, iaitu PostgreSQL yang dikompil ke WebAssembly dan dilayan dalam proses, jadi transaksi, penguncian, keserentakan dan persediaan skema diuji dengan pemacu production tanpa pelayan pangkalan data. CI menjalankan typecheck, lint, ujian, build production dan audit kebergantungan pada setiap push.",
        "Suite ujian berkembang merentas pencapaian keluaran: 958 ujian dalam garis asas 28 September, 1,637 ujian dalam keluaran 20 Oktober, 2,317 ujian dalam keluaran production Delivery Tracking & ePOD 4 November, 2,388 ujian dalam cabang Control Center 6 November, 3,323 ujian lulus dalam CI pada 26 November, 3,666 pada 30 November, dan 3,692 dalam keluaran 15 Disember, yang juga menjadikan pecahan papan pemuka berfungsi pada skrin sentuh dan menghentikan build production daripada memigrasikan pangkalan data: ia kini hanya menyemak skema, secara baca sahaja, dan gagal jika pangkalan data ketinggalan. Ujian keserentakan PostgreSQL 17 sebenar mengesahkan ribut pengimbas yang bersifat adversarial, memastikan tiada penulisan pendua dan integriti rollback yang lengkap di bawah deadlock simulasi.",
      ],
      "note": "Belum ada suite end-to-end pelayar; ujian asap Playwright bagi setiap peranan berada dalam senarai tertunggak.",
    },
    {
      "heading": "Deployment dan persekitaran",
      "body": [
        "Projek di-deploy ke Vercel daripada Git: push ke cabang main men-deploy production, dan setiap cabang lain membina pratonton. Data production disimpan dalam Supabase PostgreSQL. Kerja mengalir melalui cabang ciri dan cabang staging sebelum sampai ke main, dan semakan pemeliharaan data membandingkan bilangan baris setiap jadual sebelum dan selepas keluaran. Keluaran September dikeluarkan sebagai satu cabang yang disahkan: main di-fast-forward kepadanya, mengikut pelan keluaran bertulis yang menyenaraikan langkah skema tambahan yang dijalankan oleh permulaan sejuk pertama, urutan keluaran dan rollback.",
        "Sejak Oktober 2026, staging berjalan pada pangkalan datanya sendiri, dilaporkan pada endpoint kesihatannya, dan aplikasi enggan memulakan pratonton terhadap projek production. Pada November 2026, latihan pemulihan sandaran end-to-end membuktikan pemulihan pangkalan data penuh pada salinan PostgreSQL terasing menggunakan sambungan pg_trgm, mengesahkan tiada kehilangan data.",
      ],
      "figures": [
        {
          "alt": "Rajah persekitaran: cabang ciri ke staging ke main, dengan build Ecommerce daripada cabangnya sendiri; pangkalan data production yang digunakan dan pangkalan data staging yang dirancang; serta pengawal dalam kod: pengawal persekitaran, kunci tulis demo dan gerbang pemeliharaan data.",
          "caption": "Persekitaran dan laluan keluaran seperti yang dilukis pada September 2026; staging mempunyai pangkalan datanya sendiri sejak Oktober.",
        },
      ],
    },
    {
      "heading": "Keputusan semasa",
      "body": [
        "Dalam production, papan pemuka dan Daily Production Report beroperasi secara langsung: angka hari itu dimasukkan secara sebenar, stok ditolak secara sebenar, dan papan pemuka membaca semula apa yang disimpan. Portal Ecommerce berjalan sebagai build tersendiri daripada kod yang sama.",
        "Modul registry, pembungkusan, penghantaran dan dokumen, tenaga kerja dan inventori lengkap, tetapi berada di sebalik kunci tulis peringkat deployment sementara program melalui proses kelulusan: semasa kunci aktif, skrin tersebut memaparkan notis sedang dibangunkan dalam production dan bukannya datanya. Kunci dikuatkuasakan di satu titik sekatan middleware, aktif secara lalai dalam production, dan menamakan modul yang dibenarkan menulis, jadi sesuatu modul menjadi langsung kerana dinamakan, bukan secara tidak sengaja.",
        "Pada 28 September 2026, barisan staging dikeluarkan ke production: pemulihan kedua-dua audit, log audit, pengawal persekitaran, pendikit log masuk, suite ujian dan CI, modul Ecommerce penuh, konfigurasi model berpusat dan diagnostik connection-pooler. Production di-deploy daripada main di Vercel, dan keluaran itulah yang dijalankannya hari ini.",
      ],
      "figures": [
        {
          "alt": "Rajah ekosistem: kakitangan, pasukan Ecommerce dan pihak berkepentingan menggunakan RPOMS, yang menghasilkan Delivery Order, eksport penjejak, PDF laporan dan label kotak; di bawahnya, dua projek berasingan, RPOMS Print Engine dengan integrasi dirancang dan RPOMS AI yang tidak disambungkan.",
          "caption": "RPOMS, apa yang dihasilkannya, dan dua projek berkaitan yang diasingkan daripadanya.",
        },
      ],
    },
    {
      "heading": "Oktober 2026: Refining, Printing dan platform pusat",
      "body": [
        "Keluaran production 12 Oktober menambah pengelompokan penghantaran berbilang kotak dan sejarah inventori berhalaman. Arkib sejarah router 8,332 baris kini berada dalam pangkalan data production sebagai jadualnya sendiri dengan lejar import; import 250,000 router yang menjadi sasaran reka bentuknya telah diukur secara bersemuka pada salinan terasing dan belum dijalankan terhadap production.",
        "Dibina antara 13 dan 20 Oktober dan dikeluarkan pada 20 Oktober: stesen kerja Refining di mana imbasan pertama memulakan sesi pembersih dan setiap imbasan mendaftarkan router sekali, dengan indeks unik separa dan bukannya kunci per imbasan yang menangkap pendua serentak; halaman Printing yang menyimpan imbasan bersebelahan dan menghantar setiap label ke tab Print Engine yang sedang berjalan sebaik sahaja simpanannya sendiri menjawab, di mana jawapan yang hilang dipaparkan sebagai status tidak diketahui dan tidak sekali-kali sebagai tidak disimpan; Today's Refiner Breakdown, drill-down dan Bring from Refining ke dalam Daily Report; halaman Router History dengan satu bar alat dan panel Filters dan bukannya grid penapis; dan Row Level Security pada jadual Refining.",
        "Kerja platform pusat menambah log masuk Google melalui penyedia projek Supabase dengan PKCE di sisi pelayan dan tanpa pustaka klien, portal perkhidmatan, dan geran per perkhidmatan: akaun Printing sahaja tidak melihat tab lain, permintaan akses menamakan keupayaan, dan geran yang dibatalkan berkuat kuasa pada permintaan seterusnya. Pengukuhan registry mengisih halaman pertama pada lajur berindeks, daripada 160 hingga 200 ms turun ke bawah 1 ms pada 250,000 router di salinan terasing, dan aplikasi kini enggan membina atau mengubah skema storan pada pangkalan data production. Pakej serahan 20 Oktober menyenaraikan lima migrasi skema sahaja yang diperlukan production, mengikut urutan, setiap satu dengan blok rollback; 1,637 ujian lulus pada cabang itu.",
      ],
      "note": "Setiap item dalam perenggan kedua dan ketiga telah diuji pada deployment staging, pada pangkalan datanya sendiri, sebelum keluaran; perubahan skema production dijalankan sebagai lima fail migrasi skema sahaja yang diluluskan, sebelum build melayan trafik.",
    },
    {
      "heading": "November 2026: Delivery Tracking, Electronic Proof of Delivery (ePOD) & Keluaran Production",
      "body": [
        "Dikeluarkan ke production pada 4 November 2026 di bawah arahan jelas pemilik: subsistem penjejakan penghantaran penuh dan bukti penghantaran elektronik (ePOD) tanpa sebarang regresi pada delivery order sedia ada. Setiap delivery order kini membawa kod QR kekal yang dilindungi PIN yang dipautkan ke portal penjejakan khusus untuk pelanggan (/cp/do/[id]). Sistem menjana Delivery Order Word yang sepadan dengan templat pejabat bait demi bait dengan pengesahan QR terbenam, menghapuskan percanggahan dokumen manual.",
        "Antara muka mudah alih ePOD membolehkan pelanggan penerima dan pengendali logistik menangkap tandatangan digital terus pada peranti skrin sentuh. Muat naik bukti disahkan melalui magic bytes fail (hanya JPEG, PNG atau WebP di bawah 4 MB) dan di-hash dengan SHA-256 sebelum di-commit ke storan blob peribadi yang terasing. Mesin keadaan lima peringkat (staged, in_transit, out_for_delivery, delivered, dan delivery_discrepancy) mengawal peralihan kitaran hayat pesanan, disokong oleh laporan percanggahan automatik apabila kiraan unit yang dihantar berbeza daripada muatan yang diimbas.",
        "Pengesahan susun atur yang menyeluruh memastikan 32 daripada 32 semakan viewport responsif lulus dengan bersih daripada 320 px hingga 1280 px merentas tema gelap dan cerah, manakala garis asas prestasi production menunjukkan masa respons imbasan ke skrin turun daripada 316 ms kepada 81 ms untuk pembungkusan dan 75 ms kepada 39 ms untuk imbasan registry.",
      ],
    },
    {
      "heading": "Control Center Masa Nyata & Lejar Pengeluaran yang Tidak Boleh Diubah",
      "body": [
        "Dikeluarkan ke production pada 6 November 2026, RPOMS Control Center menyediakan pemantauan operasi masa nyata bersama lejar pengeluaran append-only (rpoms_production_ledger). Untuk menghapuskan risiko kunci pangkalan data dan overhead perjalanan pergi balik di barisan gudang, sejarah lejar direkodkan menggunakan common table expressions (CTE) terlipat di dalam pernyataan pergerakan router itu sendiri melalui RETURNING. Seni bina ini menjamin tiada perjalanan pergi balik lejar berasingan dan tiada entri pendua semasa cubaan semula atau ribut pengimbas serentak.",
        "Integriti data dikuatkuasakan di peringkat enjin PostgreSQL: trigger pangkalan data secara eksplisit menolak pernyataan UPDATE, DELETE dan TRUNCATE pada jadual sejarah Control Center bagi setiap peranan pangkalan data, termasuk aplikasi itu sendiri. Row-level security menarik balik semua keistimewaan awam dan tanpa nama, menghalang pendedahan PostgREST tanpa kebenaran.",
        "Accessory Links memetakan setiap model router kepada pengecas, kabel LAN dan kotaknya, dipilih daripada inventori langsung, dan pelarasan penyelia merekodkan delta sebelum dan selepas dalam lejar yang diaudit tanpa mengubah rekod imbasan sejarah. Sejarah lejar dibaca dengan keyset pagination di atas indeks penciptaannya, jadi kos satu halaman tetap sama walau sepanjang mana sejarah berkembang.",
      ],
    },
    {
      "heading": "Enjin Maklum Balas Audio & Ergonomik Gudang",
      "body": [
        "Operasi gudang berdaya pemprosesan tinggi terjejas apabila juruteknik perlu sentiasa mendongak daripada pengimbas kod bar fizikal ke skrin komputer untuk mengesahkan setiap bacaan. Untuk menyelesaikan kesesakan ergonomik ini, enjin maklum balas audio disepadukan merentas enam modul imbasan operasi teras: Intake, Acceptance, Refining, Packing, Delivery Loading dan Dispatch.",
        "Enjin memainkan isyarat bunyi yang segera dan jelas berbeza: bunyi loceng yang bersih untuk unit yang diterima dan bunyi amaran yang tajam untuk nombor siri yang ditolak, tidak ditugaskan atau pendua. Sintesis bunyi berjalan sepenuhnya di sisi klien tanpa latensi rangkaian, memastikan main balik audio tidak pernah tersekat-sekat atau menyekat thread UI semasa larian imbasan kod bar yang pantas.",
      ],
    },
    {
      "heading": "Kitaran Hayat Perkakasan & Seni Bina Kerja Semula Berbilang Kitaran",
      "body": [
        "Kemudahan baik pulih kerap menemui router yang gagal ujian fungsi kedua atau memerlukan kerja semula komponen (seperti pematerian semula port atau pertukaran bekas kosmetik) selepas penerimaan awal. Seni bina Rework RPOMS memodelkan realiti kitaran ini tanpa merosakkan jejak audit sejarah.",
        "Router yang dihalakan ke kerja semula mengekalkan nombor siri penerimaan awal, asal kelompok asal dan nota ujian sejarahnya sambil memulakan kitaran hayat pemprosesan kedua. Apabila unit yang dikerjakan semula memasuki semula barisan pembungkusan, sistem menguatkuasakan pelepasan semakan kualiti kedua, menghalang penugasan kotak pendua, dan memelihara salasilah kotak pertama dan kotak akhir untuk siasatan waranti selepas penghantaran.",
      ],
    },
    {
      "heading": "Registry Berskala Tinggi & Pengesahan Pemulihan Sandaran",
      "body": [
        "Registry router diuji beban pada 250,000 router di staging: mengisih halaman pertama pada lajur berindeks membawanya daripada 160 hingga 200 ms ke bawah 1 ms. Production menyimpan registry langsung bersama arkib sejarah 8,332 baris.",
        "Kesediaan pemulihan bencana disahkan melalui latihan dump dan pemulihan production end-to-end (dump 1,269,977 bait, disahkan SHA-256). Pemulihan mengesahkan skema jadual, polisi row-level security dan sambungan trigram, membuktikan tiada kehilangan data operasi dan keupayaan pemulihan yang pantas.",
      ],
    },
  ],
  "status": [
    {
      "label": "Penjejakan Penghantaran & Bukti Penghantaran Elektronik (ePOD)",
      "detail": "Langsung dalam production sejak 4 November 2026. Portal pelanggan (/cp/do/[id]), tandatangan digital mudah alih, DO Word dengan kod QR, dan storan bukti blob peribadi.",
    },
    {
      "label": "Control Center Masa Nyata & Lejar Pengeluaran",
      "detail": "Dalam production sejak keluaran 6 November 2026: Accessory Links, Overall Progress dan lejar pengeluaran append-only, ditulis oleh CTE terlipat di dalam pergerakan router, dengan trigger yang menolak perubahan.",
    },
    {
      "label": "Enjin Imbasan Maklum Balas Audio",
      "detail": "Langsung dalam production merentas enam modul imbasan, memberikan pengesahan bunyi serta-merta untuk imbasan kod bar yang pantas.",
    },
    {
      "label": "Papan pemuka (Inggeris / Arab)",
      "detail": "Langsung dalam production. Bacaan tidak pernah disekat, jadi setiap angka dan carta dirender daripada data sebenar.",
    },
    {
      "label": "Daily Production Report",
      "detail": "Langsung dalam production. Menulis data laporan dan menolak stok dalam langkah yang sama.",
    },
    {
      "label": "Portal permintaan Ecommerce",
      "detail": "Berjalan sebagai build berasingan yang dikunci daripada kod yang sama. Modul Ecommerce penuh, termasuk mendaftarkan router yang tidak diketahui semasa pemindahan dan kod model yang disimpan, berada dalam keluaran production 28 September 2026.",
    },
    {
      "label": "Konfigurasi model router berpusat",
      "detail": "Dalam keluaran production 28 September 2026: satu rekod model yang dikongsi oleh inventori, registry dan Ecommerce, kod permintaan yang disahkan Super Admin, dan semakan kesihatan konfigurasi yang diterbitkan. Penulisannya berada di sebalik kunci tulis peringkat deployment yang sama seperti registry.",
    },
    {
      "label": "Registry nombor siri, pembungkusan, penghantaran dan dokumen, tenaga kerja, inventori",
      "detail": "Langsung dalam production. Kunci tulis peringkat deployment yang menahan skrin ini sebelum kelulusan program tidak lagi ada dalam kod.",
    },
    {
      "label": "Transaction pooler dan diagnostik sambungan",
      "detail": "Production bersambung ke Supabase melalui transaction pooler, disahkan oleh endpoint kesihatan langsung, selepas insiden kehabisan session pooler pada 26 September 2026.",
    },
    {
      "label": "Pemulihan audit, log audit, pengawal persekitaran, pendikit log masuk",
      "detail": "Dikeluarkan ke production pada 28 September 2026, dengan CI lulus di main dan deployment production Vercel yang berjaya.",
    },
    {
      "label": "Pangkalan data staging berasingan dan pemulihan sandaran yang disahkan",
      "detail": "Staging berjalan sebagai pratonton Vercel pada pangkalan datanya sendiri. Dump sandaran production (1.27 MB) dan pemulihan dibuktikan dengan skema yang sama bait demi bait dan pengesahan sambungan pg_trgm.",
    },
    {
      "label": "Stesen kerja Refining dan Printing",
      "detail": "Dalam keluaran 20 Oktober 2026: sesi imbasan bagi setiap pembersih, perlindungan pendua, Today's Refiner Breakdown, Bring from Refining, penapis Router History dan eksport CSV. Empat migrasi skema sahajanya dijalankan sebelum build melayan trafik.",
    },
    {
      "label": "Log masuk Google, portal perkhidmatan dan akses per perkhidmatan",
      "detail": "Dalam keluaran 20 Oktober 2026: Google membuktikan identiti, Super Admin memberikan akses bagi setiap perkhidmatan dan keupayaan, dan pembatalan berkuat kuasa pada permintaan seterusnya. Pilihan dalam production; log masuk kata laluan terus berfungsi tanpa migrasinya.",
    },
    {
      "label": "Papan pemuka serta-merta dan status pembungkusan",
      "detail": "Dikeluarkan 21 November 2026: papan pemuka yang terbuka menyegarkan diri melalui Server-Sent Events apabila Daily Report disimpan (di staging, papan pemuka yang terbiar turun daripada enam tinjauan seminit kepada tiada), dan setiap kotak yang dibungkus menunjukkan Available, On DO, Delivered atau Cosmetic, diterbitkan daripada rekod penghantaran dan bukannya disimpan.",
    },
    {
      "label": "Akaun bernama, pengesahan e-mel dan akses Supervisor",
      "detail": "Di-deploy 23 November 2026: pendaftaran kakitangan dan pelanggan dengan kod sekali guna melalui e-mel dan pemulihan kata laluan di samping log masuk Google, dan Access Management dengan pratetap Supervisor dan geran per orang. Log masuk kata laluan per peranan yang dikongsi masih kekal.",
    },
    {
      "label": "Muat turun Daily Report",
      "detail": "Di-deploy 27 November 2026: Dashboard dimuat turun sebagai petikan PDF atau PNG dirinya sendiri, dibina atas permintaan.",
    },
    {
      "label": "Prestasi pekerja, pemeriksaan pembungkusan, pembetulan atribusi, kerja semula dalaman",
      "detail": "Di-deploy ke production pada 27 November 2026 di sebalik suis per ciri, setiap satunya dihidupkan dengan migrasi pangkalan datanya sendiri. Dibina dan diliputi oleh suite CI; pengaktifan dalam production belum direkodkan di sini.",
    },
    {
      "label": "Integrasi RPOMS Print Engine",
      "detail": "Halaman Printing memautkan satu tab Print Engine yang dinamakan dan menghantar setiap imbasan yang disimpan sebagai permintaan label; sisi enjin langsung di print.rukon.dev sejak 19 Oktober 2026 dan sisi RPOMS sejak keluaran 20 Oktober. Larian kelompok penuh di barisan ialah langkah pengesahan seterusnya.",
    },
  ],
  "limitations": [
    "Log masuk kata laluan per peranan yang dikongsi masih wujud di samping akaun bernama; tindakan yang diambil melaluinya diatribusikan kepada peranan, bukan kepada individu.",
    "Pendikit log masuk adalah bagi setiap instans pelayan, dan sesi tidak boleh dibatalkan secara individu; kedua-duanya memerlukan jadual dikongsi yang telah direka tetapi belum ditulis.",
    "Sesetengah garis asas peringkat program masih berupa pemalar dalam kod dan bukannya tetapan.",
    "Baris tenaga kerja dipadankan mengikut nama sehingga ID pekerja stabil yang di-deploy pada 27 November 2026 dihidupkan.",
    "Hanya papan pemuka yang diterjemahkan; panel admin dalam bahasa Inggeris sahaja.",
    "Content security policy masih membenarkan skrip sebaris, dan borang laporan harian ialah satu komponen yang sangat besar.",
    "Navigasi masih berbeza mengikut peranan, yang mendedahkan bahawa peranan yang lebih tinggi wujud. Tindakan yang disekat itu sendiri tidak pernah menamakannya.",
  ],
  "roadmap": [
    "Pengesahan prestasi A/B peringkat permintaan Tokyo pada Control Center staging.",
    "Semakan undang-undang terhadap perkataan ePOD untuk pelanggan sebelum pelancaran menyeluruh.",
    "Pendikit log masuk dikongsi dan pembatalan sesi di sisi pelayan untuk log masuk peranan yang dikongsi.",
    "Kunci asing daripada router ke kotak dan jadual gabungan untuk Delivery Order.",
    "Ujian asap Playwright untuk setiap peranan.",
    "Sahkan pautan Printing ke Print Engine di barisan dengan B1 Pro.",
  ],
  "home": {
    "line": "Platform operasi pengeluaran hujung ke hujung yang mengurus inventori, baik pulih router, operasi tenaga kerja, penjejakan nombor siri, pembungkusan, penghantaran dan pelaporan dalam persekitaran perniagaan yang langsung.",
    "points": [
      "Pembangun tunggal dan arkitek sistem: mereka bentuk, membina, deploy dan menyelenggara dalam production",
      "Penjejakan peringkat nombor siri daripada penerimaan melalui pembungkusan, penghantaran dan bukti penghantaran elektronik",
      "Pemantauan Control Center pada lejar pengeluaran append-only, dengan pelaporan operasi",
      "Kira-kira 173,000 baris TypeScript dan 3,692 ujian automatik lulus dalam CI",
    ],
  },
  "facts": [
    {
      "label": "ujian automatik lulus dalam CI",
      "value": "3,692",
    },
    {
      "label": "halaman dan pengendali laluan API",
      "value": "219",
    },
    {
      "label": "baris TypeScript",
      "value": "173k",
    },
    {
      "label": "router dalam ujian beban registry",
      "value": "250,000",
    },
  ],
  "confidentialNotice": "RPOMS ialah perisian proprietari yang dibina untuk operasi yang sedang berjalan. Tangkapan skrin di halaman ini diambil daripada aplikasi sebenar yang berjalan secara tempatan pada data demo sintetik: setiap nama, nombor siri, pelanggan dan angka di dalamnya adalah rekaan, dan jumlah peringkat program pada papan pemuka tidak dimasukkan. Tiada data production, butiran pelanggan atau kelayakan dipaparkan.",
  "shareImage": {
    "alt": "Papan pemuka RPOMS pada data demo sintetik",
  },
  "links": [
    {
      "label": "Profil GitHub (repositori RPOMS adalah peribadi)",
    },
  ],
  "image": {
    "alt": "Tanda kata RPOMS",
  },
};
