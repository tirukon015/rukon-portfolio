// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyunting Teks Sulit daripada Tangkapan Skrin dengan OCR",
  "description": "Pembersihan teks tidak dapat mencapai perkataan dalam imej. Bagaimana tangkapan skrin portfolio ini disemak dengan OCR, disunting dengan pengganti neutral, disahkan semula, dan mengapa logo perlu dilihat manusia.",
  "tags": [
    "OCR",
    "Kerahsiaan",
    "Python",
    "Pemprosesan Imej",
    "Automasi",
  ],
  "sections": [
    {
      "heading": "Mengapa pembersihan teks tidak dapat melindungi tangkapan skrin?",
      "body": [
        "Kajian kes di laman ini menunjukkan skrin sebenar daripada sistem yang saya bina, ditangkap menggunakan data demo sintetik. Laman ini menggantikan nama organisasi sulit dalam teksnya dengan huraian awam sebelum dirender. Tangkapan skrin bukan teks: jika pengepala, sel jadual atau label di dalam imej menunjukkan sesuatu nama, setiap pelawat melihatnya, dan penggantian string pada halaman tidak akan mengubah piksel.",
        "Audit ke atas imej yang diterbitkan menemui perkara itu dengan tepat: nama organisasi dalam pengepala dashboard, dalam lajur jadual dan dalam imej perkongsian media sosial, serta nama model peranti yang mengenal pasti armada tertentu.",
      ],
    },
    {
      "heading": "Bagaimana laluan OCR berfungsi?",
      "body": [
        "Setiap imej di bawah folder `public/images` laman ini melalui enjin OCR (RapidOCR di atas ONNX Runtime, dijalankan secara tempatan dalam persekitaran Python yang terasing). Bagi setiap baris yang ditemuinya, enjin itu memulangkan teks dan kotak sempadannya. Baris yang sepadan dengan senarai istilah yang dilindungi, atau yang kelihatan seperti alamat e-mel, nombor telefon, alamat IP atau domain peribadi, direkodkan bersama kotaknya.",
        {
          "steps": [
            "Jalankan OCR pada setiap imej awam",
            "Padankan baris dengan istilah dan corak yang dilindungi",
            "Kosongkan setiap kotak yang sepadan dengan warna latar belakangnya sendiri",
            "Lukis semula baris dengan pengganti neutral",
            "Jalankan OCR semula sehingga bersih",
            "Semak logo dengan mata",
          ],
          "caption": "Gelung penyuntingan yang digunakan pada tangkapan skrin laman ini.",
        },
      ],
    },
    {
      "heading": "Bagaimana sesuatu baris disunting tanpa merosakkan tangkapan skrin?",
      "body": [
        "Menutup perkataan dengan kotak hitam memang jujur tetapi hodoh, dan ia akan menyembunyikan layout yang ingin ditunjukkan oleh tangkapan skrin itu. Sebaliknya, setiap kotak yang sepadan diisi dengan warna paling biasa di sepanjang sempadannya sendiri, yang dalam tangkapan skrin UI hampir selalu ialah latar belakang di belakang teks. Baris itu kemudian dilukis semula di kedudukan yang sama, pada saiz yang dimuatkan ke kotak asal dan dalam warna teks baris asal, dengan istilah yang dilindungi ditukar kepada pengganti neutral: pelanggan menjadi \"Client\", model peranti menjadi \"Model A\".",
        "Jadi senarai kotak yang dibungkus masih dibaca sebagai senarai kotak yang dibungkus, dengan nombor kotak, tarikh dan keadaan kekal utuh, dan bahagian yang mengenal pasti organisasi itu telah hilang.",
      ],
    },
    {
      "heading": "Mengapa jalankan OCR semula selepas penyuntingan?",
      "body": [
        "Kerana membuang teks boleh mendedahkan teks. Pada laluan kedua, logo yang dibaca oleh laluan pertama sebagai sebahagian daripada baris yang lebih panjang kembali sebagai satu perkataan tersendiri, dan satu sel jadual yang dilangkau oleh laluan pertama ditemui. Laluan ketiga kembali bersih kecuali satu placeholder yang disengajakan (`you@university.edu` dalam borang log masuk), yang tidak sulit.",
      ],
    },
    {
      "heading": "Apa yang tidak dapat ditemui oleh OCR?",
      "body": [
        "Logo. Tanda yang digayakan ialah gambar, bukan perkataan, dan OCR sama ada tidak membaca apa-apa atau hanya membacanya apabila ia kebetulan mengandungi huruf yang jelas. Tanda yang tinggal di dalam tangkapan skrin dikesan dengan melihat helaian kenalan imej yang terjejas dan mengosongkan kawasan tersebut mengikut koordinat, setiap satu disemak selepas itu dalam keratan yang dizum.",
        "Logo projek itu sendiri ialah persoalan yang berbeza, dan keputusan untuk pemilik dan bukan untuk skrip: ia ialah identiti projek, dan ia dikekalkan.",
      ],
    },
    {
      "heading": "Apa yang tinggal selepas ini?",
      "body": [
        {
          "items": [
            "Prosedur dan senarai istilah disimpan dalam repositori peribadi, kerana senarai itu sendiri menamakan apa yang tidak boleh diterbitkan.",
            "Mengubah tangkapan skrin bermakna menjalankan laluan OCR semula sebelum menerbitkan.",
            "Sejarah Git masih memegang yang asal; membuangnya ialah keputusan berasingan yang disengajakan.",
          ],
        },
        "Skrin yang disunting terdapat dalam kajian kes [RPOMS](/work/rpoms) dan [RPOMS Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Kajian kes RPOMS Print Engine",
    },
  ],
};
