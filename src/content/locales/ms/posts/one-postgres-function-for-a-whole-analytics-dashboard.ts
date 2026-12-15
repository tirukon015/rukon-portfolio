// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Fungsi SQL untuk Seluruh Papan Pemuka Analitik",
  "description": "Setiap angka pada papan pemuka analitik kecil, jumlah, siri masa tanpa jurang dan pecahan berperingkat, dipulangkan sebagai satu dokumen JSON oleh satu fungsi PostgreSQL, dalam zon waktu pemilik.",
  "tags": [
    "PostgreSQL",
    "SQL",
    "Supabase",
    "Analitik",
    "JSONB",
    "Zon Waktu",
  ],
  "seoTitle": "Seluruh Papan Pemuka dalam Satu Fungsi Postgres",
  "sections": [
    {
      "heading": "Masalahnya: sedozen nombor, sedozen perjalanan pergi balik",
      "body": [
        "Papan pemuka admin [rukon-link](/work/rukon-link), halaman pautan QR saya, menunjukkan paparan, lawatan, pelawat unik, klik pautan dan permintaan hubungan untuk julat yang dipilih, carta trafik, angka bagi setiap pautan, dan pecahan berperingkat mengikut sumber, peranti, sistem pengendalian, pelayar, negara dan bandar. Jika dibina dengan cara yang jelas, itu ialah sedozen pertanyaan daripada pelayan, setiap satunya perjalanan pergi balik ke pangkalan data. Artikel ini menunjukkan alternatif yang saya gunakan: satu fungsi PostgreSQL, `link_dashboard`, yang mengira segala-galanya dan memulangkannya sebagai satu dokumen `jsonb`. Ia ditujukan kepada sesiapa yang membina papan pemuka kecil di atas Supabase atau PostgreSQL biasa.",
      ],
    },
    {
      "heading": "Tandatangannya: tarikh kalendar tempatan masuk, satu dokumen JSON keluar",
      "body": [
        {},
        "Inputnya ialah tarikh kalendar, inklusif, seperti yang difahami oleh orang yang membaca papan pemuka, serta zon waktu mereka. \"Hari ini\" bermaksud hari ini di Kuala Lumpur, bukan hari ini dalam UTC. Pelayan Next.js mengira julat daripada zon waktu pemilik (hari ini, semalam, tujuh atau tiga puluh hari, bulan ini, atau julat tersuai yang dihadkan kepada setahun supaya kesilapan menaip tidak mengimbas seluruh jadual) dan memanggil fungsi itu sekali melalui RPC Supabase.",
        "`language sql` dan `stable` memberitahu PostgreSQL bahawa fungsi itu hanya membaca. `set search_path = public` menetapkan resolusi nama, yang merupakan tabiat yang wajar untuk mana-mana fungsi supaya ia tidak boleh dialihkan oleh search path pemanggil.",
      ],
    },
    {
      "heading": "Menukar tarikh tempatan kepada detik yang tepat",
      "body": [
        "CTE pertama menukar tarikh kepada julat cap masa separuh terbuka, dan memilih saiz baldi:",
        {},
        "`date::timestamp at time zone p_tz` membaca tengah malam sebagai waktu tempatan dalam zon itu dan memulangkan detik yang tepat. Penghujungnya ialah permulaan hari selepas `p_to`, jadi penapisnya ialah `created_at >= t0 and created_at < t1`, tanpa ralat off-by-one pada tengah malam dan tanpa `23:59:59`. Satu hari dicartakan mengikut jam, apa-apa yang lebih panjang mengikut hari. Ini idea yang sama yang saya tulis dalam [Hari Perniagaan Bukan Hari Pelayan](/blog/the-business-day-is-not-the-server-day): tentukan dalam kalendar mana sesuatu soalan ditanya sebelum anda menulis pertanyaan.",
      ],
    },
    {
      "heading": "Siri masa tanpa baldi yang hilang",
      "body": [
        "Carta yang dibina hanya daripada baris yang wujud akan melangkau jam atau hari tanpa trafik, dan bar-barnya rapat seolah-olah tempoh lengang itu tidak pernah berlaku. `generate_series` menghasilkan setiap baldi dalam julat, dan paparan halaman di-left-join padanya:",
        {
          "caption": "Daripada migrasi rukon-link. Baldi kosong dipulangkan sebagai sifar.",
        },
        "Pembaldian juga berlaku dalam waktu tempatan: `created_at at time zone p_tz` menukar setiap detik yang disimpan kembali kepada waktu jam tempatan sebelum dipotong, jadi peristiwa pada 00:30 di Kuala Lumpur jatuh pada hari yang betul.",
      ],
    },
    {
      "heading": "Mengira orang, dan membina dokumen",
      "body": [
        "Pelawat unik ialah `count(distinct coalesce(visitor_id, ip_hash))`: id rawak daripada storan pelayar pelawat jika ada, jika tidak, hash IP bergaram harian. Lawatan ialah id sesi yang berbeza. Kedua-duanya ialah anggaran, dan papan pemuka tidak berpura-pura sebaliknya.",
        "`select` terakhir menghimpunkan satu objek dengan `jsonb_build_object`: gambaran keseluruhan lima jumlah, siri masa, klik dan permintaan hubungan bagi setiap pautan bersama pengguna uniknya, dan setiap pecahan sebagai `jsonb_agg` label dan kiraan, disusun dan dihadkan (sepuluh sumber, negara dan bandar teratas, lapan pelayar dan sistem pengendalian teratas). Nilai yang tiada dilabel \"Unknown\" atau \"Direct / Unknown\" dan bukannya digugurkan, dan `coalesce(..., '[]'::jsonb)` membuatkan julat kosong memulangkan tatasusunan kosong dan bukannya null, jadi frontend tiada kes khas. Jumlah paparan halaman sepanjang masa menambah peristiwa semasa kepada jumlah harian yang disimpan selepas peristiwa lama dipadam.",
      ],
    },
    {
      "heading": "Dikunci seperti jadual-jadualnya",
      "body": [
        "Kebenaran fungsi itu ditarik balik daripada `public`, `anon` dan `authenticated` dan hanya diberikan kepada `service_role`, sama seperti jadual yang dibacanya, yang mengaktifkan Row Level Security tanpa sebarang polisi. Hanya pelayan Next.js, selepas menyemak bahawa pemanggil ialah admin yang telah log masuk, boleh memanggilnya. Pelayan memulangkan hasilnya dengan `Cache-Control: private, no-store`.",
        "Kompromi yang dibuat ialah logiknya berada dalam SQL, yang kurang biasa berbanding TypeScript bagi ramai orang dan diubah melalui migrasi dan bukannya deploy. Untuk papan pemuka yang semua angkanya datang daripada satu jadual dan mesti selaras antara satu sama lain, satu snapshot yang konsisten dalam satu perjalanan pergi balik berbaloi. Saya belum membuat penanda aras; pada tahap trafik halaman ini, apa-apa pendekatan akan pantas. Bagaimana peristiwa masuk ke dalam jadual diterangkan dalam [Analitik Pihak Pertama Tanpa Cookie](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
