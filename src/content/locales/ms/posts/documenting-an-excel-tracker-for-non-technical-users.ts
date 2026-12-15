// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menulis Panduan Pengguna di Dalam Spreadsheet Itu Sendiri",
  "description": "Panduan dalam buku kerja tracker stok: petunjuk warna untuk lajur formula, drop-down dan teks bebas, senarai tujuan setiap helaian, dan bagaimana panduan menyimpang daripada formula yang diterangkannya.",
  "tags": [
    "Excel",
    "Dokumentasi",
    "Alat Dalaman",
    "Panduan Pengguna",
    "Kualiti Data",
  ],
  "seoTitle": "Mendokumenkan Tracker Excel untuk Pengguna Bukan Teknikal",
  "sections": [
    {
      "heading": "Masalahnya: helaian yang penuh formula kelihatan seperti helaian lain",
      "body": [
        "Bagi pengguna, sel dengan formula dan sel untuk menaip kelihatan sama. Dalam buku kerja operasi, itu berbahaya. Menaip di atas formula dalam satu baris merosakkan SKU kod bar bagi unit itu, dan tiada apa-apa memberi amaran. Orang yang menggunakan Stock Tracker dalaman ialah kakitangan penerimaan, juruteknik, pasukan e-dagang dan pengurusan, bukan pembina spreadsheet. Tracker itu perlu memberitahu mereka, di dalam fail, sel mana yang milik mereka.",
        "Saya mengusahakan dan menyelenggara tracker itu (halaman projek: [/work/itms](/work/itms)). Log perubahannya merekodkan panduan \"User Guide\" dan \"How to add drop down\" ditambah pada 3 September 2025, dua bulan selepas tracker itu mula digunakan pada 1 Julai. Artikel ini menerangkan apa yang dilakukan panduan itu dengan baik, dan satu perkara yang tidak dapat ditahannya: perubahan kemudian pada buku kerja.",
      ],
    },
    {
      "heading": "Petunjuk warna untuk jenis lajur",
      "body": [
        "Bahagian paling berguna dalam panduan ialah petunjuk empat baris. Setiap tajuk lajur pada helaian kerja diisi dengan salah satu daripada empat warna, dan panduan menyatakan maksud setiap warna dan apa yang patut dilakukan pengguna:",
        {
          "head": [
            "Jenis tajuk",
            "Apa yang patut dilakukan pengguna",
          ],
          "rows": [
            [
              "Berformula",
              "Jangan tulis ganti atau ubah apa-apa; formula berjalan dengan sendirinya.",
            ],
            [
              "Drop Down",
              "Pilih daripada senarai. Jika sesuatu nilai tiada, ikut helaian \"How to add drop down\", dan tanya penyelenggara jika itu gagal.",
            ],
            [
              "Teks Bebas",
              "Tulis apa sahaja yang diperlukan.",
            ],
            [
              "Maklumat",
              "Sel panduan berformula. Jika ia bertukar merah, SKU kod bar terlalu panjang untuk dicetak sebagai kod bar: pendekkan sel nombor model teks bebas.",
            ],
          ],
          "caption": "Diparafrasa daripada helaian User Guide tracker.",
        },
        "Ini berkesan kerana ia dikuatkuasakan oleh sesuatu yang dilihat pengguna pada setiap skrin, iaitu warna tajuk, dan bukannya sesuatu yang perlu mereka ingat. Ia juga menukar peraturan menjadi tindakan. \"Jangan sentuh lajur formula\" ialah nasihat. \"Biarkan mana-mana lajur dengan warna tajuk ini\" ialah arahan. Jenis Maklumat ialah yang paling bijak: formula yang satu-satunya tugasnya ialah memberi amaran tentang masalah yang akan disebabkan oleh formula lain kemudian, di pencetak label.",
      ],
    },
    {
      "heading": "Nyatakan untuk siapa setiap helaian",
      "body": [
        "Selebihnya panduan menerangkan helaian demi helaian, dan setiap bahagian dibuka dengan untuk siapa helaian itu. Receiving ialah tempat setiap unit baharu bermula. Ringkasan e-dagang adalah \"for E-Comm summary view only\". Senarai jualan dan kemas kini harian \"meant for management view\". Butang Sold \"meant to be used by the Front Office (E-Comm)\". Satu baris bagi setiap helaian itu menjawab soalan yang sebenarnya dimiliki pengguna baharu, \"perlukah saya berada di sini?\", sebelum mereka membaca apa-apa yang lain.",
        "Apabila ia menerangkan sesuatu mekanisme, ia berbuat demikian dalam istilah pengguna, dengan contoh dan bukannya formula. Masa dalam peringkat diterangkan sebagai: jika status ialah hardware dan ia ditandakan software sepuluh minit kemudian, sepuluh minit itu direkodkan untuk hardware. Ayat itu menerangkan makro pengelogan yang diterangkan dalam [Merekod Setiap Perubahan Status dalam Excel Dengan VBA](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) dengan lebih baik daripada makro itu sendiri.",
        "Sesetengah dokumentasi paling penting langsung tiada pada helaian panduan. Di sebelah kotak imbasan pada helaian kemas kini terdapat nota dalam huruf besar: sentiasa pastikan kursor berada pada sel imbasan sebelum mengimbas. Pengimbas kod bar ialah papan kekunci, dan ia menaip ke dalam mana-mana sel yang dipilih. Amaran itu berada tepat di tempat kesilapan berlaku.",
      ],
    },
    {
      "heading": "Mengajar tugas penyelenggaraan juga",
      "body": [
        "Panduan kedua ialah panduan langkah demi langkah berasaskan tangkapan skrin untuk menambah nilai pada senarai drop-down, menggunakan jenama baharu dan model pemegang tempat sebagai contoh. Ia wujud kerana senarai rujukan itu memang dimaksudkan untuk dilanjutkan oleh pengguna, bukan hanya oleh penyelenggara, dan mekanisme di sebaliknya, senarai bersandar yang dibina daripada julat bernama, bukan sesuatu yang akan ditemui pengguna sendiri. Mengapa mekanisme itu memerlukan dua prosedur berbeza dibincangkan dalam [Drop-Down Bersandar Dengan INDIRECT dan Julat Bernama](/blog/dependent-drop-down-lists-excel-indirect-named-ranges).",
        "Contoh kerja dengan nilai yang jelas palsu ialah tabiat yang baik. Pengguna boleh mengikutinya tanpa menyunting data sebenar, dan jelas bahagian mana dalam tangkapan skrin ialah contoh.",
      ],
    },
    {
      "heading": "Di mana panduan menyimpang daripada buku kerja",
      "body": [
        "Membaca salinan April 2026 berbanding panduannya sendiri menunjukkan tiga tempat di mana teks tidak lagi sepadan dengan logik:",
        {
          "items": [
            "Panduan menyatakan SKU kod bar mengambil tiga huruf pertama model dan empat aksara pertama nombor model. Formula mengambil empat huruf pertama model dan keseluruhan nombor model.",
            "Panduan menyatakan status semakan dijana apabila lajur kualiti ialah Pending atau Ready. Formula menetapkannya apabila kesemua tujuh sel spesifikasi dalam baris itu diisi.",
            "Panduan menamakan sel imbasan dan carian tertentu. Aliran imbas-dan-kemas-kini kemudiannya dipindahkan ke helaian sendiri (rombakan Januari 2026 dalam log perubahan), dan sel yang kini dibaca oleh formula adalah sel yang berbeza.",
          ],
        },
        "Tiada yang mengejutkan. Panduan itu ditulis sekali, sebagai versi 1.6, dan buku kerja terus berubah melalui versi 1.7 dan 1.8. Tiada siapa membaca helaian panduan apabila mengubah formula, jadi panduan itu tidak pernah dikemas kini.",
      ],
    },
    {
      "heading": "Apa yang akan saya lakukan secara berbeza",
      "body": [
        "Tiga tabiat akan memastikan panduan kekal jujur, dan ia terpakai untuk mana-mana alat dalaman, bukan hanya spreadsheet:",
        {
          "items": [
            "Terangkan peraturan, bukan pelaksanaan. \"SKU ialah nombor siri diikuti kod model pendek, nombor model, CPU dan generasi\" bertahan apabila tiga huruf bertukar kepada empat. \"Tiga huruf pertama\" tidak.",
            "Rujuk tajuk yang boleh dilihat orang, jangan sekali-kali alamat sel. Alamat sel berpindah, dan pengajaran yang sama terpakai untuk makro ([Mengapa VBA Saya Memetakan Lajur Mengikut Nama Tajuk](/blog/vba-map-columns-by-header-name-not-column-number)).",
            "Jadikan pengemaskinian panduan sebahagian daripada setiap versi dalam log perubahan. Jika entri sesuatu versi menyenaraikan bahagian panduan yang disentuhnya, entri yang tiada akan kelihatan.",
          ],
        },
        "Petunjuk warna tidak memerlukan sebarang pembaikan ini. Ia menerangkan jenis lajur sesuatu itu, bukan cara ia dikira, dan itulah sebabnya ia kekal benar sementara formula di bawahnya berubah.",
      ],
    },
  ],
};
