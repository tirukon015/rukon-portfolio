// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Structured Data untuk Perniagaan Kitar Semula Tempatan: Organization, RecyclingCenter dan FAQPage yang Sepadan dengan Halaman",
  "description": "Menukar keperluan schema klien kepada JSON-LD untuk perkhidmatan e-sisa Malaysia: Organization dan RecyclingCenter, serta FAQPage yang mencerminkan FAQ yang kelihatan.",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "SEO Tempatan",
    "FAQPage",
    "RecyclingCenter",
    "Malaysia",
  ],
  "seoTitle": "JSON-LD untuk Perniagaan Tempatan: RecyclingCenter + FAQPage",
  "location": "Cyberjaya, Malaysia",
  "sections": [
    {
      "heading": "Titik permulaan: halaman tanpa structured data",
      "body": [
        "Malaysia's No. 1 E-Waste Recycling Company ialah perkhidmatan kutipan dan kitar semula e-sisa di Malaysia, dengan pusat penghantaran di Cyberjaya dan kutipan dari rumah di beberapa kawasan. Saya membina halaman utama production-nya daripada reka bentuk yang telah diluluskan klien sebagai muktamad. Semasa pembinaan bermula, halaman itu tiada canonical URL, tiada metadata sosial dan langsung tiada structured data.",
        "Dokumen keperluan klien menetapkan apa yang patut dinyatakan oleh lapisan carian: tag tajuk, meta description, nama laman web dan nama alternatif, penerangan organisasi, logo, URL, e-mel, telefon dan alamat, format alamat, \"Use Multiple Locations: No\", dan jenis perniagaan `RecyclingCenter`. Strategi itu milik mereka. Tugas saya ialah menukar medan-medan itu kepada markup Schema.org yang betul dan sepadan dengan halaman, dan memastikan ia kekal betul.",
        "Artikel ini untuk pembangun yang melakukan perkara sama untuk perniagaan tempatan kecil: satu lokasi, kawasan perkhidmatan yang lebih luas daripada alamat, dan FAQ yang benar-benar dibaca pelanggan.",
      ],
    },
    {
      "heading": "Satu nod, dua jenis: Organization dan RecyclingCenter",
      "body": [
        "`RecyclingCenter` ialah jenis Schema.org di bawah `LocalBusiness`, yang sesuai dengan pusat penghantaran. Tetapi perniagaan itu juga organisasi dengan nama jenama, nama alternatif dan nama sah, dan kebanyakan pelanggannya tidak pernah mengunjungi premis. Daripada memilih salah satu, nod itu membawa kedua-dua jenis:",
        {
          "caption": "Bentuk nod yang dihantar, dengan medan hubungan disingkirkan. Halaman live membawa description, e-mel, telefon, alamat jalan penuh dan poskod.",
        },
        "Dua medan keperluan membentuk markup lebih daripada yang kelihatan. \"Use Multiple Locations: No\" bermakna satu `PostalAddress` untuk premis Cyberjaya, bukan senarai cawangan. Kawasan yang dikutip oleh perkhidmatan ialah fakta yang berbeza, jadi ia dimasukkan dalam `areaServed` sebagai nama tempat. Mencampurkan kedua-duanya, dengan mereka alamat untuk kawasan perkhidmatan, akan menerangkan cawangan yang tidak wujud.",
        "Alamat mengikut format keperluan itu sendiri medan demi medan: alamat jalan, lokaliti, poskod, wilayah, dan negara sebagai kod ISO `MY`. Halaman juga mengisytiharkan `lang=\"en-MY\"` dan `og:locale` `en_MY`, jadi isyarat bahasa sepadan dengan khalayak pada setiap lapisan.",
      ],
    },
    {
      "heading": "FAQPage yang mencerminkan FAQ yang kelihatan",
      "body": [
        "Blok kedua ialah `FAQPage` dengan enam belas nod `Question`, setiap satu dengan `acceptedAnswer`. Peraturannya ialah setiap soalan dalam markup mesti soalan yang boleh dilihat pembaca pada halaman, dengan jawapan yang sama; garis panduan structured data enjin carian meminta perkara yang sama. Markup FAQ yang menyatakan lebih daripada halaman, atau sesuatu yang berbeza, sedang menerangkan halaman yang tidak wujud.",
        "Untuk menyemaknya dan bukannya mengandaikannya, saya membandingkan HTML yang dihantar dengan markup: kesemua enam belas nama soalan dalam JSON-LD muncul dalam kandungan halaman yang kelihatan. FAQ itu sendiri berkembang daripada sebelas soalan dalam dokumen sumber kepada enam belas semasa kerja pematuhan keperluan, menambah soalan tentang barangan elektronik yang diterima, peranti yang tidak disenaraikan, tempahan, kutipan perniagaan dan apa yang berlaku selepas kutipan. Soalan-soalan itu ditambah sebagai soalan dan jawapan yang kelihatan, dan markup menerangkannya; ia tidak pernah membawa soalan yang tiada pada halaman.",
        {
          "label": "Had yang terbawa ke dalam markup",
          "text": "Satu peraturan kelayakan, iaitu apa yang layak untuk kutipan percuma, dinyatakan dengan dua cara dalam teks yang diluluskan klien. Ia dibangkitkan kepada klien dan bukannya diselesaikan oleh pembangun, dan ia masih terbuka. Oleh sebab FAQPage mencerminkan halaman, markup membawa jawapan halaman tepat seperti yang dibekalkan; ia tidak boleh lebih konsisten daripada teks yang diterangkannya.",
        },
      ],
    },
    {
      "heading": "Nod WebSite untuk nama laman",
      "body": [
        "Dua blok pertama datang daripada fail reka bentuk yang diluluskan. Yang ketiga, nod `WebSite`, ditambah kerana keperluan menamakan nama laman web dan nama alternatif laman web, dan `WebSite` ialah tempat yang sesuai untuknya. Ia menyatakan `name`, `alternateName`, `url` dan `inLanguage: \"en-MY\"`.",
        "Melihat kembali dengan pendekatan yang kemudiannya saya gunakan pada portfolio ini, ada satu perkara yang akan saya ubah. Tiga blok itu ialah tag skrip berasingan, dan `publisher` nod WebSite ialah Organization inline kecil dan bukannya rujukan kepada nod utama melalui `@id`. Parser masih boleh memadankannya melalui nama dan URL, tetapi `@id` yang dikongsi, seperti yang diterangkan dalam [Satu Orang, Dirujuk di Mana-mana](/blog/one-json-ld-graph-person-referenced-by-id), akan menyatakan hubungan itu dan bukannya membiarkannya kepada inferens.",
      ],
    },
    {
      "heading": "Canonical dan kandungan yang boleh dibaca crawler tanpa JavaScript",
      "body": [
        "Canonical URL, `og:url`, `robots.txt` dan `sitemap.xml` semuanya menamakan domain klien sendiri, seperti yang ditetapkan oleh keperluan. Ia sengaja bebas daripada URL deployment Vercel, jadi ia sudah betul apabila domain tersuai dipasang. Alasannya sama seperti dalam [Canonical yang Menghala ke Redirect](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs): canonical menamakan URL yang anda mahu diindeks, bukan URL tempat build dijalankan.",
        "Semua kandungan halaman, termasuk jawapan FAQ, berada dalam HTML statik. Tiada apa yang bergantung pada JavaScript untuk boleh di-crawl, yang penting terutamanya untuk FAQ: setiap soalan ialah `h3` diikuti jawapannya sebagai perenggan, dalam HTML yang dihantar pelayan, bukan teks yang diambil atau di-render apabila diminta.",
      ],
    },
    {
      "heading": "Memastikannya kekal betul selepas pelancaran",
      "body": [
        "Structured data hanya dibaca oleh mesin, jadi blok yang rosak tidak kelihatan kepada setiap penyemak manusia. Skrip pasca-build dalam repositori menghuraikan setiap blok JSON-LD dan menggagalkan build jika ada yang tidak boleh dihuraikan; selebihnya skrip itu diterangkan dalam [Mengesahkan Laman Statik yang Anda Bina Secara Manual](/blog/verifying-a-static-site-you-built-by-hand). Apa yang tidak boleh dilakukan oleh semakan penghuraian ialah memberitahu sama ada markup FAQ masih sepadan dengan FAQ pada halaman. Perbandingan itulah yang akan saya tambah seterusnya, kerana FAQ ialah bahagian halaman yang paling berkemungkinan disunting.",
        "Untuk perniagaan tempatan, senarai semaknya pendek: satu alamat untuk satu lokasi, kawasan perkhidmatan sebagai `areaServed`, jenis yang sesuai dengan premis bersama Organization, FAQPage yang dijana daripada atau disemak terhadap FAQ yang kelihatan, dan canonical pada domain perniagaan itu sendiri. Selebihnya pembinaan ada dalam [kajian kes National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
  ],
};
