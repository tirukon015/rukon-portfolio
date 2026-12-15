// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pratonton Tema Liquid Kedai Dalam Talian Berhos Secara Tempatan dengan LiquidJS",
  "description": "Platform kedai berhos hanya memberi eksport tema dan butang muat naik. Bagaimana pelayan Express dan LiquidJS 330 baris menggantikan platform itu, apa yang perlu dipalsukan, dan pepijat pratonton.",
  "tags": [
    "Liquid",
    "LiquidJS",
    "E-dagang",
    "Pembangunan Tema",
    "Express",
    "Frontend",
  ],
  "seoTitle": "Pratonton Tema Liquid Kedai Berhos Secara Tempatan dengan LiquidJS",
  "sections": [
    {
      "heading": "Masalahnya: tema yang hanya boleh dilihat selepas dimuat naik",
      "body": [
        "Kedai dalam talian majikan saya berjalan di atas platform perdagangan berhos. Temanya ditulis dalam Liquid, bahasa templat yang sama digunakan oleh Shopify, tetapi dengan tag, filter dan objek platform itu sendiri. Saya diminta mereka bentuk semula satu bahagian storefront: footer, yang perlu memuatkan bar kepercayaan, lima lajur pautan, tanda pembayaran, saluran jualan dan baris undang-undang, dan masih boleh runtuh dengan betul pada telefon.",
        "Aliran kerja platform untuk perubahan tema ialah: eksport tema sebagai zip, sunting, zip semula, muat naik, dan lihat. Tiada pelayan pembangunan tempatan dan tiada alat baris arahan. Untuk footer yang memerlukan berpuluh-puluh pelarasan kecil pada empat breakpoint, kitaran yang diukur dalam minit bagi setiap perubahan tidak praktikal, dan setiap muat naik ialah perubahan kepada pustaka tema langsung bagi kedai yang menerima pesanan sebenar.",
        "Jadi sebelum menyentuh reka bentuk, saya membina bahagian yang tiada: pelayan tempatan yang merender tema yang dieksport dengan cukup baik untuk mengusahakan satu seksyen dengan yakin.",
      ],
    },
    {
      "heading": "Menggantikan platform dengan LiquidJS",
      "body": [
        "[LiquidJS](https://liquidjs.com) ialah pelaksanaan Liquid dalam JavaScript. Ia mengendalikan bahasa standard dan menerima tag dan filter tersuai, iaitu apa yang diperlukan oleh dialek platform. Pelayannya ialah Express ditambah satu enjin LiquidJS yang dihalakan ke folder tema yang dieksport:",
        {
          "caption": "Tidak ketat dengan sengaja: objek yang tidak dibekalkan oleh pratonton dirender sebagai kosong dan bukannya menghentikan halaman.",
        },
        "Mematikan mod ketat ialah keputusan yang menjadikan projek ini kecil. Tema sebenar merujuk ratusan objek platform. Dengan mod ketat dihidupkan, setiap satunya mesti wujud sebelum halaman pertama dirender. Dengan ia dimatikan, halaman dirender serta-merta dengan lubang di dalamnya, dan saya hanya perlu mengisi lubang yang penting untuk footer.",
      ],
    },
    {
      "heading": "Apa yang dilakukan oleh platform yang tidak dinyatakan dalam fail tema?",
      "body": [
        "Eksport tema hanyalah separuh daripada sebuah storefront. Separuh lagi ialah tingkah laku yang dibekalkan platform semasa render, dan setiap satunya muncul sebagai sesuatu yang rosak dalam pratonton pertama. Akhirnya, pengganti itu terbahagi kepada empat kumpulan:",
        {
          "head": [
            "Ciri platform",
            "Apa yang dilakukan pratonton",
          ],
          "rows": [
            [
              "Tag aplikasi dan keselamatan yang menyuntik markup platform",
              "Didaftarkan sebagai tag tersuai yang tidak mencetak apa-apa, atau token placeholder",
            ],
            [
              "Blok `schema` di hujung setiap fail seksyen",
              "Dibuang sebelum render: ia konfigurasi editor, bukan markup",
            ],
            [
              "Tag `section`",
              "Membaca fail seksyen dan merendernya dengan tetapan dan blok tersimpan seksyen itu daripada fail tetapan tema",
            ],
            [
              "Filter aset, stylesheet, skrip dan warna",
              "Fungsi kecil: URL aset dipetakan ke folder statik, filter warna melakukan aritmetik hex yang diperlukan oleh pemboleh ubah CSS tema",
            ],
            [
              "Terjemahan",
              "Filter memulangkan kunci tanpa diubah",
            ],
            [
              "Kedai, menu dan jenis pembayaran",
              "Objek konteks pendek yang ditulis tangan dengan bentuk yang sama",
            ],
          ],
          "caption": "Semua yang dipalsukan oleh pelayan tempatan. Senarainya pendek kerana hanya footer yang perlu betul.",
        },
        "Fail tetapan wajar diberi catatan. Editor tema platform menyimpan setiap pilihan yang dibuat peniaga (warna, pautan mana yang dipaparkan, susunan blok) ke dalam satu fail JSON di dalam tema. Pratonton membaca semula fail itu pada setiap render seksyen, jadi menyunting tetapan secara manual dan memuat semula pelayar berkelakuan seperti mengubahnya dalam editor.",
      ],
    },
    {
      "heading": "Ruang putih yang bukan pepijat dalam tema",
      "body": [
        "Pratonton halaman penuh yang pertama menunjukkan footer baharu terapung di bahagian bawah skrin di bawah kawasan putih kosong yang besar. Ia kelihatan seperti pepijat layout dalam CSS footer.",
        "Rupa-rupanya itu salah pratonton. Templat halaman utama tema hampir tidak mengandungi apa-apa kecuali satu tag output, yang diisi oleh platform dengan seksyen yang telah disusun peniaga dalam editor. Pelayan saya tidak tahu tentang itu, jadi `<main>` kosong. Body tema ialah grid yang baris tengahnya mengambil semua ruang bebas, dan footer dijajarkan ke hujung barisnya, jadi halaman kosong menyematkan footer di bahagian bawah tanpa apa-apa di atasnya.",
        "Pembaikannya ialah melaksanakan apa yang dilakukan platform: baca senarai id seksyen yang tersusun daripada fail tetapan, cari jenis setiap satu, render fail seksyen yang sepadan dengan tetapannya sendiri, dan gabungkan hasilnya.",
        {
          "caption": "Merender seksyen halaman utama seperti yang dilakukan platform, dipangkas dan sedikit dipermudahkan. Satu seksyen yang gagal meninggalkan komen dan bahagian lain halaman masih dirender.",
        },
        "Dengan enam seksyen sebenar di atasnya, footer berada di tempat yang sama seperti di kedai langsung. Pengajarannya khusus dan patut disimpan: apabila pratonton ialah tiruan, pepijat visual mempunyai dua kemungkinan pemilik, dan saya patut menyingkirkan tiruan itu dahulu.",
      ],
    },
    {
      "heading": "Fail footer sahaja untuk kelulusan",
      "body": [
        "Orang yang meluluskan footer tidak memerlukan pelayan tempatan. Mereka memerlukan sesuatu yang boleh dibuka pada telefon. Modul kecil kedua mengambil mana-mana halaman yang dirender, memotong markup footer dan blok gayanya, menyelitkan stylesheet secara inline, dan secara pilihan mengambil setiap imej jauh dan membenamkannya sebagai data URI. Hasilnya ialah satu fail HTML serba lengkap dengan hanya footer di dalamnya, yang boleh dihantar sebagai lampiran dan kelihatan sama di luar talian.",
        "Laluan langsung dan fail yang dieksport berkongsi fungsi yang sama itu, jadi apa yang disemak ialah apa yang dirender oleh tema.",
      ],
    },
    {
      "heading": "Bekerja dalam had platform",
      "body": [
        "Dua kekangan datang daripada platform dan membentuk footer lebih daripada reka bentuk itu sendiri.",
        "Liquid platform itu tidak mempunyai cara untuk bertanya sama ada sesuatu halaman wujud. Pautan footer ke halaman bantuan yang belum diterbitkan ialah pautan mati di kedai langsung. Versi pertama footer mengendalikannya dengan meletakkan setiap pautan sedemikian di sebalik kotak semak dalam editor tema, dimatikan secara lalai, jadi pautan hanya muncul setelah seseorang mengesahkan halaman itu telah diterbitkan. Footer itu diolah semula kepada layout semasanya beberapa hari kemudian dan togol tersebut hilang bersama layout lama.",
        "Logo kedai dihidangkan daripada hos yang boleh menolak imej yang dipautkan terus. Tag imej membawa fallback: jika pemuatan gagal, ia bertukar kepada salinan yang dibenamkan dalam tema.",
        "Footer juga mengeluarkan data berstruktur untuk kedai. Ia hanya mengandungi fakta yang dapat saya sahkan (nama, alamat, hubungan, saluran). Penarafan, waktu operasi dan julat harga ditinggalkan, dengan komen dalam templat yang menyatakannya, kerana data berstruktur yang boleh ditangkap salah oleh enjin carian lebih teruk daripada tiada langsung.",
      ],
    },
    {
      "heading": "Apa ini dan apa yang bukan",
      "body": [
        {
          "items": [
            "Ia ialah satu seksyen yang direka bentuk semula dan stylesheet-nya di dalam tema vendor. Semua yang lain dalam tema ialah kod vendor, tidak diubah.",
            "Pratonton ialah anggaran. Halaman produk, koleksi dan troli dirender dengan kandungan placeholder; hanya layout dan footer yang boleh dipercayai.",
            "Tiada ujian automatik. Pengesahan dibuat dengan mata pada setiap breakpoint dan semakan akhir pada platform itu sendiri, yang kekal sebagai satu-satunya ujian sebenar.",
            "Skrip platform sendiri tidak wujud secara tempatan, jadi apa-apa yang dipacu olehnya (troli, pemilih mata wang) tidak aktif dalam pratonton.",
            "Tema dan kedai itu milik majikan saya, jadi repositori adalah peribadi dan tiada apa-apa di sini menamakan kedai tersebut.",
          ],
        },
        "Kedai yang sama menjadi subjek kerja peringkat reka bentuk yang lebih besar, iaitu prototaip bahagian operasi yang akan berada di belakang storefront seperti ini: [Commerce Operations Hub](/work/commerce-operations-hub).",
      ],
    },
  ],
  "related": [
    {
      "label": "Commerce Operations Hub (prototaip)",
    },
  ],
};
