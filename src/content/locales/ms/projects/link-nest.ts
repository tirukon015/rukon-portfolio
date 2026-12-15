// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "LinkNest: SaaS Link-in-Bio Berbilang Penyewa",
  "fullName": "LinkNest: Hab Identiti Digital Berbilang Penyewa & Hubungan yang Memelihara Privasi",
  "tagline": "SaaS profil digital berbilang penyewa dengan permintaan hubungan yang memelihara privasi dan pratetap WhatsApp.",
  "summary": "Platform SaaS profil digital dan pengurusan pautan berbilang penyewa yang berkembang daripada seni bina rukon-link untuk pengguna tunggal. Direka untuk memberikan profesional dan pencipta kandungan kehadiran digital yang bersatu tanpa menjejaskan privasi. Ciri-cirinya termasuk hierarki pautan yang ketat (1 Super Link Diserlahkan + 5 Pautan Standard), aliran kerja kelulusan pentadbir untuk kuota pautan tambahan (+1 hingga +3), dan sistem pertukaran hubungan yang memelihara privasi di mana nombor telefon dan e-mel tidak pernah didedahkan secara awam. Pelawat menghantar permintaan hubungan berstruktur, yang boleh diluluskan oleh pencipta dan ditukar menjadi perbualan WhatsApp terus menggunakan kod dail antarabangsa yang telah dikonfigurasikan (+60 Malaysia, +880 Bangladesh). Dibina dengan Next.js 16, React 19, TypeScript dan Supabase PostgreSQL dengan Row Level Security (RLS) yang ketat.",
  "hrOverview": {
    "valueProposition": "SaaS link-in-bio berbilang penyewa dengan permintaan hubungan yang memelihara privasi dan Supabase Row Level Security.",
    "role": "Pembangun Tunggal",
    "roleScope": "Seni bina full-stack lengkap: Next.js 16 App Router, skema Supabase berbilang penyewa dengan RLS, jambatan WhatsApp dan pengurusan kuota.",
    "context": "Platform SaaS bebas.",
    "highlights": [
      "Menukar laman profil pengguna tunggal kepada SaaS berbilang penyewa dengan pengasingan data lengkap melalui Supabase RLS",
      "Permintaan hubungan disemak sebelum apa-apa didedahkan, jadi nombor telefon dan e-mel tidak pernah muncul di halaman awam",
      "Membina jambatan pemesejan terus WhatsApp yang menyokong penghalaan serantau pratetap (+60 dan +880)",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase PostgreSQL dengan RLS",
    ],
  },
  "role": "Pembangun Tunggal",
  "period": "2026",
  "affiliation": "SaaS bebas",
  "facts": [
    {
      "label": "Hierarki pautan berstruktur (Super Link + Standard)",
      "value": "1 + 5",
    },
    {
      "label": "Nombor telefon atau e-mel yang dipaparkan di halaman profil awam",
      "value": "0",
    },
    {
      "label": "Supabase Row Level Security berbilang penyewa",
      "value": "RLS",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Supabase PostgreSQL",
    "Supabase Auth",
  ],
  "techGroups": [
    {
      "label": "Frontend & UI",
      "items": [
        "Next.js 16 App Router",
        "React 19",
        "Tailwind CSS",
        "react-icons",
        "@dnd-kit",
        "Zod",
      ],
    },
    {
      "label": "Data & Keselamatan",
      "items": [
        "Supabase PostgreSQL",
        "Row Level Security (RLS)",
        "Pengasingan penyewa berbilang penyewa",
      ],
    },
    {
      "label": "Integrasi & Penghalaan",
      "items": [
        "API WhatsApp Click-to-Chat",
        "Pratetap kod negara antarabangsa (+60, +880)",
        "Penguatkuasaan kuota pautan berstruktur",
      ],
    },
  ],
  "highlights": [
    "Menggantikan kad hubungan awam yang tidak selamat dengan broker hubungan yang selamat di mana pertanyaan disemak sebelum pendedahan",
    "Menguatkuasakan disiplin visual yang kemas melalui hierarki 1 Super Link + 5 Pautan Standard, mencegah profil menjadi bersepah",
    "Pengasingan penyewa dikuatkuasakan dalam pangkalan data melalui polisi Supabase Row Level Security",
    "Mengintegrasikan deep link WhatsApp click-to-chat yang telah diisi terlebih dahulu dan dikonfigurasikan untuk rantau Asia Tenggara dan Asia Selatan",
  ],
  "workflow": [
    "Pengguna mencipta profil dan mengkonfigurasikan 1 Super Link Diserlahkan dan sehingga 5 Pautan Standard",
    "Pelawat melihat profil awam; maklumat hubungan dilindungi di sebalik butang permintaan hubungan berstruktur",
    "Pelawat memasukkan nama, organisasi dan mesej untuk memohon komunikasi terus",
    "Pencipta menerima pemberitahuan dalam papan pemuka peribadi dan meluluskan atau menolak permintaan",
    "Selepas kelulusan, pencipta boleh membuka sembang WhatsApp segera dengan ucapan yang telah diisi tanpa mendedahkan nombor telefonnya di web",
  ],
  "sections": [
    {
      "heading": "Daripada Utiliti Pengguna Tunggal kepada SaaS Berbilang Penyewa",
      "body": [
        "rukon-link berjaya melindungi butiran hubungan peribadi daripada pengikis web, tetapi ia dikodkan keras untuk seorang pengguna dengan konfigurasi persekitaran statik. Profesional dan usahawan lain memerlukan keseimbangan yang sama antara mudah ditemui secara terbuka dan privasi hubungan yang ketat.",
        "LinkNest membangunkan semula premis itu menjadi platform berbilang penyewa yang boleh berskala. Setiap pengguna mendapat papan pemuka dengan pengesahan untuk mengurus persona digital mereka, menyemak permintaan hubungan yang masuk dan memantau analitik penglibatan.",
      ],
    },
    {
      "heading": "Hierarki Pautan 1 + 5 & Kawalan Kuota",
      "body": [
        "Kebanyakan servis link-in-bio mengalami lambakan pautan: butang yang tidak berkesudahan yang merosakkan hierarki visual dan membebankan pelawat. LinkNest menguatkuasakan persembahan yang disengajakan: 1 Super Link Diserlahkan (cth. projek utama semasa, surat berita atau keluaran besar) diikuti sehingga 5 Pautan Standard.",
        "Pengguna yang memerlukan pautan tambahan menghantar permintaan peluasan kuota dalam aplikasi (+1 hingga +3 pautan) yang disemak oleh pentadbir, mencegah lambakan visual dan mengekalkan kualiti penglibatan yang tinggi.",
      ],
    },
    {
      "heading": "Broker Hubungan yang Memelihara Privasi & Jambatan WhatsApp",
      "body": [
        "Memaparkan nombor telefon dan e-mel peribadi secara langsung mengundang bot pengikis, pancingan data dan spam. LinkNest bertindak sebagai broker hubungan sulit: pelawat menghantar butiran diri dan tujuan mesej mereka.",
        "Setelah diluluskan oleh pemilik profil, platform menjana URI WhatsApp Click-to-Chat yang telah diformat menggunakan kod negara pratetap (+60 untuk Malaysia, +880 untuk Bangladesh), memudahkan perbualan profesional secara terus dengan selamat.",
        "Pada cabang main, menerima permintaan hubungan juga mencipta pautan pendedahan hubungan sekali guna, sah selama 72 jam, yang menunjukkan kepada pelawat saluran yang dimintanya, sekali sahaja. Changelog menyenaraikannya di bawah perubahan yang belum dikeluarkan.",
      ],
    },
    {
      "heading": "Seni Bina Row Level Security",
      "body": [
        "Ciri berbilang penyewa dikuatkuasakan secara natif dalam Supabase PostgreSQL menggunakan Row Level Security (RLS). Setiap jadual dikunci dengan `user_id`, dan polisi menguatkuasakan dengan ketat bahawa penyewa hanya boleh membaca dan mengubah pautan profil, peristiwa analitik dan penghantaran hubungan mereka sendiri.",
      ],
    },
  ],
  "status": [
    {
      "label": "Halaman profil digital berbilang penyewa",
      "detail": "Profil awam responsif dengan nama pengendali tersuai dan pilihan tema.",
    },
    {
      "label": "Hierarki pautan ketat 1 Super + 5 Standard",
      "detail": "Kekangan susun atur yang kemas untuk mencegah lambakan pautan.",
    },
    {
      "label": "Sistem permintaan hubungan yang memelihara privasi",
      "detail": "Pelawat memohon hubungan; pencipta menyemak dan meluluskan sebelum pendedahan.",
    },
    {
      "label": "Integrasi pratetap WhatsApp (+60, +880)",
      "detail": "Penjana deep link dengan pemformatan kod negara serantau.",
    },
    {
      "label": "Pengasingan Supabase Row Level Security",
      "detail": "Polisi RLS PostgreSQL yang memastikan pengguna hanya boleh membaca/mengubah data penyewa mereka sendiri.",
    },
    {
      "label": "Penjana kod QR dengan aset SVG vektor yang boleh dimuat turun",
      "detail": "Pada cabang main dan disenaraikan di bawah perubahan yang belum dikeluarkan dalam changelog: kod QR boleh dimuat turun sebagai SVG vektor atau lencana PNG 2000px.",
    },
  ],
  "limitations": [
    "Kini berjalan pada projek staging Supabase; penghalaan domain tersuai menunggu pertukaran DNS terakhir.",
    "Carta analitik berada di bahagian pentadbir: paparan dan klik harian, perujuk, pelayar dan peranti, dengan eksport CSV atau JSON bagi metrik platform. Changelog menyenaraikannya di bawah perubahan yang belum dikeluarkan.",
  ],
  "roadmap": [
    "Pemetaan CNAME domain tersuai untuk domain peribadi pencipta",
    "Integrasi Stripe untuk pembelian kuota pautan tambahan secara automatik",
  ],
  "links": [
    {
      "label": "Kajian Kes Rukon Link",
    },
  ],
};
