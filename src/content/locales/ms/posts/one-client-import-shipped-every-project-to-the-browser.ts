// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Import Klien Menghantar Setiap Projek ke Pelayar",
  "seoTitle": "Bagaimana Satu Import Klien Menghantar Seluruh Data ke Pelayar",
  "description": "Komponen klien mengimport satu nilai kecil daripada modul kandungan, dan bundler menghantar seluruh modul, termasuk setiap projek, kepada setiap pelawat. Puncanya dan sempadan server-only.",
  "tags": [
    "Next.js",
    "React Server Components",
    "Keselamatan",
    "Bundling",
    "TypeScript",
  ],
  "sections": [
    {
      "heading": "Apa yang tidak kena?",
      "body": [
        "Halaman `/work` pada portfolio ini mempunyai penapis kategori. Penapis itu ialah komponen klien, kerana ia memegang state. Ia memerlukan senarai kategori, dan kategori itu terletak dalam `content/projects.ts`, bersebelahan data penuh bagi setiap projek. Jadi penapis itu mengimport satu nilai daripada modul tersebut: `import { projectCategories } from \"@/content/projects\"`.",
        "Satu nilai itu membawa bersamanya seluruh modul. Modul itu juga membina senarai projek awam semasa import, jadi bundler tidak dapat membuang selebihnya sebagai tidak digunakan. Chunk pelayar untuk `/work` mengandungi setiap projek secara penuh: teks kajian kes yang panjang, nama asal yang sebaliknya digantikan oleh laman dengan penerangan awam, dan satu projek yang sengaja disembunyikan daripada laman.",
      ],
    },
    {
      "heading": "Mengapa perlindungan sedia ada terlepas pandang?",
      "body": [
        "Laman ini sudah mempunyai lapisan kerahsiaan: langkah unjuran yang menulis semula setiap projek ke bentuk awamnya sebelum dirender, dan suite ujian yang menyemak output yang dirender. Kedua-duanya berfungsi seperti yang direka. Halaman yang dirender bersih.",
        "Kebocoran itu bukan dalam proses render. Ia berada dalam JavaScript yang dihantar ke pelayar, yang tiada siapa baca melainkan mereka mencarinya. Sanitasi semasa render ialah peraturan persembahan, bukan sempadan keselamatan: apa sahaja yang dimuat turun oleh pelayar adalah awam, sama ada halaman memaparkannya atau tidak.",
      ],
    },
    {
      "heading": "Bagaimana ia ditemui?",
      "body": [
        "Dengan merangkak laman live sebagaimana pelayar pelawat melakukannya, bukan dengan membaca kod sumber. Audit itu memuat turun setiap halaman dalam sitemap dan setiap chunk JavaScript yang dirujuk oleh halaman-halaman itu, kemudian mencari dalam kesemuanya istilah-istilah yang sepatutnya dirahsiakan oleh laman. Halaman-halaman itu bersih; satu chunk tidak. Chunk itu hanya dirujuk dari `/work`, dan kandungannya menunjuk terus ke modul projek.",
      ],
    },
    {
      "heading": "Apakah pembetulannya?",
      "body": [
        "Dua perubahan: satu membuang puncanya, satu lagi menjadikannya mustahil berulang secara senyap.",
        {
          "items": [
            "Pindahkan kategori ke modul kecilnya sendiri, `content/project-categories.ts`, yang tidak memegang sebarang data projek. Penapis klien mengimport dari situ.",
            "Tandakan setiap modul yang memegang data penuh projek atau artikel sebagai server-only, dengan `import \"server-only\"` di bahagian atas. Komponen klien yang mengimport nilai daripada salah satu modul itu kini menggagalkan build dan bukannya menghantar data.",
          ],
        },
        {
          "caption": "Baris pertama setiap modul data selepas pembetulan.",
        },
        "Import jenis sahaja masih dibenarkan dalam komponen klien, kerana `import type` dipadam sebelum bundling. Penapis itu mengekalkan jenisnya dan kehilangan data.",
      ],
    },
    {
      "heading": "Apa yang berubah selepas pembetulan?",
      "body": [
        "Penapis itu kemudiannya langsung berhenti menerima objek projek. Kad `/work` kini dirender di pelayan, dan penapis hanya menerima slug setiap kad, kategorinya dan markup yang siap. Imbasan chunk pelayar build production selepas deployment tidak menemui sebarang data projek dan tiada istilah peribadi dalam mana-mana chunk.",
        "Skrip yang mengimport modul-modul ini di luar Next.js, seperti suite ujian kerahsiaan, kini memerlukan syarat eksport `react-server` (`tsx --conditions=react-server …`), kerana `server-only` melontar ralat di tempat lain. Itu tandanya pengawal berfungsi, bukan masalah padanya.",
      ],
    },
    {
      "heading": "Apakah pengajaran umumnya?",
      "body": [
        "Dalam App Router, \"server component secara lalai\" hanya melindungi anda sehingga fail `\"use client\"` pertama mengimport sesuatu nilai. Dari saat itu, modul tersebut dan semua yang diimportnya menjadi calon untuk pelayar. Jika sesuatu modul memegang data yang tidak sekali-kali boleh sampai kepada pelawat, nyatakannya dalam kod dengan `server-only`, dan sahkan JavaScript yang dihantar, bukan sekadar HTML yang dirender.",
        "Jejak audit laman ini sendiri untuk perubahan ini diringkaskan pada [halaman kerja](/work); semakan yang kini dijalankan pada setiap push diterangkan dalam [Menguji Portfolio seperti Aplikasi Production](/blog/testing-a-portfolio-like-a-production-application).",
      ],
    },
  ],
  "related": [
    {
      "label": "Semua projek",
    },
  ],
};
