// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Heatmap Sumbangan GitHub Secara Langsung dalam Next.js, Tanpa Token dalam Pelayar",
  "seoTitle": "Heatmap Sumbangan GitHub Langsung dalam Next.js, Tanpa Token",
  "description": "Cara laman utama ini memaparkan data sumbangan GitHub sebenar: kalendar diambil pelayan dan di-cache sejam, API berdokumen tanpa sandaran, dan satu client island untuk tooltip.",
  "tags": [
    "Next.js",
    "GitHub API",
    "ISR",
    "React Server Components",
    "Kebolehcapaian",
  ],
  "sections": [
    {
      "heading": "Apa yang perlu ada, dan apa yang tidak boleh terjadi",
      "body": [
        "Taklimat untuk laman utama ialah satu perkara khusus: heatmap sumbangan GitHub sebenar, grid 53 kali 7, dikemas kini daripada GitHub dan bukannya diselenggara secara manual, dengan hover yang menunjukkan tarikh dan bilangan sebenar. Bukan papan pemuka. Tiada senarai repositori, tiada bilangan pengikut, tiada carta bahasa. Satu kalendar, disepadukan ke dalam halaman dan bukannya dibenamkan sebagai widget milik orang lain.",
        "Dua kekangan timbul daripada itu. Data mesti datang dari pelayan, jadi tiada token yang pernah dihantar ke pelayar. Dan laman utama tidak boleh membuat permintaan GitHub bagi setiap pelawat, kerana laman peribadi tidak memerlukan masalah had kadar.",
      ],
    },
    {
      "heading": "Dua sumber, dipilih oleh pemboleh ubah persekitaran",
      "body": [
        "Laluan berdokumen ialah API GraphQL GitHub. Medan `contributionsCollection` membawa `contributionCalendar` dengan jumlah dan senarai minggu, dan setiap hari mempunyai tarikh, bilangan, hari dalam minggu, warna GitHub sendiri dan tahap dari `NONE` hingga `FOURTH_QUARTILE`. Ia memerlukan permintaan yang disahkan, tetapi token akses peribadi fine-grained tanpa sebarang kebenaran repositori sudah memadai. Menanya `viewer`, iaitu akaun token itu sendiri, membolehkan aktiviti peribadi dikira dalam jumlah apabila tetapan profil untuk memaparkannya dihidupkan; kalendar masih hanya mengandungi tarikh dan bilangan, jadi tiada apa-apa tentang repositori peribadi boleh dipulangkan bersamanya.",
        {
          "caption": "Login dibaca semula dan dibandingkan dengan akaun yang dikonfigurasi, jadi token untuk akaun yang salah tidak memaparkan apa-apa dan bukannya tahun milik orang lain.",
        },
        "Versi terdahulu menyimpan sumber kedua: serpihan HTML yang di-render oleh GitHub untuk kalendar profil itu sendiri, awam dan tanpa token tetapi tidak berdokumen, dihuraikan dengan beberapa ungkapan nalar. Ia dibuang sebaik sahaja token tersedia. Kalendar yang mendakwa live sepatutnya mempunyai tepat satu sumber kebenaran, dan mengikis markup yang boleh berubah tanpa notis bukan asas untuknya. Kini, jika token tiada atau GitHub tidak menjawab, panel menyatakan data tidak tersedia dan bukannya memaparkan apa-apa yang lain.",
        "Setiap kegagalan memulangkan `null` daripada fungsi data: tiada token, 401 atau 403, balasan yang cacat, atau permintaan yang tidak dijawab dalam lapan saat. Bahagian itu kemudian memaparkan keadaan tidak tersedia, iaitu satu ayat, bukan spinner dan bukan grid sifar yang kelihatan seperti di-cache.",
      ],
    },
    {
      "heading": "Caching, dan pilihan fetch yang mematikannya secara senyap",
      "body": [
        "Dalam Next.js 16, permintaan `fetch` tidak di-cache secara lalai. Jika dibiarkan, server component akan bertanya kepada GitHub pada setiap render. Pembetulannya ialah satu pilihan:",
        {},
        "Dengan itu, laman utama beralih daripada statik sepenuhnya kepada incremental static regeneration dengan tetingkap satu jam: paling banyak satu permintaan GitHub sejam bagi setiap deployment, tanpa mengira trafik. Tag itu ada supaya route handler masa depan boleh membatalkannya atas permintaan.",
        {
          "label": "Yang memerangkap saya",
          "text": "Saya telah menambah `AbortSignal.timeout()` pada permintaan, seperti yang saya lakukan pada mana-mana panggilan keluar. Rujukan fetch Next.js menyatakan bahawa menghantar signal mengecualikan permintaan daripada data cache. Itu akan mengubah satu permintaan sejam menjadi satu bagi setiap render, secara senyap. Signal itu dibuang. Had masa kini ialah `Promise.race` di sekeliling panggilan: jika GitHub tidak menjawab dalam lapan saat, bahagian itu tidak memaparkan apa-apa untuk render tersebut, manakala fetch itu sendiri dibiarkan selesai dan mengisi cache untuk render seterusnya.",
        },
        "Projek ini tidak mendayakan Cache Components, jadi ini ialah model caching terdahulu dan bukannya `use cache`. Menukar keseluruhan aplikasi kepada Cache Components untuk satu komponen ialah perubahan yang lebih besar daripada yang wajar untuk ciri ini, dan dokumentasi meliputi kedua-duanya.",
      ],
    },
    {
      "heading": "Me-render grid di pelayan",
      "body": [
        "Kalendar ialah server component. Ia mengambil data, membina label bulan (satu label di atas minggu pertama setiap bulan baharu, melangkau mana-mana yang akan terletak dalam dua lajur daripada label sebelumnya), dan me-render grid CSS: satu lajur bagi setiap minggu, tujuh baris serta satu baris pengepala, sel 11px dengan jurang 3px. Tiada pustaka carta dan tiada pengambilan data di sisi klien.",
        "Warna ialah lima tahap yang dipetakan pada warna aksen laman dengan `color-mix`, jadi kalendar kelihatan sebagai sebahagian daripada halaman dalam kedua-dua tema dan bukannya sebagai embed hijau GitHub:",
        {},
        "Setiap sel membawa `data-date` dan `data-label` seperti \"305 contributions on 22 September 2026\". Label itu satu-satunya perkara yang diperlukan oleh tooltip, dan ia dikira sekali di pelayan.",
      ],
    },
    {
      "heading": "Satu client island, untuk hover",
      "body": [
        "Tooltip ialah satu-satunya bahagian yang memerlukan JavaScript. Daripada 371 sel yang masing-masing mempunyai pengendali, satu pembalut mendengar `pointerover` dan `pointerout` dan membaca label daripada sel mana event itu datang. Satu elemen diletakkan di atas sel; tiada apa-apa di-render sehingga sesuatu di-hover. Pembalut yang sama menatal kalendar ke hujung kanannya semasa mount, kerana pada telefon grid melimpah ke sisi dan minggu-minggu terkini ialah yang paling menarik.",
        "Ini mengekalkan bundle klien untuk ciri ini pada beberapa ratus bait tingkah laku. Grep pada chunk klien yang telah di-build untuk `api.github.com`, nama token atau URL serpihan tidak memulangkan apa-apa, dan itulah semakan yang saya cadangkan sesiapa jalankan selepas menyambungkan sumber data server-only.",
      ],
    },
    {
      "heading": "Kebolehcapaian tanpa 371 hentian tab",
      "body": [
        "Menjadikan setiap sel boleh difokus akan memberikan pengguna papan kekunci setahun tekanan tab. Sebaliknya, grid itu ialah satu `role=\"img\"` dengan `aria-label` ayat penuh: jumlah, serta tarikh pertama dan terakhir. Jumlah, julat tarikh dan petunjuk juga merupakan teks sebenar di sebelah grid. Butiran hover ialah kemudahan untuk penuding; ringkasan itulah yang boleh diakses.",
        "Pergerakan dikurangkan tidak memerlukan apa-apa yang khusus di sini. Sel mempunyai skala kecil semasa hover dan tiada animasi selain itu, dan peraturan pergerakan dikurangkan seluruh laman sudah memendekkan peralihan kepada tiada.",
      ],
    },
    {
      "heading": "Apa yang akan saya ubah jika ada lebih masa",
      "body": [
        {
          "items": [
            "Laluan pengesahan semula yang membatalkan tag daripada webhook GitHub, supaya push muncul dalam beberapa minit dan bukannya dalam tempoh sejam. Itulah sebab tag itu wujud.",
            "Label hari dan bulan yang menyesuaikan diri di bawah 400px. Hari ini grid itu menatal; paparan setengah tahun yang padat akan lebih baik pada telefon paling kecil.",
            "Bilangan sumbangan peribadi. API hanya memasukkannya apabila tetapan profil untuk memaparkan sumbangan peribadi dihidupkan, dan itu tetapan GitHub, bukan perubahan kod.",
          ],
        },
        "Pelaksanaannya ada di [laman utama](/#activity). Jika laman anda menggunakan stack yang sama, keseluruhannya hanyalah fungsi data, server component dan pembalut klien empat puluh baris.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kalendar di laman utama",
    },
  ],
};
