// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "rukon-link: Hab Pautan QR dengan Butiran Hubungan Terkawal",
  "fullName": "rukon-link: hab pautan QR dengan butiran hubungan terkawal dan analitik pihak pertama",
  "tagline": "Halaman pautan untuk kod QR yang berkongsi pautan sosial secara terbuka dan butiran hubungan hanya atas permintaan.",
  "summary": "Hab pautan peribadi yang dibina untuk kod QR: pautan sosial awam, manakala e-mel, telefon dan WhatsApp hanya didedahkan selepas pelawat meminta melalui borang yang disahkan dan dihadkan kadarnya. Ia mempunyai analitik sendiri yang mengutamakan privasi (tiada penjejak pihak ketiga, tiada kuki, tiada alamat IP disimpan) dan papan pemuka admin peribadi dengan peti masuk permintaan hubungan serta tetapan penyimpanan data. Next.js 16, TypeScript dan Supabase PostgreSQL, di-deploy di Vercel pada link.rukon.dev.",
  "hrOverview": {
    "valueProposition": "Satu kod QR untuk setiap profil, tanpa meletakkan butiran hubungan peribadi dalam halaman.",
    "role": "Pembangun Tunggal",
    "roleScope": "Produk, Binaan Full-Stack, Pangkalan Data, Keselamatan & Analitik",
    "context": "Projek peribadi",
    "highlights": [
      "Butiran hubungan hanya disimpan dalam pemboleh ubah persekitaran di sisi pelayan dan didedahkan bagi setiap permintaan, tidak pernah dihantar dalam halaman",
      "Borang hubungan dengan semakan same-site, honeypot, masa pengisian minimum, pengesahan dan had kadar yang disokong pangkalan data",
      "Analitik pihak pertama tanpa kuki atau penjejak pihak ketiga; alamat hanya disimpan sebagai hash bergaram yang bertukar setiap hari",
      "Papan pemuka admin: trafik, sumber, peranti dan lokasi, klik bagi setiap pautan, dan peti masuk permintaan hubungan",
      "Tetapan penyimpanan dengan pembersihan berjadual yang menggabungkan peristiwa lama menjadi jumlah harian",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS v4",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Produk, Binaan Full-Stack, Pangkalan Data, Keselamatan & Analitik",
  "period": "Oktober 2026 (langsung)",
  "affiliation": "Projek peribadi",
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Supabase Auth",
    "PostgreSQL",
    "pg_cron",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Server actions",
      ],
    },
    {
      "label": "Data",
      "items": [
        "Supabase PostgreSQL",
        "Row Level Security (tolak secara lalai)",
        "Fungsi agregat SQL",
        "Tugas penyimpanan pg_cron",
      ],
    },
    {
      "label": "Keselamatan",
      "items": [
        "Supabase Auth (admin)",
        "Token pendedahan bertandatangan HMAC",
        "Semakan same-site",
        "Had kadar",
        "Pengepala keselamatan",
      ],
    },
  ],
  "highlights": [
    "Butiran hubungan peribadi hanya wujud di pelayan dan didedahkan bagi setiap permintaan, dengan token bertandatangan yang membolehkan pelawat yang sama melihatnya semula selama 24 jam",
    "Borang hubungan menyemak origin same-site, honeypot, masa pengisian dan setiap medan, serta dihadkan kadarnya bagi setiap alamat yang di-hash dalam pangkalan data",
    "Analitik tanpa kuki atau pihak ketiga: paparan halaman dan klik pautan dihantar melalui beacon, bot ditapis, alamat IP tidak pernah disimpan",
    "Satu fungsi SQL mengembalikan setiap angka papan pemuka dalam satu perjalanan pergi balik",
    "Peristiwa lama digabungkan menjadi jumlah harian dan dipadam mengikut jadual, dengan tempoh penyimpanan ditetapkan dari panel admin",
  ],
  "workflow": [
    "Imbas kod QR",
    "Buka pautan sosial, atau minta butiran hubungan",
    "Sahkan dan hadkan kadar permintaan",
    "Dedahkan hanya kaedah yang diminta",
    "Semak permintaan dan trafik dalam panel admin",
  ],
  "sections": [
    {
      "heading": "Gambaran Keseluruhan",
      "body": [
        "rukon-link ialah halaman di sebalik kod QR peribadi. Ia menyenaraikan profil sosial dan pautan ke portfolio ini secara terbuka, manakala e-mel, telefon dan WhatsApp disimpan di luar halaman dan hanya didedahkan apabila pelawat meminta. Di sebaliknya terdapat panel admin peribadi untuk permintaan dan untuk analitik halaman itu sendiri.",
      ],
    },
    {
      "heading": "Butiran hubungan atas permintaan",
      "body": [
        "Butiran peribadi hanya wujud dalam pemboleh ubah persekitaran di sisi pelayan, jadi ia tidak pernah berada dalam HTML atau JavaScript yang dimuat turun oleh pelawat. Pelawat yang mahukannya mengisi borang ringkas dengan nama, e-mel dan persetujuan mereka. Pelayan menyemak bahawa permintaan datang dari laman yang sama, menolak honeypot yang diisi atau borang yang disiapkan terlalu pantas secara tidak munasabah, mengesahkan dan membersihkan setiap medan, dan menerapkan had kadar yang disimpan dalam pangkalan data terhadap alamat yang di-hash: tiga permintaan dalam sepuluh minit, sepuluh sehari.",
        "Ia kemudian hanya mengembalikan kaedah yang diminta oleh pelawat, dengan token bertandatangan, dibandingkan dalam masa malar, yang membolehkan mereka melihat butiran itu semula selama 24 jam tanpa perlu meminta lagi. Setiap permintaan masuk ke peti masuk admin, di mana ia boleh ditanda sebagai telah dihubungi atau dikendalikan, atau dipadam.",
      ],
    },
    {
      "heading": "Analitik yang mengutamakan privasi",
      "body": [
        "Paparan halaman dan klik pautan direkodkan oleh laman itu sendiri, tanpa penjejak pihak ketiga dan tanpa kuki. Alamat IP mentah tidak pernah disimpan: hanya hash alamat itu dengan garam rahsia dan tarikh, yang bertukar setiap hari dan tidak boleh dikaitkan merentas hari. Negara dan bandar diperoleh daripada edge hosting, dan trafik bot ditapis keluar.",
        "Papan pemuka admin memaparkan paparan, lawatan, pelawat unik, klik pautan dan permintaan hubungan untuk hari ini, semalam, tujuh atau tiga puluh hari, bulan ini atau julat tersuai, dengan carta trafik dan pecahan mengikut sumber, peranti, sistem pengendalian, pelayar dan lokasi. Satu fungsi SQL mengira keseluruhan papan pemuka dalam satu perjalanan pergi balik. Peristiwa yang lebih lama daripada tempoh penyimpanan, 90 hari secara lalai dan boleh dilaraskan dari panel admin, digabungkan menjadi jumlah harian dan dipadam oleh tugas berjadual.",
      ],
    },
    {
      "heading": "Seni bina dan keselamatan",
      "body": [
        "Satu aplikasi Next.js 16 di Vercel dengan Supabase PostgreSQL di belakangnya. Empat jadual, semuanya berawalan dan dengan Row Level Security didayakan tanpa sebarang polisi, jadi hanya pelayan boleh membaca atau menulisnya. Akses admin menggunakan log masuk e-mel Supabase yang dihadkan kepada satu alamat yang disahkan, disemak dalam setiap halaman admin dan laluan API; proksi permintaan hanya menyegarkan sesi dan menanda respons admin sebagai peribadi dan tidak boleh diindeks.",
        "Laman ini menghantar set pengepala keselamatan standard, menjana imej perkongsian sosialnya sendiri, dan memastikan kawasan admin serta API tidak diindeks oleh enjin carian.",
      ],
    },
  ],
  "status": [
    {
      "label": "Halaman pautan awam, permintaan hubungan, analitik, panel admin",
      "detail": "Langsung di link.rukon.dev di Vercel, dengan kawasan admin dan API dikecualikan daripada enjin carian.",
    },
    {
      "label": "Pemberitahuan untuk permintaan hubungan baharu",
      "detail": "Tidak dibina: permintaan baharu hanya muncul dalam peti masuk admin.",
    },
  ],
  "limitations": [
    "Tiada ujian automatik atau CI; hanya semakan lint dan jenis.",
    "Belum ada Content Security Policy, dan had kadar endpoint analitik adalah bagi setiap instans pelayan.",
    "Satu akaun admin.",
    "Repositori ini peribadi. Akses boleh diberikan atas permintaan.",
  ],
  "links": [
    {
      "label": "Laman langsung",
    },
    {
      "label": "Profil GitHub (repositori rukon-link adalah peribadi)",
    },
    {
      "label": "Kajian kes LinkNest",
    },
  ],
};
