// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menterjemah Komponen Figma kepada Kod Boleh Guna Semula",
  "description": "Bagaimana komponen reka bentuk dalam Figma dipetakan kepada komponen UI boleh guna semula dalam kod, dan di mana pemetaan itu lebih sukar daripada yang disangka.",
  "tags": [
    "Figma",
    "Pembangunan Web",
    "Komponen",
  ],
  "sections": [
    {
      "heading": "Apa yang terlibat dalam menterjemah komponen Figma kepada kod boleh guna semula?",
      "body": [
        "Menterjemah komponen Figma kepada kod boleh guna semula bermaksud menentukan bahagian reka bentuk berulang mana (butang, kad, medan borang) yang menjadi satu komponen kod dengan varian, dan mana yang hanya kelihatan serupa. Kedua-dua jenis komponen kelihatan serupa di permukaan, tetapi menukar satu kepada yang lain dengan kemas memerlukan keputusan sebenar tentang varian, state dan struktur.",
      ],
    },
    {
      "heading": "Mengapa menterjemah komponen reka bentuk kepada komponen kod dengan teliti?",
      "body": [
        "Binaan satu lawan satu, skrin demi skrin, menghasilkan kod yang berulang dan tidak konsisten. Mengenal pasti bahagian mana yang benar-benar komponen yang sama dalam state berbeza, berbanding yang hanya kelihatan serupa, itulah yang memastikan codebase mudah diselenggara apabila laman berkembang.",
      ],
    },
    {
      "heading": "Bagaimana ini berjalan pada halaman utama production",
      "body": [
        "Pada platform e-waste, reka bentuk datang sebagai fail yang telah diluluskan, jadi niat di sebalik setiap komponen perlu dibaca daripada fail itu sendiri sebelum memutuskan apa yang patut menjadi satu komponen boleh guna semula dengan varian berbanding dua komponen yang benar-benar berbeza. Itulah hujah praktikal untuk memastikan reka bentuk dan binaan rapat, tidak kira siapa yang memegang pen dalam Figma: orang yang menterjemah komponen kepada kod patut tahu mengapa ia kelihatan sedemikian.",
        "Pada platform e-waste, terjemahannya luar biasa, kerana reka bentuk yang diluluskan datang dengan gaya sebarisnya sendiri sebagai spesifikasi. Daripada menulis semula seribu atribut gaya ke dalam sistem kelas dan berisiko berlaku penyimpangan, markup dikekalkan dan hanya apa yang tidak dapat dinyatakan oleh halaman statik dipindahkan ke CSS: state hover, state buka dan tutup, serta pembahagian desktop dan mudah alih. Pemikiran berasaskan komponen masih terpakai. Ia menentukan corak berulang mana yang mendapat satu peraturan dan mana yang hanya kelihatan serupa.",
      ],
    },
    {
      "heading": "Di mana komponen reka bentuk dan komponen kod paling berbeza?",
      "body": [
        "State. Alat reka bentuk menunjukkan komponen dalam setiap state sebagai gambar berasingan. Dalam kod, state ialah tingkah laku, dan ia perlu berada di tempat yang difahami oleh pelayar. Tiga terjemahan pada Malaysia's No. 1 E-Waste Recycling Company menunjukkan coraknya.",
        {
          "head": [
            "Dalam prototaip",
            "Dalam halaman production",
          ],
          "rows": [
            [
              "Atribut hover yang ditafsir oleh runtime prototaip",
              "Peraturan hover CSS sebenar",
            ],
            [
              "State buka dan tutup dinyatakan dengan menulis semula display sebaris",
              "Atribut hidden, aria-expanded dan satu kelas, dengan CSS menentukan rupa",
            ],
            [
              "Desktop atau mudah alih dikira daripada lebar tetingkap dalam JavaScript",
              "Media query pada breakpoint yang sama",
            ],
          ],
        },
        "Dalam setiap kes, rupa kekal sama dan mekanismenya bertukar kepada yang berfungsi tanpa skrip perlu berjalan dahulu, dan yang boleh dibaca oleh teknologi bantuan.",
      ],
    },
    {
      "heading": "Apa yang berubah apabila reka bentuk yang sama berpindah ke rangka kerja komponen?",
      "body": [
        "Selepas binaan statik, saya membina semula halaman platform e-waste sebagai aplikasi Next.js bertaip: 21 komponen bahagian dan dialog tempahan dengan pengurusan fokus. Binaan semula itu belum di-deploy. Sempadan komponen mengikut bahagian-bahagian halaman.",
        "Binaan statik dan binaan rangka kerja menjawab soalan itu secara berbeza dengan sengaja. Dalam halaman statik, rupa yang dikongsi menjadi peraturan CSS yang dikongsi. Dalam versi rangka kerja ia menjadi komponen yang dikongsi. Reka bentuk tidak berubah antara keduanya. Cara memastikan ia tidak berubah diterangkan dalam [Memindahkan Halaman Statik ke Next.js Tanpa Penyimpangan Visual](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
      ],
    },
    {
      "heading": "Bagaimana anda memutuskan apa yang menjadi komponen?",
      "body": [
        "Cari corak berulang merentasi skrin sebelum membina setiap skrin secara berasingan.",
        "Simpan state komponen (lalai, hover, dinyahdayakan, ralat) sebagai varian bagi satu perkara, bukan elemen sekali guna yang berasingan.",
        "Namakan komponen secara konsisten antara fail reka bentuk dan codebase, supaya kedua-duanya mudah dirujuk silang.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Matlamatnya bukan memadankan Figma piksel demi piksel. Matlamatnya ialah membina sistem komponen yang kekal utuh apabila laman berkembang melepasi versi pertamanya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
