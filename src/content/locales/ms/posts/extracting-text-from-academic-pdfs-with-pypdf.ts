// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mendapatkan Teks Boleh Guna daripada PDF Akademik: Tandatangan, Penyulitan, Imbasan dan Ligatur",
  "description": "Laluan pengambilan PDF di sebalik ResearchForge: menyemak tandatangan fail sebenar, membuka fail berhad cetakan, menolak imbasan tanpa lapisan teks, dan membersihkan teks tanpa membuang kandungan.",
  "tags": [
    "PDF",
    "Python",
    "pypdf",
    "Pengekstrakan Teks",
    "FastAPI",
    "Pelesenan",
  ],
  "seoTitle": "Mengekstrak Teks daripada PDF Akademik dalam Python",
  "sections": [
    {
      "heading": "Setiap muat naik tidak dipercayai, dan kebanyakan PDF lebih bersepah daripada rupanya",
      "body": [
        "[ResearchForge](/work/researchforge) menerima PDF akademik daripada pengguna yang log masuk dan menghantar teksnya kepada model bahasa. Segala-galanya selepas itu bergantung pada teks tersebut sebagai sebenar, lengkap dan boleh dibaca, jadi langkah pengambilan ialah tempat kebanyakan kerja pertahanan dilakukan. Ini ialah penerangan langkah demi langkah, untuk sesiapa yang menulis laluan muat naik dokumen dalam Python: apa yang disemak, mengikut urutan apa, dan mengapa setiap semakan wujud.",
        "Keseluruhannya ialah satu fungsi, `extract_document`, yang menerima bait dan sama ada mengembalikan teks yang dibersihkan dengan kiraan halaman atau menimbulkan `PdfExtractionError`. Exception itu ialah subkelas `ValueError` dengan sengaja: setiap punca ialah input yang buruk dan bukan pepijat, jadi lapisan API menukarnya kepada 4xx dengan mesej yang ditulis untuk orang yang memuat naik fail, tidak pernah 500.",
      ],
    },
    {
      "heading": "Semak bait, bukan nama fail atau jenis kandungan",
      "body": [
        "Pelayar menyemak jenis, kekosongan dan saiz sebelum menghantar, tetapi itu sekadar ihsan, bukan kawalan. Backend membaca muat naik sekali dan menyemak saiznya berdasarkan kiraan bait sebenar, bukan Content-Length yang diberikan klien, dengan had 25 MB yang mengembalikan 413. Jenis kandungan yang diisytiharkan direkodkan dalam log dan selebihnya diabaikan. Apa yang menentukan sama ada fail itu PDF ialah lima bait pertamanya:",
        {
          "caption": "Daripada src/ingestion/pdf.py.",
        },
      ],
    },
    {
      "heading": "PDF yang disulitkan: cuba kata laluan kosong, kemudian berhenti",
      "body": [
        "Sejumlah kertas yang mengejutkan tiba dalam keadaan disulitkan tanpa mempunyai kata laluan langsung. Penerbit menggunakan penyulitan untuk menetapkan kebenaran seperti \"tidak boleh dicetak\", dengan kata laluan pengguna yang kosong, jadi dokumen itu boleh dibuka dalam mana-mana pemapar. pypdf melaporkannya sebagai disulitkan, dan pengekstrak yang naif sama ada gagal atau tidak mengembalikan apa-apa.",
        "Jadi fail yang disulitkan mendapat tepat satu cubaan, `reader.decrypt(\"\")`. Jika berjaya, pengekstrakan diteruskan seperti biasa. Jika ia mengembalikan sifar, fail itu benar-benar dilindungi kata laluan dan pengguna diminta memberikan salinan yang tidak dilindungi. Kata laluan sebenar ialah sesuatu yang sistem tidak boleh dan tidak patut teka.",
        "Halaman kemudian diekstrak satu demi satu, dan halaman yang menimbulkan ralat direkodkan dalam log dan digantikan dengan string kosong. Satu halaman yang rosak tidak sepatutnya menyebabkan empat puluh halaman lain hilang.",
      ],
    },
    {
      "heading": "Kertas yang diimbas: kesan lapisan teks yang tiada dan bukannya tidak mengembalikan apa-apa",
      "body": [
        "Kertas yang diimbas ialah timbunan imej. pypdf membukanya tanpa sebarang aduan dan hampir tidak mengekstrak sebarang teks, dan jika tiada apa yang menyemaknya, model menerima dokumen kosong dan pengguna menerima analisis tentang tiada apa-apa, atau lebih teruk, analisis rekaan.",
        "Semakannya kasar tetapi berkesan: selepas dibersihkan, kurang daripada 200 aksara dalam keseluruhan dokumen bermakna pengekstrakan gagal. Ralat itu menyatakan apa yang ditemui, berapa aksara daripada berapa halaman, dan bahawa fail itu berkemungkinan besar imbasan yang memerlukan OCR, yang tidak dilakukan oleh ResearchForge. Ia disenaraikan sebagai had pada halaman projek dan tidak disembunyikan.",
        {
          "label": "Mengapa 200",
          "text": "Kira-kira satu perenggan: jauh di bawah mana-mana kertas sebenar, dan jauh di atas aksara sesat yang dihasilkan oleh halaman kulit yang diimbas. Ambang yang sama digunakan semula kemudian untuk menentukan sama ada pengekstrakan cukup substantif untuk dijadikan kunci cache.",
        },
      ],
    },
    {
      "heading": "Membersihkan teks tanpa membuang kandungan",
      "body": [
        "Artefak pengekstrakan membazirkan konteks dan menyebabkan bukti yang dipetik tidak lagi sepadan dengan sumber, jadi teks dibersihkan. Setiap peraturan bersifat konservatif, kerana ayat yang tercicir mungkin satu-satunya penemuan yang penting:",
        {
          "caption": "Dipermudahkan daripada clean_text dalam src/ingestion/pdf.py (kod sumber menulis glif ligatur secara literal).",
        },
        "Ligatur dinormalkan supaya bukti yang dipetik bagi sesuatu jurang berbunyi \"significant\" dan bukannya string yang mengandungi glif tidak kelihatan. Pemisahan baris bersempang dicantumkan semula. Ruang kosong dirapatkan, tetapi tidak sekali-kali merentasi baris baharu, kerana struktur perenggan ialah isyarat sebenar tentang di mana bahagian bermula dan berakhir, dan pemecah kertas panjang kemudiannya lebih suka memotong tepat pada pemisahan perenggan itu.",
        "Pada korpus penilaian, lima kertas yang tersedia secara terbuka antara 6 hingga 19 halaman, pengekstrakan menghasilkan antara 2,632 hingga 3,973 aksara setiap halaman, konsisten merentasi susun atur dua lajur, tanpa apa-apa yang terpotong.",
      ],
    },
    {
      "heading": "Memilih pypdf, dan memastikan pilihan itu boleh diterbalikkan",
      "body": [
        "Pilihan yang lebih pantas dan lebih tepat dalam Python ialah PyMuPDF. Ia ditolak atas sebab pelesenan, bukan kemudahan: ia AGPL, dan ResearchForge ialah repositori berlesen MIT yang bertujuan untuk dibaca secara awam. pypdf ditulis sepenuhnya dalam Python dan berlesen BSD-3, berjalan secara sama pada Windows, macOS dan Linux tanpa dependency sistem, dan menghasilkan teks mengikut susunan bacaan, iaitu semua yang diperlukan oleh tugas ini. Tiada pembinaan semula susun atur atau penghuraian jadual dalam keperluan.",
        "Pelan asalnya membiarkan pustaka PDF secara rasmi belum diputuskan sementara menunggu penanda aras pada kertas sebenar, dan penanda aras itu tidak pernah dijalankan sebagai latihan berasingan, jadi pypdf digambarkan dengan jujur dalam kod sebagai lalai yang berfungsi dan bukan pemenang yang diukur. Apa yang menjadikannya boleh diterima ialah pengasingan: hanya satu fungsi peribadi, `_read_pages`, yang menyentuh pypdf. Semua yang lain, iaitu semakan tandatangan, pengesanan imbasan dan pembersihan, tidak bergantung pada pustaka, jadi berpindah ke pdfplumber atau apa-apa lagi hanyalah perubahan satu fungsi.",
        "Apa yang berlaku kepada teks seterusnya ada dalam [Pelan Kata RAG. Kertas Kata Hantar Semuanya.](/blog/whole-document-context-instead-of-rag-for-paper-analysis), dan sistem yang lebih luas ada dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
