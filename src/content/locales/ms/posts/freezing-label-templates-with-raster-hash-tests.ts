// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membekukan Reka Bentuk Label dalam CI dengan Hash Raster yang Dirender",
  "description": "Ujian Vitest yang meng-hash JSON setiap templat label dan raster cetakan 1-bit tepatnya, supaya sebarang perubahan yang menggerakkan walau satu titik cetakan menggagalkan build dan deploy.",
  "tags": [
    "Vitest",
    "Ujian snapshot",
    "Ujian regresi",
    "CI",
    "Pencetakan label",
    "TypeScript",
  ],
  "seoTitle": "Membekukan Templat Label dengan Ujian Hash Raster",
  "sections": [
    {
      "heading": "Keperluannya: label fizikal tidak boleh berubah",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) mencetak label router dan kotak pada pencetak terma 50 × 30 mm. Reka bentuk label router telah dimuktamadkan sebelum enjin ini wujud: ia sepadan dengan label yang sudah digunakan di line. Setiap perubahan kemudian, editor templat baharu, renderer yang ditulis semula, modul label kedua, datang dengan arahan yang sama: output cetakan tidak boleh berubah.",
        "\"Berhati-hati\" bukan satu kawalan. Renderer ialah jenis kod di mana refactor yang kelihatan tidak berbahaya, perubahan pembundaran, fon yang dimuatkan secara berbeza, sifat lalai yang ditambah, menggerakkan barcode satu titik ke kanan. Tiada siapa melihatnya dalam semakan kod. Jadi arahan itu dijadikan ujian. Artikel ini menerangkannya, untuk sesiapa yang memerlukan jaminan tepat piksel pada output yang dijana, sama ada label atau lain-lain.",
      ],
    },
    {
      "heading": "Apa yang di-hash oleh ujian",
      "body": [
        "Bagi setiap templat terbina dalam, ujian merender templat dengan data sampel tersimpannya sendiri melalui renderer sebenar, kemudian merekodkan empat perkara:",
        {
          "head": [
            "Direkodkan",
            "Menangkap",
          ],
          "rows": [
            [
              "SHA-256 bagi JSON templat, tanpa createdAt dan updatedAt",
              "Sebarang suntingan pada reka bentuk itu sendiri",
            ],
            [
              "SHA-256 bagi bait raster cetakan",
              "Sebarang perubahan pada apa yang akan diterima pencetak",
            ],
            [
              "Lebar dan tinggi raster",
              "Perubahan geometri atau printhead, dengan mesej yang lebih jelas",
            ],
            [
              "Setiap elemen sebagai id:type@x,y w×h",
              "Elemen yang dialihkan atau diubah saiz, boleh dibaca dalam diff kegagalan",
            ],
          ],
        },
        "Hash raster ialah yang penting. Ia diambil ke atas bitmap 1-bit akhir, iaitu bait tepat yang dipecahkan kepada paket baris dan dihantar melalui Bluetooth, bukan ke atas imej pratonton. Itulah satu-satunya tahap di mana \"label tidak berubah\" ialah kenyataan yang tepat. Cara raster itu dibina daripada templat milimeter diterangkan dalam [merasterkan label untuk printhead 576 titik](/blog/rendering-labels-for-a-576-dot-thermal-printhead).",
        "Entri lain wujud untuk orang yang membaca kegagalan. Ketidakpadanan hash semata-mata menyatakan sesuatu telah berubah. Senarai elemen menyatakan elemen mana yang bergerak, dan hash JSON menyatakan sama ada templat atau renderer yang bertanggungjawab.",
        {
          "caption": "Daripada tests/templateRegression.test.ts.",
        },
        "Ujian kedua yang jauh lebih ringkas menetapkan struktur templat router mengikut nama: tepat lima elemen, mengikut urutan logo, rule, model, barcode dan serial, dengan teks model diikat kepada `{{MODEL}}` dan kedua-dua barcode serta teks serial diikat kepada `{{SERIAL}}`. Ia bertindih dengan hash, dengan sengaja. Jika baseline pernah dijana semula secara cuai, ujian ini masih gagal pada perubahan yang paling penting, iaitu barcode yang tidak lagi mengekod nombor siri.",
      ],
    },
    {
      "heading": "Merender dalam Node, dengan fon yang sama",
      "body": [
        "Ujian berjalan dalam Vitest di bawah Node, bukan dalam pelayar. Renderer hanya memerlukan canvas, jadi ujian menghantarnya persekitaran yang dibina atas `@napi-rs/canvas` dan mendaftarkan fail fon Roboto yang sama yang dibundel oleh build pelayar, supaya metrik teks sepadan. Ini mungkin kerana renderer tidak pernah menyentuh DOM secara langsung: ia menerima kilang canvas dan pemuat imejnya sebagai persekitaran yang disuntik.",
        {
          "label": "Had yang wajar dinyatakan",
          "text": "Hash membekukan apa yang dihasilkan oleh canvas Node. Canvas pelayar ialah pelaksanaan yang berbeza, dan secara teori ia boleh melakukan anti-alias pada teks secara berbeza sebelum ambang. Ujian ini menjamin bahawa kod saya tidak mengubah output; ia tidak membuktikan bahawa Node dan pelayar sepadan titik demi titik. Bahagian pelayar dilindungi dengan merender templat yang dibekukan dalam pelayar headless sebenar semasa ujian luar talian, yang menyemak label mempunyai dakwat, bukan bahawa hash-nya sepadan.",
        },
      ],
    },
    {
      "heading": "Mengemas kini baseline mesti tindakan yang disengajakan",
      "body": [
        "Baseline ialah fail JSON berisi hash yang di-commit dalam repositori. Jika ia tidak wujud, ujian menulisnya dan lulus. Untuk menerima perubahan reka bentuk sebenar, anda memadam fail itu dan menjalankan semula. Itu sengaja dibuat janggal. Ia tidak boleh berlaku sebagai kesan sampingan mengemas kini snapshot secara pukal, dan fail yang dipadam dan dicipta semula muncul dalam diff.",
        "Dua lagi pengawal menghalang perubahan baseline daripada terlepas tanpa disedari:",
        {
          "items": [
            "CI menjalankan `git diff --exit-code` pada fail baseline dan folder `templates/` selepas suite ujian. Jika menjalankan ujian mengubah salah satunya, job gagal.",
            "Skrip deploy menjalankan ujian pembekuan secara berasingan sebelum membina aplikasi. Pelayan tidak boleh dikemas kini dengan perubahan label yang ditolak oleh ujian.",
          ],
        },
      ],
    },
    {
      "heading": "Menambah ciri tanpa menggerakkan label yang dibekukan",
      "body": [
        "Pembekuan ini membentuk cara ciri renderer baharu ditulis. Apabila modul label kedua memerlukan teks yang dibalut selepas tanda sempang atau pada ruang, pembalutan dijadikan sifat opt-in pada elemen teks. Templat yang tidak menetapkannya mengambil laluan kod lama, jadi empat templat yang dibekukan dirender tepat seperti sebelumnya dan hash-nya tidak berubah. Modul baharu itu juga mendapat stor templat dan templat terbina dalamnya sendiri, di luar senarai yang dibekukan, dan mengimport salah satu templatnya ke dalam stor label router ditolak.",
        "Label baharu itu mempunyai ujiannya sendiri dalam gaya yang berbeza. Ia membaca semula kod QR daripada raster cetakan dan membandingkannya, modul demi modul, dengan pengekodan nilai input yang tepat. Bagi label yang kandungannya berubah-ubah, menyemak bahawa output dinyahkod kepada data yang betul lebih berguna daripada membekukan satu sampel.",
      ],
    },
    {
      "heading": "Satu pepijat yang ditemui ujian pembekuan dalam dirinya sendiri",
      "body": [
        "Pada 27 September 2026, ujian pembekuan gagal pada mesin Windows tanpa sebarang perubahan pada mana-mana templat. Laluan fixture telah dibina dengan `new URL(...).pathname`, yang pada Windows menghasilkan sesuatu seperti `/C:/Users/...` dengan ruang dikodkan sebagai `%20`. Node tidak dapat membuka laluan itu, jadi ujian tidak dapat menemui baseline-nya sendiri. Kesilapan yang sama ada dalam runner migrasi pangkalan data. Pembaikannya ialah `fileURLToPath` di kedua-dua tempat. Hash tidak berubah, dan ujian kini lulus pada Windows, macOS dan Linux.",
        "Ini peringatan bahawa ujian pengawal juga ialah kod. Ujian pembekuan yang gagal atas sebab yang salah mengajar orang untuk memadam baseline, iaitu satu-satunya perkara yang ia wujud untuk dicegah.",
      ],
    },
  ],
};
