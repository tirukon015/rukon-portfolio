// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pengekstrakan Resit Berstruktur Dengan Foundation Models Apple dan @Generable: Huraian Kod",
  "description": "Cara kod iOS DriveKeep meminta Foundation Models Apple pada peranti untuk medan resit bertaip dan menggabungkannya dengan OCR Vision. Huraian kod yang belum disahkan.",
  "tags": [
    "Foundation Models",
    "Apple Intelligence",
    "Swift",
    "AI Pada Peranti",
    "Output Berstruktur",
    "iOS 27",
    "OCR",
  ],
  "seoTitle": "@Generable Foundation Models Apple untuk Data Resit",
  "sections": [
    {
      "heading": "Baca ini dahulu: apa artikel ini dan apa yang bukan",
      "body": [
        {
          "label": "Kod belum disahkan",
          "text": "Ini ialah huraian kod sumber dalam aplikasi iOS DriveKeep. Aplikasi itu belum di-build atau dijalankan untuk audit projek (mesin audit menjalankan Windows, dan projek ini tiada target XCTest), jadi tiada apa-apa di sini ialah hasil yang diukur. Saya tidak membuat sebarang dakwaan tentang ketepatan model membaca resit, kelajuannya, atau bahawa setiap panggilan API berjaya dikompil dengan SDK semasa. Anggaplah ia reka bentuk yang boleh anda pelajari, bukan penanda aras.",
        },
        "[DriveKeep](/work/drivekeep) ialah log saya untuk sebuah kereta dan sebuah motosikal. Menambah rekod isian minyak bermula dengan foto resit pam dan satu foto odometer, dan pada iOS kedua-duanya dibaca pada telefon. Resit ialah dokumen kewangan kecil, jadi membacanya tanpa panggilan rangkaian sudah menjadi satu ciri. Rangka kerja Vision Apple menyediakan teks; pada iOS 27 dan ke atas, kod ini juga meminta medan terus daripada Foundation Models Apple pada peranti, sebagai nilai bertaip dan bukannya teks untuk dihuraikan. Artikel ini untuk pembangun iOS yang mempertimbangkan rangka kerja Foundation Models untuk pengekstrakan berstruktur daripada imej.",
      ],
    },
    {
      "heading": "Mengisytiharkan output sebagai jenis Swift",
      "body": [
        "Rangka kerja Foundation Models boleh menjana instans jenis Swift yang ditanda `@Generable` dan bukannya teks bebas. DriveKeep mengisytiharkan dua, satu bagi setiap foto, dengan setiap medan bersifat pilihan:",
        {
          "caption": "Daripada ios/DriveKeep/Services/FoundationVisionService.swift.",
        },
        "Medan pilihan ialah keputusan reka bentuk yang penting. Resit yang tidak mencetak harga seliter sepatutnya menghasilkan `nil` untuknya, bukan nombor yang direka oleh model untuk mengisi medan wajib. Skema memberi model cara yang sah untuk menyatakan \"tiada\".",
      ],
    },
    {
      "heading": "Prompt yang melarang aritmetik dan tekaan",
      "body": [
        "Permintaan menghantar foto dan blok arahan bersama-sama. Kod membina prompt dengan imej sebagai lampiran, kemudian memanggil `respond(to:generating:)` dengan jenis hasil:",
        {
          "caption": "Dipangkas daripada extractReceiptWithFoundationModel; baris yang ditinggalkan menerangkan setiap medan dengan contoh Malaysia (PETRONAS, PRIMAX 95, \"JUMLAH\").",
        },
        "Peraturan 1 ialah yang menarik. Model bahasa yang diminta liter, harga dan jumlah akan dengan senang hati mengira nilai yang tiada daripada dua yang lain, dan hasilnya kelihatan sama seperti nilai yang dibaca daripada kertas. Menyemak liter × harga berbanding jumlah ialah salah satu cara terbaik untuk menangkap salah baca, dan semakan itu tidak bernilai jika model sudah menjadikan nombor-nombor itu sepadan. (Jenis hasil iOS mempunyai medan untuk semakan sedemikian, tetapi dalam kod ini ia sentiasa ditetapkan kepada false; penghurai aplikasi web yang menyemak silang ketiga-tiga nilai itu.) Peraturan 3 dan 4 melakukan kerja yang sama untuk medan yang tiada dan untuk banyak nombor lain yang dicetak pada resit.",
        "Prompt odometer ialah senarai perkara yang perlu diabaikan (jam, meter kelajuan, takometer, meter perjalanan, tolok bahan api, suhu, lampu amaran) dan arahan untuk membaca digit tepat seperti yang dipaparkan, tidak meneka, dan tidak menggabungkan nombor daripada kawasan papan pemuka yang berbeza.",
      ],
    },
    {
      "heading": "Sekatan: masa kompil, versi OS dan peranti",
      "body": [
        "Foundation Models tidak tersedia di semua tempat, dan kod menyemak pada tiga peringkat. `#if canImport(FoundationModels)` memastikan projek boleh dikompil dengan SDK yang tidak mempunyai rangka kerja itu (fail ini juga mengimport secara bersyarat modul overlay UIKit untuk lampiran imej). `@available(iOS 27.0, *)` dan `if #available` menghalangnya daripada sistem yang lebih lama, manakala aplikasi itu sendiri menyasarkan iOS 17. Dan semasa runtime, `SystemLanguageModel.default.isAvailable` menentukan sama ada peranti tertentu ini boleh menjalankan model langsung; apabila tidak boleh, sebab daripada `availability` dilog dan kod memulangkan `nil`, jadi pemanggil kembali menggunakan Vision sahaja.",
        "Fallback itulah inti seni bina ini. OCR Vision ialah laluan asas pada setiap peranti yang disokong. Model ialah isyarat tambahan apabila tersedia, tidak pernah satu keperluan.",
      ],
    },
    {
      "heading": "Menggabungkan model dengan Vision",
      "body": [
        "Bagi resit, servis pengesahan meminta hasil daripada model dan menjalankan OCR Vision pada foto yang sama, kemudian menggabungkan medan demi medan: setiap medan mengambil nilai model jika ada dan nilai penghurai Vision jika tidak, jadi hasil separa daripada mana-mana sumber dikekalkan. Output model juga digunakan sebagai bukti dalam semakan foto: imej yang kelihatan seperti papan pemuka, atau seperti makanan atau orang, hanya ditolak sebagai \"bukan resit\" jika model juga tidak menemui liter atau jumlah.",
        "Bagi odometer, model ialah salah satu daripada beberapa pengundi. Kod memangkas kawasan kluster instrumen di tengah foto (dan pangkasan yang lebih luas jika yang pertama tidak memulangkan apa-apa), meminta bacaan daripada model, dan menambahnya kepada konsensus bersama calon daripada OCR Vision. Bacaan yang dipersetujui model mendapat pemberat tambahan, dua undi dan bukannya satu; calon yang disahkan oleh semakan tujuh segmen ditingkatkan; dan pemenang mesti lulus semakan kemunasabahan berbanding bacaan sebelumnya dan skor minimum, jika tidak ia dipulangkan untuk semakan. Apa pun yang menang hanya mengisi borang semakan yang boleh disunting.",
      ],
    },
    {
      "heading": "Dua perkara yang akan saya ubah",
      "body": [
        "Pertama, fallback keyakinan. Apabila model tidak memulangkan nilai keyakinan, kod menggantikannya dengan 0.95 untuk resit dan 0.90 untuk odometer. Itu nilai lalai yang kelihatan seperti data, perkara yang sama yang cuba dibuang oleh bahagian lain projek ini (lihat [Nilai Lalai Ialah Dakwaan](/blog/removing-default-values-that-look-like-data)). Keyakinan yang tiada sepatutnya kekal tiada, atau dianggap rendah.",
        "Kedua, keyakinan yang diminta daripada model itu sendiri bukanlah kebarangkalian yang dikalibrasi. Ia berguna sebagai pemutus seri dalam konsensus, bukan sebagai nombor untuk ditunjukkan kepada pengguna. Peringatan yang sama tentang membiarkan model membuat keputusan berbanding hanya memerhati terdapat dalam [Model Vision Yang Hanya Memerhati](/blog/a-vision-model-that-only-observes).",
        "Bahagian DriveKeep yang telah disahkan berada di web: saluran paip OCR di sisi pelayan dengan Tesseract.js, yang diterangkan dalam [Membaca Foto Odometer](/blog/odometer-ocr-tesseract-sharp-preprocessing-plausibility), dan enjin pengiraan. Aplikasi web ini aktif di Vercel tanpa log masuk; aplikasi iOS tidak diterbitkan.",
      ],
    },
  ],
};
