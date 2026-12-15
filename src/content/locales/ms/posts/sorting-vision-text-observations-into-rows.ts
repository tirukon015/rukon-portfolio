// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyusun Teks Apple Vision kepada Baris Tanpa Merosakkan Sort Swift",
  "description": "VNRecognizeTextRequest memulangkan kotak, bukan baris. Menyusunnya dari atas ke bawah dan kiri ke kanan dengan comparator yang boleh dipercayai oleh sort Swift.",
  "tags": [
    "Apple Vision",
    "Swift",
    "OCR",
    "iOS",
    "Penyusunan",
    "VNRecognizeTextRequest",
  ],
  "seoTitle": "Susun Hasil VNRecognizeTextRequest kepada Baris dalam Swift",
  "sections": [
    {
      "heading": "Vision memberi anda kotak, parser anda mahukan baris",
      "body": [
        "[SpenDrop](/work/spendrop) membaca tangkapan layar pembayaran pada iPhone dengan framework Vision Apple. `VNRecognizeTextRequest` memulangkan tatasusunan `VNRecognizedTextObservation`, satu bagi setiap rangkaian teks yang ditemuinya, setiap satu dengan string calon dan bounding box yang dinormalkan. Parser berasaskan peraturan pula berfikir dalam baris: \"jumlahnya pada baris selepas Transferred\", \"nama bank dalam dua baris di bawah Recipient bank\". Menukar kotak kepada baris mengikut urutan bacaan ialah langkah pertama pipeline, dan ia mudah tersilap secara halus.",
        "Nota ini untuk pembangun Swift yang memproses hasil OCR Vision. Ia merangkumi sistem koordinat, mengapa comparator yang jelas tidak selamat, dan versi berkuantum yang digunakan SpenDrop.",
      ],
    },
    {
      "heading": "Dua perangkap: asalan, dan toleransi",
      "body": [
        "Koordinat ternormal Vision mempunyai asalan di bawah kiri, jadi `midY` yang lebih besar bermakna lebih tinggi pada imej. Menyusun mengikut `midY` menaik membaca skrin dari bawah ke atas. Menggunakan `1 - midY` memberikan jarak dari atas, yang menyusun dengan cara semula jadi.",
        "Teks pada baris visual yang sama jarang mempunyai `midY` yang betul-betul sama: jumlah bercetak tebal dan label kecil di sebelahnya berbeza sedikit. Pembetulan yang jelas ialah toleransi, \"jika dua kotak berada dalam lingkungan beberapa perseribu secara menegak, anggap ia baris yang sama dan bandingkan `minX`\". Comparator itu bukan susunan yang sah. Dengan toleransi, A boleh berada pada \"baris yang sama\" dengan B dan B pada \"baris yang sama\" dengan C sementara A dan C tidak, jadi kesetaraan tidak transitif. `sorted(by:)` Swift memerlukan strict weak ordering; apabila predikat melanggarnya, hasilnya tidak ditentukan dan, seperti yang direkodkan dalam komen kod sumber SpenDrop, boleh berakhir dengan crash semasa runtime.",
      ],
    },
    {
      "heading": "Kuantumkan kepada jalur baris",
      "body": [
        "Pembetulannya ialah menukar perbandingan kabur kepada perbandingan tepat. Bahagikan jarak dari atas kepada jalur tetap, ambil jalur setiap kotak sebagai integer, dan bandingkan integer. Dua kotak berada dalam baris yang sama tepat apabila ia berada dalam jalur yang sama, yang transitif secara binaan:",
        {},
        "Ketinggian jalur 0.018 ialah hampir 2% daripada ketinggian imej. Setiap observation yang disusun kemudian menjadi baris yang mengekalkan teks, keyakinan dan bounding box-nya. Mengekalkan kotak itu disengajakan: parser kemudian menggunakannya untuk mengenal pasti iklan di bahagian bawah skrin, seperti yang diterangkan dalam [RM Mana Satu Bayarannya?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
        "Permintaan di sekelilingnya berjalan dengan pengecaman `.accurate`, pembetulan bahasa, dan bahasa `en-US`, `ms-MY` dan `zh-Hans`, pada imej yang sudah dikecilkan kepada 1280 piksel, di dalam detached task dan `autoreleasepool`.",
      ],
    },
    {
      "heading": "Apa yang tidak diselesaikan oleh jalur",
      "body": [
        "Jalur mempunyai sempadan. Dua kotak pada baris visual yang sama boleh merentasi sempadan jalur dan jatuh satu jalur berasingan, yang menukar urutannya. Tangkapan layar pembayaran biasanya mempunyai baris yang terpisah dengan baik, jadi ini kurang berkemungkinan, tetapi untuk dokumen yang padat pendekatan yang lebih baik ialah mengelompokkan kotak kepada baris dahulu dan kemudian menyusun kelompok itu.",
        "Jalur juga tidak boleh menyambung apa yang sudah dipisahkan oleh Vision. Pada resit kertas sintetik dengan perkataan TOTAL di margin kiri dan RM 19.08 jauh di sebelah kanan, Vision memulangkannya sebagai dua observation berasingan. Penyusunan meletakkannya dengan betul, tetapi ia tetap dua baris, jadi jumlah itu kehilangan labelnya dan satu item baris yang menang. Skrin semakan SpenDrop turun kepada \"Possible Expense Detected\", dan kes ini direkodkan sebagai had yang diketahui. Menggabungkan kotak yang berkongsi jalur menjadi satu baris sebelum penghuraian ialah langkah seterusnya yang jelas; ia belum dilaksanakan.",
        {
          "label": "Bukti",
          "text": "Bahawa comparator bertoleransi menyebabkan crash diambil daripada komen dalam kod, bukan daripada log crash yang direkodkan. SpenDrop disahkan pada simulator iOS dan tiada di App Store.",
        },
        "Jika anda membina bahagian extension untuk pipeline ini, [Membina iOS Share Extension yang Membaca Tangkapan Layar](/blog/ios-share-extension-ocr-shared-swiftdata-store) menerangkan cara memasukkan imej dan kekal dalam had memori.",
      ],
    },
  ],
};
