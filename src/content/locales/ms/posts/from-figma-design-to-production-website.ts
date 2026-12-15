// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Daripada Reka Bentuk Figma kepada Laman Web Production",
  "description": "Langkah antara reka bentuk Figma yang siap dan laman web yang di-deploy: memilih stack, memindahkan reka bentuk, aset, metadata, kebolehcapaian dan pengesahan.",
  "tags": [
    "Figma",
    "Pembangunan Web",
    "Frontend",
  ],
  "sections": [
    {
      "heading": "Apakah laluan daripada reka bentuk Figma kepada laman web production?",
      "body": [
        "Beralih daripada reka bentuk Figma kepada laman web production ialah proses menukar fail reka bentuk yang lengkap kepada markup, gaya dan tingkah laku sebenar dalam pelayar, dan kemudian kepada laman yang di-deploy yang pantas, boleh dicapai dan mudah ditemui. Artikel ini menerangkan langkah-langkahnya mengikut urutan, menggunakan satu build sebagai contoh.",
      ],
    },
    {
      "heading": "Mengapa penyerahan daripada reka bentuk kepada production penting?",
      "body": [
        "Fail reka bentuk bukan laman web. Tingkah laku responsif, panjang kandungan sebenar, keadaan interaktif dan prestasi semuanya perlu dibina dan diputuskan semasa pembangunan, dan reka bentuk yang kelihatan siap masih boleh jauh daripada laman yang siap.",
      ],
    },
    {
      "heading": "Bagaimana ia berjalan pada homepage production",
      "body": [
        "Pada platform e-waste, saya melaksanakan separuh kedua laluan ini. Klien meluluskan fail reka bentuk sebagai muktamad, dan saya membina laman web production daripadanya: HTML statik, CSS dan JavaScript vanilla yang dibundel oleh Vite. Build itu sudah siap dan di-deploy di Vercel.",
        "Hasilnya ialah halaman statik HTML semantik, CSS dan JavaScript vanilla: kira-kira 3.7 kB JavaScript berbanding kira-kira 250 kB yang dibawa oleh bundle reka bentuk, dan 2.7 MB imej berbanding 12.0 MB aset sumber.",
        "Jurang antara keduanya lebih besar daripada yang dicadangkan reka bentuk. Membina semula elemen demi elemen mendedahkan empat kecacatan yang tiada siapa perasan dalam prototaip, termasuk wrapper yang ditutup terlalu awal dan menyebabkan satu tajuk dipaparkan hitam di atas latar belakang yang hampir hitam. Fail reka bentuk boleh kelihatan lengkap tetapi masih agak jauh daripada halaman yang dikendalikan pelayar dengan betul.",
      ],
    },
    {
      "heading": "Apakah langkah daripada fail reka bentuk kepada laman yang di-deploy?",
      "body": [
        "Terdapat sembilan langkah: fahami apa sebenarnya fail itu, pilih stack, pindahkan reka bentuk, alihkan tingkah laku ke dalam CSS, baiki kecacatan, optimumkan aset, tambah metadata, jadikannya boleh dicapai, kemudian sahkan dan deploy. Inilah urutan yang diikuti oleh build homepage platform e-waste.",
        {
          "items": [
            "Ketahui apa sebenarnya fail reka bentuk itu. Reka bentuk yang diluluskan tiba sebagai bundle alat reka bentuk yang mengekstrak sendiri, dengan fon, imej dan markup dibuka dalam pelayar semasa runtime dan React ditarik daripada CDN. Ia mendemonstrasikan reka bentuk. Ia bukan sesuatu untuk dihantar ke production.",
            "Pilih stack dengan membuang, bukan menambah. Satu halaman statik tidak memerlukan framework atau laluan render sebelum paint pertama, jadi build ini ialah HTML statik, CSS dan JavaScript vanilla yang dibundel oleh Vite.",
            "Pindahkan spesifikasi tanpa perubahan. Gaya inline dalam fail yang diluluskan ialah spesifikasi reka bentuk, jadi markup dikekalkan.",
            "Alihkan hanya apa yang tidak dapat dinyatakan oleh fail statik: peraturan hover, keadaan buka dan tutup, dan pemisahan desktop dan mudah alih, yang dijadikan media query supaya susun atur yang betul dipaparkan pada frame pertama.",
            "Baiki apa yang didedahkan oleh pembinaan semula. Empat kecacatan sebenar ditemui semasa menyemak fail bahagian demi bahagian.",
            "Optimumkan aset. Imej dikod semula kepada WebP dengan varian srcset untuk yang terbesar, mengurangkan payload daripada 12.0 MB kepada 2.7 MB, setiap satu dengan lebar dan tinggi intrinsik supaya tiada apa yang beralih semasa dimuatkan.",
            "Tambah apa yang tidak pernah ada dalam reka bentuk: tajuk dan meta description, URL kanonik, tag Open Graph, structured data, robots.txt dan sitemap.",
            "Jadikannya boleh dicapai: landmark, fokus yang kelihatan, menu dan dialog yang boleh dikendalikan dengan papan kekunci.",
            "Sahkan, kemudian deploy. Skrip selepas build menggagalkan build jika ada aset yang hilang, pautan dalam halaman yang rosak atau tag head yang tiada.",
          ],
        },
        "Build yang sama diceritakan sebagai kajian kes dalam [Membina Semula Prototaip Alat Reka Bentuk sebagai Laman Web Production](/blog/rebuilding-a-design-prototype-as-a-production-website).",
      ],
    },
    {
      "heading": "Apakah yang tidak pernah terkandung dalam fail reka bentuk?",
      "body": [
        "Segala yang tidak dilihat pelawat. Blok head pada laman Malaysia's No. 1 E-Waste Recycling Company dibina dari kosong: metadata, URL kanonik, set Open Graph penuh dan tiga blok structured data. Tiada satu pun kelihatan dalam reka bentuk, tetapi semuanya menentukan sama ada halaman itu ditemui dan bagaimana ia dipaparkan apabila dikongsi.",
        "Perkara yang sama berlaku untuk pengesahan. Halaman statik yang dibina secara manual tiada pemeriksa jenis, jadi jaminan perlu ditulis sebagai semakan yang dijalankan pada setiap build, iaitu topik [Mengesahkan Laman Statik yang Anda Bina Sendiri](/blog/verifying-a-static-site-you-built-by-hand).",
      ],
    },
    {
      "heading": "Apa yang berlaku selepas build production pertama?",
      "body": [
        "Pada platform e-waste, halaman statik itu kemudiannya dibina semula sebagai aplikasi Next.js bertaip. Pembinaan semula itu wujud dan belum di-deploy. Memindahkan halaman yang siap ke dalam framework tanpa mengubah rupanya ialah tugas tersendiri, diterangkan dalam [Memindahkan Halaman Statik ke Next.js Tanpa Perubahan Visual](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
      ],
    },
    {
      "heading": "Apa yang perlu dirancang semasa penyerahan?",
      "body": [
        "Bina menggunakan kandungan sebenar jika boleh, bukan lorem ipsum, kerana teks dan imej sebenarlah yang benar-benar merosakkan susun atur.",
        "Anggap breakpoint responsif sebagai keputusan reka bentuk, bukan perkara sampingan yang dikendalikan semata-mata dalam kod.",
        "Jangkakan lelaran. Build pertama jarang sepadan tepat dengan reka bentuk, dan jurang itulah tempat penambahbaikan sebenar berlaku.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Beralih daripada Figma kepada production ialah kemahiran tersendiri, berasingan daripada mereka bentuk dan berasingan daripada menulis kod. Di situlah kedua-duanya perlu sepakat.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
