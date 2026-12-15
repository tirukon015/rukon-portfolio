// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membaca Foto Odometer: Varian Prapemprosesan, Tesseract.js dan Semakan Kemunasabahan",
  "description": "Aplikasi web DriveKeep membaca empat varian foto odometer yang diproses dengan sharp menggunakan Tesseract.js dan menyusun setiap calon berbanding bacaan sebelumnya.",
  "tags": [
    "OCR",
    "Tesseract.js",
    "sharp",
    "Node.js",
    "Prapemprosesan Imej",
    "Next.js",
  ],
  "seoTitle": "OCR Odometer dengan Tesseract.js, sharp dan Semakan Logik",
  "sections": [
    {
      "heading": "Mengapa odometer sukar dibaca oleh OCR",
      "body": [
        "Dalam [DriveKeep](/work/drivekeep), log bahan api dan penyelenggaraan saya, setiap pengisian bermula dengan dua foto: resit pam dan odometer. Bacaan odometer ialah yang lebih penting antara keduanya, kerana setiap jarak dan setiap angka penggunaan bahan api dikira daripada perbezaan antara bacaan. Satu digit yang tersalah baca merosakkan angka pengisian seterusnya.",
        "Ia juga foto yang lebih sukar dibaca. Kluster instrumen berada di sebalik kaca melengkung, selalunya bercahaya dari dalam, kadangkala dengan digit terang pada latar gelap, kadangkala LCD bersegmen, biasanya dengan meter perjalanan, jam dan paparan suhu dalam bingkai yang sama. Enjin OCR serba guna seperti Tesseract membaca teks pada kertas dengan baik; foto kluster bukan begitu.",
        "Artikel ini menerangkan saluran paip sisi pelayan dalam aplikasi web Next.js DriveKeep, iaitu bahagian yang sudah live dan diuji. Ia untuk pembangun yang menggunakan Tesseract.js atau enjin serupa pada foto paparan, meter atau tolok, di mana nilai yang dijangka ialah nombor dengan sejarah yang diketahui.",
      ],
    },
    {
      "heading": "Beberapa varian terproses dan bukannya satu tekaan",
      "body": [
        "Tiada satu tetapan prapemprosesan yang sesuai untuk setiap foto: apa yang menyelamatkan foto malap merosakkan foto yang silau. Jadi pelayan menghasilkan beberapa varian imej dengan sharp dan membiarkan hasilnya bersaing. Untuk odometer, ia mengubah saiz kepada lebar 1,200 piksel (resit mendapat 1,600) dan menghasilkan empat:",
        {
          "caption": "Dipermudahkan daripada preprocessImageForOcr dalam src/lib/ocr.ts; setiap varian dikodkan sebagai PNG.",
        },
        "Varian songsang ialah yang khusus untuk odometer. Tesseract menjangkakan teks gelap pada latar cerah, dan banyak kluster adalah sebaliknya.",
      ],
    },
    {
      "heading": "Dua mod bacaan bagi setiap varian",
      "body": [
        "Setiap varian dibaca dua kali oleh satu worker Tesseract.js. Laluan pertama hanya digit: senarai putih aksara `0123456789` dan mod segmentasi halaman satu baris, dan setiap rentetan empat hingga tujuh digit antara 1,000 dan 999,999 menjadi calon dengan keyakinan laluan itu. Laluan kedua turut membaca huruf, dalam mod segmentasi automatik, dan menyerahkan teks kepada parser regex yang sama yang digunakan untuk resit, yang mencari nombor selepas label seperti ODO, KM, MI atau mileage dan hanya menerima nombor yang sekurang-kurangnya sama dengan bacaan sebelumnya.",
        "Jadi satu foto boleh menghasilkan sehingga lapan bacaan, sebahagiannya tanpa label, sebahagiannya berlabel, semuanya dengan nilai keyakinan. Langkah seterusnya memilih antara bacaan-bacaan itu.",
      ],
    },
    {
      "heading": "Menyusun calon berbanding bacaan sebelumnya",
      "body": [
        "Aplikasi tahu sesuatu yang Tesseract tidak tahu: bacaan odometer terakhir yang direkodkan untuk kenderaan itu. Odometer hanya naik, dan antara dua pengisian ia naik beberapa ratus kilometer, bukan ratusan ribu. Penyusunan menggunakan fakta itu secara langsung:",
        {
          "caption": "Daripada performOdometerOcr. Bacaan yang ditemui selepas label mendapat +50; bacaan dalam lingkungan 50,000 km di atas bacaan sebelumnya mendapat +40.",
        },
        "Dalam ujian saluran paip pada imej odometer sintetik, laluan hanya-digit membaca `053261` sebagai `953261`, kekeliruan klasik antara sifar di hadapan dengan sembilan. Bacaan itu tidak dipadam oleh peraturan khas. Ia hanya kalah: ia jauh melebihi 50,000 km di atas bacaan sebelumnya, jadi ia tidak mendapat rangsangan kemunasabahan, manakala 53,261 mendapatnya, dan 53,261 digunakan. Keyakinan Tesseract sahaja tidak akan dapat mengesannya; pengetahuan domain yang mengesannya.",
        "Resit disusun secara berbeza, mengikut berapa banyak medan yang dapat dihuraikan daripada teks sesuatu varian (liter dan jumlah paling dikira, kemudian harga dan stesen, kemudian tarikh) serta keyakinannya, dan nilai daripada varian dengan skor terbaik digunakan.",
      ],
    },
    {
      "heading": "Cadangan, kemudian peraturan sisi pelayan",
      "body": [
        "Apa sahaja yang dipulangkan oleh OCR hanya mengisi borang yang boleh disunting. Pemilik menyemak nombor-nombor itu dan menekan Confirm & Save, dan hanya selepas itu pengisian sampai ke API, yang menggunakan peraturannya sendiri tanpa mengira dari mana nombor itu datang: odometer yang lebih rendah daripada pengisian terakhir ditolak dengan 400, dan pengisian yang kelihatan seperti pendua kepada yang sedia ada mendapat 409. OCR dibenarkan tersilap kerana ia tidak pernah menulis apa-apa dengan sendirinya. Bagaimana bacaan odometer itu menjadi angka penggunaan bahan api diterangkan dalam [Diukur atau Dianggarkan](/blog/measured-vs-estimated-fuel-economy-full-tank-method).",
        "Route itu juga mengandungi laluan pengekstrakan awan pilihan yang memanggil model penglihatan yang dihoskan apabila kunci API dikonfigurasi. Dokumentasi projek menyenaraikannya sebagai tidak dikonfigurasi; semua yang diterangkan di sini ialah saluran paip Tesseract tempatan.",
      ],
    },
    {
      "heading": "Apa yang diukur dan apa yang tidak",
      "body": [
        "Saluran paip ini hanya diuji pada imej sintetik: resit sintetik dibaca sebagai 22.45 L, RM 2.05 seliter dan RM 46.02, serta odometer sintetik di atas. Tiada angka ketepatan didakwa, kerana tiada set berlabel foto kluster sebenar untuk diukur. Satu panggilan OCR resit mengambil masa kira-kira 5.4 saat pada mesin audit, dan menjalankan sehingga lapan pengecaman bagi setiap foto odometer jelas mempunyai kos. Aplikasi web DriveKeep live di Vercel tanpa log masuk.",
        "Aplikasi iOS mengambil laluan berbeza, sepenuhnya pada telefon: semakan kualiti imej dahulu, framework Vision Apple, keratan kawasan kluster instrumen, semakan tujuh segmen dan konsensus merentas bacaan, dengan Foundation Models Apple pada iOS 27 dan ke atas. Kod itu belum dibina atau dijalankan untuk audit projek, jadi ia tidak diterangkan sebagai berfungsi di sini; bahagian pengekstrakan berstruktur dihuraikan secara berasingan sebagai kod. Menyemak kualiti foto sebelum menghabiskan masa model padanya dibincangkan dalam [get kualiti foto untuk kabur, silau dan pendedahan](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model).",
      ],
    },
  ],
};
