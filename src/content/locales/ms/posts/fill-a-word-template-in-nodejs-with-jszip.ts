// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengisi Templat Word dalam Node.js Apabila Word Memecahkan Placeholder Anda",
  "description": "Cara RPOMS mengisi .docx Delivery Order milik pejabat dengan JSZip: placeholder yang terpecah merentasi run Word, penggantian dua laluan, dan tracker Excel di sebelahnya.",
  "tags": [
    "DOCX",
    "JSZip",
    "ExcelJS",
    "Node.js",
    "Next.js",
    "Penjanaan Dokumen",
  ],
  "seoTitle": "Isi Templat Word (.docx) dalam Node.js dengan JSZip",
  "sections": [
    {
      "heading": "Masalahnya: kertas kerja yang sudah ada formatnya",
      "body": [
        "Dalam RPOMS, sistem operasi yang saya bina untuk line baik pulih router, setiap penghantaran keluar bersama Delivery Order. Pejabat sudah mempunyai nota itu sebagai dokumen Word, dengan susun atur, sempadan, fon dan logonya sendiri, dan pelanggan menjangkakan ia kelihatan tepat seperti itu. Versi pertama saya melukis semula nota itu dalam HTML. Ia hampir sama tetapi tidak pernah sepadan, dan nota penghantaran yang hampir sama dengan yang sebenar lebih teruk daripada tiada salinan kedua langsung.",
        "Jadi saya berhenti melukisnya. Penjana kini membuka .docx sebenar milik pejabat, yang mana butiran satu penghantaran sebenar telah digantikan dengan placeholder, mengisi placeholder itu, dan mengembalikan fail tersebut. Apa yang keluar ialah dokumen yang sudah dicetak oleh pejabat. Artikel ini untuk sesiapa yang perlu menjana dokumen Word daripada templat dalam Node.js tanpa pustaka templat yang berat, dan yang mendapati cari-dan-ganti biasa terlepas separuh daripada placeholder.",
      ],
    },
    {
      "heading": "Fail .docx ialah zip, dan teksnya berada dalam word/document.xml",
      "body": [
        "Fail .docx ialah arkib zip. Badan dokumen ialah satu fail XML, `word/document.xml`. JSZip boleh membuka arkib, membaca fail itu sebagai string, dan menulisnya semula, jadi keseluruhan penjana ialah: muatkan templat, sunting satu string, zip semula.",
        {
          "caption": "Bentuk buildDoDocx() dalam RPOMS, diringkaskan.",
        },
        "Route handler Next.js mengembalikan buffer itu dengan jenis MIME Word dan nama fail `Content-Disposition` yang mengikut konvensyen penamaan pejabat sendiri, dengan garis miring dalam nombor DO ditukar kepada garis bawah. JSZip sebelum ini hanya ada dalam projek sebagai dependency ExcelJS, dan saya menambahnya sebagai dependency langsung apabila penjana mula bergantung padanya.",
      ],
    },
    {
      "heading": "Mengapa penggantian biasa terlepas placeholder: run Word",
      "body": [
        "Word tidak menyimpan sebaris teks sebagai satu string. Ia menyimpan perenggan (`<w:p>`) yang terdiri daripada run (`<w:r>`), setiap satu dengan nod teksnya sendiri (`<w:t>`). Sempadan run muncul di mana-mana sahaja pemformatan, keadaan semakan ejaan atau sejarah suntingan berubah, dan itu selalunya di tengah-tengah perkataan. Placeholder yang anda taip sebagai `Location XXXX` boleh disimpan sebagai `Location X` dalam satu run dan `XXX` dalam run seterusnya. Mencari `Location XXXX` dalam XML tidak menemui apa-apa.",
        "Oleh itu, penjana berfungsi dalam dua laluan, dan kedua-duanya sentiasa dijalankan. Laluan pertama menggantikan setiap kemunculan yang berada utuh dalam satu run. Laluan kedua bergerak perenggan demi perenggan: ia mencantumkan teks semua run, dan jika teks yang dicantum masih mengandungi placeholder, ia menggantikannya di situ dan menulis keseluruhan hasil ke dalam run pertama, mengosongkan yang lain.",
        "Menjalankan kedua-dua laluan setiap kali adalah penting. Nama pelanggan dicetak dua kali pada nota, di bawah CUSTOMER dan di bawah SHIP TO. Dalam templat sebenar, satu daripadanya ialah satu run dan satu lagi terpecah. Penjana yang berhenti selepas laluan pertama berjaya akan mengisi satu dan membiarkan yang lain tertulis `Location XXXX`.",
        {
          "label": "Pertukaran",
          "text": "Laluan kedua meletakkan teks perenggan ke dalam run pertamanya, jadi sebarang pemformatan yang berbeza antara run dalam perenggan itu hilang. Itu boleh diterima untuk nota ini, di mana setiap placeholder berada dalam sel berformat biasa. Ia tidak boleh diterima untuk perenggan yang mencampurkan teks tebal dan biasa.",
        },
      ],
    },
    {
      "heading": "Reka bentuk placeholder: yang lebih panjang dahulu, dan jangan guna semula perkataan",
      "body": [
        "Dua lagi peraturan datang daripada pepijat, bukan daripada perancangan.",
        "Placeholder yang lebih panjang digantikan dahulu, supaya yang pendek tidak boleh sepadan di dalam yang lebih panjang. Senarai penggantian disusun secara manual dengan komen yang menyatakannya.",
        "Placeholder tidak boleh sekali-kali menjadi teks yang juga muncul secara sah dalam dokumen. Templat asalnya menggunakan `QTY` untuk sel kuantiti, dan pengepala lajur juga `QTY`. Mengisi satu turut mengisi kedua-duanya, dan baris pengepala mencetak kuantiti: `No | DESCRIPTION | PRODUCT CODE | S/N | 250`. Sel nilai kini mempunyai placeholder sendiri, `QTY_TOTAL`, dan pengepala kekal seperti asal. Peraturan yang saya ambil daripadanya: placeholder seperti `Name XXX` atau `REF-XXXX-XX-XXX` mestilah sesuatu yang tidak akan pernah terkandung dalam mana-mana nilai atau label sebenar pada halaman.",
        "Blok alamat memberikan pengajaran terakhir. Nota itu mempunyai tiga baris alamat, dan alamat seorang pelanggan mempunyai empat. Versi pertama menggugurkan baris keempat tanpa sebarang amaran, yang meninggalkan alamat tidak lengkap pada nota penghantaran. Kini, kurang daripada tiga baris diisi dengan string kosong, supaya `Address Line 3` tidak pernah dicetak, dan lebih daripada tiga dilipat ke dalam baris terakhir dan tidak dipotong.",
      ],
    },
    {
      "heading": "Escaping, dan double-escape yang belum saya baiki",
      "body": [
        "Nilai yang masuk ke dalam XML mesti di-escape: `&`, `<` dan `>` menjadi entiti. RPOMS meng-escape setiap nilai sebelum menggantikannya. Itu betul untuk laluan pertama, yang berfungsi pada XML mentah.",
        "Ia tidak sepenuhnya betul dalam laluan kedua. Teks run yang dicantum dibaca terus daripada XML, jadi ia sudah di-escape, dan nilai yang dimasukkan ke dalamnya juga sudah di-escape. Kod production kemudian meng-escape hasil cantuman itu sekali lagi. Apabila placeholder terpecah merentasi run dan perenggan itu mengandungi `&`, `<` atau `>`, sama ada dalam nilai atau sudah ada dalam teks, nota akan memaparkan entiti (`&amp;`) dan bukan aksaranya. Ia hanya berlaku pada laluan sempit itu, tetapi ia pepijat sebenar dan masih ada dalam kod. Versi yang betul menulis semula teks yang dicantum tanpa meng-escape-nya lagi:",
        {},
      ],
    },
    {
      "heading": "Tracker di sebelahnya: Excel dalam susun atur lajur pelanggan",
      "body": [
        "Setiap penghantaran juga menghasilkan senarai tracker, iaitu hamparan setiap nombor siri yang disimpan oleh pelanggan. Yang ini dijana dari awal dengan ExcelJS, tetapi ia mengikut prinsip yang sama: salin susun atur pejabat dengan tepat dan jangan cipta yang lebih baik.",
        "Laluan ini membina satu baris bagi setiap nombor siri merentasi penghantaran yang ditanda oleh pengguna pada skrin sejarah. Ia tidak pernah mengeksport keseluruhan sejarah secara lalai. Lajur mengikut helaian pejabat, dengan satu tambahan: Box Number terletak tepat sebelum Serial Number, supaya router yang dihantar boleh dijejak kembali ke kotak yang membawanya keluar. String model daripada registry dipecahkan kepada dua lajur helaian, jenama ke dalam Display Name dan selebihnya ke dalam Model, dan warna casing yang dipilih semasa mengimbas ditambah seperti yang dijangkakan helaian, contohnya `AR2140, BLK`.",
        {},
        "Semua teks kekal hitam dan hanya warna isian yang membawa makna, iaitu cara helaian pejabat dibaca. Nama fail juga mengikut konvensyen pejabat: tarikh penghantaran sebagai DDMMYY, kemudian kod pendek pelanggan. Apabila eksport mencampurkan pelanggan, ia menulis `MIXED` dan tidak memilih salah seorang daripada mereka. `wb.xlsx.writeBuffer()` dikembalikan daripada route handler dengan jenis MIME hamparan. Eksport yang mengandungi teks yang ditaip tangan juga memerlukan escaping formula injection, yang diterangkan dalam [Import CSV Berperingkat](/blog/staged-csv-import-for-operational-data).",
      ],
    },
    {
      "heading": "Apa yang akan saya lakukan dengan cara yang sama lagi",
      "body": [
        {
          "items": [
            "Isi dokumen yang sudah digunakan orang dan jangan ciptanya semula. Templat itulah spesifikasinya, dan PDF hanyalah dokumen itu yang disimpan sebagai PDF daripada Word. PDF di sisi pelayan yang setia bait demi bait masih dalam backlog, belum siap.",
            "Anggap setiap placeholder mungkin terpecah merentasi run, dan jalankan laluan peringkat perenggan setiap kali.",
            "Jadikan placeholder mustahil untuk dikelirukan dengan teks sebenar, dan susunnya dari yang paling panjang dahulu.",
            "Escape tepat sekali. Jejaki string mana yang teks mentah dan mana yang sudah menjadi XML.",
            "Jangan sekali-kali menggugurkan data supaya muat dalam templat. Lipat ia ke dalam ruang yang ada dan biarkan seseorang melihatnya.",
          ],
        },
        "Modul penghantaran yang menempatkan ciri ini, termasuk semakan muatan yang diimbas sebelum sebarang kertas kerja dikeluarkan, diterangkan pada [halaman projek RPOMS](/work/rpoms). Seperti registry dan pembungkusan, ia lengkap tetapi ditahan di sebalik kunci tulis production sementara program melalui proses kelulusan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
