// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Sistem Operasi Uji Semula & Pengagihan Router",
  "fullName": "Sistem Pengurusan Operasi Uji Semula & Pengagihan Router",
  "tagline": "Platform operasi lantai untuk pengagihan router, mata produktiviti pembersih dan penjejakan sasaran harian.",
  "summary": "Aplikasi web operasi lantai yang berdiri sendiri, dibina untuk kemudahan uji semula dan pembersihan router Syarikat Kitar Semula E-Sisa No. 1 Malaysia. Menyelesaikan cabaran mengurus operasi pembersihan router berbilang peringkat dalam kalangan kakitangan lantai dengan sasaran produktiviti berwajaran (L1 = 2 mata, L2 = 4 mata, L3 = 6 mata, L4 = 10 mata, dengan matlamat harian 350 mata). Menyediakan pengagihan pukal oleh penyelia tanpa imbasan nombor siri, stesen Return & Sort khusus dengan sokongan pengimbas kod bar perkakasan dan kamera, serta analitik pencapaian harian secara langsung. Direka sebagai aplikasi Next.js 15 yang berdiri sendiri dengan pangkalan data PostgreSQL khusus dan pengesahan Google OIDC PKCE, memastikan data operasi terpisah dengan kemas daripada RPOMS.",
  "hrOverview": {
    "valueProposition": "Aplikasi web pengurusan lantai pengeluaran yang menjejak kuota pembersihan router, mata produktiviti berperingkat dan laporan pencapaian harian.",
    "role": "Pembangun Tunggal",
    "roleScope": "Pelaksanaan full-stack lengkap: Next.js 15 App Router, reka bentuk skema PostgreSQL, pengesahan Google OIDC PKCE, dan UI stesen kerja lantai.",
    "context": "Operasi baik pulih router Syarikat Kitar Semula E-Sisa No. 1 Malaysia.",
    "highlights": [
      "Mendigitalkan pengagihan router manual dengan pengiraan mata berwajaran merentas 4 tahap kesukaran pembersihan",
      "Melaksanakan stesen kerja Return & Sort berkelajuan tinggi yang menyokong pengimbas 2D USB fizikal dan kamera web",
      "Mereka bentuk seni bina yang sepenuhnya berdiri sendiri dengan instans PostgreSQL khusus dan tiada gandingan dengan RPOMS",
    ],
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Google OIDC PKCE",
      "Tailwind CSS",
    ],
  },
  "role": "Pembangun Tunggal",
  "period": "2025 - 2026",
  "affiliation": "Syarikat Kitar Semula E-Sisa No. 1 Malaysia / Syarikat teknologi Malaysia yang mantap",
  "confidentialNotice": "Dibina untuk operasi Syarikat Kitar Semula E-Sisa No. 1 Malaysia. Metrik operasi dan corak seni bina didokumenkan; nama kakitangan dalaman dan pengenalan pelanggan dilindungi.",
  "image": {
    "alt": "Logo Sistem Operasi Uji Semula & Pengagihan Router",
  },
  "facts": [
    {
      "label": "Peringkat pembersihan berwajaran (L1–L4)",
      "value": "4",
    },
    {
      "label": "Penanda aras mata harian bagi setiap pembersih",
      "value": "350",
    },
    {
      "label": "Terpisah daripada pangkalan data RPOMS",
      "value": "100%",
    },
  ],
  "ecosystem": {
    "label": "Ekosistem RPOMS",
    "systems": [
      {
        "relation": "Sistem utama, program yang sama",
        "summary": "Platform operasi baik pulih router: penerimaan, pembungkusan, penghantaran dan laporan harian. Aplikasi ini berjalan di sebelahnya dengan pangkalan datanya sendiri dan tidak pernah bersambung dengannya.",
      },
    ],
  },
  "tech": [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "PostgreSQL",
    "Google OIDC",
    "Tailwind CSS",
  ],
  "techGroups": [
    {
      "label": "Frontend & UI",
      "items": [
        "Next.js 15 App Router",
        "React 19",
        "Tailwind CSS",
        "Lucide React",
        "API HTML5 Barcode Detection",
      ],
    },
    {
      "label": "Backend & Pangkalan Data",
      "items": [
        "Node.js",
        "PostgreSQL",
        "Prisma / pg client",
        "Lejar mata transaksional",
      ],
    },
    {
      "label": "Pengesahan & Keselamatan",
      "items": [
        "Google OIDC dengan PKCE",
        "Kuki sesi",
        "Akses berasaskan peranan (Penyelia lwn Pembersih)",
      ],
    },
  ],
  "highlights": [
    "Mengautomasikan pemarkahan mata produktiviti berdasarkan kesukaran model router (L1 pembersihan mudah hingga L4 baik pulih pelekat tebal)",
    "Membolehkan penyelia menugaskan 50+ unit secara pukal dalam beberapa saat tanpa tersekat pada imbasan nombor siri satu demi satu",
    "Stesen Return & Sort berkelajuan tinggi mengesahkan unit yang telah dibersihkan, mengemas kini bar kemajuan harian secara masa nyata, dan menanda unit yang ditolak",
    "Papan pencapaian harian melaporkan output individu berbanding sasaran 350 mata, mendorong motivasi di lantai",
  ],
  "workflow": [
    "Penyelia log masuk melalui Google OIDC dan memilih kakitangan untuk ditugaskan satu kelompok router yang masuk",
    "Sistem menambah kiraan peruntukan terbuka pembersih dan merekodkan peristiwa pengagihan bercap masa",
    "Pembersih menyiapkan pembersihan fizikal, penanggalan pelekat dan sanitasi di stesen kerja mereka",
    "Pembersih memulangkan kelompok ke stesen Return & Sort; penyelia atau ketua mengimbas nombor siri melalui pengimbas kod bar USB atau kamera",
    "Sistem memadankan model router dengan tahap mata (L1=2 hingga L4=10), mengkreditkan mata ke jumlah harian pembersih, dan mengemas kini papan markah pengeluaran",
  ],
  "sections": [
    {
      "heading": "Cabaran Operasi",
      "body": [
        "Di kemudahan uji semula dan pembersihan router, router tiba dalam keadaan fizikal yang sangat berbeza: sesetengahnya hanya memerlukan pembuangan habuk dan lap (Tahap 1: 2 mata), manakala yang lain tiba diselaputi pelekat degil, pelekat label yang rosak, atau kotoran yang memerlukan rendaman pelarut dan pengikisan (Tahap 4: 10 mata).",
        "Tanpa sistem mata berperingkat, kakitangan cenderung memilih router yang mudah dan mengelak unit yang sukar. Menjejak perkara ini dalam log kerja kertas membawa kepada pertikaian, kiraan yang hilang, dan laporan akhir syif yang lewat.",
      ],
    },
    {
      "heading": "Seni Bina & Kebebasan",
      "body": [
        "Daripada membebankan RPOMS dengan sub-tugas pembersihan yang terperinci, Router Distribution Syarikat Kitar Semula E-Sisa No. 1 Malaysia direka sebagai aplikasi Next.js 15 yang sepenuhnya berdiri sendiri. Ia beroperasi dengan pangkalan data PostgreSQL khususnya sendiri dan pengesahan Google OIDC PKCE.",
        "Pengasingan seni bina ini memastikan polling stesen kerja lantai bervolum tinggi dan pengimbasan masa nyata tidak menjejaskan kunci inventori teras RPOMS atau kumpulan sambungan Supabase.",
      ],
    },
    {
      "heading": "Ergonomik Stesen Kerja: Pengimbasan Dwi-Mod",
      "body": [
        "Stesen Return & Sort direka untuk daya pemprosesan juruteknik yang maksimum. Ia menyokong pengimbas kod bar 2D USB keyboard-wedge standard dan pengimbasan optik kamera web berasaskan pelayar melalui HTML5 Barcode Detection API.",
        "Apabila unit diimbas, isyarat audio mengesahkan pendaftaran berjaya dan mengemas kini bar kemajuan mata langsung pembersih berbanding sasaran 350 mata mereka tanpa memerlukan interaksi tetikus atau papan kekunci.",
      ],
    },
  ],
  "status": [
    {
      "label": "Modul pengagihan penyelia",
      "detail": "Penugasan pukal pantas tanpa kesesakan imbasan nombor siri.",
    },
    {
      "label": "Stesen pemeriksaan Return & Sort",
      "detail": "Pengesanan kod bar melalui pengimbas perkakasan dan kamera dengan atribusi mata serta-merta.",
    },
    {
      "label": "Enjin mata produktiviti berwajaran (L1–L4)",
      "detail": "Lejar mata transaksional yang menjejak penanda aras harian berbanding kuota 350 mata.",
    },
    {
      "label": "Pengesahan Google OIDC PKCE",
      "detail": "Pengesahan berasaskan peranan yang mengasingkan tindakan penyelia daripada paparan pembersih.",
    },
    {
      "label": "Penyerahan deployment production",
      "detail": "Konfigurasi container production dan migrasi PostgreSQL khusus telah disediakan.",
    },
  ],
  "limitations": [
    "Memerlukan sambungan rangkaian yang stabil ke pelayan PostgreSQL lantai tempatan.",
    "Pengimbasan kod bar berasaskan kamera memerlukan pencahayaan stesen kerja yang mencukupi; pengimbas perkakasan USB disyorkan untuk volum tinggi.",
    "6 fail yang diubah suai belum di-commit dalam working tree tempatan.",
  ],
  "roadmap": [
    "Eksport automatik laporan ringkasan harian ke Excel/PDF",
    "Integrasi dengan monitor paparan atas lantai untuk kedudukan produktiviti secara langsung",
  ],
  "links": [
    {
      "label": "Kajian Kes RPOMS",
    },
  ],
};
