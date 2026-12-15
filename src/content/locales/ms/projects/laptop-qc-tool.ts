// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Laptop QC & SMBIOS Tool: QC Perkakasan Mudah Alih",
  "fullName": "Laptop QC & SMBIOS Tool: QC Perkakasan Mudah Alih & Audit Pembaikpulihan",
  "tagline": "Utiliti WPF .NET Framework tanpa pemasangan yang mengekstrak pengecam SMBIOS yang tidak boleh diubah dan merekod sejarah QC pada peranti.",
  "summary": "Utiliti Windows mudah alih yang dibina dengan C# dan WPF di atas .NET Framework 4.7.2 untuk juruteknik pembaikpulihan. Ia menggantikan penaipan spesifikasi secara manual yang mudah tersilap dengan pengekstrakan terus melalui Win32 WMI dan SMBIOS untuk nombor siri papan induk, UUID, CPU, RAM, kesihatan bateri dan metrik SMART pemacu. Ia menyelenggara jurnal pemeriksaan tersulit pada peranti dalam ProgramData, menjana kelulusan QC yang standard, dan menghubungkan perkakasan fizikal dengan aplikasi web inventori ITMS. Sejak v1.4.0 ia dipasangkan dengan pelayan pusat, API ASP.NET Core 8 dengan PostgreSQL. Nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan terhadap PostgreSQL, semuanya lulus pada 25 November 2026.",
  "hrOverview": {
    "valueProposition": "Utiliti desktop .NET Framework tanpa pemasangan yang mengekstrak nombor siri perkakasan SMBIOS yang tidak boleh diubah, kesihatan bateri dan log audit QC tersulit.",
    "role": "Pembangun Tunggal",
    "roleScope": "Seni bina, abstraksi perkakasan WMI/SMBIOS, UI WPF MVVM, jurnal tempatan tersulit, dan kejuruteraan ujian (nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan).",
    "context": "Barisan pengeluaran pembaikpulihan syarikat.",
    "highlights": [
      "Menghapuskan ralat kemasukan spesifikasi secara manual dengan mengekstrak identiti perkakasan yang tidak boleh diubah terus daripada BIOS/SMBIOS",
      "Mereka bentuk jurnal audit JSON tersulit pada peranti untuk mengesan pemulangan berulang dan mencegah gangguan",
      "Nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan lulus pada 25 November 2026, mengesahkan penghuraian perkakasan, peraturan pengesahan dan storan kriptografi",
    ],
    "technologies": [
      "C#",
      ".NET Framework 4.7.2",
      "WPF",
      "Win32 WMI / SMBIOS",
      "xUnit",
      "Penyulitan AES",
    ],
  },
  "role": "Pembangun Tunggal",
  "period": "2026",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "confidentialNotice": "Dibina untuk operasi pembaikpulihan syarikat. Seni bina sistem dan metrik ujian dilaporkan; endpoint operasi proprietari dan kunci juruteknik tidak disertakan.",
  "image": {
    "alt": "Logo Laptop QC & SMBIOS Tool",
  },
  "facts": [
    {
      "label": "Ujian klien yang direkodkan dalam nota keluaran v1.6.0",
      "value": "771",
    },
    {
      "label": "Pemasang yang diperlukan (fail boleh laku USB mudah alih)",
      "value": "0",
    },
    {
      "label": "Pengekstrakan identiti perkakasan SMBIOS",
      "value": "100%",
    },
  ],
  "tech": [
    "C#",
    ".NET Framework 4.7.2",
    "WPF",
    "Win32 API",
    "WMI / SMBIOS",
    "ASP.NET Core 8",
    "PostgreSQL",
    "xUnit",
  ],
  "techGroups": [
    {
      "label": "Aplikasi & UI",
      "items": [
        "C#",
        ".NET Framework 4.7.2",
        "WPF",
        "Corak MVVM",
      ],
    },
    {
      "label": "Abstraksi Perkakasan",
      "items": [
        "Win32_BaseBoard",
        "Win32_BIOS",
        "Win32_DiskDrive",
        "Win32_Battery",
        "SMBIOS UUID",
      ],
    },
    {
      "label": "Keselamatan & Storan",
      "items": [
        "Jurnal JSON dilindungi pada peranti",
        "Penyulitan DPAPI / AES",
        "System.Text.Json",
      ],
    },
    {
      "label": "Pelayan pusat",
      "items": [
        "API ASP.NET Core 8",
        "PostgreSQL",
        "Docker Compose",
      ],
    },
    {
      "label": "Ujian & Kualiti",
      "items": [
        "xUnit",
        "771 ujian klien dan 23 ujian pelayan direkodkan dalam nota keluaran v1.6.0",
      ],
    },
  ],
  "highlights": [
    "Mengikat rekod pembaikpulihan kepada nombor siri papan induk dan BIOS yang tidak boleh diubah, bukan kepada nama OS yang sementara",
    "Mengautomasikan inventori perkakasan penuh: teras CPU, modul RAM, kehausan bateri (kapasiti reka bentuk berbanding kapasiti penuh), dan kesihatan NVMe",
    "Menyelenggara jurnal audit tersulit append-only dalam ProgramData untuk mengenal pasti mesin yang kembali untuk waranti atau pembaikan",
    "Ujian automatik merangkumi fallback penghuraian perkakasan, kes sempadan dan integriti kriptografi; nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan lulus pada 25 November 2026",
  ],
  "workflow": [
    "Pasang USB pada laptop dibaik pulih yang masuk dan lancarkan satu fail boleh laku yang serba lengkap",
    "Utiliti menanya Win32 WMI dan SMBIOS untuk mendapatkan nombor siri BIOS, UUID papan induk, CPU, memori dan kesihatan pemacu",
    "Juruteknik menjalankan senarai semak QC interaktif: ujian paparan, matriks papan kekunci, kamera web, audio, port dan ujian bateri",
    "Menjana laporan QC yang disahkan, menandatangani log tempatan tersulit, dan memformat muatan untuk pengambilan ke inventori ITMS",
  ],
  "sections": [
    {
      "heading": "Cabaran Pembaikpulihan",
      "body": [
        "Sebelum ini, juruteknik pembaikpulihan terpaksa menyalin secara manual tahap pemproses, kapasiti memori, peratusan kehausan bateri dan nombor siri ke dalam borang inventori. Kesilapan manusia menyebabkan kod stok tidak sepadan, spesifikasi tersalah label, dan ketidakupayaan untuk mengesan apabila laptop fizikal yang sama kembali ke fasiliti selepas tuntutan waranti.",
        "Tambahan pula, skrin tetapan Windows standard sering menyembunyikan had perkakasan yang kritikal: kelajuan turbo dinamik menyamarkan frekuensi asas, dan tag aset peringkat perisian terpadam sepenuhnya setiap kali pemacu diformat semula.",
        "Laptop QC & SMBIOS Tool dibangunkan sebagai fail boleh laku Windows tunggal tanpa pemasangan (WPF di atas .NET Framework 4.7.2, yang sudah dipasang pada Windows 10 dan 11) yang dijalankan terus daripada pemacu USB juruteknik untuk mengautomasikan pemprofilan perkakasan dan menguatkuasakan jejak audit kawalan kualiti yang tidak boleh diubah.",
      ],
    },
    {
      "heading": "Kejuruteraan Identiti Perkakasan",
      "body": [
        "Daripada mempercayai nama mesin Windows yang boleh disunting pengguna atau tag aset yang dijana, alat ini menanya penyedia Win32 WMI peringkat rendah dan jadual SMBIOS mentah untuk mendapatkan identiti perkakasan pengeluar yang tidak boleh diubah: nombor siri BIOS (Win32_BIOS.SerialNumber), nombor siri papan induk (Win32_BaseBoard.SerialNumber) dan UUID sistem (Win32_ComputerSystemProduct.UUID).",
        "Jika pengeluar papan induk mengisi rentetan pemegang tempat generik (seperti 'Default string', 'None' atau 'To be filled by O.E.M.'), enjin mengaktifkan pepohon fallback heuristik yang menggabungkan alamat MAC kekal adapter rangkaian (Win32_NetworkAdapter.MACAddress) dan ID peranti pengawal storan untuk menjamin pengenalan mesin yang deterministik merentas kitaran pembaikpulihan.",
      ],
    },
    {
      "heading": "Aliran Kerja Ujian QC Interaktif",
      "body": [
        "Selain pemeriksaan perkakasan pasif, alat ini membimbing juruteknik melalui urutan kawalan kualiti interaktif sebelum meluluskan sesuatu unit untuk dibungkus:",
        "1. Matriks Paparan: Mengitar isian penuh skrin RGB dan putih/hitam padu untuk mendedahkan piksel tersekat, kebocoran lampu latar dan kesan tekanan IPS.",
        "2. Matriks Papan Kekunci: Menggunakan cangkuk input Win32 mentah untuk menjejak kitaran tekan dan lepas setiap kekunci dalam susun atur visual interaktif, mengenal pasti kekunci mati dan ghosting.",
        "3. Kesihatan & Kemerosotan Bateri: Menanya Win32_Battery untuk membandingkan DesignCapacity dengan FullChargeCapacity, mengira peratusan kehausan dan memberi amaran jika kesihatan jatuh di bawah ambang pembaikpulihan (biasanya 80%).",
        "4. Audio & Port: Menjalankan pengesahan nada audio loopback dan penghitungan port USB aktif.",
      ],
    },
    {
      "heading": "Jurnal Tersulit pada Peranti",
      "body": [
        "Untuk menyediakan rekod yang menunjukkan sebarang gangguan tanpa bergantung pada ketersediaan rangkaian, setiap mesin menulis jurnal JSON kriptografi append-only yang disimpan dalam C:\\ProgramData\\EnterpriseOrg\\LaptopTool\\. Muatan dilindungi menggunakan Windows DPAPI (ProtectedData.Protect dengan skop DataProtectionScope.LocalMachine).",
        "Apabila sesebuah mesin diimbas semula beberapa bulan kemudian, alat ini serta-merta mengesan kitaran pembaikpulihan terdahulu, kadar kemerosotan bateri dan pengesahan juruteknik yang lepas, sekali gus mencegah tuntutan waranti palsu atau kecacatan berulang yang tidak diselesaikan.",
      ],
    },
    {
      "heading": "Kitaran Hayat, Pelayan Pusat dan Kebolehjejakan",
      "body": [
        "Versi 1.3.0 hingga 1.6.0, bertarikh 25 November 2026 dalam changelog dan diterbitkan sebagai keluaran v1.6.0 pada 27 November 2026, menjadikan alat pemeriksaan ini rekod kitaran hayat laptop. Setiap laptop bergerak daripada diterima melalui perkakasan, perisian dan QC hingga sedia untuk dihantar, dengan gelung kerja semula: ujian yang gagal dibaiki dan diuji semula, dan QC boleh memulangkan laptop ke peringkat perkakasan atau perisian. QC ialah gerbangnya: kelulusan hanya mungkin apabila setiap item perkakasan, perisian dan senarai semak yang diwajibkan telah lulus, dan perubahan perkakasan yang dikesan selepas kelulusan QC membatalkan kelulusan itu sehingga QC mengesahkan semula.",
        "Sejak v1.4.0 alat ini dipasangkan dengan pelayan pusat: API ASP.NET Core 8 dengan PostgreSQL, dijalankan dengan Docker Compose, yang menyemak semula setiap rekod yang dimuat naik terhadap datanya sendiri. Muatan ITMS kini membawa rekod kebolehjejakan dengan hash SHA-256 yang disemak oleh alat ini terhadap resit yang dipulangkan oleh ITMS; ketidaksepadanan dikira sebagai tidak dihantar.",
      ],
    },
    {
      "heading": "Ujian dan Pengesahan",
      "body": [
        "Nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan terhadap PostgreSQL, semuanya lulus pada 25 November 2026; tiada larian CI yang mengesahkan angka itu. Angka terakhir daripada CI ialah 596 ujian xUnit pada 29 Oktober 2026. Ujian mengesahkan penghurai fallback WMI, pengiraan nisbah aspek paparan, ujian sentuhan matriks papan kekunci, pengiraan kehausan bateri dan pensirian muatan kriptografi.",
        "Ujian automatik mengesahkan bahawa setiap rentetan pemegang tempat OEM yang diketahui mencetuskan hierarki fallback UUID dan MAC dengan betul, memastikan cap jari peranti kekal deterministik walaupun pada firmware yang dilucutkan atau diubah suai.",
      ],
    },
  ],
  "status": [
    {
      "label": "Enjin pengekstrakan perkakasan (BIOS, papan induk, RAM, bateri)",
      "detail": "Lapisan pertanyaan WMI terus dengan heuristik fallback untuk jadual khusus OEM.",
    },
    {
      "label": "GUI WPF & aliran kerja QC juruteknik",
      "detail": "Skrin ujian interaktif untuk paparan, papan kekunci, audio dan kehausan bateri.",
    },
    {
      "label": "Jurnal audit tersulit pada peranti",
      "detail": "Storan tempatan tersulit append-only yang mengekalkan sejarah pembaikpulihan penuh.",
    },
    {
      "label": "Suite ujian xUnit automatik",
      "detail": "596 ujian lulus dalam CI pada 29 Oktober 2026, mengesahkan model perkakasan, validator dan storan kriptografi. Nota keluaran v1.6.0 merekodkan 771 ujian klien dan 23 ujian pelayan lulus pada 25 November 2026, yang tidak disahkan oleh mana-mana larian CI.",
    },
    {
      "label": "Penyambung pengangkutan API ITMS terus",
      "detail": "Dikeluarkan dalam v1.1.0 (29 Oktober 2026), menghantar ke API permintaan ITMS dengan pengesahan kunci; bahagian ITMS telah berada dalam production sejak 8 November 2026.",
    },
    {
      "label": "Pengambilan QR JSON UTF-8 dan kesihatan SSD (v1.2.0)",
      "detail": "Dikeluarkan pada 6 November 2026: satu format QR JSON UTF-8 tanpa mampatan bersaiz untuk imbasan pantas pada skrin, serta kehausan dan kesihatan SSD untuk pemacu NVMe, SATA dan eMMC.",
    },
    {
      "label": "Kitaran hayat, gerbang QC dan muatan kebolehjejakan (v1.3.0 hingga v1.6.0)",
      "detail": "Diterbitkan sebagai keluaran v1.6.0 pada 27 November 2026. Nota keluaran merekodkannya sebagai dilaksanakan dari hujung ke hujung dan disahkan oleh ujian automatik serta larian live klien ke pelayan ke PostgreSQL, dengan penerimaan secara langsung pada laptop sebenar masih belum dilakukan.",
    },
    {
      "label": "Pelayan pusat (API ASP.NET Core 8 dengan PostgreSQL)",
      "detail": "Berada dalam repositori sejak v1.4.0 dengan Docker Compose dan migrasi. Belum di-deploy setakat yang direkodkan oleh repositori: auditnya pada 25 November 2026 menyenaraikan deployment pelayan di belakang TLS sebagai masih belum dilakukan.",
    },
  ],
  "limitations": [
    "Direka khusus untuk sistem Windows 10/11 x64; tidak berjalan pada Linux atau macOS.",
    "Sesetengah papan induk generik white-label melaporkan nombor siri pemegang tempat ('To be filled by O.E.M.'), yang mencetuskan fallback MAC/UUID.",
    "Penyegerakan awan ITMS terus memerlukan kesambungan rangkaian di lantai operasi, atau beralih kepada jurnal tempatan tersulit.",
    "Angka ujian v1.6.0 datang daripada nota keluaran, bukan daripada larian CI, dan nota yang sama merekodkan bahawa penerimaan secara langsung pada laptop sebenar masih belum dilakukan.",
  ],
  "roadmap": [
    "Penjanaan cetakan label kod bar automatik melalui relay RPOMS Print Engine",
    "Penyambung muat naik automatik OAuth2 ITMS terus",
    "Penanda aras lengkung beban nyahcas bateri bersepadu",
  ],
  "links": [
    {
      "label": "Kajian Kes ITMS",
    },
  ],
};
