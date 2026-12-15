// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyegarkan Sesi Supabase dalam proxy.ts Next.js 16, Tanpa Membuat Kebenaran di Situ",
  "description": "Next.js 16 menamakan semula Middleware kepada Proxy. Menggunakan proxy.ts hanya untuk menyegarkan cookie sesi Supabase, sementara setiap halaman dan route menyemak kebenaran sendiri.",
  "tags": [
    "Next.js 16",
    "proxy.ts",
    "Supabase Auth",
    "Cookie",
    "Kebenaran",
    "TypeScript",
  ],
  "seoTitle": "proxy.ts Next.js 16 dengan Supabase Auth",
  "sections": [
    {
      "heading": "Masalahnya: cookie sesi yang tidak boleh dikemas kini oleh Server Components",
      "body": [
        "[rukon-link](/work/rukon-link), halaman pautan QR saya, mempunyai kawasan admin peribadi untuk analitik dan peti masuk permintaan hubungannya, dengan log masuk melalui Supabase Auth. Supabase memutarkan refresh token, dan token baharu perlu ditulis semula ke cookie pelayar. Server Component boleh membaca cookie tetapi tidak boleh menetapkannya. Sesuatu yang berjalan sebelum halaman dirender perlu melakukan penulisan itu, dan dalam Next.js 16, sesuatu itu ialah Proxy. Artikel ini untuk sesiapa yang memindahkan penyegaran cookie Supabase ke Next.js 16, dan untuk sesiapa yang tergoda untuk meletakkan semakan kebenaran mereka dalam fail yang sama.",
      ],
    },
    {
      "heading": "Middleware kini dipanggil Proxy",
      "body": [
        "Daripada dokumentasi Next.js 16 yang disertakan bersama projek: Middleware kini dipanggil Proxy, dengan fungsi yang sama. Failnya ialah `proxy.ts` di akar projek (atau dalam `src`), dan fungsi yang dieksport dinamakan `proxy` atau merupakan default export. Nama fail `middleware` dan named export itu telah ditamatkan (deprecated). Satu perbezaan yang perlu diketahui sebelum berhijrah: runtime Proxy ialah Node.js dan tidak boleh dikonfigurasi, dan panduan naik taraf menyatakan supaya terus menggunakan `middleware` jika anda memerlukan runtime Edge.",
        "Dokumentasi yang sama jelas tentang tujuan Proxy. Ia sesuai untuk semakan optimistik seperti redirect berasaskan kebenaran, tetapi ia tidak sepatutnya digunakan sebagai penyelesaian penuh untuk pengurusan sesi atau kebenaran. Reka bentuk di bawah mengikutinya secara harfiah.",
      ],
    },
    {
      "heading": "Proxy: segarkan, tandakan sebagai peribadi, tiada apa-apa lagi",
      "body": [
        {
          "caption": "proxy.ts daripada repositori rukon-link.",
        },
        "Tiga butiran memikul beban utama. Matcher mengehadkannya kepada halaman admin dan API admin, jadi halaman awam dan beacon analitiknya tidak pernah menanggung kos panggilan ke perkhidmatan auth. Memanggil `getUser()` itulah yang mencetuskan penyegaran: ia mengesahkan token dengan Supabase dan, jika token baharu dikeluarkan, `setAll` dijalankan.",
        "Dan `setAll` menulis cookie baharu dua kali, dengan sengaja. Menetapkannya pada `request.cookies` dan membina semula `NextResponse.next({ request })` bermakna halaman yang dirender dalam permintaan yang sama ini melihat token yang segar. Menetapkannya pada respons pula menghantarnya kembali ke pelayar. Melakukan yang kedua sahaja akan menyebabkan Server Components dalam permintaan ini membaca token lama yang mungkin sudah tamat tempoh.",
        "Dua pengepala itu dikenakan pada setiap respons admin: jangan sekali-kali cache di mana-mana tempat yang dikongsi, dan jangan sekali-kali indeks.",
      ],
    },
    {
      "heading": "Klien sisi pelayan untuk halaman dan action",
      "body": [
        "Halaman, server action dan route handler menggunakan klien kedua yang terikat pada `cookies()` daripada `next/headers`. `setAll` miliknya cuba menulis dan mengabaikan kegagalan secara senyap, dengan komen yang menerangkan sebabnya: apabila dipanggil daripada Server Component, cookie adalah baca sahaja, dan proxy sudah pun menyegarkannya. Gandingan itu, proxy yang menulis dan klien pelayan yang hanya membaca dalam komponen, ialah keseluruhan mekanisme sesi.",
      ],
    },
    {
      "heading": "Kebenaran terletak dalam setiap halaman dan route",
      "body": [
        "Proxy tidak pernah memutuskan siapa yang dibenarkan masuk. Setiap halaman admin dan server action memanggil `requireAdmin()`, yang melakukan redirect ke halaman log masuk jika semakan gagal, dan setiap route API admin memanggil `getAdmin()` dan memulangkan 401. Kedua-duanya menggunakan klien yang terikat pada cookie dan `getUser()`, yang mengesahkan token dengan Supabase dan bukannya mempercayai kandungan cookie.",
        {
          "caption": "Daripada lib/server/admin.ts.",
        },
        "Sekadar log masuk tidak mencukupi: pengguna mestilah satu-satunya e-mel admin yang dikonfigurasi, dan e-mel itu mesti telah disahkan. Perkara ini lebih penting daripada biasa di sini, kerana projek Supabase ini dikongsi dengan aplikasi lain, jadi senarai penggunanya bukan milik rukon-link sahaja.",
        "Mengasingkan kebenaran daripada proxy mempunyai manfaat praktikal selain mematuhi dokumentasi. Matcher yang terlepas sesuatu route, atau route baharu kelak yang ditambah di luar `/admin`, tidak boleh menjadi halaman tanpa perlindungan, kerana semakan berada dalam kod yang menyajikan data, bukan dalam penapis di hadapannya. Metadata layout admin juga menandakannya sebagai noindex, dan kawasan admin serta API dikecualikan daripada enjin carian dalam `robots.ts`. Projek ini diterangkan pada [halaman projek rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
