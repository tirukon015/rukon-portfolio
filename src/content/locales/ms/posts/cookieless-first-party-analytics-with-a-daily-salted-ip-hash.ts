// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Analitik Pihak Pertama Tanpa Kuki: Hash IP Bergaram Yang Berputar Setiap Hari",
  "description": "Paparan halaman dan klik pautan direkod oleh tapak itu sendiri, tanpa penjejak pihak ketiga dan tanpa kuki. Hash IP bergaram yang berubah setiap hari, beacon yang bertahan navigasi, dan apa yang masih disimpan.",
  "tags": [
    "Analitik",
    "Privasi",
    "Next.js",
    "Supabase",
    "sendBeacon",
    "Vercel",
  ],
  "seoTitle": "Analitik Tanpa Kuki Dengan Hash IP Harian",
  "sections": [
    {
      "heading": "Masalahnya: mengetahui apa yang diketik orang, tanpa penjejak",
      "body": [
        "[rukon-link](/work/rukon-link) ialah halaman di sebalik kod QR peribadi saya, langsung di link.rukon.dev: pautan media sosial, pautan ke portfolio saya, dan butiran hubungan yang diberikan hanya atas permintaan. Saya ingin tahu berapa ramai orang membukanya, dari mana mereka datang dan pautan mana yang mereka ketik. Saya tidak mahu skrip analitik pihak ketiga, sepanduk kuki, atau jadual alamat IP. Artikel ini untuk sesiapa yang membina analitik pihak pertama yang kecil dalam Next.js dan ingin tepat tentang apa yang disimpan dan tidak disimpan.",
        "Komponennya ialah komponen klien kecil yang menghantar event, satu route API yang memvalidasi dan menyimpannya, dan jadual Supabase PostgreSQL yang tidak boleh dibaca atau ditulis terus oleh pelayar.",
      ],
    },
    {
      "heading": "Apa yang disimpan, dan apa yang tidak",
      "body": [
        "Kejujuran di sini lebih penting daripada pelaksanaannya, jadi bahagian ini didahulukan.",
        {
          "head": [
            "Disimpan bagi setiap event",
            "Tidak disimpan",
          ],
          "rows": [
            [
              "Jenis event (paparan halaman, klik pautan, permintaan hubungan) dan kunci pautan",
              "Alamat IP mentah",
            ],
            [
              "Laluan, perujuk dan sumber terbitan seperti tag UTM atau tapak perujuk",
              "Sebarang kuki",
            ],
            [
              "User agent, serta jenis peranti, pelayar dan OS yang dihuraikan daripadanya",
              "Lokasi tepat atau sebarang kebenaran pelayar",
            ],
            [
              "Negara dan bandar daripada header edge hosting",
              "Apa-apa yang dihantar kepada pihak ketiga",
            ],
            [
              "Hash bergaram IP yang berputar setiap hari",
              "",
            ],
            [
              "ID pelawat dan ID sesi rawak daripada storan pelayar, jika tersedia",
              "",
            ],
          ],
        },
        "Baris terakhir ialah yang perlu dijelaskan. \"Tiada kuki\" adalah benar, tetapi halaman ini menyimpan pengecam dalam pelayar: UUID rawak dalam `localStorage` sebagai `rl_vid`, digunakan untuk mengira pelawat unik merentas hari, dan satu lagi dalam `sessionStorage` sebagai `rl_sid`, digunakan untuk mengira lawatan. Ia rawak, tidak mengandungi apa-apa tentang orang itu, dan hanya dibaca oleh tapak ini, tetapi ia tetap pengecam berterusan pada peranti pelawat, dan halaman privasi tapak menyatakannya: \"a random anonymous ID stored in your browser, not a cookie\". Dalam mod peribadi atau apabila storan disekat, kod menangkap ralat dan tidak menghantar ID, dan event masih dikira, cuma tidak dinyahduakan.",
      ],
    },
    {
      "heading": "Hash IP bergaram yang berputar setiap hari",
      "body": [
        "Server masih memerlukan sedikit konsep \"rangkaian yang sama\" untuk dua tugas: had kadar, dan mengira pelawat yang tiada ID tersimpan. Ia menerbitkan hash dan tidak sekali-kali menyimpan alamat itu:",
        {
          "caption": "Daripada lib/server/request-info.ts. IP klien ialah entri pertama x-forwarded-for, digunakan hanya untuk mengira ini.",
        },
        "Memasukkan tarikh UTC bermaksud alamat yang sama menghasilkan hash berbeza setiap hari, jadi hash tidak boleh dikaitkan merentas hari. Garam rahsia, yang disimpan hanya dalam pemboleh ubah persekitaran server, menghalang sesiapa yang hanya mempunyai pangkalan data daripada mengira semula hash untuk alamat yang diteka. Had perlindungan itu perlu dinyatakan dengan tepat: sesiapa yang memegang garam boleh, bagi hari tertentu, menguji alamat calon terhadap hash yang disimpan, kerana ruang alamat adalah kecil. Perlindungannya ialah garam dan data disimpan berasingan, bukan kerana hash itu mustahil diterbalikkan secara matematik.",
      ],
    },
    {
      "heading": "Menghantar event yang bertahan semasa navigasi",
      "body": [
        "Klik pautan direkodkan pada saat pelawat meninggalkan halaman, iaitu tepat ketika `fetch` biasa boleh dibatalkan. Penjejak menggunakan `navigator.sendBeacon`, yang diselesaikan oleh pelayar selepas unload, dan beralih kepada `fetch` dengan `keepalive: true` jika beacon tidak tersedia atau ditolak:",
        {
          "caption": "Daripada components/Tracker.tsx.",
        },
        "Klik ditangkap dengan satu listener pada dokumen dalam fasa capture, bagi mana-mana elemen yang ditandakan `data-track=\"<link key>\"`. Ia juga mendengar `auxclick` dan mengekalkan klik butang tengah, kerana membuka pautan dalam tab baharu tetap ketikan pada pautan itu. Satu paparan halaman dihantar bagi setiap muatan.",
      ],
    },
    {
      "heading": "Sisi server: tolak secara senyap, simpan sedikit",
      "body": [
        {
          "items": [
            "Permintaan yang header `Sec-Fetch-Site` atau `Origin`-nya menunjukkan tapak lain mendapat 204 kosong, jadi percubaan menyiasat tidak mengetahui apa-apa. Klien yang tidak menghantar kedua-dua header, seperti skrip, tidak dihalang oleh semakan ini, sebab itulah semakan seterusnya wujud.",
            "Hanya dua jenis event diterima, dan klik pautan mesti menamakan kunci daripada senarai pautan boleh jejak tapak itu sendiri.",
            "Trafik bot dibuang mengikut corak user agent: crawler, pratonton pautan seperti WhatsApp dan Telegram, pelayar headless dan klien baris arahan.",
            "Had kadar 60 event seminit bagi setiap hash IP.",
            "Medan teks dipangkas, dibersihkan daripada aksara kawalan dan dihadkan panjangnya, dan kekangan CHECK jadual menghadkannya sekali lagi.",
          ],
        },
        "Negara dan bandar datang daripada header `x-vercel-ip-country` dan `x-vercel-ip-city` edge hosting, jadi tiada carian geolokasi dan tiada gesaan kebenaran; kod negara ditukar kepada nama dengan `Intl.DisplayNames`. Header ini hanya wujud selepas deployment, jadi pembangunan tempatan tidak menunjukkan lokasi.",
        "Dua had dinyatakan pada halaman projek. Had kadar analitik ialah pembilang dalam memori bagi setiap instance server, jadi ia mengurangkan banjir permintaan dan bukannya menguatkuasakan had global. Dan penapisan bot mengikut user agent hanya menangkap klien yang mengenal pasti diri mereka.",
      ],
    },
    {
      "heading": "Ke mana data pergi seterusnya",
      "body": [
        "Dashboard menukar baris-baris ini kepada jumlah bagi julat tarikh yang dipilih mengikut zon waktu pemilik tapak, dengan satu fungsi SQL, dan event lama digulung menjadi jumlah harian dan dipadam selepas tempoh penyimpanan, 90 hari secara lalai. Zon waktu sama pentingnya di sini seperti dalam [Hari Perniagaan Bukan Hari Server](/blog/the-business-day-is-not-the-server-day). Keseluruhan projek diterangkan pada [halaman projek rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
