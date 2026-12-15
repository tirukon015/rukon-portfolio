// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "DriveKeep: Log Minyak, Perbatuan & Servis untuk iOS",
  "fullName": "DriveKeep: log minyak, perbatuan dan penyelenggaraan berasaskan foto untuk iOS dan web",
  "tagline": "Rekod pengisian minyak daripada dua foto, dan jangan sekali-kali tersilap anggap tekaan sebagai ukuran.",
  "summary": "Log peribadi untuk kos menjalankan sebuah kereta dan sebuah motosikal. Rekod pengisian minyak bermula dengan foto resit dan foto odometer; pengekstrakan mengisi borang dan pemilik mengesahkannya. Penggunaan bahan api hanya dilaporkan apabila ia diukur antara dua tangki penuh, anggaran dilabel sebagai anggaran, dan kenderaan yang tiada data untuk diukur memaparkan \"Not available\" dan bukan nilai lalai. Satu repositori: aplikasi iOS SwiftUI dengan pengekstrakan pada peranti dan penyegerakan Supabase secara pilihan, aplikasi web Next.js dengan OCR di pelayan, dan backend Express yang berdiri sendiri. Projek peribadi; aplikasi web di-deploy di Vercel, aplikasi iOS belum diterbitkan.",
  "hrOverview": {
    "valueProposition": "Log kenderaan di mana pengisian minyak bermula dengan dua foto dan setiap angka dilabel sebagai diukur atau dianggarkan, dibina sebagai aplikasi iOS, aplikasi web dan API.",
    "role": "Pembangun Tunggal",
    "roleScope": "Produk, Aplikasi iOS, Aplikasi Web, API Backend, Pangkalan Data & Keselamatan, Ujian",
    "context": "Projek peribadi, dibina untuk kereta dan motosikal milik penulis sendiri",
    "highlights": [
      "Pengekstrakan iOS pada peranti dengan Apple Vision, dan Foundation Models Apple memulangkan hasil berstruktur pada iOS 27+",
      "Log masuk Google melalui Supabase tanpa Google SDK; kelayakan disimpan dalam Keychain; penyegerakan ke jadual dengan keselamatan peringkat baris, dimatikan secara lalai",
      "Penggunaan bahan api hanya daripada tangki penuh, anggaran dilabel, dan \"Not available\" dan bukan sebarang angka lalai",
      "Aplikasi web Next.js dengan OCR di pelayan (sharp + Tesseract.js) dan kawalan untuk odometer yang mengundur dan pengisian berganda",
      "API Express 5 di atas PGlite dengan pengesahan JWT, migrasi berversi, tombstone penyegerakan dan alat sandaran",
      "64 semakan backend (pangkalan data, API, keselamatan) dan 21 semakan enjin lulus pada commit terkini",
    ],
    "technologies": [
      "Swift",
      "SwiftUI",
      "Apple Vision",
      "Foundation Models",
      "Supabase",
      "Next.js 16",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Produk, Aplikasi iOS, Aplikasi Web, API Backend, Pangkalan Data & Keselamatan, Ujian",
  "period": "September 2026 (aplikasi web di Vercel; iOS belum diterbitkan)",
  "affiliation": "Projek peribadi",
  "image": {
    "alt": "Logo DriveKeep",
  },
  "facts": [
    {
      "label": "semakan backend lulus",
      "value": "64 / 64",
    },
    {
      "label": "semakan enjin pengiraan",
      "value": "21 / 21",
    },
  ],
  "tech": [
    "Swift",
    "SwiftUI",
    "Apple Vision",
    "Foundation Models",
    "Supabase",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tesseract.js",
    "Express 5",
    "PGlite",
    "Prisma",
  ],
  "techGroups": [
    {
      "label": "Aplikasi iOS",
      "items": [
        "Swift",
        "SwiftUI",
        "Apple Vision",
        "Foundation Models (iOS 27 ke atas)",
        "AuthenticationServices",
        "Keychain",
        "UserNotifications",
      ],
    },
    {
      "label": "Awan (pilihan)",
      "items": [
        "Supabase Auth (Google)",
        "PostgreSQL dengan keselamatan peringkat baris",
        "PostgREST",
        "Supabase Storage",
      ],
    },
    {
      "label": "Aplikasi web",
      "items": [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Recharts",
        "Prisma",
        "Tesseract.js",
        "sharp",
      ],
    },
    {
      "label": "Backend (berdiri sendiri)",
      "items": [
        "Express 5",
        "PGlite",
        "HS256 JWT",
        "Migrasi SQL",
        "OpenAPI",
      ],
    },
    {
      "label": "Pengesahan",
      "items": [
        "Skrip ujian enjin",
        "Suite pangkalan data, API dan keselamatan",
        "ESLint",
        "tsc",
      ],
    },
  ],
  "highlights": [
    "Pengisian minyak ialah dua foto dan satu pengesahan; pengekstrakan hanyalah cadangan dalam borang yang boleh disunting, tidak pernah disimpan dengan sendirinya",
    "Penggunaan bahan api hanya disimpan untuk tangki penuh tanpa pengisian yang tertinggal, jadi pengisian separa tidak boleh menghasilkan angka palsu",
    "Tanpa pengisian tangki penuh, paras tangki, jarak perjalanan dan sasaran pengisian memaparkan \"Not available\" dan bukan nilai lalai",
    "Pada iOS, resit dibaca di telefon; gerbang kualiti imej dijalankan dahulu dan odometer melalui semakan konsensus dan kemunasabahan",
    "Log masuk dan penyegerakan wujud tetapi penyegerakan dimatikan secara lalai, dan setiap baris yang disegerakkan dihadkan kepada pemiliknya oleh RLS",
    "Kereta dan motosikal diasingkan, masing-masing dengan tangki, unit dan selang servis tersendiri",
  ],
  "workflow": [
    "Ambil foto resit",
    "Ambil foto odometer",
    "Pengekstrakan mengisi borang",
    "Semak dan sahkan",
    "Sahkan data dan kira",
    "Papan pemuka dikira semula",
  ],
  "shareImage": {
    "alt": "DriveKeep: rekod pengisian minyak daripada dua foto, dan jangan sekali-kali tersilap anggap tekaan sebagai ukuran. Tangkapan skrin papan pemuka dan semakan pengisian.",
  },
  "previewFigure": {
    "alt": "Tiga tangkapan skrin telefon aplikasi web DriveKeep: papan pemuka kereta dengan odometer, anggaran jarak perjalanan dan paras tangki; papan pemuka motosikal dengan tangki 12 liter tersendiri; dan kad perbelanjaan kenderaan yang dipecahkan kepada minyak, servis dan kos lain.",
    "caption": "Papan pemuka aplikasi web untuk kereta dan motosikal, serta jumlah kos pemilikan. Aplikasi sebenar, data demo sintetik.",
  },
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "DriveKeep ialah log untuk kos menjalankan sebuah kereta dan sebuah motosikal: minyak, perbatuan, servis dan semua kos lain sesebuah kenderaan. Ia bermula daripada hamparan rekod pengisian minyak dan pembaikan, dan dibina berdasarkan satu peraturan yang tidak dapat dikuatkuasakan oleh hamparan itu: angka yang diukur dan angka yang dianggarkan tidak boleh kelihatan sama, dan angka yang tidak dapat dikira tidak dipaparkan langsung.",
        "Repositori ini mengandungi tiga bahagian. Aplikasi iOS paling banyak dibangunkan: pengekstrakan di telefon, data tempatan secara lalai, dan log masuk Google dengan penyegerakan pilihan ke Supabase. Aplikasi web Next.js menggunakan peraturan yang sama dengan OCR di pelayan, dan bahagian inilah yang ditunjukkan dalam tangkapan skrin di bawah. Backend Express yang berdiri sendiri dengan pangkalan data dan ujiannya sendiri telah dibina tetapi belum disambungkan kepada mana-mana aplikasi. Aplikasi web di-deploy di Vercel daripada cabang main; aplikasi iOS belum diterbitkan.",
      ],
      "figures": [
        {
          "alt": "Tiga tangkapan skrin telefon aplikasi web DriveKeep: papan pemuka kereta dengan odometer 53,134 km, anggaran jarak perjalanan 451 km dan paras tangki 79 peratus; papan pemuka motosikal dengan tangki 12 liter; dan kad perbelanjaan kenderaan yang menunjukkan kos minyak, servis dan lain-lain bagi kedua-dua kenderaan.",
          "caption": "Aplikasi web: kereta, motosikal dan jumlah kos pemilikan. Dibina daripada commit terkini, dijalankan secara tempatan dengan data demo sintetik.",
        },
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Menjejak minyak secara manual gagal dengan cara yang boleh dijangka. Bacaan odometer tidak dicatat di pam, pengisian separa dianggap sebagai tangki penuh dan angka penggunaan bahan api melonjak, satu bacaan yang tersalah taip menjadikan setiap jarak selepasnya salah, dan kenderaan kedua akhirnya berada dalam helaian yang sama. Hamparan juga tidak dapat memberitahu berapa banyak minyak yang mungkin masih ada atau bila servis perlu dibuat.",
      ],
    },
    {
      "heading": "Merekod pengisian minyak daripada dua foto",
      "body": [
        "Add Refill meminta resit, kemudian odometer. Pada iOS, kedua-duanya dibaca di telefon: semakan imej terlebih dahulu menolak foto yang bukan resit atau odometer, rangka kerja Vision Apple membaca teks, dan pada iOS 27 ke atas Foundation Models Apple pada peranti memulangkan liter, harga dan jumlah sebagai hasil berstruktur. Odometer melalui laluannya sendiri: paparan dipangkas, beberapa bacaan dibandingkan, dan sesuatu bacaan mesti munasabah berbanding bacaan sebelumnya.",
        "Dalam aplikasi web, foto dihantar ke pelayan, di mana sharp menghasilkan tiga atau empat varian yang telah dipraproses, Tesseract.js membaca setiap satu, dan varian yang dapat dihuraikan kepada paling banyak medan dengan keyakinan tertinggi dipilih. Dalam kedua-dua kes, tiada apa yang disimpan daripada pengekstrakan semata-mata: nilai dimasukkan ke dalam borang yang boleh disunting dan hanya Confirm & Save yang menghantarnya. Pelayan web kemudian menolak odometer yang lebih rendah daripada bacaan terakhir dan menandakan pengisian yang kelihatan berganda.",
      ],
      "figures": [
        {
          "alt": "Tiga tangkapan skrin telefon aplikasi web: langkah 1 aliran pengisian dengan pilihan sandaran Choose from Gallery; borang semakan selepas OCR dengan odometer 53261, minyak 22.45 liter, jumlah RM 46.02 dan harga RM 2.05 diisi daripada imej resit dan odometer sampel; dan sejarah pengisian yang menyenaraikan setiap pengisian dengan jarak perjalanan, kos dan lencana ACTUAL km per liter.",
          "caption": "Aplikasi web: langkah kamera dengan sandaran galeri, borang semakan selepas OCR sebenar ke atas resit dan odometer sintetik, dan sejarah yang terhasil.",
        },
        {
          "alt": "Rajah aliran kerja aplikasi web: foto resit, foto odometer, OCR pelayan, kemudian langkah semakan oleh manusia; semasa simpan, pelayan menolak odometer yang mengundur dengan 400 dan menandakan pendua dengan 409, mengira jarak dan kecekapan tangki penuh, dan papan pemuka mengira semula angka ACTUAL dan ESTIMATED.",
          "caption": "Laluan pengisian web seperti yang dilaksanakan, termasuk peraturan pelayan yang digunakan semasa simpan.",
        },
      ],
    },
    {
      "heading": "Diukur, dianggarkan, atau tidak tersedia",
      "body": [
        "Penggunaan bahan api hanya disimpan untuk tangki penuh tanpa pengisian yang tertinggal sebelumnya; pengisian separa menjadikan jarak dibahagi liter tidak bermakna. Minyak yang mungkin ada dalam tangki dibawa ke hadapan dari satu pengisian ke pengisian seterusnya (anggaran sebelumnya, tambah liter yang diisi, tolak jarak dibahagi purata penggunaan, dihadkan kepada saiz tangki) dan jarak perjalanan dikira daripadanya. Kedua-duanya dilabel ESTIMATED.",
        "Perubahan terakhir pada projek ini membuang setiap nilai lalai yang menggantikan data yang tiada. Sebelum ini, kenderaan baharu memaparkan tangki 75% dan penggunaan 10 atau 25 km/L yang tidak pernah diukur, dan angka itu mengalir ke dalam jarak perjalanan dan sasaran pengisian. Kini enjin tidak memulangkan apa-apa, kad memaparkan \"Not available\", dan aplikasi meminta rekod pengisian sebaliknya.",
      ],
    },
    {
      "heading": "Akaun dan penyegerakan pada iOS",
      "body": [
        "Aplikasi iOS berfungsi dengan data tempatan tanpa akaun. Log masuk menggunakan Google melalui Supabase, dijalankan dalam sesi pengesahan sistem supaya tiada Google SDK atau rahsia klien disertakan dalam aplikasi; token dan konfigurasi Supabase disimpan dalam Keychain sahaja. Binaan terdahulu menerbitkan id pengguna daripada alamat e-mel di telefon. Id itu tidak wujud dalam mana-mana pangkalan data, jadi setiap polisi keselamatan peringkat baris akan menolaknya, dan ia telah digantikan dengan identiti Supabase yang sebenar.",
        "Penyegerakan awan dimatikan secara lalai, jadi log masuk boleh disemak tanpa menolak satu rekod pun. Apabila dihidupkan, rekod dihantar ke jadual Supabase yang polisinya mengehadkan setiap baris kepada pemiliknya, pemadaman dihantar sebagai tombstone supaya rekod yang dibuang semasa luar talian tidak muncul semula, foto dimuat naik sekali sahaja, dan perubahan dibariskan semasa telefon berada di luar talian.",
      ],
      "note": "Aplikasi iOS tidak dapat dibina atau dijalankan untuk penulisan ini (mesin audit menggunakan Windows), dan projek ini tiada ujian iOS automatik. Kelakuan yang diterangkan di sini adalah berdasarkan kod sumber.",
    },
    {
      "heading": "Seni bina",
      "body": [
        "Ketiga-tiga bahagian belum berkongsi laluan data live. Aplikasi iOS menyimpan datanya di telefon dan boleh menyegerakkannya ke Supabase secara pilihan. Aplikasi web memanggil sepuluh laluan REST yang disokong oleh Prisma dan PostgreSQL apabila pangkalan data dikonfigurasikan, atau store dalam memori jika tidak. Backend Express ialah API pada PostgreSQL tersendiri, dijalankan dalam proses dengan PGlite supaya ia tidak memerlukan pelayan pangkalan data, dengan pengesahan JWT, migrasi berversi, log audit, tombstone penyegerakan, serta skrip sandaran, pemulihan dan pengesahan sandaran.",
      ],
      "figures": [
        {
          "alt": "Rajah seni bina: aplikasi iOS natif dengan paparan SwiftUI, stor data tempatan, pengekstrakan pada peranti dan pengurus pengesahan serta penyegerakan yang boleh berhubung dengan Supabase Auth, PostgreSQL dengan keselamatan peringkat baris dan Storage secara pilihan; aplikasi web Next.js dengan laluan REST dan OCR di pelayan; dan backend Express dan PGlite yang berdiri sendiri, ditanda sebagai dibina dan diuji tetapi tidak disambungkan kepada mana-mana klien.",
          "caption": "Apa yang dilakukan oleh setiap bahagian, apa yang pilihan, dan apa yang belum disambungkan.",
        },
        {
          "alt": "Rajah model data aplikasi web: satu Vehicle mempunyai banyak Refills, OdometerChecks, Expenses dan item Maintenance, semuanya dipadam bersama kenderaan.",
          "caption": "Lima model aplikasi web. Jarak perjalanan, baki minyak dan status servis dikira, bukan disimpan.",
        },
      ],
    },
    {
      "heading": "Servis dan laporan",
      "body": [
        "Setiap kenderaan mempunyai item servisnya sendiri dengan selang dalam kilometer, dalam bulan, atau kedua-duanya; sesuatu item tertunggak apabila mana-mana had dilepasi, jadi tayar boleh tertunggak mengikut masa walaupun masih jauh dalam had jaraknya. Laporan menunjukkan perbelanjaan minyak bulanan berbanding perbelanjaan lain serta trend penggunaan bahan api, dan aplikasi web mengeksport rekod pengisian, perbelanjaan dan jadual servis ke CSV.",
      ],
      "figures": [
        {
          "alt": "Dua tangkapan skrin telefon aplikasi web: jadual penyelenggaraan dengan penukaran minyak enjin tertunggak 34 km dan putaran tayar tertunggak mengikut tarikh; dan halaman laporan untuk motosikal dengan carta bar perbelanjaan bulanan dan carta garis kecekapan bahan api.",
          "caption": "Aplikasi web: item servis yang perlu dibuat mengikut jarak atau tarikh, dan laporan untuk motosikal.",
        },
      ],
    },
    {
      "heading": "Apa yang tidak kena, dan apa pengajarannya",
      "body": [
        "Nilai lalai ialah dakwaan. Tangki 75% dan penggunaan 10 km/L kelihatan tidak berbahaya sebagai pemegang tempat, tetapi pada skrin ia dibaca sebagai ukuran dan menyuap setiap anggaran selepasnya. Membuangnya menjadikan kenderaan baharu kelihatan lebih kosong dan aplikasi lebih jujur.",
        "Digit odometer mengelirukan OCR. Dalam ujian pipeline web pada paparan odometer sintetik, laluan digit sahaja membaca 053261 sebagai 953261. Semakan kemunasabahan berbanding bacaan sebelumnya membuangnya dan 53,261 digunakan. Membaca lebih daripada sekali dan membiarkan pengetahuan domain membuat pilihan itulah yang menjadikan hasilnya boleh digunakan.",
        "Ujian yang bergantung pada keadaan mudah rapuh. Suite API dan keselamatan backend lulus 64 daripada 64, tetapi hanya selepas pangkalan data dimigrasi dan di-seed; pada checkout baharu ia gagal. Langkah seterusnya ialah membolehkan suite mencipta pangkalan datanya sendiri.",
      ],
    },
    {
      "heading": "Ujian dan pengesahan",
      "body": [
        "Pada klon baharu commit terkini: skrip ujian enjin pengiraan web lulus 21 daripada 21 (12 senario dan 9 semakan regresi); TypeScript, ESLint pada sumber web dan binaan production lulus; backend lulus 12 semakan pangkalan data, 35 API dan 17 keselamatan selepas migrate dan seed. Semakan keselamatan merangkumi token yang tiada, dipalsukan dan tamat tempoh, akses kepada rekod pengguna lain, suntikan SQL dalam laluan dan badan permintaan, JSON yang cacat dan pengecam yang tidak sah. Skrin web di sini datang daripada binaan production tempatan commit tersebut, termasuk panggilan OCR sebenar ke atas resit sintetik.",
        "Tidak disahkan: aplikasi iOS (tiada mesin macOS dan tiada sasaran XCTest), log masuk Supabase dan keselamatan peringkat baris dalam projek live, dan ESLint merentas keseluruhan repositori, yang melaporkan 30 ralat dalam skrip CommonJS backend kerana konfigurasi akar tidak mengecualikannya.",
      ],
    },
  ],
  "status": [
    {
      "label": "Aplikasi web: pengisian berasaskan foto, OCR, enjin, kawalan, penyelenggaraan, laporan",
      "detail": "Live di Vercel di drivekeep-gamma.vercel.app, di-deploy daripada cabang main dan dilindungi oleh ujian enjin. Ia belum mempunyai log masuk.",
    },
    {
      "label": "Aplikasi iOS dengan pengekstrakan pada peranti",
      "detail": "Kod sumber lengkap untuk skrin utama; tidak dibina atau dijalankan semasa audit ini, dan tiada ujian iOS automatik.",
    },
    {
      "label": "Log masuk dan penyegerakan awan iOS (Supabase, RLS)",
      "detail": "Dilaksanakan dan dimatikan secara lalai. Tidak disahkan terhadap projek Supabase live di sini.",
    },
    {
      "label": "Backend Express dengan PGlite",
      "detail": "64 daripada 64 semakan lulus selepas migrate dan seed. Tidak disambungkan kepada mana-mana aplikasi.",
    },
    {
      "label": "Log masuk web dan satu backend dikongsi",
      "detail": "Belum dibina.",
    },
    {
      "label": "Pengemas kini harga minyak live",
      "detail": "Konsep pelan hala tuju yang belum dibina (idea sahaja); tiada pipeline scraping luaran, integrasi API kerajaan atau tugas latar belakang yang wujud pada masa ini.",
    },
  ],
  "limitations": [
    "Aplikasi iOS belum diterbitkan di App Store atau TestFlight.",
    "Aplikasi web yang di-deploy tiada log masuk; API-nya terbuka kepada sesiapa sahaja yang dapat mencapainya.",
    "Kecacatan OCR odometer dalam pipeline web (src/lib/ocr.ts): nombor calon yang mengandungi 'trip' atau yang diisih secara naif mengikut tertib menaik boleh tersalah kelas nilai meter perjalanan sebagai jumlah odometer apabila nombor calon yang samar muncul pada resit; pembaikan masih menunggu heuristik berbilang baris yang formal.",
    "Pengemas kini harga minyak live kekal sebagai konsep pelan hala tuju yang belum dibina (idea sahaja; tiada API atau pipeline scraping dilaksanakan).",
    "Ketiga-tiga bahagian menyimpan data secara berasingan: aplikasi iOS menggunakan Supabase, aplikasi web pangkalan datanya sendiri, dan backend tidak digunakan oleh mana-mana daripadanya.",
    "Tiada ujian iOS automatik, dan aplikasi iOS tidak dibina untuk penulisan ini.",
    "Ujian backend memerlukan pangkalan data yang telah dimigrasi dan di-seed.",
    "Web: rekod pengisian dan perbelanjaan tidak boleh disunting atau dipadam, dan jumlah Reports tidak merangkumi servis sedangkan papan pemuka merangkuminya.",
    "Repositori ini peribadi. Akses boleh diberikan atas permintaan.",
  ],
  "roadmap": [
    "Satu backend untuk kedua-dua aplikasi",
    "Log masuk untuk aplikasi web",
    "Ujian unit untuk enjin pengiraan dan pengekstrakan iOS",
    "Ujian backend yang mencipta pangkalan data sendiri",
    "Sunting dan padam untuk rekod pengisian dan perbelanjaan",
  ],
  "links": [
    {
      "label": "Aplikasi web live",
    },
    {
      "label": "Profil GitHub (repositori DriveKeep adalah peribadi)",
    },
  ],
};
