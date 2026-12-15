// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Import CSV Berperingkat: Mengesahkan Data Operasi Sebelum Ditulis",
  "description": "Mengimport workbook pejabat ke sistem production: padanan header yang longgar, tarikh dibaca seperti ditulis, pendua ditunjukkan sebelum disimpan, dan klien tidak menentukan isi fail.",
  "tags": [
    "CSV",
    "Pengesahan Data",
    "TypeScript",
    "Papa Parse",
    "Operasi",
    "Keselamatan",
  ],
  "sections": [
    {
      "heading": "Bermula daripada helaian yang sedia ada",
      "body": [
        "Apabila RPOMS menggantikan spreadsheet yang menjalankan barisan baik pulih router, spreadsheet itu tidak hilang. Pejabat masih menyimpan senarai router yang diterima dan senarai sedia untuk dihantar sebagai worksheet, dan cara terpantas untuk membawa kerja sehari ke dalam sistem ialah menyimpan helaian sebagai CSV dan mengimportnya. Jadi import itu direka berdasarkan workbook yang sudah ada di pejabat, bukan templat yang perlu mereka pelajari.",
        "Keputusan itu membentuk segala yang lain. Dua bentuk fail diterima, sepadan dengan dua helaian. Senarai yang diterima membawa nombor siri, model router, nama seseorang dan tarikh. Senarai kotak membawa nombor siri dan nombor kotak, dan tiada apa-apa lagi dibaca daripadanya: model dan pekerja yang menerima datang daripada rekod daftar sedia ada bagi nombor siri itu, sama seperti pembungkusan menggunakan pengimbas. Lajur yang tiada medan dalam daftar, catatan, lokasi penghantaran, nombor baris, diabaikan dan bukannya ditolak, jadi helaian boleh diimport seadanya.",
      ],
    },
    {
      "heading": "Padankan header mengikut cara orang menulisnya",
      "body": [
        "\"Serial Number\", \"serial_number\" dan \"SERIAL\" ialah lajur yang sama. Padanan header menukar kepada huruf kecil dan membuang ruang, garis bawah, titik, sempang dan tanda pagar, kemudian mencari alias pertama yang wujud dalam senarai pendek bagi setiap medan:",
        {},
        "Helaian pejabat juga membawa dua baris tajuk di atas header sebenar. Jika baris pertama tiada lajur yang dikenali, parser mencuba semula lebih ke bawah fail sebelum berputus asa. Penghuraian menggunakan Papa Parse; kerja sebenar ialah apa yang berlaku kepada baris yang telah dihuraikan.",
      ],
    },
    {
      "heading": "Tarikh: hari dahulu, melainkan fail menyatakan sebaliknya",
      "body": [
        "Helaian menulis tarikh dengan hari dahulu, 24/07/2026, yang samar berbanding bulan dahulu bagi hari satu hingga dua belas. Pemanggil menyatakan konvensyen yang digunakan fail, dan kemudian parser menggunakan satu peraturan yang tidak memerlukan konvensyen: sebarang nilai yang bahagian pertamanya melebihi dua belas tidak samar dan dibaca sebagai hari dahulu tanpa mengira apa-apa, kerana ia tidak mungkin bulan. Tahun dua digit dikembangkan. Bahagian pertama empat digit bermakna fail sebenarnya tahun dahulu.",
        "Setiap hasil kemudian disemak sebagai tarikh sebenar. Regular expression menerima 2026-02-31; kalendar tidak, dan tarikh yang beralih ke hari lain lebih teruk daripada tarikh yang ditolak. Nilai yang tidak boleh dibaca menjadi isu terhadap baris itu, dengan nombor baris bermula dari satu yang mengira header supaya ia sepadan dengan baris yang dilihat pengguna dalam Excel.",
      ],
    },
    {
      "heading": "Peringkatkan, tunjukkan, kemudian tulis",
      "body": [
        "Tiada apa-apa ditulis apabila fail dimuat naik. Import diperingkatkan seperti sesi imbasan: baris dihuraikan, isu bagi setiap baris disenaraikan, pendua dalam fail dikira dan dibuang, dan pendua terhadap daftar ditunjukkan sebelum apa-apa disimpan dan boleh dibuang atau digabungkan baris demi baris. Perkara yang sama berlaku pada laporan pengeluaran harian, yang boleh diisi daripada helaian dan dipratonton untuk semakan dahulu.",
        {
          "steps": [
            "Muat naik CSV",
            "Cari baris header",
            "Huraikan dan normalkan",
            "Senaraikan isu mengikut baris",
            "Tunjukkan pendua",
            "Putuskan bagi setiap baris",
            "Tulis",
          ],
          "caption": "Penulisan ialah langkah terakhir, dan ia hanya berlaku untuk baris yang telah dilihat oleh seseorang.",
        },
        "Inilah perbezaan antara import yang dipercayai seseorang dan import yang mereka semak semula secara manual selepas itu. Menemui pendua selepas ia ditulis bermakna menemuinya dalam laporan beberapa minggu kemudian, iaitu tepat mod kegagalan yang dialami spreadsheet.",
      ],
    },
    {
      "heading": "Klien tidak berhak menerangkan payload sendiri",
      "body": [
        "Pepijat yang halus bukan dalam penghuraian. Penyimpanan laporan harian membawa objek kecil yang menyatakan bahagian laporan mana yang datang daripada import CSV, dan laluan penyimpanan menggunakannya untuk melonggarkan dua perlindungan yang mengawal angka yang dimasukkan secara manual. Bendera itu dibaca terus daripada body permintaan. Klien yang mendakwa bahagian-bahagian itu diimport akan dikecualikan daripada kedua-dua perlindungan, untuk baris yang bebas direkanya. Bendera itu menerangkan payload, jadi ia dipercayai untuk menerangkan dirinya sendiri.",
        "Pembetulannya bukan membuang keupayaan itu; mengimport worksheet ialah cara gudang memfailkan kerja sehari. Pembetulannya ialah menjadikan pelayan menentukan jawapannya sendiri dan bukannya diberitahu. Helaian kini dihantar bersama penyimpanan, pelayan menghuraikannya dengan parser yang sama yang digunakan pelayar, dan bahagian yang diberikan ialah yang ditemui oleh bacaannya sendiri. Dakwaan tanpa helaian di belakangnya tidak memberikan apa-apa.",
        "Dua penolakan sengaja dibezakan. Penyimpanan tanpa helaian dilampirkan berkemungkinan besar daripada tab pelayar yang lebih lama, dan kembali kepada peraturan biasa adalah selamat. Helaian yang menamakan hari yang berbeza daripada hari yang sedang disimpan ditolak secara terang-terangan, kerana kembali secara senyap akan membuang baris yang diimport sambil melaporkan kejayaan, dan worksheet semalam tidak boleh membuka kunci angka hari ini.",
      ],
    },
    {
      "heading": "Dan semasa keluar semula",
      "body": [
        "Eksport pergi ke spreadsheet yang sama, dan spreadsheet melayan sel yang bermula dengan `=`, `+`, `-` atau `@` sebagai formula. Nama dan nombor siri dalam daftar ditaip secara manual dan diimport daripada helaian orang lain, jadi nilai yang dimasukkan sebagai `=HYPERLINK(...)` akan dijalankan sebaik sahaja seseorang membuka eksport itu. Setiap sel yang dieksport yang bermula dengan salah satu aksara tersebut, atau dengan tab atau carriage return yang boleh menyembunyikannya, diberi apostrof di hadapan, yang dibaca spreadsheet sebagai \"ini teks\" dan tidak kelihatan dalam sel. Nombor negatif biasa mengekalkan tandanya; `-5` ialah nilai, bukan formula.",
        {},
      ],
    },
    {
      "heading": "Bentuk umumnya",
      "body": [
        {
          "items": [
            "Terima fail yang sudah dimiliki orang. Padanan header yang longgar dan lajur tambahan yang diabaikan hampir tiada kosnya dan menghapuskan sebab paling biasa import gagal.",
            "Baca tarikh mengikut cara fail menulisnya, gunakan kes yang tidak samar untuk menjelaskan yang lain, dan sahkan terhadap kalendar dan bukannya corak.",
            "Laporkan masalah mengikut nombor baris yang boleh dilihat pengguna, bukan indeks tatasusunan.",
            "Jangan sekali-kali menulis semasa muat naik. Peringkatkan, tunjukkan, putuskan, kemudian tulis.",
            "Jangan sekali-kali biarkan permintaan menerangkan kandungannya sendiri. Jika fail memberikan sesuatu keupayaan, pelayan yang membaca fail itu.",
            "Escape semasa keluar sama teliti seperti anda mengesahkan semasa masuk.",
          ],
        },
        "Ini satu modul daripada sistem yang diterangkan dalam [kajian kes RPOMS](/work/rpoms). Prinsip yang sama, menunjukkan masalah sebelum apa-apa di-commit, turut mendasari skrin pembungkusan dan penghantaran.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
