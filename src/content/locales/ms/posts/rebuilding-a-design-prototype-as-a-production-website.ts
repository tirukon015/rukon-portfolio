// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membina Semula Prototaip Alat Reka Bentuk sebagai Laman Web Pengeluaran",
  "description": "Reka bentuk yang diluluskan tiba sebagai bundle self-extracting yang menjalankan React dari CDN. Menghantarnya bermakna membuang hampir semuanya dan mengekalkan bahagian yang benar-benar spesifikasi.",
  "tags": [
    "HTML",
    "CSS",
    "JavaScript",
    "Vite",
    "Prestasi",
    "Reka Bentuk ke Kod",
  ],
  "sections": [
    {
      "heading": "Apa yang sebenarnya tiba",
      "body": [
        "Reka bentuk halaman utama platform e-sisa diluluskan sebagai satu fail tunggal, dan setiap revisi terdahulu diisytiharkan sebagai digantikan. Itu taklimat yang baik untuk diterima. Ia menghapuskan pertikaian biasa tentang versi mana yang terkini, dan ia menggantikan 'bina sesuatu seperti ini' dengan 'hantar tepat ini, dengan betul'.",
        "Namun fail itu bukan laman web. Ia ialah bundle alat reka bentuk yang self-extracting: fon, imej dan markup dikod sebagai base64 di dalam blok skrip, dibuka dalam pelayar semasa runtime, dengan React dan Babel ditarik dari CDN dan runtime yang merender semula gaya inline pada setiap perubahan keadaan. Ia merender reka bentuk itu dengan tepat. Ia juga menghabiskan suku megabait JavaScript dan satu laluan render penuh sebelum apa-apa muncul.",
        "Pada ketika ini ada godaan sebenar untuk mengekalkan jentera itu. Lagipun ia berfungsi, dan mengekalkannya memerlukan kurang pemikiran berbanding menggantikannya. Tetapi halaman itu ialah satu dokumen statik. Tiada apa-apa di dalamnya yang memerlukan pokok komponen, pengkompil dalam pelayar, atau enjin gaya yang mengira semula pada perubahan keadaan.",
      ],
    },
    {
      "heading": "Keputusannya ialah membuang, bukan menambah",
      "body": [
        "Binaan semula itu menghantar HTML statik, CSS dan JavaScript vanilla yang di-bundle oleh Vite. Kira-kira 250 kB JavaScript prototaip dibuang. Yang dimasukkan semula ialah 3.7 kB yang tidak melakukan apa-apa selain mengendalikan interaksi: menu, disclosure, dua dialog.",
        "Nisbah itu wajar direnungkan. Tingkah laku halaman yang kelihatan tidak berubah langsung. Setiap menu masih terbuka, setiap dialog masih memerangkap fokus, setiap disclosure masih mengembang. Keseluruhan perbezaannya ialah framework dan runtime yang tidak pernah diperlukan halaman itu, dibawa bersama hanya kerana ia datang dalam kotak.",
        "Separuh lagi pembuangan itu ialah rangkaian. Setiap fon dan imej dihos sendiri, jadi halaman pengeluaran tidak membuat sebarang permintaan pihak ketiga langsung. Halaman yang mencapai CDN ialah halaman yang paparan pertamanya bergantung pada masa hidup pihak lain dan jabat tangan TLS pihak lain.",
      ],
    },
    {
      "heading": "Mengekalkan gaya inline dengan sengaja",
      "body": [
        "Satu perkara yang tidak saya sentuh ialah lebih kurang seribu atribut gaya inline, dan itu mengejutkan orang.",
        "Dalam fail ini, gaya inline ialah spesifikasi reka bentuk. Setiap dimensi, setiap warna, setiap clamp() berada di situ. Tiada stylesheet berasingan yang menyatakan apa reka bentuk itu. Menulis semula semuanya kepada nama kelas semantik akan menjadi transformasi yang besar, mekanikal dan langsung tidak boleh diuji yang hanya mempunyai dua kemungkinan hasil: 'sama' dan 'salah secara halus'.",
        "Jadi markup dikekalkan secara verbatim, dan hanya bahagian yang benar-benar tidak boleh dinyatakan oleh fail statik dipindahkan keluar. Itu perubahan yang lebih kecil dan lebih jujur, dan ia boleh disahkan seksyen demi seksyen berbanding reka bentuk yang diluluskan dan bukannya sekadar berharap.",
        "Bentuk umumnya: apabila artifak yang dijana ialah sumber kebenaran bagi sesuatu, menukarnya kepada perwakilan yang lebih kemas bukanlah refactor. Ia ialah spesifikasi semula, dan ia memerlukan semakan yang sama seperti yang asal.",
      ],
    },
    {
      "heading": "Tiga perkara yang perlu dipindahkan",
      "body": [
        "Keadaan hover. Prototaip menyatakannya sebagai atribut tersuai yang dibaca dan digunakan oleh runtime-nya. Halaman statik tiada runtime, jadi ia menjadi peraturan hover CSS sebenar. Ia memerlukan !important, kerana elemen yang disasarkan membawa gaya inline, dan stylesheet yang dijana prototaip itu sendiri melakukan perkara yang sama atas sebab yang sama.",
        "Keadaan terbuka dan tertutup. Prototaip menogol nilai display inline daripada JavaScript. Itu menjadi atribut hidden ditambah aria-expanded dan kelas, dengan CSS menentukan rupa. Ini peningkatan yang jelas: keadaan kini berada dalam pokok kebolehcapaian dan bukan hanya dalam sifat gaya, jadi pembaca skrin boleh membezakan seksyen yang runtuh daripada yang terkembang.",
        "Pembahagian responsif. Prototaip mengira desktop berbanding mudah alih dalam JavaScript daripada window.innerWidth dan merender sewajarnya. Itu menjadi media query pada breakpoint yang sama. Tingkah lakunya sama tetapi pengalamannya tidak: layout yang betul kini dilukis pada frame pertama, dan bukannya layout yang salah dilukis dahulu lalu dibetulkan setelah JavaScript berjalan.",
        "Ketiga-tiganya mengikut corak yang sama. Setiap satu mengambil keputusan yang dibuat prototaip semasa runtime, dalam JavaScript, dan memindahkannya ke dalam deklarasi yang boleh dilaksanakan pelayar sebelum sebarang skrip berjalan.",
      ],
    },
    {
      "heading": "Binaan semula menemui pepijat yang disembunyikan demo",
      "body": [
        "Meneliti reka bentuk yang diluluskan elemen demi elemen ialah semakan paling teliti yang pernah ia terima. Empat kecacatan ditemui yang tidak disedari sesiapa selama berbulan-bulan melihat prototaip itu.",
        "Pembalut halaman ditutup terlalu awal, di pertengahan dokumen. Setiap seksyen selepas titik itu tidak pernah mewarisi warna teks cerah, jadi satu tajuk dirender hitam di atas latar belakang yang hampir hitam. Tidak kelihatan dalam alat reka bentuk, yang menggunakan warna dengan caranya sendiri; jelas rosak dalam pelayar.",
        "Satu dialog mengandungi iframe yang sumbernya ialah pengikatan templat yang tidak diselesaikan, jadi setiap pemuatan halaman mengambil URL yang tidak wujud. Enam pautan menghala ke seksyen yang mereka sudah berada di dalamnya. Dan dua definisi grid memaksa skrol mendatar di bawah 400px.",
        "Tiada satu pun daripadanya diperkenalkan oleh binaan semula. Kesemuanya ada dalam benda yang telah diluluskan. Itu bukan kritikan terhadap semakan, itu sifat menyemak prototaip: anda menyemak sama ada ia kelihatan betul, dan memang ia kelihatan betul.",
      ],
    },
    {
      "heading": "Apa yang akan saya beritahu seseorang yang berdepan fail yang sama",
      "body": [
        "Kenal pasti bahagian artifak yang merupakan spesifikasi dan bahagian yang merupakan mekanisme penghantaran. Kekalkan yang pertama dengan tepat. Gantikan yang kedua dengan bebas.",
        "Jangan anggap 'ia sudah berfungsi' sebagai alasan untuk menghantar runtime. Tugas prototaip ialah meyakinkan dengan cepat; tugas halaman pengeluaran ialah murah dan betul untuk setiap pelawat, selama-lamanya. Itu tugas yang berbeza dengan jawapan betul yang berbeza.",
        "Jangkakan untuk menemui kecacatan, dan laporkannya dan bukannya membaikinya secara senyap menjadi sesuatu yang lain. Setiap satu daripada empat di sini dilaporkan sebagai pembaikan dengan sebab, bukan diserap ke dalam reka bentuk semula. Semakan yang memastikan pembaikan itu kekal ada dalam [Mengesahkan Laman Statik yang Anda Bina Sendiri](/blog/verifying-a-static-site-you-built-by-hand), dan kerja imej ada dalam [Mengurangkan Muatan Imej Halaman daripada 12 MB kepada Bawah 3 MB](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
