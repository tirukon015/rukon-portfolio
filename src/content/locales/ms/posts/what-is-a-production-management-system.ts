// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apakah Sistem Pengurusan Pengeluaran?",
  "description": "Penjelasan mudah tentang apa yang sebenarnya dilakukan oleh perisian pengurusan pengeluaran, dan mengapa ia masalah yang berbeza daripada aplikasi perniagaan generik.",
  "tags": [
    "Sistem Pengeluaran",
    "Operasi",
  ],
  "sections": [
    {
      "heading": "Apakah sistem pengurusan pengeluaran?",
      "body": [
        "Sistem pengurusan pengeluaran ialah perisian yang menjejak proses fizikal ketika ia berlaku: unit masuk, bergerak melalui peringkat, dan keluar semula, dengan data kekal selari dengan apa yang sebenarnya berlaku di lantai operasi. Ia bukan aplikasi CRUD generik dengan medan tambahan. Ia perisian yang dimodelkan terus pada urutan langkah fizikal yang sebenar, supaya angka pada papan pemuka boleh dijejak kembali kepada peristiwa yang menghasilkannya.",
      ],
    },
    {
      "heading": "Mengapa barisan pengeluaran memerlukan sistem pengurusan pengeluaran?",
      "body": [
        "Kebanyakan perisian perniagaan mengurus rekod. Sistem pengeluaran perlu mengurus state yang berubah secara berterusan dan fizikal: stok naik dan turun, unit bergerak antara peringkat, orang melakukan kerja berbeza pada titik berbeza. Jika model proses dalam perisian tidak sepadan dengan proses sebenar, data secara senyap tidak lagi boleh dipercayai, dan tiada siapa perasan sehingga sesuatu laporan tidak tepat.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "Saya mereka bentuk dan membina RPOMS untuk menjalankan barisan pengeluaran baik pulih router: penerimaan, pembersihan, pembungkusan dan penghantaran. Struktur sistem mengikut peringkat-peringkat itu secara langsung, bukan templat generik, kerana templat generik akan terlepas kekangan yang benar-benar penting di lantai operasi itu (lihat kajian kes RPOMS untuk butiran).",
        "Menjelang 30 November 2026, struktur itu telah berkembang kepada 62 halaman dan 157 route handler API, kira-kira 173,000 baris TypeScript, dengan 3,666 ujian automatik lulus dalam CI.",
      ],
    },
    {
      "heading": "Apa yang dijejak oleh sistem pengurusan pengeluaran?",
      "body": [
        "Sistem pengurusan pengeluaran menjejak empat perkara: setiap unit mengikut identitinya, peringkat yang dilaluinya, bahan guna habis yang digunakan sepanjang jalan, dan orang yang melakukan kerja. Hubungan antara semuanya lebih penting daripada mana-mana satu.",
        {
          "items": [
            "Unit, mengikut identiti. Dalam RPOMS setiap router direkod mengikut nombor siri, model, siapa yang menerimanya dan bila.",
            "Peringkat. Penerimaan, pembersihan, pembungkusan ke dalam kotak bernombor, dan penghantaran ialah peristiwa berasingan, masing-masing dengan skrin dan peraturannya sendiri.",
            "Bahan guna habis. Router, pengecas, kabel dan kotak ditolak semasa kerja dilaporkan, bukan dikira secara berasingan kemudian.",
            "Orang dan output. Angka diterima, dibersihkan dan dibungkus setiap orang diukur berbanding sasaran yang boleh ditetapkan mengikut jabatan, mengikut hari, atau untuk seorang individu pada satu hari.",
          ],
        },
        "Dokumen kertas juga sebahagian daripada model. Penghantaran dibina dengan mengimbas nombor kotak, dan Delivery Order yang diterima pelanggan dijana daripada rekod yang sama, jadi dokumen itu tidak boleh menyatakan sesuatu yang tidak diketahui oleh sistem.",
      ],
    },
    {
      "heading": "Bagaimana sistem pengurusan pengeluaran berbeza daripada ERP, WMS atau hamparan?",
      "body": [
        "Sistem pengurusan pengeluaran memodelkan peristiwa satu proses fizikal. Suite ERP atau WMS memodelkan seluruh syarikat, dan hamparan tidak memodelkan apa-apa langsung. Kategori-kategori ini bertindih, dan perbezaan yang berguna ialah apa yang dianggap oleh setiap satu sebagai sumber kebenaran.",
        {
          "head": [
            "Alat",
            "Sumber kebenaran",
            "Di mana ia tidak mencukupi pada barisan pengeluaran",
          ],
          "rows": [
            [
              "Hamparan kongsi",
              "Apa sahaja yang dinyatakan oleh salinan terkini",
              "Tidak membuat validasi, tiada jejak audit, dan tidak lagi menjadi satu sumber sebaik sahaja seseorang menyimpan salinan peribadi",
            ],
            [
              "Aplikasi perniagaan generik",
              "Rekod dalam jadual",
              "Mengurus rekod dengan baik, tetapi tiada model peringkat, penggunaan stok atau siapa melakukan langkah mana",
            ],
            [
              "Suite ERP atau WMS komersial",
              "Model menyeluruh seluruh syarikat",
              "Meliputi kewangan, perolehan dan HR yang tidak diperlukan oleh satu barisan, dan perlu dilentur mengikut peraturan sebenar barisan",
            ],
            [
              "Sistem pengurusan pengeluaran",
              "Peristiwa satu proses fizikal",
              "Sempit mengikut reka bentuk: ia melakukan satu operasi dengan betul dan tiada yang lain",
            ],
          ],
        },
        "RPOMS menyerupai WMS/ERP dari segi bentuk, bukan dari segi skala. Tiada modul kewangan, perolehan atau HR. Apa yang dikongsinya dengan kategori itu ialah strukturnya: satu model data operasi yang dibaca oleh inventori, pengeluaran, penghantaran, tenaga kerja dan pelaporan. Bahagian hamparan dalam perbandingan ini diterangkan dalam [Masalah Biasa dalam Penjejakan Pengeluaran Manual dengan Hamparan](/blog/common-problems-manual-production-tracking).",
      ],
    },
    {
      "heading": "Mengapa baik pulih ialah masalah yang berbeza daripada pembuatan",
      "body": [
        "Barisan yang dijalankan oleh RPOMS membaik pulih router terpakai secara berkelompok, setiap satu dengan sasaran. Unit tiba dalam keadaan yang tidak diketahui dan kuantiti yang tidak dapat diramal, dan setiap satu membawa nombor siri yang tidak dipilih oleh sistem. Sistem pembuatan boleh mengandaikan inputnya. Sistem baik pulih perlu mengenal pasti apa sahaja yang tiba, sebab itulah model dikesan daripada nombor siri melalui [peraturan awalan yang disimpan sebagai data](/blog/serial-number-model-detection-by-prefix-rules), dan sebab itulah nombor siri yang tidak dikenali oleh mana-mana peraturan disimpan, ditanda dan dipaparkan di bahagian atas senarai dan bukannya ditolak.",
      ],
    },
    {
      "heading": "Tiga peraturan yang memastikan model kekal jujur",
      "body": [
        {
          "items": [
            "Gagal ke arah yang selamat. Kata laluan yang tiada menyahdayakan log masuk itu, rahsia sesi yang tiada menghentikan aplikasi dalam production, dan preview deployment yang dihalakan ke pangkalan data production enggan berfungsi.",
            "Pastikan setiap angka boleh dijejak. Stok tidak pernah disimpan sebagai baki. Baki ialah apa yang dimasukkan tolak apa yang digunakan, dikira ketika dibaca, jadi angka yang kelihatan salah boleh dijejak kembali ke hari yang menghasilkannya. Mekanismenya ada dalam [Stok yang Tidak Pernah Anda Simpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
            "Letakkan setiap peraturan perniagaan di satu tempat. Aritmetik yang menentukan berapa banyak kotak pembungkusan digunakan oleh output sehari berada dalam satu modul yang dipanggil oleh borang laporan, inventori dan perancang Ecommerce, jadi ketiga-tiganya tidak boleh bercanggah tentang hari yang sama.",
          ],
        },
        "Sistem ini juga jujur tentang apa yang tidak dimodelkannya. Pembersihan hanya direkod sebagai kiraan harian bagi setiap orang. Tiada state pembersihan bagi setiap nombor siri, dan perisian tidak berpura-pura ada.",
      ],
    },
    {
      "heading": "Apa yang patut dibuat dengan betul oleh sistem pengurusan pengeluaran?",
      "body": [
        "Peringkat dalam perisian patut sepadan dengan peringkat dalam realiti, bukan versi ideal daripadanya.",
        "Data yang dimasukkan sekali patut mengemas kini segala-galanya di hiliran (stok, laporan, papan pemuka) dan bukannya perlu dimasukkan semula.",
        "Sistem patut menangkap masalah (kiraan tidak sepadan, imbasan berulang) pada titik ia berlaku, bukan beberapa minggu kemudian dalam laporan.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Sistem pengurusan pengeluaran membuktikan nilainya dengan menjadi model yang tepat dan terkini bagi proses fizikal, bukan dengan mempunyai lebih banyak medan daripada hamparan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
