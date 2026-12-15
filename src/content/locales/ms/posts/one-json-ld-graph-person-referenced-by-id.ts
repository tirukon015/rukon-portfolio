// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Orang, Dirujuk di Mana-mana: @graph JSON-LD untuk Laman Peribadi",
  "description": "Bagaimana laman ini mengisytiharkan nod Person dan WebSite sekali sahaja dan menghalakan setiap artikel, halaman projek dan halaman utama kepadanya melalui @id, serta apa yang terpaksa ditinggalkan.",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "Data Berstruktur",
    "Next.js",
    "SEO Teknikal",
  ],
  "seoTitle": "@graph JSON-LD dengan Rujukan @id dalam Next.js",
  "sections": [
    {
      "heading": "Masalahnya: tiga salinan orang yang sama",
      "body": [
        "Laman peribadi mempunyai seorang pengarang, dan pengarang itu muncul dalam data berstruktur berulang kali: sebagai pengarang setiap artikel, sebagai penerbit laman, sebagai subjek halaman utama, sebagai pencipta setiap halaman projek. Cara mudah untuk menulisnya ialah menampal objek Person penuh ke dalam JSON-LD setiap halaman. Hasilnya ialah sedozen nod Person yang serupa yang tiada sebab untuk dianggap oleh parser sebagai entiti yang sama, setiap satunya tempat di mana jawatan atau pautan profil boleh menjadi lapuk.",
        "Nota ini untuk sesiapa yang menambah markup Schema.org pada laman Next.js dengan lebih daripada satu jenis halaman. Ia menerangkan bagaimana portfolio ini melakukannya: satu nod Person dan satu nod WebSite, diisytiharkan sekali, dan setiap nod lain menghala kepadanya melalui `@id`.",
      ],
    },
    {
      "heading": "Isytiharkan entiti sekali, beri id yang stabil",
      "body": [
        "Dua id ditakrifkan dalam `src/lib/seo.ts`, kedua-duanya dibina daripada hos kanonik dan bukannya hos mana-mana yang digunakan oleh sesuatu permintaan:",
        {
          "caption": "Daripada src/lib/seo.ts. BASE_URL ialah https:// serta hos kanonik.",
        },
        "Layout akar mengeluarkan kedua-dua nod pada setiap halaman, dibalut dalam satu dokumen `@graph` oleh helper kecil `graph()`. Nod Person membawa nama, jawatan, majikan, lokaliti pos Cyberjaya, senarai `knowsAbout` dan pautan `sameAs` ke profil GitHub, LinkedIn dan X. Nod WebSite membawa nama laman, `inLanguage: \"en-MY\"` dan `publisher: { \"@id\": PERSON_ID }`.",
        "Id fragmen (`#person`, `#website`) bukan anchor pada halaman. Ia ialah pengecam. Yang penting ialah ia mutlak, sama di mana-mana, dan dibina daripada hos yang benar-benar menjawab 200, iaitu hos www di laman ini. Sebab bahagian terakhir itu dibincangkan dalam artikel berasingan tentang URL kanonik.",
      ],
    },
    {
      "heading": "Setiap jenis halaman menghala ke nod yang sama",
      "body": [
        "Setiap route kemudian menambah satu nod sendiri dan merujuk entiti yang dikongsi dan bukannya mengulanginya:",
        {
          "head": [
            "Route",
            "Jenis nod",
            "Rujukan",
          ],
          "rows": [
            [
              "/",
              "ProfilePage",
              "mainEntity → #person, dan isPartOf → #website",
            ],
            [
              "/blog/[slug]",
              "BlogPosting dan BreadcrumbList",
              "author dan publisher → #person, isPartOf → #website",
            ],
            [
              "/work/[slug]",
              "CreativeWork dan BreadcrumbList",
              "author dan creator → #person",
            ],
            [
              "/work/[slug]/case-study",
              "TechArticle dan BreadcrumbList",
              "author dan creator → #person",
            ],
          ],
          "caption": "Person dan WebSite diisytiharkan dalam layout; route hanya merujuknya.",
        },
        "Nod BlogPosting ialah yang paling kaya. `@id`-nya ialah URL kanonik artikel itu sendiri, dan ia membawa tajuk utama, penerangan, imej perkongsian yang dijana, `datePublished` dan `dateModified` dalam waktu Malaysia, kategori sebagai `articleSection`, tag sebagai `keywords`, kiraan perkataan yang dikira daripada blok kandungan, dan senarai `about` yang menamakan projek-projek yang menjadi sumber artikel itu, masing-masing dengan URL projeknya. Medan terakhir itulah cara artikel tentang pencetak label menyatakan, dalam bentuk yang boleh dibaca mesin, sistem mana yang dibincangkannya.",
        {
          "caption": "Tiga baris yang menggantikan objek Person yang ditampal pada setiap artikel.",
        },
      ],
    },
    {
      "heading": "Apa yang terpaksa saya tinggalkan kerana nod yang dikongsi",
      "body": [
        "Mengisytiharkan Person sekali sahaja mempunyai akibat yang mudah terlepas pandang: apa sahaja yang dimasukkan ke dalamnya diterbitkan pada setiap halaman. Itu termasuk halaman CV, yang hanya mendedahkan butiran hubungan selepas borang permintaan. Alamat e-mel dalam nod Person akan meletakkan alamat itu dalam sumber halaman bagi halaman yang direka khusus untuk mengawalnya.",
        "Jadi `email` sengaja ditinggalkan. Schema.org tidak memerlukannya, dan laman ini masih menawarkan saluran hubungan melalui borang dan pautan footer. Komen dalam `personSchema()` merekodkan sebabnya, supaya tiada siapa menambahkannya semula semata-mata untuk memuaskan validator. Mekanisme di sebalik kawalan itu sendiri diterangkan dalam [Mengawal Muat Turun CV dengan Geran yang Ditandatangani Pelayan](/blog/gating-a-cv-download-behind-a-server-signed-grant).",
        "Peraturan umumnya ialah nod yang dikeluarkan daripada layout mewarisi keperluan privasi halaman paling sensitif di bawah layout itu.",
      ],
    },
    {
      "heading": "Data berstruktur mesti mencerminkan halaman yang kelihatan",
      "body": [
        "Halaman utama dahulunya membawa nod FAQPage bersama ProfilePage. Apabila bahagian FAQ dibuang daripada halaman utama, nod itu turut dibuang. Satu komen dalam `src/app/page.tsx` menyatakan sebabnya: data berstruktur mesti menerangkan apa yang boleh dilihat oleh pembaca, dan soalan-soalan itu tidak lagi ada pada halaman.",
        "Adalah mudah untuk membiarkan nod itu di tempatnya. Tiada apa-apa yang rosak, tiada build yang gagal, dan validator masih melaporkan FAQPage yang tersusun dengan baik. Itulah sebabnya ia perlu diputuskan dengan sengaja: markup yang menerangkan kandungan yang tiada pada halaman ialah jenis penyimpangan yang tidak dapat dikesan oleh apa-apa. Prinsip yang sama mendorong FAQPage enam belas soalan pada halaman utama platform e-waste, di mana setiap soalan dalam markup juga merupakan soalan pada halaman, seperti yang dibincangkan dalam [kajian kes National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
    {
      "heading": "Merendernya supaya crawler menerimanya",
      "body": [
        "Komponen JSON-LD ialah server component yang menulis tag `<script type=\"application/ld+json\">` ke dalam HTML, jadi markup berada dalam dokumen yang dimuat turun oleh crawler dan tidak muncul selepas hydration. Satu butiran berbaloi ditiru: setiap `<` dalam JSON yang disirikan digantikan dengan `\\u003c`. Rentetan dalam data yang kebetulan mengandungi `</script>` sebaliknya akan menutup tag lebih awal dan menukar baki payload menjadi kandungan halaman.",
        {
          "caption": "Daripada src/components/seo/json-ld.tsx.",
        },
        "Jika anda menambah data berstruktur pada laman berbilang halaman, urutan yang saya cadangkan ialah: pilih hos kanonik, takrifkan entiti yang dikongsi dengan id mutlak, pastikan setiap nod halaman merujuknya, dan kemudian baca nod Person sambil membayangkan diri anda sebagai halaman paling sensitif dari segi privasi di laman itu. Untuk halaman statik, tambah langkah build yang menghurai setiap blok JSON-LD, seperti yang diterangkan dalam [Mengesahkan Laman Statik yang Anda Bina Sendiri](/blog/verifying-a-static-site-you-built-by-hand).",
      ],
    },
  ],
};
