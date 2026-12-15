// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Drop-Down Bersandar Dengan INDIRECT dan Julat Bernama, serta Kos Penyelenggaraannya",
  "description": "Drop-down Brand → Model dengan INDIRECT dan satu julat bernama bagi setiap jenama berfungsi baik pada hari pertama. Dua prosedur kemas kini, nama #REF! yatim dan julat tetap ialah kosnya kemudian.",
  "tags": [
    "Excel",
    "Validasi Data",
    "INDIRECT",
    "Julat Bernama",
    "Data Rujukan",
    "Penyelenggaraan",
  ],
  "seoTitle": "Drop-Down Bersandar Excel Dengan INDIRECT: Kos Penyelenggaraan",
  "sections": [
    {
      "heading": "Masalahnya: senarai model sepatutnya bergantung pada jenama",
      "body": [
        "Apabila kakitangan menerima komputer riba, mereka memilih jenamanya, kemudian modelnya. Satu senarai model yang mengandungi model setiap jenama adalah panjang, dan ia membolehkan seseorang memilih model Lenovo untuk Dell. Pasangan yang salah itu kemudian mengalir ke dalam SKU kod bar yang dicetak pada label. Jawapan standard Excel ialah drop-down bersandar: senarai kedua berubah mengikut senarai pertama.",
        "Stock Tracker dalaman, buku kerja Excel yang saya usahakan dan selenggara untuk stok komputer riba syarikat teknologi itu (halaman projek: [/work/itms](/work/itms)), menggunakan versi klasik INDIRECT dan julat bernama bagi corak ini. Artikel ini menunjukkan cara ia berfungsi, kemudian menumpukan sebahagian besarnya pada kos untuk terus menjalankannya, kerana bahagian itu jarang dimasukkan dalam tutorial.",
      ],
    },
    {
      "heading": "Bagaimana INDIRECT dan julat bernama menjadikan senarai bergantung pada sel lain",
      "body": [
        "Setiap senarai rujukan berada pada satu helaian, Ref, yang baris atasnya menyatakan \"DO NOT TOUCH\". Ia memegang lajur untuk jenama, CPU, generasi, RAM, SSD, sumber dan status, serta satu lajur model bagi setiap jenama. Setiap lajur model mempunyai nama peringkat buku kerja yang tepat sama dengan jenama dalam huruf besar: nama DELL merujuk kepada sel yang memegang model Dell, nama HP kepada model HP, dan seterusnya.",
        "Validasi lajur jenama ialah senarai biasa yang menghala ke lajur jenama pada Ref. Validasi lajur model ialah satu formula:",
        {
          "caption": "D ialah lajur Brand. Bagi baris di mana Brand ialah \"Dell\", sumbernya menjadi julat bernama DELL.",
        },
        "INDIRECT menukar teks menjadi rujukan. Sel jenama mengandungi teks, UPPER menormalkannya kepada ejaan nama, dan INDIRECT menyelesaikan teks itu sebagai nama. Oleh sebab rujukan kepada lajur D adalah relatif baris, satu peraturan yang digunakan pada keseluruhan lajur memberikan setiap baris senarai bersandarnya sendiri.",
        "Ia corak yang baik untuk katalog kecil dan stabil. Ia tidak memerlukan lajur pembantu atau makro, dan pengguna bukan teknikal melihat tepat tingkah laku yang mereka jangkakan.",
      ],
    },
    {
      "heading": "Dua cara berbeza untuk menambah item",
      "body": [
        "Kosnya muncul kali pertama katalog berubah. Helaian \"How to add drop down\" tracker itu sendiri, yang ditambah pada September 2025 bersama panduan pengguna, perlu mengajar dua prosedur berasingan, kerana kedua-dua jenis senarai disambungkan secara berbeza.",
        {
          "head": [
            "Menambah…",
            "Langkah yang diberikan panduan",
          ],
          "rows": [
            [
              "Jenama, CPU, generasi, RAM, SSD atau sumber",
              "Paparkan semula Ref, tambah nilai pada senarainya, pilih mana-mana sel dalam lajur itu pada helaian Receiving, buka Data Validation, pilih semula julat sumber yang lebih panjang, tandakan \"Apply these changes to all other cells with the same settings\".",
            ],
            [
              "Model untuk jenama sedia ada",
              "Tambahkannya di bawah lajur jenama itu pada Ref, buka Formulas → Name Manager, sunting nama jenama dan panjangkan \"Refers to\" untuk merangkumi sel baharu.",
            ],
            [
              "Model untuk jenama baharu",
              "Tambah lajur baharu pada Ref, kemudian dalam Name Manager cipta nama baharu yang dieja tepat seperti jenama dan halakan kepada sel model sahaja, bukan tajuk.",
            ],
          ],
          "caption": "Diparafrasa daripada panduan dalam buku kerja tracker.",
        },
        "Setiap prosedur munasabah secara tersendiri. Bersama-sama, ia meminta pengguna operasi mengetahui bahawa senarai jenama dan senarai model berada di bahagian Excel yang berbeza, mencari helaian yang sengaja disembunyikan, dan menggunakan Name Manager, dialog yang tidak pernah dibuka oleh kebanyakan pengguna spreadsheet. Panduan itu berakhir dengan baris paling jujur dalam buku kerja: jika arahan tidak berfungsi, hubungi penyelenggara.",
      ],
    },
    {
      "heading": "Apa yang menjadi salah dari masa ke masa",
      "body": [
        "Membaca nama-nama yang ditakrifkan dalam salinan buku kerja April 2026 menunjukkan jenis kehausan yang dikumpul corak ini. Tiada yang dramatik, tetapi setiap item ialah perangkap kecil untuk orang seterusnya.",
        {
          "items": [
            "Nama yatim. Tiga nama, dieja seperti model dan bukannya jenama, kini menghasilkan #REF!. Ia tertinggal apabila sel yang dirujuknya dipadam. Name Manager mengekalkan nama selepas selnya hilang, dan tiada apa-apa memberi amaran.",
            "Julat bersaiz tetap. Nama setiap jenama merujuk kepada blok sel yang tetap. Model yang ditaip satu baris di bawah blok wujud pada Ref tetapi tidak pernah muncul dalam drop-down sehingga seseorang memanjangkan nama secara manual, iaitu tepat langkah yang perlu diterangkan oleh panduan.",
            "Peraturan yang berpecah. \"Apply to all other cells with the same settings\" hanya sampai ke sel yang peraturannya masih sama. Dalam salinan April 2026, validasi lajur jenama berpecah: kebanyakan baris menghala ke senarai jenama sepuluh item, dan satu blok baris kemudian ke senarai sebelas item. Lajur generasi mempunyai satu julat sumber untuk kebanyakan baris dan dua sel tunggal dengan julat yang lebih panjang. Setiap pecahan ialah baris di mana nilai baharu mungkin ditawarkan atau tidak, bergantung pada peraturan mana yang diwarisinya.",
            "Penempatan ad hoc. Kebanyakan jenama mempunyai lajur sendiri, tetapi dua berkongsi satu lajur pada ketinggian berbeza. Ia berfungsi, tetapi helaian Ref tidak lagi memberitahu anda di mana senarai seterusnya patut diletakkan.",
            "Kontrak rentetan. Pautan antara jenama dan senarai modelnya hanyalah bahawa teks jenama, dalam huruf besar, sama dengan sesuatu nama. Jenama yang namanya mempunyai ruang atau tanda sempang tidak boleh menjadi nama yang ditakrifkan seperti yang ditulis, dan jenama yang ditaip secara berbeza dalam senarai jenama hanya menghasilkan drop-down model yang kosong.",
          ],
        },
        "INDIRECT juga fungsi volatil, yang penting apabila ia digunakan dalam formula sel merentas helaian besar. Di dalam validasi data, ia hanya dinilai apabila senarai digunakan, jadi itu bukan masalahnya di sini. Masalah di atas berkaitan penyelenggaraan, bukan kelajuan.",
      ],
    },
    {
      "heading": "Variasi yang lebih murah jika anda kekal dalam Excel",
      "body": [
        "Tracker itu tidak menggunakan ini, jadi anggaplah ia sebagai pilihan dan bukan nasihat yang telah diuji daripada buku kerja ini. Dua perubahan menghapuskan sebahagian besar penjagaan. Pertama, simpan setiap senarai dalam jadual Excel dan halakan nama kepada lajur jadual (contohnya `=tblDell[Model]`). Jadual berkembang apabila anda menaip terus di bawahnya, jadi langkah \"panjangkan Refers to\" hilang. Kedua, dan lebih baik, gantikan susun atur satu lajur bagi setiap jenama dengan satu jadual dua lajur pasangan jenama dan model. Menambah model menjadi menambah baris, dan tiada apa-apa lagi berubah. Senarai bersandar kemudian boleh dihasilkan dengan FILTER dalam kawasan pembantu, `=FILTER(Models[Model], Models[Brand]=selectedBrand)`, yang boleh dirujuk oleh peraturan validasi sebagai julat spill. Itu berfungsi dengan kemas untuk satu sel kemasukan, seperti panel imbas-dan-sunting. Ia kurang mudah untuk setiap baris jadual yang panjang, kerana setiap baris memerlukan senarai tertapis sendiri.",
      ],
    },
    {
      "heading": "Ke mana ini berakhir dalam pangkalan data",
      "body": [
        "Apabila aliran kerja berpindah ke ITMS web, yang dibina oleh pembangun lain di syarikat itu, keseluruhan mekanisme ini menjadi data hubungan biasa. Terdapat jadual rujukan untuk jenama, model, CPU, generasi, RAM, storan dan sumber. Setiap baris mempunyai ID, nama paparan dan kod pendek, dan baris model membawa ID jenamanya. Senarai bersandar ialah penapis pada foreign key itu, model baharu ialah satu baris baharu, dan jenama yang salah eja tidak boleh menjadikan apa-apa yatim kerana tiada apa-apa dipadankan mengikut teks.",
        "Lajur kod ialah butiran yang wajar diperhatikan. Dalam spreadsheet, formula SKU memotong kod daripada nama paparan dengan LEFT, seperti yang diterangkan dalam [Menjana SKU Kod Bar dan Kumpulan dalam Excel](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin). Dengan kod berasingan pada setiap baris rujukan, kod label tidak lagi bergantung pada cara sesuatu nama kebetulan dieja.",
      ],
    },
  ],
};
