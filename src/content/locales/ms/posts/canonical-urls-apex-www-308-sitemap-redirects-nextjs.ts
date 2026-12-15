// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Canonical Yang Menghala ke Redirect: www lawan Apex, Sitemap dan Redirect Kekal dalam Next.js",
  "description": "Setiap canonical, og:url dan entri sitemap di laman ini menamakan URL yang di-redirect 308. Pembetulannya, serta keputusan sitemap, suapan dan redirect yang dibuat di sekelilingnya dalam Next.js.",
  "tags": [
    "SEO Teknikal",
    "URL Canonical",
    "Next.js",
    "Sitemap",
    "Redirect",
    "RSS",
  ],
  "seoTitle": "URL Canonical Yang Menghala ke Redirect 308: Pembetulannya",
  "sections": [
    {
      "heading": "Kecacatannya: canonical yang menjawab dengan redirect",
      "body": [
        "Laman ini disajikan dari `www.rukon.dev`. Permintaan ke apex, `rukon.dev`, mendapat `308 Permanent Redirect` ke hos www. Itu persediaan yang biasa. Masalahnya ialah laman ini membina URL mutlaknya daripada apex, jadi setiap pautan canonical, setiap `og:url` dan setiap entri sitemap menamakan URL yang tidak menjawab 200. Ia menjawab dengan redirect ke URL sebenar.",
        "Tiada apa-apa yang kelihatan rosak. Halaman di-render, pautan berfungsi, pelayar mengikut redirect tanpa sesiapa perasan. Ia terbongkar semasa audit kandungan pada September 2026, yang lazim bagi kecacatan jenis ini: ia hanya muncul apabila seseorang membaca bahagian head sesuatu halaman dan kemudian meminta URL yang dinamakannya.",
        "Artikel ini untuk sesiapa yang laman Next.js-nya menjawab pada dua nama hos. Ia meliputi pembetulan dan keputusan URL berkaitan di sekitar sitemap, suapan dan redirect kekal.",
      ],
    },
    {
      "heading": "Satu pemalar untuk hos yang menjawab 200",
      "body": [
        "Tag canonical ialah kenyataan tentang URL mana yang sebenar. Menamakan URL yang di-redirect meminta crawler mengikut satu lompatan untuk mencari halaman yang baru sahaja anda katakan canonical. Pembetulannya ialah berhenti menerbitkan hos daripada nama domain dan menamakan hos yang menyajikan secara eksplisit:",
        {
          "caption": "Daripada src/content/site.ts, komen dipendekkan.",
        },
        "Segala yang mutlak dibina daripadanya. `BASE_URL` dalam `src/lib/seo.ts` ialah `https://` ditambah hos itu, `metadataBase` dalam layout akar ialah `new URL(BASE_URL)`, dan pembantu `absoluteUrl()` menukar laluan relatif laman kepada laluan mutlak untuk JSON-LD, yang memerlukan URL mutlak. Laluan kemudian mengisytiharkan canonical sebagai laluan relatif, contohnya `alternates: { canonical: \"/\" }`, dan Next.js menyelesaikannya berdasarkan `metadataBase`.",
        "Domain paparan kekal berasingan. `site.domain` masih `rukon.dev`, digunakan hanya sebagai teks dalam imej kongsi. Mengekalkan \"apa yang kami cetak\" dan \"apa yang kami pautkan\" dalam dua medan itulah yang menghalang perubahan seterusnya daripada memperkenalkan semula pepijat itu.",
      ],
    },
    {
      "heading": "Canonical bukan URL deployment",
      "body": [
        "Halaman utama platform e-sisa menunjukkan sisi lain idea yang sama. Ia di-deploy di Vercel, tetapi URL canonical, `og:url`, `robots.txt` dan `sitemap.xml`-nya semuanya menghala ke domain klien sendiri, seperti yang ditetapkan oleh reka bentuk yang diluluskan dan keperluan. Nilai-nilai itu sengaja dibuat bebas daripada apa jua URL yang dimiliki deployment, jadi ia sudah betul apabila domain tersuai dipasang. Lebih lanjut tentang markup halaman itu terdapat dalam [kajian kes National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
        "Dalam kedua-dua kes, peraturannya sama: canonical menamakan URL yang anda mahu diindeks dan yang menjawab 200 di sana, bukan URL tempat build itu kebetulan berjalan.",
      ],
    },
    {
      "heading": "Sitemap yang tarikhnya bermakna",
      "body": [
        "Sitemap dijana oleh `src/app/sitemap.ts` daripada data yang sama yang dibaca oleh setiap halaman: senarai projek, kategori yang benar-benar digunakan dan artikel yang diterbitkan. Dua keputusan wajar ditiru.",
        "Pertama, `lastModified` tidak pernah menggunakan masa build. Cap masa build berubah pada setiap deploy dan tidak memberitahu crawler apa-apa. Halaman utama, /work, /blog dan /cv menggunakan tarikh artikel terbaharu. Halaman kategori menggunakan artikel terbaharu dalam kategori itu. Setiap artikel menggunakan tarikh `updated` sendiri, atau tarikh penerbitannya jika tiada.",
        "Kedua, sitemap hanya menyenaraikan artikel yang telah diterbitkan. Artikel membawa tarikh penerbitan dan boleh ditulis lebih awal daripadanya. Fungsi `publishedPosts()` membandingkan setiap tarikh dengan tarikh hari ini di Malaysia dan menapis apa-apa yang lebih lewat. Laluan blog, suapan dan sitemap semuanya membaca fungsi itu dan menetapkan `export const revalidate = 3600`, jadi artikel muncul dalam senarai, suapan dan sitemap dalam tempoh sejam selepas tarikhnya tiba, dan tidak sebelum itu.",
        "Halaman /cv ada dalam sitemap kerana ia halaman awam yang boleh diindeks. Dokumen CV di sebaliknya tidak, dan laluan yang menyajikannya menghantar header `X-Robots-Tag: noindex, nofollow` sendiri dan bukannya bergantung pada ketiadaannya dalam sitemap.",
      ],
    },
    {
      "heading": "Suapan RSS daripada senarai yang sama",
      "body": [
        "Suapan RSS 2.0 di `/feed.xml` ialah route handler, dibina daripada senarai artikel tersusun yang sama. Setiap item menggunakan URL canonical artikel sebagai `link` dan juga permalink `guid`, dan petikan artikel sebagai penerangannya, bukan isi penuhnya. Tarikh penerbitan ditulis daripada `publishedAt()`, yang memin tarikh artikel kepada tengah malam waktu Malaysia (`+08:00`) sebelum menukarnya kepada bentuk RFC 822 yang dijangka oleh RSS. Sebab memin ofset dan bukannya mempercayai jam pelayan adalah sama seperti yang diterangkan dalam [Hari Perniagaan Bukan Hari Pelayan](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Mengekalkan URL lama dengan redirect kekal",
      "body": [
        "Pada 24 September 2026, enam kategori blog digabungkan ke dalam enam kelompok baharu, dan satu artikel digabungkan ke dalam artikel yang diduplikasinya. Setiap URL yang wujud sebelum itu masih menjawab, dengan redirect kekal ke tempat kandungan itu kini berada. Ia diisytiharkan sebagai data dalam `next.config.ts` dan dipetakan kepada redirect Next.js:",
        {
          "caption": "Dipermudahkan daripada next.config.ts: tujuh entri kesemuanya.",
        },
        "`permanent: true` menjadikan Next.js menjawab dengan 308. Artikel yang digabungkan di-redirect ke artikel yang kekal dan bukannya ke indeks blog, kerana redirect ke halaman umum hanyalah 404 yang lebih perlahan.",
        "Senarai semak yang terhasil daripada ini: pilih hos yang menjawab 200 dan bina setiap URL mutlak daripadanya; terbitkan tarikh sitemap daripada kandungan; jauhkan halaman yang belum diterbitkan daripada sitemap dan suapan; berikan setiap URL yang dipencenkan redirect kekal ke pengganti terdekatnya. Sisi data berstruktur laman yang sama terdapat dalam [Satu Orang, Dirujuk di Mana-mana](/blog/one-json-ld-graph-person-referenced-by-id).",
      ],
    },
  ],
};
