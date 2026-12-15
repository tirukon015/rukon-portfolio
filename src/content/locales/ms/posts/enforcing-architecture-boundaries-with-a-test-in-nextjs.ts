// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguatkuasakan Sempadan Seni Bina dalam Aplikasi Next.js Dengan Satu Fail Ujian",
  "description": "Fail Vitest yang membaca pepohon sumber dan gagal apabila komponen klien mengimport kod server, route admin melangkau guard auth, atau bahaya minifier muncul semula.",
  "tags": [
    "Next.js",
    "Vitest",
    "Ujian Seni Bina",
    "TypeScript",
    "Keselamatan",
    "Pengujian",
  ],
  "seoTitle": "Kuatkuasakan Sempadan Import dalam Next.js Dengan Ujian",
  "sections": [
    {
      "heading": "Peraturan yang tidak kelihatan apabila dilanggar",
      "body": [
        "Ini untuk sesiapa yang mempunyai peraturan seni bina yang hanya wujud dalam README atau dalam kepala penyemak. Sesetengah peraturan gagal dengan kuat apabila dilanggar. Ralat jenis menghentikan build. Yang lain gagal secara senyap. Komponen klien yang mengimport modul pangkalan data mungkin masih boleh di-build dan berfungsi sambil menghantar kod yang tidak sepatutnya. Route admin yang terlupa semakan auth berfungsi dengan sempurna untuk admin, dan juga untuk semua orang lain.",
        "Apabila saya mula-mula menambah ujian ini pada [RPOMS AI](/work/rpoms-ai), mesej commit menyatakannya secara terus: konvensyen yang tiada siapa semak akan dilanggar dalam masa sebulan. Failnya ialah `src/lib/boundaries.test.ts`. Ia tidak menggunakan plugin ESLint atau alat graf kebergantungan. Ia menyusuri `src`, membaca setiap fail `.ts` dan `.tsx` sebagai teks, mengekstrak penentu import dengan regex, dan membuat penegasan.",
        {
          "caption": "Import statik dan dinamik, diekstrak sebagai rentetan biasa.",
        },
      ],
    },
    {
      "heading": "Halaman awam kekal berasingan",
      "body": [
        "Penyemak awam terdiri daripada tiga fail: halaman, komponen penyemak dan layout akar. Ujian mencari tepat tiga fail itu, dan gagal jika kiraannya berubah, supaya penamaan semula tidak boleh melangkau semakan secara senyap. Ia kemudian menegaskan bahawa tiada satu pun daripadanya mengimport apa-apa di bawah `@/lib/` atau mana-mana laluan admin. Halaman awam tidak boleh mencapai pangkalan data, auth atau sistem admin walaupun secara tidak sengaja, dan ia kekal kecil.",
      ],
    },
    {
      "heading": "Komponen klien tidak pernah menyentuh kod server atau rahsia",
      "body": [
        "Komponen klien dikenal pasti melalui baris pertamanya, iaitu arahan `\"use client\"`. Mesti ada sekurang-kurangnya enam, sebagai perlindungan terhadap pengesanan yang secara senyap tidak sepadan dengan apa-apa. Dua peraturan terpakai padanya. Tiada satu pun boleh mengimport daripada senarai modul server-only: lapisan pangkalan data, akses persekitaran, pembantu API, log audit, penyelesaian pengguna semasa, bootstrap admin, penyelesai model aktif dan saluran inferens. Dan tiada satu pun boleh mengandungi `process.env` langsung.",
        "Peraturan kedua sengaja lebih ketat daripada yang perlu. Next.js hanya memasukkan pemboleh ubah `NEXT_PUBLIC_` ke dalam bundle klien, jadi bacaan lain hanya akan menjadi undefined. Tetapi komponen klien yang membaca pemboleh ubah persekitaran ialah tanda seseorang hampir memindahkan rahsia ke sisi yang salah. Gagal awal lebih murah daripada menyemaknya kemudian.",
      ],
    },
    {
      "heading": "Setiap pengendali admin bermula dengan guard",
      "body": [
        "API admin berada di bawah `src/app/api/admin/`. Bagi setiap `route.ts` di situ, ujian mencari setiap pengendali `GET`, `POST`, `PUT`, `PATCH` atau `DELETE` yang dieksport dan memeriksa bahawa 400 aksara pertama badannya mengandungi baris guard yang tepat:",
        {
          "caption": "Corak yang diwajibkan oleh ujian (sebarang nama kebenaran diterima).",
        },
        "Ia semakan teks, jadi ia ketat tentang bentuk. Itu satu kelebihan: satu cara menulis guard bermaksud satu perkara untuk dicari semasa semakan. `guard()` juga menolak penulisan merentas origin, dan ia menjawab 404 dan bukannya 401 atau 403 supaya API admin tidak mengiklankan dirinya. Ujian juga memerlukan sekurang-kurangnya dua belas route admin ditemui, sekali lagi supaya folder yang dipindahkan tidak boleh menjadikannya ujian terhadap kekosongan. [Artikel berkaitan](/blog/testing-every-nextjs-api-route-refuses-without-session) menunjukkan versi masa jalan bagi idea yang sama: memanggil setiap route tanpa sesi.",
        "Halaman admin menerima layanan yang sama. Setiap halaman di bawah `src/app/admin/`, kecuali halaman log masuk, mesti berada di dalam kumpulan route `(panel)`, dan layout kumpulan itu mesti memanggil `await requireAdmin()`. Halaman admin baharu yang dicipta satu folder terlalu tinggi menggagalkan suite ujian.",
      ],
    },
    {
      "heading": "Respons awam tidak pernah membocorkan perkara dalaman",
      "body": [
        "Endpoint semakan membina responsnya dalam satu literal objek. Ujian memotong sumber route dari literal itu dan seterusnya dan menegaskan bahawa ia tidak menyebut `trace`, `modelId`, `photoId`, `evidence` atau `clientHash`. Ia kasar. Tetapi ia bermaksud menambah jejak penaakulan dalaman atau identiti model kepada respons awam mesti menjadi tindakan yang disengajakan yang turut menyunting ujian. Itu selari dengan [pengukuhan muat naik](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding) yang lain.",
      ],
    },
    {
      "heading": "Bahaya pengkompil yang dikunci sebagai ujian",
      "body": [
        "Peraturan terakhir ialah yang paling spesifik, dan ia datang daripada kegagalan production. Dengan postgres.js, anda menjalankan pertanyaan sebagai tagged template pada klien. Apabila ditulis sebagai tagged template pada await dalam kurungan, kod itu lulus setiap ujian, yang dijalankan melalui esbuild. Minifier production Next.js menulis semulanya sebagai `await await db()` diikuti template, yang menandakan Promise dan bukannya klien, dan production ranap.",
        "Pembaikannya ialah mengikat klien kepada pemboleh ubah terlebih dahulu. Ujian memastikan corak itu tidak kembali: ia gagal pada sebarang panggilan `await` dalam kurungan yang diikuti terus oleh template literal, di mana-mana dalam `src`. Apabila pepijat ialah bentuk kod dan bukan satu baris, ujian yang mengimbas sumber ialah pembaikan kekal yang paling murah.",
      ],
    },
    {
      "heading": "Apa yang tidak dilakukan oleh pendekatan ini",
      "body": [
        "Semakan teks dan regex boleh diperdaya oleh pemformatan luar biasa, dan ia tidak memahami re-export: komponen klien yang mengimport modul yang kelihatan tidak berbahaya tetapi modul itu sendiri mengimport pangkalan data akan lulus. Ia juga hanya memeriksa apa yang terfikir untuk ditulis oleh seseorang. Versi asal fail itu mempunyai beberapa peraturan lagi, termasuk satu terhadap merujuk sistem RPOMS yang berasingan dan satu terhadap pustaka ML dalam pepohon kebergantungan. Fail semasa memberi tumpuan kepada sempadan yang disenaraikan di sini. Dalam had tersebut ia pantas, tidak memerlukan alat tambahan, dan telah dijalankan pada setiap larian ujian. RPOMS AI telah di-deploy, tetapi tiada model aktif dalam production dan ia belum digunakan pada foto sebenar dari barisan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
