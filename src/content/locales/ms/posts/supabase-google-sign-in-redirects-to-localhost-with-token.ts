// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Log Masuk Google Supabase Mendarat di localhost dengan Token dalam URL",
  "description": "Log masuk Google pada domain tersuai membawa pengguna ke localhost:3000 dengan access token dalam bar alamat. Dua punca berasingan, Site URL dan aliran implicit, serta pembetulannya.",
  "tags": [
    "Supabase Auth",
    "OAuth",
    "PKCE",
    "Log Masuk Google",
    "Next.js",
    "Keselamatan",
  ],
  "seoTitle": "OAuth Supabase Redirect ke localhost: Pembetulan",
  "sections": [
    {
      "heading": "Simptomnya",
      "body": [
        "Selepas menambah \"Continue with Google\" pada [ResearchForge](/work/researchforge), log masuk production pada domain tersuai berakhir di `http://localhost:3000/?access_token=...`. Jika anda menggunakan Supabase Auth dengan domain tersuai atau preview deployment dan melihat perkara yang sama, terdapat dua punca yang tidak bergantung antara satu sama lain, dan hanya satu daripadanya dalam kod anda. Begini cara setiap satu didiagnosis dan dibetulkan, untuk frontend Next.js yang menggunakan `@supabase/supabase-js` dalam pelayar.",
        "Naluri pertama ialah mencari localhost yang ditulis terus dalam kod. Tiada: redirect sudah dibina daripada `window.location.origin`, yang betul. Pepijatnya berada di atas itu.",
      ],
    },
    {
      "heading": "Punca pertama: Supabase menggantikan Site URL semasa kembali",
      "body": [
        "Supabase Auth menerima sebarang `redirectTo` apabila aliran bermula. Saya mengesahkannya secara empirik: walaupun redirect yang jelas tidak sah tetap memulangkan 302 ke Google. Redirect disahkan semasa kembali, dan jika ia tiada dalam senarai redirect yang dibenarkan projek, Supabase secara senyap menggantikannya dengan Site URL projek.",
        "Site URL projek masih `http://localhost:3000`, dan callback production tiada dalam senarai yang dibenarkan. Itu menjelaskan kedua-dua bahagian simptom dengan tepat: mendarat di `/` dan bukannya `/auth/callback` ialah penggantian itu, dan `localhost:3000` ialah Site URL. Salah konfigurasi yang sama merosakkan pautan pengesahan e-mel dan tetapan semula kata laluan, yang sebelum ini gagal dengan cara yang sama.",
        "Jadi entri senarai dibenarkan yang tiada tidak kelihatan seperti ralat kebenaran. Ia kelihatan seperti URL localhost. Pembetulannya dalam dashboard Supabase, bukan dalam kod: tetapkan Site URL kepada origin production, dan masukkan URL callback dan tetapan semula yang tepat untuk production dan pembangunan tempatan ke dalam senarai yang dibenarkan. Berhati-hati dengan garis miring di hujung, kerana padanan senarai yang dibenarkan adalah tepat, dan redirect yang dibina sebagai `https://example.com//auth/callback` atau dengan garis miring yang tersasar akan gagal sepadan secara senyap.",
        {
          "caption": "Daripada app/src/lib/supabase.ts. Redirect diterbitkan daripada origin yang sedang berjalan, dengan override pilihan untuk deployment yang di-proxy.",
        },
      ],
    },
    {
      "heading": "Punca kedua: aliran implicit meletakkan token dalam URL",
      "body": [
        "`access_token` dalam bar alamat ialah kecacatan kedua yang berasingan. `flowType` tidak pernah ditetapkan, dan `@supabase/supabase-js` biasa menggunakan aliran implicit secara lalai, yang memulangkan sesi dengan meletakkan access token dan refresh token dalam URL halaman yang menjadi destinasi redirect. Token dalam URL masuk ke sejarah pelayar, boleh bocor melalui header `Referer` kepada mana-mana aset pihak ketiga yang dimuatkan oleh halaman pendaratan, dan boleh dilihat oleh sesiapa yang menjeling ke skrin. (`@supabase/ssr` menggunakan PKCE secara lalai; `supabase-js` tidak, jadi bergantung pada nilai lalai memang rapuh.)",
        "Klien kini dicipta dengan `flowType: \"pkce\"`. Penyedia memulangkan `?code=` sekali guna sebaliknya, yang tidak bernilai tanpa verifier yang disimpan dalam storan pelayar ini sendiri. Tiada apa-apa rahsia berada dalam URL.",
      ],
    },
    {
      "heading": "Halaman callback menunggu dan bukannya menukar kod",
      "body": [
        "Pelaksanaan callback yang jelas memanggil `exchangeCodeForSession(code)`. Dalam konfigurasi ini, itu pepijat. Dengan `detectSessionInUrl: true`, klien mengesan kod itu semasa ia dimulakan dan menebusnya sebelum komponen callback di-mount, dan kod sekali guna tidak boleh ditebus dua kali. Panggilan eksplisit itu akan gagal dan halaman akan melaporkan kegagalan bagi log masuk yang sebenarnya berjaya.",
        "Jadi `/auth/callback` menunggu sesi muncul melalui `onAuthStateChange`, dengan timeout 20 saat, dan kemudian meneruskan. Pendekatan itu juga tidak bergantung pada aliran, yang penting kerana pautan pengesahan yang dikeluarkan sebelum peralihan ke PKCE masih perlu berfungsi. Pengesahan pendaftaran diubah untuk kembali ke callback yang sama dan bukannya ke dashboard, yang juga bermakna pengesahan dan log masuk Google berkongsi satu URL dalam senarai yang dibenarkan.",
      ],
    },
    {
      "heading": "Menghalang laluan kembali daripada menjadi open redirect",
      "body": [
        "Destinasi pengguna sebelum log masuk disimpan dalam `sessionStorage`, bukan dalam `redirectTo`, jadi hanya satu URL biasa perlu dimasukkan dalam senarai yang dibenarkan dan destinasi tidak boleh diganggu dalam query string. Kedua-dua penulisan dan bacaan melalui satu semakan:",
        {
          "caption": "Daripada app/src/lib/supabase.ts (komen ditambah).",
        },
        "Kegagalan OAuth tiba sebagai parameter URL dan bukannya exception, dalam query string atau hash, jadi kedua-duanya disemak dan dipetakan kepada ayat yang boleh dibaca manusia. Pembinaan redirect dan semakan open-redirect dikeluarkan sebagai fungsi tulen, dan 16 ujian Vitest meliputi pembinaan redirect production dan tempatan, kes garis miring di hujung, dan penolakan bypass protocol-relative dan backslash.",
      ],
    },
    {
      "heading": "Senarai semak",
      "body": [
        {
          "items": [
            "Site URL ialah origin production, bukan localhost.",
            "Setiap URL callback dan tetapan semula, production dan tempatan, berada dalam senarai redirect yang dibenarkan, tepat seperti yang dibina oleh kod.",
            "`flowType: \"pkce\"` ditetapkan secara eksplisit dalam klien pelayar.",
            "Callback tidak menebus kod yang sudah ditebus oleh klien.",
            "Destinasi kembali ialah laluan dalam laman yang sama, disemak semasa ditulis dan dibaca.",
          ],
        },
        "Routing origin yang sama menjadikan selebihnya deployment berfungsi pada setiap domain, seperti yang diterangkan dalam [Menjalankan FastAPI dan Next.js sebagai Dua Perkhidmatan di Belakang Satu Origin Vercel](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin). Bahagian akaun sistem ini diterangkan dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
