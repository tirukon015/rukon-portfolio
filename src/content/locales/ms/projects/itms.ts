// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ITMS: Sistem Pengurusan Inventori, daripada Excel ke Web",
  "seoDescription": "Sistem inventori yang berkembang daripada penjejak stok Excel operasi kepada aplikasi web, dengan cetakan label terus dan audit identiti perkakasan.",
  "fullName": "ITMS: Sistem pengurusan inventori syarikat teknologi itu, daripada aliran kerja Excel kepada aplikasi web",
  "tagline": "Aliran kerja inventori yang bermula dalam Excel, berpindah ke web, dan memperoleh cetakan label dalam perjalanannya.",
  "summary": "Sistem pengurusan inventori syarikat teknologi itu untuk operasi laptop yang dibaik pulih, dan bagaimana ia berkembang. Ia bermula sebagai Stock Tracker dalaman, buku kerja Excel yang saya bangunkan dan selenggara: live sejak Julai 2025 dan dibangunkan melalui log perubahan berversi, dengan SKU kod bar dan SKU kumpulan automatik, pipeline daripada penerimaan hingga dijual merentas peringkat perkakasan, perisian, semakan kualiti dan e-dagang, makro VBA yang merekod setiap perubahan status bersama masa dan pembuatnya, serta panduan pengguna bertulis. Pasukan menjalankan operasi dengannya dan menghantarnya setiap minggu. Apabila sebuah syarikat teknologi Malaysia yang mantap memindahkan aliran kerja itu ke aplikasi web pada 2026, seorang pembangun lain di syarikat itu membinanya sementara saya terikat dengan projek lain. Sejak ia dikeluarkan, saya menyelesaikan masalah, membaiki dan menambah baiknya bersama pembangun tersebut. Cetakan label, yang sudah menjadi sebahagian daripada aliran kerja Excel, menjadi masalah yang saya diminta selesaikan: saya membina RPOMS Print Engine secara bebas dan sedang mengintegrasikannya dengan ITMS.",
  "hrOverview": {
    "valueProposition": "Sistem inventori yang berkembang daripada penjejak stok Excel operasi kepada aplikasi web: saya membangunkan logik Excel lanjutan, menyumbang pembaikan penyelenggaraan, menggabungkan cetakan label terus, dan menjalankan audit identiti perkakasan.",
    "role": "Penyumbang: Automasi Excel, Integrasi Cetakan & Audit Sistem",
    "roleScope": "Formula Excel dan automasi VBA; integrasi terus Print Engine; UI drawer dan eksport CSV; audit seni bina identiti perkakasan",
    "context": "Syarikat teknologi Malaysia yang mantap, Cyberjaya. Aplikasi web dibangunkan oleh seorang pembangun lain di syarikat itu.",
    "highlights": [
      "Menambah baik Stock Tracker (Excel) dalaman yang asal: formula Group SKU dinamik dengan LET dan TEXTJOIN, pengesahan kod bar berganda, dan log peralihan QC VBA",
      "Konsep peringkat dalam aliran kerja Excel (penerimaan, perkakasan, QC, e-dagang, waranti) menjadi asas kepada aplikasi web yang kemudian",
      "Menggabungkan cetakan label terus dan eksport CSV ke production pada main (commit 0f67de6), menghubungkan ITMS kepada Print Engine yang berdiri sendiri",
      "Membaiki kecacatan UI pada tindakan footer drawer peranti dan paparan cap masa jualan",
      "Menjalankan audit identiti perkakasan: mendedahkan bagaimana tag stok berjujukan yang dijana (HP1) menyembunyikan pembaikpulihan berulang, sekali gus menetapkan keperluan pengikatan perkakasan SMBIOS",
    ],
    "technologies": [
      "Microsoft Excel / MS365",
      "VBA",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Web Bluetooth (melalui Print Engine)",
    ],
  },
  "role": "Penyumbang: Automasi Excel, Integrasi Cetakan & Audit Sistem",
  "roleScope": "Formula Excel dan automasi VBA; integrasi terus Print Engine; UI drawer dan eksport CSV; audit seni bina identiti perkakasan",
  "period": "2025 – kini (penjejak Excel live Julai 2025; aplikasi web 2026; integrasi cetakan di-deploy Okt 2026)",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "ecosystem": {
    "label": "Sistem berkaitan",
    "systems": [
      {
        "relation": "Enjin cetakan bebas yang diintegrasikan dengan ITMS",
        "summary": "Stesen kerja cetakan label Web Bluetooth. Integrasi butang terus dan eksport CSV di-deploy dalam ITMS (commit 0f67de6).",
      },
      {
        "relation": "Jambatan identiti perkakasan",
        "summary": "Utiliti QC .NET Framework mudah alih yang mengekstrak nombor siri SMBIOS dan UUID papan induk untuk memberikan identiti perkakasan yang tidak boleh diubah kepada ITMS.",
      },
    ],
  },
  "tech": [
    "Microsoft Excel / MS365",
    "Makro VBA",
    "Formula dinamik",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "Web Bluetooth (melalui Print Engine)",
  ],
  "techGroups": [
    {
      "label": "Fasa Excel (kerja saya)",
      "items": [
        "Microsoft Excel / MS365",
        "Formula dinamik (LET, carian, TEXTJOIN)",
        "Makro VBA",
        "Pengesahan data",
        "Pemformatan bersyarat",
        "Dokumentasi pengguna",
      ],
    },
    {
      "label": "Aplikasi web (asas oleh pembangun lain)",
      "items": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
      ],
    },
    {
      "label": "Cetakan & integrasi (kerja saya)",
      "items": [
        "RPOMS Print Engine",
        "Halaman relay cetakan",
        "Servis cetakan dan butang ITMS (digabungkan)",
        "Eksport CSV",
      ],
    },
    {
      "label": "Audit perkakasan (kerja saya)",
      "items": [
        "Analisis identiti perkakasan SMBIOS",
        "Spesifikasi integrasi Laptop QC & SMBIOS Tool",
      ],
    },
  ],
  "highlights": [
    "Operasi pada mulanya berjalan menggunakan Stock Tracker dalaman, buku kerja Excel dengan makro yang saya tambah baik dengan penjanaan Group SKU dinamik dan pengelogan status VBA automatik",
    "Formulanya menjana SKU kod bar dan SKU kumpulan, mencegah imbasan penerimaan berganda, dan mengira metrik kependaman peringkat (Avg E-Comm Min)",
    "ITMS web dibina berdasarkan proses operasi itu oleh seorang pembangun lain di syarikat pada 2026; saya menyumbang penyelesaian masalah, pembaikan susun atur drawer dan dokumentasi keluaran",
    "Mengintegrasikan cetakan label terma terus: butang cetak pada drawer peranti dan paparan butiran digabungkan dan di-deploy di Supabase (commit 0f67de6)",
    "Siasatan seni bina mendedahkan bahawa tag aset yang dijana automatik menyembunyikan laptop yang dibaik pulih semula, sekali gus menetapkan keperluan untuk jambatan perkakasan Laptop QC & SMBIOS Tool",
  ],
  "workflow": [
    "Penjejak stok Excel digunakan setiap hari",
    "Dipindahkan ke aplikasi web",
    "ITMS dikeluarkan dan digunakan",
    "Penyelesaian masalah, penyelenggaraan dan penambahbaikan",
    "Cetakan label melalui Print Engine",
  ],
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "ITMS ialah sistem pengurusan inventori untuk operasi peranti yang dibaik pulih di syarikat teknologi itu: peranti diterima, dikenal pasti melalui SKU kod bar dan SKU kumpulan, digerakkan melalui peringkatnya, dan dijual atau dikendalikan di bawah waranti. Halaman ini menerangkan bagaimana ia sampai ke tahap itu dan apa peranan saya di dalamnya, yang berubah dari satu fasa ke fasa yang lain.",
      ],
      "note": "Kod aplikasi web ditulis oleh seorang pembangun lain di syarikat itu. Sumbangan yang diterangkan di halaman ini adalah milik saya; bahagian dalaman sistem tidak ditunjukkan kerana ia perisian dalaman syarikat.",
    },
    {
      "heading": "Aliran kerja Excel",
      "body": [
        "Sebelum wujud sebarang aplikasi web, operasi berjalan menggunakan Stock Tracker dalaman, buku kerja Excel dengan makro yang mula live pada 1 Julai 2025. Saya mengusahakannya seperti sebuah produk kecil, dan sejarah perubahannya sendiri merekodkan versi dari Jun 2025 hingga Januari 2026: memisahkan kerja penerimaan, juruteknik dan e-dagang ke dalam helaian berasingan; menjana SKU kod bar daripada nombor siri, model dan spesifikasi; SKU kumpulan supaya pasukan e-dagang boleh menyenaraikan varian bersama di Easystore; menukar SKU panjang kepada kod QR; dan menjejak kos, harga jualan, tarikh dijual dan tarikh tamat waranti.",
        "Automasinya berada dalam formula dan VBA. Satu makro merekod setiap perubahan status dengan cap masa, masa yang diambil dalam peringkat sebelumnya dan orang yang membuat perubahan, supaya masa yang diambil oleh setiap jabatan dapat diukur. Butang Update membolehkan kakitangan mengimbas SKU dan menyunting rekodnya tanpa menyentuh sel yang dipacu formula. Panduan pengguna menerangkan lajur mana yang berformula, mana yang dropdown dan mana yang teks bebas, serta cara meluaskan senarai dropdown, dan beberapa versi ialah perubahan yang diminta oleh pengguna. Label dicetak daripadanya pada pencetak NIIMBOT, pencetak yang sama yang kemudiannya dipacu oleh Print Engine.",
        "Pasukan menjalankan operasi dengannya dan berkongsinya sebagai penghantaran mingguan. Di situ jugalah saya mempelajari proses itu sendiri, dan itulah yang masih menjadikan saya berguna apabila sistem web tidak berfungsi dengan betul.",
      ],
    },
    {
      "heading": "Aplikasi web",
      "body": [
        "Sebuah syarikat teknologi Malaysia yang mantap kemudian memindahkan aliran kerja itu ke aplikasi web. Pada masa itu saya terikat dengan projek syarikat yang lain, jadi seorang pembangun lain membina ITMS web: aplikasi Next.js, TypeScript dan Supabase yang merangkumi peranti, penjanaan SKU, jualan, waranti, ahli, sejarah audit dan laporan.",
        "Saya tidak menulis aplikasi itu, dan portfolio ini tidak mendakwanya.",
      ],
    },
    {
      "heading": "Menyokongnya semasa digunakan",
      "body": [
        "Sebaik sahaja ITMS web dikeluarkan dan pasukan mula menggunakannya, saya kembali terlibat secara aktif. Saya menyelesaikan masalah apabila ia timbul, membaiki isu dan membuat penambahbaikan, bekerjasama dengan pembangun tersebut setiap kali sesuatu perlu diubah dalam aplikasi itu sendiri.",
        "Contoh terkini dalam kod: pustaka eksport Excel kini hanya dimuatkan apabila seseorang membuat eksport, jadi halaman yang mempunyai jadual tidak lagi membawanya, dan pengambilan berganda senarai peranti semasa muatan pertama telah dibuang.",
      ],
    },
    {
      "heading": "Menyelesaikan cetakan label",
      "body": [
        "Cetakan label ialah salah satu masalah yang saya ambil alih, dan pengurus saya meminta saya menyelesaikannya. Daripada menampalnya di dalam ITMS, saya membina RPOMS Print Engine: stesen kerja pelayar milik saya sendiri yang dibangunkan secara bebas, yang memacu pencetak terma NIIMBOT B1 Pro melalui Web Bluetooth, dengan modul label peranti untuk label QR syarikat teknologi itu dan halaman relay yang digunakan oleh aplikasi lain untuk mencetak.",
        "Saya membina bahagian ITMS untuk integrasi itu, yang digabungkan dan di-deploy pada 4 Oktober 2026 (commit 0f67de6): servis cetakan kecil yang mengesahkan SKU kod bar dan SKU kumpulan sesebuah peranti dan membuka relay, serta butang cetak pada borang peranti baharu, butiran peranti dan drawer peranti, berserta butang persediaan pencetak dalam pengepala peranti. ITMS tidak pernah berkomunikasi dengan pencetak; Print Engine yang terbuka dan bersambung yang melakukannya, dan melaporkan hasil sebenar kembali.",
      ],
    },
  ],
  "status": [
    {
      "label": "Stock Tracker dalaman (Excel)",
      "detail": "Live sejak 1 Julai 2025 dan digunakan dalam operasi, termasuk penghantaran mingguan; digantikan oleh ITMS web.",
    },
    {
      "label": "ITMS web",
      "detail": "Digunakan di sebuah syarikat teknologi Malaysia yang mantap. Dibangunkan oleh seorang pembangun lain di syarikat itu; saya menyelesaikan masalah, menyelenggara dan menambah baiknya.",
    },
    {
      "label": "API pengambilan Laptop Tool & baris gilir semakan",
      "detail": "Digabungkan ke dalam ITMS dan di-deploy ke production pada 8 November 2026: pengambilan penghantaran Laptop Tool dengan semakan idempotensi, pemadanan pendua perkakasan dan baris gilir semakan empat hala.",
    },
    {
      "label": "Modul label peranti RPOMS Print Engine",
      "detail": "Live sebagai sebahagian daripada Print Engine yang saya bangunkan secara bebas.",
    },
    {
      "label": "Integrasi cetakan ITMS dan pembaikan terkini",
      "detail": "Digabungkan ke dalam ITMS dan di-deploy pada 4 Oktober 2026 (commit 0f67de6); butang cetak pada drawer peranti, butiran dan borang peranti baharu, serta eksport CSV.",
    },
    {
      "label": "Suite ujian automatik",
      "detail": "341 ujian lulus merentas 34 fail ujian dalam larian CI pada 27 November 2026, merangkumi kitaran hayat peranti, permintaan dan endpoint eksport.",
    },
  ],
  "facts": [
    {
      "label": "ujian automatik lulus",
      "value": "341",
    },
    {
      "label": "bundle keluaran production",
      "value": "v1.0.0",
    },
  ],
  "limitations": [
    "ITMS ialah perisian dalaman syarikat, jadi tiada pautan awam atau tangkapan skrin.",
    "Penjejak Excel adalah dalaman dan mengandungi data operasi, jadi ia diterangkan dan bukan ditunjukkan.",
    "Dalam larian CI pada 27 November 2026, ujian lulus tetapi larian secara keseluruhan gagal pada langkah binaan kemudiannya.",
  ],
  "confidentialNotice": "ITMS ialah perisian dalaman syarikat teknologi itu. Aplikasi web dibangunkan oleh seorang pembangun lain di syarikat itu; halaman ini menerangkan penjejak Excel yang saya usahakan dan sumbangan saya kepada sistem web pada tahap yang selamat untuk dikongsi secara awam, tanpa tangkapan skrin dalaman, data atau kelayakan akses.",
  "roadmap": [
    "Sahkan cetakan label di barisan pengeluaran dengan pencetak sebenar merentas satu kelompok penuh.",
  ],
  "links": [
    {
      "label": "Kajian kes RPOMS Print Engine",
    },
  ],
};
