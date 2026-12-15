// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Metadata Open Graph Next.js Menggantikan, Bukan Menggabungkan",
  "description": "Route anak yang menetapkan objek openGraph sendiri secara senyap membuang og:image dan og:locale daripada layout. Mengapa Next.js berbuat begitu, dan helper yang digunakan laman ini.",
  "tags": [
    "Next.js",
    "Open Graph",
    "Metadata API",
    "SEO Teknikal",
    "TypeScript",
  ],
  "seoTitle": "openGraph Next.js Membuang og:image dan Locale",
  "sections": [
    {
      "heading": "Simptomnya: kad perkongsian yang kehilangan imej",
      "body": [
        "Anda menetapkan imej perkongsian lalai dan `og:locale` dalam `openGraph` layout akar. Kemudian sesuatu halaman menetapkan `openGraph` sendiri untuk memberikan dirinya tajuk yang betul. Apabila dikongsi di aplikasi pemesejan atau rangkaian sosial, halaman itu kini tiada imej, dan tag locale telah hilang daripada head-nya. Tiada sebarang ralat. Nota ini untuk sesiapa yang menggunakan Metadata API dalam App Router Next.js yang pernah mengalaminya, atau bakal mengalaminya.",
      ],
    },
    {
      "heading": "Sebabnya: metadata digabungkan secara cetek",
      "body": [
        "Next.js menilai metadata dari layout akar hingga ke halaman dan menggabungkan objek-objek itu secara cetek. Dokumentasinya sendiri untuk `generateMetadata` menyatakan bahawa medan bersarang seperti `openGraph` dan `robots` yang ditakrifkan dalam segmen terdahulu akan ditimpa oleh segmen terakhir yang mentakrifkannya. Jadi `openGraph` ialah satu kunci. Jika halaman mentakrifkannya walau sedikit pun, objek halaman menggantikan keseluruhan objek layout, dan setiap medan yang tidak diulang oleh halaman, `images`, `locale`, `siteName`, `type`, akan hilang.",
        "Kunci peringkat atas seperti `title` dan `description` berkelakuan seperti yang dijangka, dan itulah sebabnya ramai yang terperangkap: tajuk halaman muncul dengan betul pada tab dan dalam hasil carian, dan hanya pratonton perkongsian yang salah.",
      ],
    },
    {
      "heading": "Pembetulan di laman ini: helper yang menggunakan semula nilai lalai",
      "body": [
        "Daripada mengingati nilai lalai pada setiap halaman, setiap route membina blok `openGraph` dan `twitter` miliknya melalui dua helper dalam `src/lib/seo.ts`. Komen pada imej lalai menyatakan sebabnya:",
        {
          "caption": "Daripada src/lib/seo.ts, teks alt diringkaskan.",
        },
        "`openGraphFor()` menerima tajuk, penerangan, URL dan jenis halaman, lalu memulangkan objek yang lengkap: tajuk dengan nama laman sebagai akhiran, `siteName`, `locale` (`en_MY` di sini), dan `images` yang ditetapkan sama ada kepada imej halaman itu sendiri atau imej lalai. Untuk `type: \"article\"` ia juga menambah `authors`, `publishedTime`, `modifiedTime`, `section` dan `tags` apabila diberikan. `twitterFor()` melakukan perkara yang sama untuk kad Twitter, dengan lalai `summary_large_image` dan imej yang sama.",
        {
          "caption": "Dipermudahkan daripada generateMetadata halaman kajian kes: projek yang mempunyai imej perkongsian sendiri menghantarnya; yang lain kembali kepada imej lalai.",
        },
      ],
    },
    {
      "heading": "Imej khusus setiap artikel dengan konvensyen fail",
      "body": [
        "Setiap artikel mendapat kadnya sendiri. `src/app/blog/[slug]/opengraph-image.tsx` menggunakan `ImageResponse` untuk melukis tajuk artikel, kategori dan wordmark laman pada saiz 1200 kali 630, dengan `generateStaticParams` menyenaraikan artikel yang diterbitkan. Ia tidak menggunakan fon jauh, jadi ia dirender sama di mana-mana sahaja, dan ia mengecilkan saiz tajuk utama untuk tajuk yang lebih panjang daripada 60 aksara.",
        "Halaman artikel juga menamakan imej itu secara eksplisit dalam blok `openGraph` dan `twitter` miliknya, dengan lebar, tinggi dan tajuk sebagai teks alt, dan bukannya bergantung sepenuhnya pada konvensyen fail. Metadata berasaskan fail memang mengatasi objek metadata, tetapi menamakannya bermakna medan `image` JSON-LD, tag Open Graph dan tag Twitter jelas dibina daripada URL yang sama di satu tempat. Bahagian data berstruktur diterangkan dalam [Satu Orang, Dirujuk di Mana-mana](/blog/one-json-ld-graph-person-referenced-by-id).",
      ],
    },
    {
      "heading": "Cara menyemak laman anda sendiri",
      "body": [
        "Lihat sumber halaman dalam, bukan halaman utama, dan cari `og:image` dan `og:locale`. Jika salah satunya tiada pada halaman yang menetapkan `openGraph`, inilah puncanya. Pembetulannya tidak memerlukan pustaka: satu fungsi yang memulangkan objek lengkap, digunakan oleh setiap route. Masalah URL kanonik yang berkaitan, di mana `og:url` menamakan URL yang melakukan redirect, diterangkan dalam [Kanonik yang Menghala ke Redirect](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs).",
      ],
    },
  ],
};
