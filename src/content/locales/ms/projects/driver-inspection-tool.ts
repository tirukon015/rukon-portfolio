// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Alat Automatik Pemeriksaan & Pembaikan Driver Laptop",
  "fullName": "Automated Laptop Driver Inspection & Repair Tool: pemeriksaan driver dan pembaikan daripada sumber rasmi",
  "tagline": "Tekan Start Inspection, lihat setiap driver yang tiada, generik atau lapuk, dan baikinya daripada sumber rasmi sahaja.",
  "summary": "Aplikasi desktop Windows 10 dan 11 untuk barisan pembaikpulihan laptop syarikat teknologi itu, ditulis dalam Python dengan PySide6. Satu laluan PowerShell dan WMI baca sahaja mengumpul identiti laptop dan setiap peranti, mengelaskan setiap satu ke dalam kategori perkakasan, menggred driver-nya sebagai OK, tiada, ralat, dilumpuhkan, generik atau lapuk, dan menentukan pakej yang betul daripada katalog Lenovo, Dell dan HP atau Windows Update. Fix Driver Issues menjalankan cari, muat turun, pasang dan sahkan di belakang senarai benar HTTPS dengan semakan hash dan Authenticode, dan melaporkan Installed hanya apabila Windows mengesahkannya. Laporan dieksport sebagai PDF, TXT, CSV dan JSON, sejarah disimpan dalam SQLite tempatan, dan alat ini dihantar sebagai pemasang dan sebagai EXE tunggal mudah alih untuk pemacu USB syarikat. Versi 1.0.0 dengan 98 ujian automatik.",
  "hrOverview": {
    "valueProposition": "Alat pemeriksaan desktop yang mencari dan membaiki masalah driver pada laptop yang dibaik pulih daripada sumber rasmi sahaja, dengan laporan bagi setiap mesin.",
    "role": "Pembangun Tunggal",
    "roleScope": "Reka bentuk dan pelaksanaan: pengumpulan dan pengelasan perkakasan, adapter penentuan driver, keselamatan muat turun dan pemasangan, aliran kerja pengesahan, antara muka Qt, pembungkusan dan dokumentasi.",
    "context": "Operasi pembaikpulihan dan pengujian laptop syarikat.",
    "highlights": [
      "Mengelaskan setiap peranti laptop ke dalam kategori perkakasan daripada satu laluan WMI baca sahaja, dengan imbasan ThinkPad sebenar yang dirakam sebagai fixture ujian",
      "Menentukan driver daripada sumber rasmi sahaja, dengan firmware dikecualikan daripada pemasangan automatik dan pakej tidak bertandatangan disekat",
      "Menghantar pemasang 1.0.0 dan EXE tunggal mudah alih, dengan 98 ujian automatik yang tidak pernah memasang driver atau mengubah Windows",
    ],
    "technologies": [
      "Python 3",
      "PySide6 (Qt)",
      "PowerShell / WMI",
      "Windows Update Agent",
      "pnputil",
      "SQLite",
      "PyInstaller",
    ],
  },
  "role": "Pembangun Tunggal",
  "period": "2026",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "confidentialNotice": "Alat dalaman syarikat: kodnya tidak awam dan tiada data pemeriksaan yang ditunjukkan. Angka di halaman ini datang daripada dokumentasi repositori dan suite ujiannya.",
  "tech": [
    "Python 3",
    "PySide6 (Qt Widgets)",
    "PowerShell / WMI",
    "Windows Update Agent",
    "pnputil",
    "Authenticode",
    "SQLite",
    "PyInstaller",
    "Inno Setup",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Python 3",
        "PySide6 (Qt Widgets)",
        "Worker QThreadPool",
        "Ikon SVG Lucide",
        "Sejarah dalam SQLite",
      ],
    },
    {
      "label": "Integrasi Windows",
      "items": [
        "PowerShell / WMI dan CIM",
        "COM API Windows Update Agent",
        "pnputil",
        "expand.exe",
        "Get-AuthenticodeSignature",
      ],
    },
    {
      "label": "Pembungkusan",
      "items": [
        "PyInstaller satu folder dan EXE mudah alih",
        "Pemasang Inno Setup",
        "pytest",
      ],
    },
  ],
  "highlights": [
    "Satu proses PowerShell mengumpul komputer, BIOS, OS, CPU, RAM, peranti PnP, driver bertandatangan, cakera, adapter dan titik akhir audio dalam kira-kira 6 hingga 12 saat, tanpa hak pentadbir",
    "Peranti dikelaskan mengikut kod kelas PCI dan USB, medium NDIS, kelas persediaan dan corak nama, dengan peranti maya diasingkan",
    "Penentuan driver menyusun sumber rasmi mengikut keutamaan: penghurai katalog Lenovo, Dell dan HP, kemudian Windows Update, kemudian pautan rasmi; firmware dikecualikan daripada pemasangan automatik",
    "Muat turun melalui senarai benar HTTPS yang menolak domain palsu, kelayakan dalam URL dan ubah hala tidak rasmi, kemudian semakan hash, saiz dan Authenticode",
    "Tiada kejayaan palsu: Installed hanya apabila Windows atau pemasang mengesahkannya, Verified hanya selepas pertanyaan semula yang baharu lulus setiap semakan, dan keputusan driver tidak pernah dipersembahkan sebagai ujian perkakasan",
    "Baca sahaja secara reka bentuk: tiada pemformatan, tiada pemadaman fail, tiada flashing BIOS, tiada perubahan pada penguatkuasaan tandatangan driver; pemeriksaan dan laporan berfungsi di luar talian",
  ],
  "workflow": [
    "Mulakan pemeriksaan",
    "Keputusan mengikut kategori perkakasan",
    "Baiki isu driver daripada sumber rasmi",
    "Sahkan dan imbas semula",
    "Selesaikan pemeriksaan dan laporan",
  ],
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "Sebuah syarikat teknologi Malaysia yang mantap membaik pulih dan menguji laptop, dan langkah yang dahulunya bergantung pada ingatan juruteknik ialah driver: peranti mana yang tiada driver, yang mana berjalan pada driver generik Microsoft, di mana pakej yang betul, dan sama ada pembaikan benar-benar berjaya. Alat ini menjawab semua itu daripada satu skrin. Juruteknik menekan Start Inspection dan mendapat identiti laptop, setiap kategori perkakasan dengan status, ID perkakasan setiap peranti, penyedia driver, versi, tarikh, INF, tandatangan dan kod masalah Device Manager, serta sumber rasmi untuk apa-apa yang perlu diganti.",
        "Ia alat pemeriksaan terlebih dahulu. Tiada driver disertakan; pakej dimuat turun daripada pengeluar laptop, pengeluar perkakasan atau Microsoft hanya apabila diperlukan, dan disimpan dalam folder yang dipilih oleh juruteknik. Ujian perkakasan fizikal ialah proses syarikat yang berasingan, dan alat ini tidak pernah mempersembahkan keputusan driver sebagai ujian tersebut.",
      ],
      "note": "Perisian dalaman syarikat: diterangkan di sini berdasarkan repositori dan dokumentasinya, tanpa tangkapan skrin atau data pemeriksaan.",
    },
    {
      "heading": "Bagaimana pemeriksaan berfungsi",
      "body": [
        "Satu proses PowerShell, baca sahaja dan tanpa hak pentadbir, memulangkan komputer, BIOS, sistem pengendalian, CPU, RAM, setiap entiti PnP dengan ID perkakasan dan ID serasi serta kod masalahnya, driver bertandatangan, video, monitor, cakera fizikal, adapter rangkaian, titik akhir audio dan servis OEM dalam kira-kira enam hingga dua belas saat. Penghurai menukarnya kepada rekod sistem dan peranti bertaip; pengelas memberikan setiap peranti satu kategori berdasarkan kod kelas PCI atau USB, medium NDIS, kelas persediaan atau corak nama, dan mengasingkan peranti maya; peraturan status menggred setiap driver sebagai OK, tiada, ralat, dilumpuhkan, generik, amaran atau tidak diketahui.",
        "Enjin menghimpunkannya menjadi satu keputusan bagi setiap kategori dan satu keputusan akhir: Ready, Issues Found, Manual Inspection Required atau Driver Installation Required. Pemeriksaan penuh dengan akses internet juga bertanya kepada sumber rasmi sama ada driver yang lebih baharu wujud. Setiap langkah yang perlahan dijalankan pada thread worker, jadi antara muka tidak pernah membeku. Ujian pengelas dijalankan terhadap imbasan ThinkPad sebenar yang dirakam dan disimpan sebagai fixture, bersama kes data yang cacat.",
      ],
    },
    {
      "heading": "Membaiki driver dengan selamat",
      "body": [
        "Fix Driver Issues ialah satu rantaian: cari, muat turun, pasang, sahkan, imbas semula. Adapter penentuan menghuraikan katalog Lenovo, Dell dan HP untuk ID perkakasan yang tepat dan versi yang dijangka, beralih kepada Windows Update sebagai sandaran, dan jika tidak, menawarkan pautan rasmi; firmware tidak pernah dipasang secara automatik. Muat turun melalui senarai benar URL yang menolak HTTP, domain palsu, kelayakan dalam URL dan ubah hala keluar daripada senarai benar, dan setiap fail disemak mengikut saiz, hash dan tandatangan Authenticode sebelum apa-apa dijalankan.",
        "Pemasangan menolak pakej tidak bertandatangan, arahan di luar pakej dan fail INF tanpa katalog, memetakan kod keluar (0, 3010 menunggu mula semula, kegagalan) dengan jujur, dan menggunakan pnputil, pemasang senyap vendor, MSI atau Windows Update mengikut kehendak pakej. Pengesahan menanya semula peranti dan melaporkan disahkan, masih rosak, versi salah, peranti hilang atau menunggu mula semula. Peraturan sepanjang proses ialah tiada kejayaan palsu: Installed hanya apabila Windows mengesahkannya, Verified hanya selepas semakan baharu lulus.",
      ],
    },
    {
      "heading": "Ujian dan pembungkusan",
      "body": [
        "98 ujian automatik merangkumi penghuraian ID perkakasan, pengesanan pada imbasan yang dirakam, enjin pemeriksaan, penghurai katalog dan penyusunan keutamaan, senarai benar muat turun dan mod kegagalan (hash tidak sepadan, 404, terganggu, terpotong, ubah hala tidak rasmi), penolakan pemasangan dan kod keluar termasuk zip-slip, aliran kerja pembaikan hujung ke hujung, peraturan lokasi muat turun, serta laporan dan sejarah. Setiap ujian menggunakan folder data terpencil dan tiada satu pun memasang driver atau mengubah Windows. Mod ujian dengan enam senario memaparkan sepanduk data simulasi berwarna oren pada setiap skrin dan dalam setiap laporan.",
        "Skrip binaan menghasilkan binaan satu folder, pemasang Inno Setup dengan bendera senyap, dan EXE tunggal mudah alih yang menyimpan sejarah, log dan tetapannya di sebelahnya pada pemacu USB syarikat. Laporan dieksport sebagai PDF, TXT, CSV dan JSON, dan runtime hanya bergantung pada PySide6 dan requests. Dokumen panduan pengguna, seni bina, penentuan driver, pemasangan, ujian dan penyelesaian masalah disertakan bersama repositori.",
      ],
    },
  ],
  "status": [
    {
      "label": "Pemeriksaan, pengelasan dan laporan",
      "detail": "Dibina dan dilindungi oleh suite automatik; versi 1.0.0 dipakej sebagai pemasang dan EXE mudah alih. Penggunaan di barisan tidak direkodkan dalam repositori.",
    },
    {
      "label": "Pembaikan driver daripada sumber rasmi",
      "detail": "Cari, muat turun, pasang dan sahkan dilaksanakan dengan senarai benar dan semakan tandatangan; senarai semak laptop sebenar dalam panduan ujian ialah langkah pengesahan seterusnya.",
    },
  ],
  "limitations": [
    "Ujian perkakasan fizikal berada di luar skop; sebuah syarikat teknologi Malaysia yang mantap menggunakan proses berasingan untuknya.",
    "Pemasangan automatik hanya meliputi pakej bertandatangan daripada sumber rasmi; selain itu ditawarkan sebagai pautan.",
    "Repositori ini dalaman, jadi tiada pautan awam dan tiada tangkapan skrin.",
  ],
  "facts": [
    {
      "label": "ujian automatik, tiada satu pun memasang driver",
      "value": "98",
    },
    {
      "label": "kebergantungan runtime",
      "value": "2",
    },
    {
      "label": "format laporan",
      "value": "4",
    },
  ],
  "image": {
    "alt": "Logo alat pemeriksaan driver",
  },
  "links": [
    {
      "label": "Kajian kes Laptop QC & SMBIOS Tool",
    },
  ],
};
