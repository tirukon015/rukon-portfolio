// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Rate Limiting Endpoint Awam di Serverless, Berkunci HMAC Alamat",
  "description": "Dua lapisan untuk endpoint muat naik tanpa nama di Vercel: penghad lonjakan dalam memori yang jujur, dan kiraan setiap jam yang tahan lama di Postgres dikunci HMAC supaya alamat tidak disimpan.",
  "tags": [
    "Rate Limiting",
    "Serverless",
    "Vercel",
    "PostgreSQL",
    "HMAC",
    "Privasi",
  ],
  "seoTitle": "Rate Limiting Serverless Berkunci HMAC Alamat IP",
  "sections": [
    {
      "heading": "Rate limiting tanpa Redis, dan tanpa menyimpan alamat",
      "body": [
        "Ini untuk sesiapa yang mempunyai endpoint awam di platform serverless dan mahu melambatkan penyalahgunaan tanpa menambah datastore dan tanpa menyimpan log alamat IP pelawat. Penyemak foto [RPOMS AI](/work/rpoms-ai) tidak memerlukan akaun, menyahkod setiap muat naik dan mungkin memanggil model visi, jadi ia ialah endpoint yang paling wajar dilindungi di laman itu.",
        "Ia menggunakan dua lapisan, kerana satu lapisan yang jelas, iaitu pembilang dalam memori, tidak bermaksud seperti yang disangka di serverless. Pengesahan muat naik di sekeliling had ini diterangkan dalam [Mengukuhkan Muat Naik Foto Awam](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding).",
      ],
    },
    {
      "heading": "Lapisan satu: sliding window dalam memori yang mengakui hadnya",
      "body": [
        "Semakan pertama ialah penghad sliding window yang dipegang dalam `Map` di memori function. Secara lalai ia membenarkan 12 semakan bagi setiap alamat dalam mana-mana tempoh 5 minit, boleh dikonfigurasi melalui pemboleh ubah persekitaran. Komen pengepalanya ialah bahagian yang paling berguna, kerana ia menyatakan dengan jelas apa sebenarnya ia. Di platform serverless, window itu hidup dalam memori satu instance yang panas, jadi ada satu pembilang bagi setiap instance, bukan satu bagi setiap deployment. Klien yang tersebar merentasi banyak cold start melihat had berkesan yang lebih tinggi.",
        "Ia tetap berbaloi. Ia menghentikan kes biasa, iaitu satu klien yang menghentam satu endpoint, tanpa panggilan rangkaian dalam laluan permintaan. Dan antara mukanya tidak berubah jika pembilang kongsi menggantikannya kemudian. Dua butiran reka bentuk mudah terlepas pandang:",
        {
          "items": [
            "Cubaan yang ditolak tidak direkodkan. Jika ia direkodkan, klien yang terus menghentam akan menolak window-nya sendiri ke hadapan selama-lamanya, dan sekatan tidak akan ditarik balik selagi serangan berterusan. Itu juga menghukum pengguna sah yang berkongsi alamat yang sama, dan memberi penyerang cara untuk terus menyekat mereka.",
            "Memori dihadkan. Penyerang yang mengubah-ubah kunci boleh membesarkan map itu tanpa had, menjadikan throttle satu cara untuk menghabiskan sumber instance. Map itu dihadkan kepada 10,000 kunci. Oleh sebab `Map` mengekalkan susunan sisipan dan setiap permintaan yang dibenarkan menyisipkan semula kuncinya, kunci melahu yang paling lama diusir dahulu. Melepasi had itu, penghad akan lupa. Proses tidak mati.",
          ],
        },
        {
          "caption": "Daripada src/lib/rate-limit.ts.",
        },
      ],
    },
    {
      "heading": "Lapisan dua: kiraan setiap jam yang tahan lama dalam pangkalan data",
      "body": [
        "Had sebenar terletak di Postgres. Setiap semakan sudah disimpan sebagai satu baris, jadi had yang tahan lama hanyalah kiraan baris terkini bagi klien ini: 40 sejam secara lalai, juga boleh dikonfigurasi. Tiada jadual pembilang berasingan yang perlu diselaraskan.",
        {
          "caption": "Query di sebalik countRecentChecks (parameter dipermudahkan), disokong oleh indeks pada (client_hash, created_at DESC).",
        },
        "Oleh sebab ia mengira baris merentasi semua instance, ia kekal berkesan tidak kira berapa banyak cold start yang dicetuskan penyerang. Kosnya satu query berindeks bagi setiap permintaan, yang memang dibuat oleh endpoint kerana ia akan menulis semakan itu.",
      ],
    },
    {
      "heading": "Dikunci dengan HMAC, bukan alamat",
      "body": [
        "Lapisan tahan lama memerlukan kunci per klien yang stabil yang disimpan dalam pangkalan data. Menyimpan alamat IP akan mewujudkan log siapa yang menggunakan penyemak itu. Sebaliknya, kunci itu ialah HMAC-SHA256 alamat di bawah session secret pelayan, dipotong kepada 32 aksara hex:",
        {
          "caption": "Daripada src/app/api/check/route.ts (template string ditulis sebagai gabungan).",
        },
        "SHA-256 biasa bagi alamat IPv4 tidak mencukupi, kerana hanya ada kira-kira empat bilion alamat dan setiap satunya boleh di-hash terlebih dahulu. HMAC berkunci tidak boleh diterbalikkan dengan cara itu tanpa secret. Awalan `client:` memisahkan penggunaan secret ini daripada penggunaan lain, seperti menandatangani sesi. Primitif yang sama, digunakan untuk menandatangani dan bukannya memberi nama samaran, muncul dalam [Cookie Sesi Bertandatangan HMAC Tanpa Pustaka](/blog/hmac-signed-session-cookies-without-a-library).",
        "Alamat itu sendiri datang daripada `X-Forwarded-For`. Header itu boleh dipalsukan secara umum, tetapi di Vercel platform yang menetapkannya dan entri paling kiri ialah klien sebenar. Tanpa header sedemikian, kunci kembali kepada satu pemalar tunggal. Deployment tanpa proksi oleh itu men-throttle semua orang bersama-sama dan bukannya tiada sesiapa, iaitu kegagalan yang konservatif.",
      ],
    },
    {
      "heading": "Mod kegagalan, dinyatakan dengan jelas",
      "body": [
        {
          "head": [
            "Situasi",
            "Tingkah laku",
          ],
          "rows": [
            [
              "Had lonjakan dilepasi",
              "429 dengan Retry-After, sebelum body dibaca",
            ],
            [
              "Had setiap jam dilepasi",
              "429 dengan mesej biasa",
            ],
            [
              "Pangkalan data tidak dapat dicapai untuk kiraan",
              "Semakan masih berjalan, tetapi tiada apa-apa disimpan dan tiada id dipulangkan",
            ],
            [
              "Banyak cold start daripada satu klien",
              "Had lonjakan menjadi lemah; had setiap jam masih berkesan (selagi pangkalan data hidup)",
            ],
          ],
        },
        "Baris ketiga ialah pertukaran yang disengajakan. Apabila pangkalan data tidak berfungsi, endpoint tidak gagal secara tertutup dan tidak menyimpan apa-apa. Had tahan lama tidak aktif dalam tempoh itu, dan hanya had dalam memori yang melindungi endpoint. Untuk alat yang tiada model aktif di pengeluaran dan belum digunakan di barisan sebenar, memastikan halaman berfungsi dinilai lebih berguna daripada menolak setiap permintaan. Sistem dengan trafik sebenar mungkin memilih secara berbeza. Rate limit juga bukan perlindungan perbelanjaan: mengehadkan kos memerlukan pembilang tahan lama sendiri, dan tiada yang dikuatkuasakan hari ini.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
