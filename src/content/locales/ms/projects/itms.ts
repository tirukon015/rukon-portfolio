// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ITMS: Platform Pengurusan Inventori & Operasi B2B",
  "seoDescription": "Platform inventori yang berkembang daripada penjejak Excel kepada Next.js dan Supabase, dengan dokumen B2B, cetakan label serta integrasi RPOMS dan perkakasan.",
  "fullName": "ITMS: Platform pengurusan inventori dan operasi B2B syarikat teknologi itu, daripada aliran kerja Excel kepada aplikasi web yang bersambung",
  "tagline": "Sistem yang disambungkan oleh alat lain syarikat itu: empat integrasi melalui API, bersama BBTech Laptop Tool, Inspection Hub, RPOMS Print Engine dan RPOMS, dua daripadanya sudah dalam production.",
  "summary": "Sistem pengurusan inventori syarikat teknologi itu untuk operasi laptop yang dibaik pulih, dan hab tempat sistem lain disambungkan. Empat integrasi, setiap satu dengan kontrak API sendiri: BBTech Laptop Tool menghantar perkakasan yang dikesan bagi setiap laptop ke API penerimaan ITMS, dengan penghantaran idempoten dan baris gilir semakan kakitangan (dalam production sejak 8 November 2026); RPOMS Print Engine mencetak label peranti melalui relaynya dan melaporkan hasil pencetak sebenar kembali (dalam production sejak 4 Oktober 2026); RPOMS menghantar pesanan penghantaran yang lengkap melalui API pelayan-ke-pelayan bertandatangan HMAC; dan Inspection Hub, pelayan yang saya jalankan pada mesin Ubuntu yang dihoskan sendiri, memberikan ITMS sejarah perkakasan setiap laptop, permintaan imbasan dan pemulangan pelanggan (dua ini pada cabang pembangunan, diuji di staging). ITMS juga membawa carian peranti, tuntutan waranti, papan pemuka yang boleh disesuaikan dan modul B2B untuk sebut harga, invois, pesanan penghantaran dan pesanan pembelian. Ia bermula sebagai Stock Tracker dalaman, buku kerja Excel yang saya selenggara sejak Julai 2025; seorang pembangun lain di syarikat itu membina versi web pertama pada 2026, dan saya telah membangunkan modul dan integrasinya sejak itu.",
  "hrOverview": {
    "valueProposition": "Platform inventori yang berkembang daripada penjejak Excel operasi kepada aplikasi web Next.js dan Supabase, yang kini saya bangunkan: penerimaan perkakasan daripada Laptop Tool, cetakan label terus, tuntutan waranti, dan modul operasi B2B dengan integrasi RPOMS dan Inspection Hub.",
    "role": "Pembangun: Modul, Integrasi & Automasi Excel",
    "roleScope": "Formula Excel dan VBA; API penerimaan Laptop Tool dan baris gilir semakan; integrasi Print Engine; papan pemuka dan tuntutan waranti; modul operasi B2B; integrasi RPOMS dan Inspection Hub",
    "context": "Syarikat teknologi Malaysia yang mantap, Cyberjaya. Versi web pertama dibina oleh seorang pembangun lain di syarikat itu; saya telah membangunkan modul dan integrasi baharunya sejak akhir 2026.",
    "highlights": [
      "Menambah baik Stock Tracker (Excel) dalaman dengan formula SKU kumpulan dinamik (LET, TEXTJOIN), semakan kod bar pendua dan log VBA bagi setiap perubahan status",
      "Membina penerimaan perkakasan daripada BBTech Laptop Tool: API dengan penghantaran idempoten, pemadanan pendua perkakasan dan baris gilir semakan kakitangan, di-deploy ke production pada 8 November 2026",
      "Menyambungkan ITMS kepada RPOMS Print Engine saya untuk cetakan label terus, dengan eksport CSV, di-deploy pada 4 Oktober 2026 (commit 0f67de6)",
      "Menambah papan pemuka yang boleh disesuaikan, tuntutan waranti dengan pautan tuntutan boleh dikongsi, carian peranti dan cetakan pukal (pada main sejak 27 November 2026)",
      "Membina modul operasi B2B: sebut harga, invois proforma, pesanan penghantaran dan pembelian, nota kredit, PDF yang dijana pelayan, wizard import Excel dengan dry run, penuaan belum terima dan pusat sandaran serta pemulihan, diuji di staging pada Disember 2026",
      "Membina sisi ITMS bagi API pesanan penghantaran bertandatangan untuk RPOMS dan bagi sejarah perkakasan laptop daripada Inspection Hub; 539 ujian automatik lulus dalam CI pada 13 Disember 2026",
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Vitest",
      "Microsoft Excel / VBA",
      "Web Bluetooth (melalui Print Engine)",
    ],
  },
  "role": "Pembangun: Modul, Integrasi & Automasi Excel",
  "roleScope": "Formula Excel dan VBA; API penerimaan Laptop Tool dan baris gilir semakan; integrasi Print Engine; papan pemuka dan tuntutan waranti; modul operasi B2B; integrasi RPOMS dan Inspection Hub",
  "period": "2025 – kini (penjejak Excel Julai 2025; aplikasi web 2026; modul dan integrasi saya sejak Okt 2026)",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "home": {
    "line": "Platform inventori untuk operasi laptop yang dibaik pulih, berkembang daripada aliran kerja Excel kepada aplikasi web yang bersambung.",
    "points": [
      "API penerimaan Laptop Tool dan baris gilir semakan kakitangan, dalam production sejak November 2026",
      "Cetakan label terus melalui Print Engine, tuntutan waranti dan papan pemuka yang boleh disesuaikan",
      "Dokumen B2B dan penyegerakan pesanan penghantaran RPOMS, dibina dan diuji di staging",
      "539 ujian automatik lulus dalam CI",
    ],
  },
  "image": {
    "alt": "Logo ITMS Inventory Management System",
  },
  "shareImage": {
    "alt": "Logo ITMS Inventory Management System",
  },
  "ecosystem": {
    "label": "Sistem berkaitan",
    "systems": [
      {
        "relation": "Cetakan label, dalam production",
        "summary": "Stesen kerja cetakan label Web Bluetooth saya. ITMS membuka halaman relaynya untuk mencetak label QR peranti; Print Engine memacu pencetak dan melaporkan hasil sebenar kembali.",
      },
      {
        "relation": "Penerimaan perkakasan, dalam production",
        "summary": "Utiliti QC Windows mudah alih menghantar perkakasan yang dikesan bagi setiap laptop ke API penerimaan ITMS, atau sebagai satu kod QR untuk penerimaan luar talian, di mana kakitangan menyemaknya sebelum peranti dicipta.",
      },
      {
        "relation": "Pesanan penghantaran, sisi penerimaan diuji di staging",
        "summary": "ITMS menerima pesanan penghantaran RPOMS yang lengkap melalui API pelayan-ke-pelayan bertandatangan, dengan dokumen rasmi dilampirkan; kakitangan memadankan, meluluskan dan mencetaknya dalam ITMS.",
      },
      {
        "relation": "Sejarah perkakasan; Hub berada dalam production",
        "summary": "Sisi pelayan Laptop Tool menyimpan setiap imbasan dan perubahan perkakasan setiap laptop. ITMS menunjukkan sejarah itu pada peranti, boleh meminta imbasan baharu dan membuka pemulangan pelanggan, tanpa membenarkan data Hub mencipta atau mengubah peranti.",
      },
    ],
  },
  "tech": [
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Vitest",
    "Microsoft Excel / MS365",
    "Makro VBA",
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
      "label": "Aplikasi web",
      "items": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL, keselamatan peringkat baris)",
        "Vitest",
      ],
    },
    {
      "label": "Modul yang saya bina",
      "items": [
        "API penerimaan Laptop Tool dan baris gilir semakan",
        "Papan pemuka yang boleh disesuaikan",
        "Tuntutan waranti",
        "Dokumen B2B dan PDF yang dijana pelayan",
        "Wizard import Excel / CSV",
        "Pusat sandaran dan pemulihan",
      ],
    },
    {
      "label": "Integrasi (kerja saya)",
      "items": [
        "Relay RPOMS Print Engine",
        "Pesanan penghantaran RPOMS (API bertandatangan HMAC)",
        "Sejarah perkakasan Inspection Hub",
        "BBTech Laptop Tool (API dan QR luar talian)",
      ],
    },
  ],
  "highlights": [
    "Empat sistem disambungkan dengan ITMS melalui API: penerimaan perkakasan Laptop Tool dan cetakan label Print Engine dalam production; pesanan penghantaran RPOMS (bertandatangan HMAC) dan sejarah perkakasan Inspection Hub diuji di staging",
    "Operasi pada mulanya berjalan menggunakan Stock Tracker dalaman, buku kerja Excel dengan makro yang saya tambah baik dengan penjanaan SKU kumpulan dinamik dan pengelogan status VBA automatik",
    "ITMS web pertama dibina daripada proses itu oleh seorang pembangun lain di syarikat pada 2026; saya beralih daripada menyelesaikan masalahnya kepada membangunkan modul baharunya",
    "Penerimaan Laptop Tool ke production pada 8 November 2026: penghantaran idempoten, pemadanan pendua perkakasan dan baris gilir semakan, jadi tiada laptop memasuki inventori tanpa diluluskan oleh seseorang",
    "Cetakan label terma terus melalui Print Engine saya, daripada borang peranti baharu, butiran peranti dan laci peranti (commit 0f67de6)",
    "Modul operasi B2B untuk sebut harga, invois proforma, pesanan penghantaran dan pembelian serta nota kredit, dengan PDF yang dijana pelayan, wizard import yang tidak sekali-kali menggabungkan dua pelanggan tanpa pengesahan, dan pusat sandaran serta pemulihan",
    "API bertandatangan untuk pesanan penghantaran daripada RPOMS dan sejarah perkakasan laptop daripada Inspection Hub, dengan ITMS mengekalkan pemilikan rekodnya sendiri",
  ],
  "workflow": [
    "Penjejak stok Excel digunakan setiap hari",
    "Versi web pertama oleh pembangun lain",
    "Penerimaan Laptop Tool dan baris gilir semakan",
    "Cetakan label melalui Print Engine",
    "Papan pemuka, tuntutan waranti dan operasi B2B",
    "Pesanan penghantaran daripada RPOMS, sejarah perkakasan daripada Inspection Hub",
  ],
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "ITMS ialah sistem pengurusan inventori untuk operasi peranti yang dibaik pulih di syarikat teknologi itu: peranti diterima, dikenal pasti melalui SKU kod bar dan SKU kumpulan, digerakkan melalui peringkatnya, dan dijual atau dikendalikan di bawah waranti. Ia kini juga merangkumi dokumen perniagaan di sekitar jualan itu, dan ia merupakan tempat sistem lain syarikat teknologi itu menyerahkan data mereka. Halaman ini menerangkan bagaimana ia sampai ke tahap itu dan apa peranan saya di dalamnya, yang berkembang dari satu fasa ke fasa yang lain.",
      ],
      "note": "Versi pertama aplikasi web ditulis oleh seorang pembangun lain di syarikat itu. Modul dan integrasi yang diterangkan di halaman ini adalah milik saya; bahagian dalaman sistem tidak ditunjukkan kerana ia perisian dalaman syarikat.",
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
        "Sebuah syarikat teknologi Malaysia yang mantap kemudian memindahkan aliran kerja itu ke aplikasi web. Pada masa itu saya terikat dengan projek syarikat yang lain, jadi seorang pembangun lain membina ITMS web pertama: aplikasi Next.js, TypeScript dan Supabase yang merangkumi peranti, penjanaan SKU, jualan, waranti, ahli, sejarah audit dan laporan.",
        "Saya tidak menulis versi pertama itu, dan portfolio ini tidak mendakwanya. Sebaik sahaja ia dikeluarkan saya kembali terlibat, mulanya menyelesaikan masalah dan membaiki isu semasa pasukan menggunakannya, kemudian membina bahagian baharunya.",
      ],
    },
    {
      "heading": "Penerimaan perkakasan daripada Laptop Tool",
      "body": [
        "Laptop dahulunya ditaip ke dalam inventori dengan tangan, dan tag stok yang dijana menyembunyikan fakta bahawa laptop yang sama telah kembali untuk pembaikpulihan kedua. BBTech Laptop Tool sudah membaca nombor siri firmware dan perkakasan laptop; saya membina sisi ITMS yang menerimanya.",
        "Laptop tiba sama ada melalui API penerimaan, di mana setiap penghantaran membawa ID permintaannya sendiri supaya cubaan semula tidak boleh mencipta rekod kedua, atau sebagai satu kod QR yang diimbas di meja untuk laptop tanpa rangkaian. Tiada apa-apa yang terus masuk ke inventori: penghantaran mendarat dalam baris gilir semakan, dipadankan dengan perkakasan sedia ada untuk menangkap pendua, dan kakitangan membuat keputusan. Ia pergi ke production pada 8 November 2026.",
      ],
    },
    {
      "heading": "Menyelesaikan cetakan label",
      "body": [
        "Cetakan label ialah salah satu masalah yang saya ambil alih, dan pengurus saya meminta saya menyelesaikannya. Daripada menampalnya di dalam ITMS, saya membina RPOMS Print Engine: stesen kerja pelayar milik saya sendiri yang dibangunkan secara bebas, yang memacu pencetak terma NIIMBOT B1 Pro melalui Web Bluetooth, dengan modul label peranti untuk label QR syarikat teknologi itu dan halaman relay yang digunakan oleh aplikasi lain untuk mencetak.",
        "Saya membina bahagian ITMS untuk integrasi itu, yang digabungkan dan di-deploy pada 4 Oktober 2026 (commit 0f67de6): servis cetakan kecil yang mengesahkan SKU kod bar dan SKU kumpulan sesebuah peranti dan membuka relay, serta butang cetak pada borang peranti baharu, butiran peranti dan drawer peranti, berserta butang persediaan pencetak dalam pengepala peranti. ITMS tidak pernah berkomunikasi dengan pencetak; Print Engine yang terbuka dan bersambung yang melakukannya, dan melaporkan hasil sebenar kembali. Cetakan pukal dan penunjuk status pencetak menyusul pada November.",
      ],
    },
    {
      "heading": "Papan pemuka, waranti dan operasi B2B",
      "body": [
        "Pada main sejak 27 November 2026: papan pemuka yang widgetnya disusun dan disimpan oleh setiap orang, tuntutan waranti dengan halaman tuntutan awam dan pautan tuntutan boleh dikongsi, carian peranti dengan carian varian model, dan pelaporan perniagaan.",
        "Bahagian terbesar ialah modul operasi B2B, dibina pada cabang pembangunan dan diuji di staging pada Disember 2026. Ia merangkumi sebut harga, invois proforma, pesanan penghantaran, pesanan pembelian dan nota kredit, setiap satu dengan nomboran sendiri, dan menghasilkan dokumen rasmi syarikat sebagai PDF di pelayan daripada templat berversi. Wizard import Excel dan CSV membawa masuk sejarah yang disimpan pasukan dalam hamparan: dry run menyenaraikan setiap baris yang memerlukan keputusan terlebih dahulu, dan ia tidak pernah menggabungkan dua ejaan pelanggan, atau menganggap dokumen pelanggan lain sebagai rekod yang sama, tanpa seseorang mengesahkannya. Penyata pelanggan, penuaan belum terima, susulan sebut harga dan gambaran pengurusan berada di atasnya, dan pusat sandaran serta pemulihan menyemak bahawa sandaran dibuat dan menyatakannya dengan jelas apabila satu gagal.",
        "Akses adalah berasaskan kebenaran dan disemak di pelayan, jadi tindakan yang pelayan akan tolak tidak ditawarkan pada mulanya.",
      ],
    },
    {
      "heading": "Integrasi: RPOMS dan Inspection Hub",
      "body": [
        "ITMS kini mempunyai sisi penerimaan untuk pesanan penghantaran daripada RPOMS, platform operasi yang saya bina untuk program router. Setiap permintaan ditandatangani dengan rahsia dikongsi dan cap masa, ID rekod RPOMS dan bukannya nombor DO yang dicetak mengenal pasti pesanan, dan nombor revisi membezakan cubaan semula daripada perubahan sebenar. ITMS menyimpan dokumen rasmi pertama yang diterimanya bagi setiap revisi dan tidak pernah menggantikannya, dan tidak pernah menghubungi RPOMS kembali. Kakitangan memadankan, meluluskan dan mencetak pesanan dalam ITMS. Sisi penerimaan diuji di staging pada Disember 2026; sisi penghantaran dalam RPOMS belum dikeluarkan.",
        "Inspection Hub, sisi pelayan BBTech Laptop Tool saya dan dalam production sejak Disember 2026, menyimpan sejarah perkakasan setiap laptop yang diimbas oleh Tool. ITMS menunjukkan sejarah itu pada peranti, boleh meminta Hub melakukan imbasan baharu, dan membuka pemulangan pelanggan bersama tuntutan warantinya. Laptop dipautkan kepada peranti hanya pada nombor siri firmware yang tepat, atau pada nombor aset apabila nombor siri tidak bercanggah; apabila dua calon sepadan, tiada apa-apa dipautkan dan pentadbir memilih. Data Hub tidak pernah mencipta atau mengubah peranti, dan ITMS hanya menghantar nombor rujukan dan sebab yang ditaip kakitangan kepada Hub, tidak pernah nama, telefon, alamat atau harga pelanggan.",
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
      "detail": "Digunakan di sebuah syarikat teknologi Malaysia yang mantap. Versi pertama oleh seorang pembangun lain di syarikat itu; saya membangunkan modul dan integrasi baharunya.",
    },
    {
      "label": "API penerimaan Laptop Tool & baris gilir semakan",
      "detail": "Di-deploy ke production pada 8 November 2026: penghantaran idempoten, penerimaan QR luar talian, pemadanan pendua perkakasan dan baris gilir semakan kakitangan.",
    },
    {
      "label": "Cetakan label melalui Print Engine",
      "detail": "Di-deploy pada 4 Oktober 2026 (commit 0f67de6); butang cetak pada drawer peranti, butiran dan borang peranti baharu, serta eksport CSV.",
    },
    {
      "label": "Papan pemuka, tuntutan waranti dan carian peranti",
      "detail": "Pada main sejak 27 November 2026, di-commit daripada pelayan yang sedang berjalan.",
    },
    {
      "label": "Modul operasi B2B",
      "detail": "Dibina pada cabang pembangunan dan diuji di staging pada Disember 2026; belum dikeluarkan ke production.",
    },
    {
      "label": "Penyegerakan pesanan penghantaran RPOMS",
      "detail": "Sisi penerimaan ITMS bagi API pelayan-ke-pelayan bertandatangan, diuji di staging pada Disember 2026; penghantar RPOMS dan keluaran production masih belum ada.",
    },
    {
      "label": "Sejarah perkakasan Inspection Hub",
      "detail": "Sisi ITMS dibina pada cabang pembangunan pada Disember 2026; Hub sendiri telah berada dalam production sejak 5 Disember 2026.",
    },
    {
      "label": "Suite ujian automatik",
      "detail": "539 ujian lulus dan 1 dilangkau merentas 51 fail ujian, dengan binaan yang berjaya, dalam larian CI 13 Disember 2026 pada cabang pembangunan.",
    },
  ],
  "facts": [
    {
      "label": "ujian automatik lulus",
      "value": "539",
    },
    {
      "label": "sistem berkaitan, 2 dalam production",
      "value": "4",
    },
    {
      "label": "jenis dokumen B2B",
      "value": "5",
    },
  ],
  "limitations": [
    "ITMS ialah perisian dalaman syarikat, jadi tiada pautan awam atau tangkapan skrin.",
    "Penjejak Excel adalah dalaman dan mengandungi data operasi, jadi ia diterangkan dan bukan ditunjukkan.",
    "Modul B2B serta integrasi RPOMS dan Inspection Hub belum berada dalam production. CI pada main terakhir gagal pada langkah binaan (27 November 2026); cabang pembangunan melepasi ujian dan binaan.",
  ],
  "confidentialNotice": "ITMS ialah perisian dalaman syarikat teknologi itu. Versi web pertamanya dibangunkan oleh seorang pembangun lain di syarikat itu; halaman ini menerangkan penjejak Excel yang saya usahakan dan modul serta integrasi yang saya bina, pada tahap yang selamat untuk dikongsi secara awam, tanpa tangkapan skrin dalaman, data atau kelayakan akses.",
  "roadmap": [
    "Keluarkan modul operasi B2B dan penyegerakan pesanan penghantaran RPOMS dari staging ke production.",
    "Sambungkan ITMS kepada Inspection Hub production supaya sejarah perkakasan dan pemulangan pelanggan muncul pada setiap peranti, dan keluarkan sisi penghantaran RPOMS.",
    "Sahkan cetakan label di barisan dengan pencetak sebenar merentas satu kelompok penuh.",
  ],
  "links": [
    {
      "label": "Kajian kes RPOMS Print Engine",
    },
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Kajian kes BBTech Laptop Tool",
    },
    {
      "label": "Kajian kes Inspection Hub",
    },
  ],
};
