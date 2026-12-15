// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memindahkan Halaman Statik ke Next.js Tanpa Penyimpangan Visual",
  "description": "Membina semula halaman siap dalam Next.js 16 dan Tailwind 4 supaya kelihatan sama: perangkap fon fallback, pengoptimum imej dan konflik kelas, serta cara penyimpangan disemak.",
  "tags": [
    "Next.js",
    "Tailwind CSS",
    "next/font",
    "next/image",
    "QA Visual",
    "TypeScript",
  ],
  "seoTitle": "Pindahkan Laman Statik ke Next.js Tanpa Penyimpangan Visual",
  "sections": [
    {
      "heading": "Matlamatnya: tukar teknologi, bukan hasilnya",
      "body": [
        "Halaman utama platform e-waste, untuk perkhidmatan pengumpulan e-waste di Malaysia, sudah wujud sebagai reka bentuk yang siap dan diluluskan. Versi yang di-deploy ialah halaman statik, HTML, CSS dan beberapa kilobait JavaScript biasa yang di-bundle oleh Vite. Saya kemudian membina semula halaman yang sama sebagai aplikasi App Router Next.js 16 dengan React 19, TypeScript ketat dan Tailwind CSS 4: 21 komponen bahagian, semua teks sebagai data bertaip, dan data berstruktur dalam modulnya sendiri.",
        "Taklimat yang saya tetapkan untuk binaan semula ialah pemindahan yang setia. Reka bentuk yang sama, teks yang sama, aset yang sama, kelakuan yang sama. Mana-mana piksel yang beralih ialah kecacatan melainkan ia pembetulan yang disengajakan. Artikel ini untuk sesiapa yang memindahkan halaman yang dibina sendiri atau dieksport ke dalam framework dan mendapati bahawa nilai lalai framework tidak neutral: ia mengubah fon, imej dan susun atur dengan cara kecil yang lama-kelamaan bertambah.",
        {
          "label": "Status, dinyatakan dengan jelas",
          "text": "Binaan semula ini bersifat tempatan. Ia tidak di-deploy, dan kerjanya tidak di-commit selain scaffold awal. Ia dibina semula daripada fail reka bentuk v13, manakala versi akhir yang diluluskan oleh klien ialah v14, iaitu yang dilaksanakan oleh halaman statik yang di-deploy. Sebelum versi ini boleh menggantikan halaman live, ia perlu diselaraskan dengan v14. Tiada apa-apa di bawah yang menerangkan kelakuan production.",
        },
      ],
    },
    {
      "heading": "Server Components secara lalai, kod klien hanya di tempat yang berinteraksi",
      "body": [
        "Hampir keseluruhan halaman ialah kandungan statik, jadi setiap bahagian ialah Server Component yang di-prerender ke HTML. Client Components hanya wujud di tempat interaksi memerlukannya: pengepala tetap dengan menu lungsurnya, menu mudah alih, dialog tempahan dengan context provider dan butangnya, serta primitif pendedahan yang digunakan oleh togol tunjuk/sembunyi. Ini memastikan paint pertama sama seperti halaman statik dan bermakna susun atur tidak pernah menunggu hydration.",
        "Token reka bentuk dibawa daripada versi asal ke dalam satu blok `@theme` Tailwind: setiap warna, fon, dan satu breakpoint struktur. Versi asal menukar susun atur pada tepat satu lebar, 1080px, jadi binaan semula mentakrifkan `--breakpoint-nav: 67.5rem` dan menggunakannya untuk navigasi desktop, menu mudah alih dan seruan tindakan melekit pada skrin sempit. Semua yang lain kekal cair dengan nilai `clamp()` yang sama seperti yang digunakan oleh versi asal.",
      ],
    },
    {
      "heading": "Perangkap pertama: metrik fallback next/font",
      "body": [
        "`next/font` meningkatkan kestabilan susun atur dengan menjana fon fallback yang metriknya dilaraskan, supaya teks dalam fon fallback menduduki ruang yang lebih kurang sama dengan fon web. Itu biasanya yang anda mahukan. Di sini ia menjadi perubahan yang ketara: fail fon ialah subset Latin, dan aksara di luar subset, contohnya anak panah \"→\", jatuh kepada fallback. Pada versi asal, aksara itu jatuh kepada fon sistem. Dengan `next/font`, ia jatuh kepada Arial yang metriknya dilaraskan dan kelihatan berbeza.",
        {
          "caption": "Daripada app/layout.tsx. Pilihan yang sama ditetapkan pada ketiga-tiga keluarga fon.",
        },
        "Mematikan `adjustFontFallback` mengembalikan kelakuan fallback versi asal. Kompromi ini nyata: anda kehilangan perlindungan anjakan susun atur yang diberikan oleh pelarasan itu semasa pertukaran fon. Untuk pemindahan yang matlamatnya memadankan reka bentuk yang diluluskan, padanan yang menang.",
      ],
    },
    {
      "heading": "Perangkap kedua: next/image dan logo kecil",
      "body": [
        "Baris logo klien merender fail imej kecil pada saiz intrinsiknya, dihadkan oleh ketinggian maksimum. Melalui pengoptimum imej, `srcset` yang dijana tersalah melaporkan saiz intrinsik fail yang sangat kecil ini, dan logo dirender lebih kecil berbanding versi asal. Pembetulannya ialah menyajikannya sebagai `unoptimized`, dengan komen yang menyatakan sebabnya, supaya tiada siapa membuangnya kerana menyangka ia satu kesilapan.",
        "Foto yang lebih besar ialah kes sebaliknya dan memang mendapat manfaat daripada pengoptimum. Kerja mengurangkan saiz pada halaman asal, WebP dan varian responsif, dibincangkan dalam [Mengurangkan Muatan Imej Halaman daripada 12 MB kepada Bawah 3 MB](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb). Pengajarannya bukan \"elakkan next/image\" tetapi \"semak setiap kelas imej berbanding versi asal\", kerana pilihan pengoptimum betul untuk foto dan salah untuk logo-logo ini.",
      ],
    },
    {
      "heading": "Perangkap ketiga: kelas utiliti yang saling bertembung",
      "body": [
        "Dua penyimpangan yang lebih kecil datang daripada Tailwind sendiri. Satu seruan tindakan di pengepala membawa kedua-dua utiliti `hidden` dan utiliti `inline-flex`, dan konflik antara keduanya menyebabkan ia dipaparkan pada mudah alih sedangkan versi asal menyembunyikannya. Dan urutan fungsi penapis CSS pada sesetengah elemen tidak sepadan dengan versi asal, yang mengubah hasilnya, kerana penapis digunakan secara berurutan. Kedua-duanya dikesan melalui perbandingan, bukan dengan membaca kod, dan itulah hujah untuk bahagian seterusnya.",
      ],
    },
    {
      "heading": "Cara ia disemak, dan satu perubahan yang disengajakan",
      "body": [
        "QA visual membandingkan binaan semula dengan versi asal pada lima lebar: 390, 834, 1280, 1440 dan 2560px. Hasil yang direkodkan ialah ketinggian bahagian yang sama pada setiap lebar dan tiada perbezaan kedudukan pada mudah alih. Ketinggian bahagian ialah semakan yang kasar tetapi berkesan: jika setiap bahagian mempunyai ketinggian yang sama dengan versi asal pada setiap lebar, kebanyakan penyimpangan tiada tempat untuk bersembunyi, dan yang masih tinggal, seperti glif yang salah, ialah jenis yang kemudiannya anda cari dengan mata.",
        "Tepat satu perbezaan visual yang dimaksudkan. Dalam fail asal, satu tag penutup yang tersesat menamatkan pembalut halaman terlalu awal, jadi tajuk selepas satu bahagian tidak mewarisi warna teks cerah dan dirender hitam di atas latar yang hampir hitam, pada hakikatnya tidak kelihatan. Binaan semula memaparkannya dalam warna yang dimaksudkan. Kecacatan yang sama, dan yang lain yang cenderung didedahkan oleh binaan semula, diterangkan dalam [Membina Semula Prototaip Alat Reka Bentuk sebagai Laman Web Production](/blog/rebuilding-a-design-prototype-as-a-production-website).",
        "Binaan semula juga menambah perkara yang tiada pada versi asal tanpa mengubah rupanya: atribut `lang`, pautan langkau, gelang fokus yang kelihatan, Escape untuk menutup, perangkap dan pemulihan fokus dalam dialog, landmark semantik, dan favicon yang dibuat daripada glif pemuat dalam bundle reka bentuk itu sendiri. URL borang tempahan dibaca daripada pemboleh ubah persekitaran pilihan dan hanya diterima jika ia dapat dihuraikan sebagai URL `http` atau `https`; jika tidak, dialog menyenaraikan saluran hubungan, seperti yang dilakukan oleh versi asal secara lalai. Data berstruktur Organization dan FAQPage dibawa sebagaimana adanya; cara markup itu dibina diterangkan dalam [Data Berstruktur untuk Perniagaan Kitar Semula Tempatan](/blog/structured-data-for-a-local-recycling-business).",
      ],
    },
    {
      "heading": "Senarai semak ringkas untuk pemindahan yang setia",
      "body": [
        {
          "items": [
            "Tetapkan dari awal bahawa penyimpangan ialah kecacatan, dan senaraikan mana-mana pembetulan yang disengajakan mengikut nama.",
            "Bawa token dan breakpoint dengan tepat; jangan \"kemaskan\" ke dalam nilai lalai framework.",
            "Semak kelakuan fon fallback untuk aksara di luar subset anda.",
            "Bandingkan setiap kelas imej melalui pengoptimum, terutamanya imej kecil bersaiz tetap.",
            "Cari konflik kelas utiliti pada elemen yang mengubah keterlihatan merentas breakpoint.",
            "Bandingkan dengan versi asal pada beberapa lebar menggunakan semakan yang boleh diukur seperti ketinggian bahagian, kemudian dengan mata.",
          ],
        },
        "Projek ini, termasuk binaan mana yang di-deploy dan mana yang tidak, diterangkan pada [halaman projek National E-Waste Circularity Platform](/work/e-waste-circularity-platform).",
      ],
    },
  ],
};
