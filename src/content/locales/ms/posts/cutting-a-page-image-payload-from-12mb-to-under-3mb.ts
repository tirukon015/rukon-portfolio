// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengurangkan Muatan Imej Halaman Daripada 12 MB kepada Bawah 3 MB",
  "description": "Pusingan prestasi dan kebolehcapaian pada halaman utama production: apa yang sebenarnya perlahan, apa yang membaikinya, dan mengapa kebanyakannya tidak bijak.",
  "tags": [
    "Prestasi",
    "Kebolehcapaian",
    "Imej",
    "Fon",
    "Core Web Vitals",
  ],
  "sections": [
    {
      "heading": "Di mana beratnya",
      "body": [
        "Halaman utama platform e-sisa ialah satu halaman panjang dengan banyak fotografi: peranti, babak pengumpulan, plak anugerah, logo media. Sebaik keluar daripada alat reka bentuk, muatan imejnya ialah 12.0 MB.",
        "Angka itu tidak luar biasa dan bukan salah sesiapa. Alat reka bentuk mengeksport pada kejelasan yang digunakan pereka semasa bekerja, kerana itulah lalai yang betul untuk reka bentuk. Cuma ia bukan lalai yang betul untuk telefon menggunakan data mudah alih di Malaysia.",
        "Selepas pusingan itu, ia 2.7 MB. Tiada apa-apa dalam reka bentuk berubah. Tiada imej dibuang, dipangkas atau diganti.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya berkesan",
      "body": [
        "Pengekodan semula kepada WebP melakukan sebahagian besar kerja. Aset fotografi dan ilustrasi ditukar pada kualiti yang munasabah, yang bagi halaman ini tidak dapat dibezakan secara visual pada setiap saiz yang digunakan reka bentuk.",
        "srcset pada imej terbesar melakukan selebihnya. Latar belakang hero dan gambar pusat pengumpulan ialah dua aset yang mendominasi pada skrin besar dan terlalu besar pada skrin kecil, jadi kedua-duanya mendapat varian lebar dan pelayar yang memilih.",
        "Itulah keseluruhan strategi imej. Dua teknik, kedua-duanya lebih tua daripada kebanyakan framework yang biasa dicapai orang, digunakan pada aset yang benar-benar penting dan bukannya secara seragam pada semua.",
      ],
    },
    {
      "heading": "Menghalang halaman daripada bergerak",
      "body": [
        "Muatan hanya separuh daripadanya. Separuh lagi ialah sama ada halaman kekal diam semasa dimuatkan, dan itu pembaikan berasingan dengan mekanisme berasingan.",
        "Setiap imej membawa atribut lebar dan tinggi intrinsik. Pelayar kemudian boleh menempah kotak yang betul sebelum bait tiba, jadi teks tidak melompat ke bawah halaman apabila gambar muncul. Ini berharga dua atribut bagi setiap imej dan ia pembaikan kebolehcapaian dan kebolehgunaan paling bernilai dalam keseluruhan pusingan, kerana halaman yang bergerak di bawah jari anda semasa anda membaca benar-benar menjengkelkan.",
        "Imej di bawah lipatan dimuatkan secara malas, dan latar belakang hero ditandakan secara eksplisit sebagai keutamaan tinggi supaya lalai malas tidak menurunkan keutamaan satu-satunya imej yang terus berada di skrin.",
      ],
    },
    {
      "heading": "Fon, dihoskan sendiri dan disubset",
      "body": [
        "Fon dihoskan sendiri sebagai subset WOFF2 dan bukannya diambil daripada perkhidmatan fon. Digabungkan dengan menghoskan imej sendiri, ini menjadikan halaman tanpa sebarang permintaan pihak ketiga.",
        "Ada dua sebab dan hanya satu daripadanya ialah kelajuan. Pertama, permintaan fon pihak ketiga ialah kebergantungan pada ketersediaan dan jabat tangan TLS pihak lain, terletak terus di laluan paint pertama anda. Kedua, ia permintaan ke server pihak lain yang membawa alamat IP pelawat anda, dan bagi perkhidmatan pengguna Malaysia yang mengendalikan peranti lama dan data peribadi orang, itu perbualan yang lebih baik tidak berlaku langsung.",
        "Dua subset Latin yang sebenarnya digunakan halaman untuk dipaparkan dimuatkan terlebih dahulu. Yang lain diisytiharkan dan diambil hanya jika kandungan pelawat memerlukannya.",
      ],
    },
    {
      "heading": "Kebolehcapaian dalam pusingan yang sama",
      "body": [
        "Prestasi dan kebolehcapaian diselesaikan bersama, kerana pada binaan semula statik kedua-duanya menyentuh markup yang sama dan memisahkannya bermaksud menyunting segala-galanya dua kali.",
        "Apa yang ditambah: skip link, landmark main, nav, footer dan aside, nama boleh capai pada bahagian yang tiada tajuk, cincin fokus yang kelihatan pada setiap elemen interaktif, aria-expanded dan aria-controls pada semua disclosure dan dropdown, Escape dan perangkap fokus dalam kedua-dua dialog dengan fokus dikembalikan kepada apa sahaja yang membukanya, dropdown navigasi yang boleh dikendalikan dengan papan kekunci, garis bawah pada pautan sebaris yang tidak dapat dibezakan dengan warna sahaja, dan prefers-reduced-motion dipatuhi.",
        "axe-core melaporkan sifar pelanggaran merentas lima keadaan: lalai, mudah alih, menu terbuka, dialog terbuka, disclosure terbuka. Menguji keadaan lebih penting daripada menguji halaman. Hampir setiap pepijat kebolehcapaian yang saya temui dalam komponen interaktif berada dalam keadaan yang tidak pernah dibuka oleh pusingan automatik.",
      ],
    },
    {
      "heading": "Kesimpulan yang tidak glamor",
      "body": [
        "Tiada satu pun daripada ini bijak. WebP, srcset, atribut lebar dan tinggi, pemuatan malas, fon subset yang dihoskan sendiri, landmark dan pengurusan fokus. Semuanya berusia sedekad atau lebih dan semuanya ada dalam setiap panduan.",
        "Sebab ia tetap wajar ditulis ialah halaman 12 MB biasanya bukan hasil seseorang tidak tahu tentang WebP. Ia hasil serahan di mana pusingan prestasi bukan tugas eksplisit sesiapa. Pada binaan ini, ia ditulis ke dalam definisi selesai, bersama semakan build yang gagal jika imej kehilangan teks alt atau dimensinya, dan bahagian itulah yang memastikannya kekal benar selepas suntingan seterusnya. Semakan itu diterangkan dalam [Mengesahkan Tapak Statik Yang Anda Bina Secara Manual](/blog/verifying-a-static-site-you-built-by-hand).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
