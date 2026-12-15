// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kesihatan Konfigurasi Yang Dikira, Bukan Disimpan: Satu Rekod Model Merentas Tiga Modul",
  "description": "Cara RPOMS menggabungkan tiga takrifan model router menjadi satu rekod, dan menandakan konfigurasi rosak dengan fungsi tulen dan bukannya jadual isu.",
  "tags": [
    "Data Induk",
    "Kualiti Data",
    "Konfigurasi",
    "TypeScript",
    "PostgreSQL",
  ],
  "seoTitle": "Semakan Kesihatan Konfigurasi Terbitan untuk Data Induk",
  "sections": [
    {
      "heading": "Masalahnya: satu model router, tiga takrifan",
      "body": [
        "Dalam RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, model router dahulunya diterangkan di tiga tempat. Inventori mempunyai varian stok dengan nama. Daftar nombor siri mempunyai peraturan pengesanan yang menamakan model sebagai teks. Modul Ecommerce mempunyai kod pendek yang dicetak pada setiap nombor permintaan. Tiada apa-apa yang mengikat ketiga-tiganya, jadi ia semakin menyimpang.",
        "Penyimpangan itu menyebabkan pepijat sebenar. Peraturan pengesanan mengeja satu model sebagai `TPLink EX230V`, manakala inventori, dan setiap permintaan yang dibuka daripadanya, mengeja model yang sama sebagai `TP-Link EX230V`. Semakan pemindahan membandingkan nama mengikut huruf besar kecil dan jarak sahaja, jadi router yang dikenal pasti dengan betul oleh peraturan ditolak untuk permintaan bagi modelnya sendiri. Artikel ini menerangkan cara saya menggabungkan takrifan itu dan cara sistem kini melaporkan masalah konfigurasi sebelum ia menyebabkan imbasan yang salah. Ia untuk sesiapa yang menyelenggara data induk yang dibaca oleh beberapa modul.",
      ],
    },
    {
      "heading": "Satu rekod, dan satu peraturan untuk \"model yang sama\"",
      "body": [
        "Model router kini satu baris dalam inventori, dan ID-nya ialah identitinya. Peraturan pengesanan menghala ke baris itu melalui ID, dan kod permintaan disimpan pada baris itu sendiri. Nama masih apa yang ditaip orang, jadi satu fungsi dikongsi memutuskan bila dua nama bermaksud model yang sama:",
        {
          "caption": "src/lib/model-identity.ts.",
        },
        "Kunci itu menyatukan huruf besar kecil, ruang dan tanda baca, jadi `TPLink EX230V`, `TP-Link EX230V` dan `tp link ex230v` ialah satu model manakala dua nombor model berbeza kekal dua. Apabila sesuatu nama sepadan dengan lebih daripada satu model, fungsi itu tidak memulangkan apa-apa dan bukannya meneka. Apabila seseorang menambah nama model baharu, ia dipadankan dengan model sedia ada terlebih dahulu, jadi ejaan varian dipautkan kepada model yang sudah wujud dan bukannya mencipta model kedua.",
        "Kunci ini sengaja diasingkan daripada kunci lama yang mengumpulkan baris stok sejarah dan mengekalkan tanda baca. Meluaskan kunci lama itu akan menggabungkan baris stok yang selama ini dilaporkan secara berasingan. Kunci baharu memutuskan identiti untuk konfigurasi dan tidak mengubah apa-apa tentang cara masa lalu dilaporkan.",
      ],
    },
    {
      "heading": "Kesihatan ialah fungsi tulen konfigurasi",
      "body": [
        "Separuh kedua ialah menyedari apabila konfigurasi rosak. Pendekatan biasa ialah jadual isu: kesan masalah, tulis baris, dan biarkan seseorang menandakannya selesai. Jadual itu kemudian perlu disegerakkan dengan data yang diterangkannya, dan ia menyimpang tepat dengan cara yang hendak dihentikan oleh kerja ini.",
        "RPOMS tidak menyimpan isu. `computeConfigHealth(variants, rules)` mengambil model router dan peraturan pengesanan dan memulangkan setiap masalah yang dapat dilihatnya. Ia dijalankan pada setiap permintaan yang memerlukannya, dan isu hilang sebaik sahaja konfigurasi yang menyebabkannya dibaiki. Tiada butang \"tandakan selesai\" dan tiada apa-apa yang boleh bercanggah dengan kebenaran.",
        {
          "head": [
            "Isu",
            "Maksudnya",
          ],
          "rows": [
            [
              "Model pendua",
              "Dua model inventori ialah satu model yang dieja secara berbeza",
            ],
            [
              "Awalan nombor siri tiada",
              "Tiada peraturan pengesanan yang menamakan model ini",
            ],
            [
              "Panjang nombor siri tiada",
              "Peraturan model menerima nombor siri apa-apa panjang",
            ],
            [
              "Peraturan tidak menamakan model yang diketahui",
              "Teks model sesuatu peraturan tidak sepadan dengan mana-mana model inventori, atau sepadan dengan beberapa",
            ],
            [
              "Peraturan bercanggah",
              "Dua peraturan dengan awalan dan panjang yang sama menamakan model berbeza",
            ],
            [
              "Kod permintaan tidak disahkan / tiada / tidak sah",
              "Kod itu hanya cadangan, tidak boleh dicadangkan dengan selamat, atau bentuknya salah",
            ],
          ],
          "caption": "Lapan kod isu, dikumpulkan. Semuanya isu konfigurasi sahaja.",
        },
        "Penolakan operasi sengaja dikecualikan: nombor siri tidak diketahui, stok kurang atau bulan yang penuh dijawab oleh tindakan yang menemuinya, pada saat itu, dan tidak pernah menjadi lencana di sini.",
        "Setiap isu mempunyai ID stabil dalam bentuk `module:code:subject`, di mana subjeknya ialah model, peraturan, atau set peraturan yang bercanggah. Satu masalah asas ialah satu ID walau berapa banyak skrin memaparkannya, dan lencana mengira ID, jadi percanggahan antara dua model tidak dikira dua kali. Fungsi itu dikongsi dengan pelayar. Skrin yang membaiki isu menjalankan semula fungsi yang sama yang digunakan lencana navigasi, jadi pembaikan tidak boleh mengosongkan senarai sambil lencana masih dipaparkan.",
      ],
    },
    {
      "heading": "Di mana isu muncul, dan siapa yang membaikinya",
      "body": [
        "Isu dipaparkan pada tab konfigurasi Super Admin, sebagai jalur satu baris di bahagian atas setiap modul yang terjejas yang menyatakan berapa banyak isu dan di mana untuk membaikinya, dan dalam senarai Needs attention dengan pembaikan di sebelah setiap entri. Jalur itu ialah kawasan status, jadi pembaca skrin mengumumkan kiraan baharu selepas pembaikan tanpa mengalihkan fokus. Setiap penulisan konfigurasi hanya untuk Super Admin.",
        "Kod permintaan mengikut peraturan yang lebih ketat berbanding tetapan lain, kerana ia dicetak pada dokumen. Kod daripada jadual yang dipersetujui, atau yang ditaip dan disimpan oleh Super Admin, dikira sebagai disahkan. Kod yang dicadangkan oleh program daripada nama model hanya dikira selepas Super Admin menerimanya. Pasukan Ecommerce tidak boleh membuka permintaan untuk model sehingga kodnya disahkan. Cadangan yang akan bertembung dengan kod model lain langsung tidak ditawarkan.",
      ],
    },
    {
      "heading": "Membiarkan pangkalan data menolak apa yang sepatutnya ditolak skrin",
      "body": [
        "Model yang masih mempunyai peraturan pengesanan yang menghala kepadanya tidak boleh dipadam, jika tidak peraturan itu akan menjadi yatim secara senyap. Skrin menolaknya. Begitu juga pangkalan data: pautan peraturan-ke-model ialah foreign key dengan `ON DELETE RESTRICT`. Ia ditambah sebagai `NOT VALID` dan kemudian divalidasi, dan peraturan sedia ada hanya dipautkan di mana nama model peraturan sepadan dengan tepat satu model. Selebihnya dibiarkan tidak dipautkan dan muncul sebagai isu kesihatan, dan bukannya diteka.",
        "Perubahan skema itu bersifat tambahan: lajur boleh null baharu, satu indeks dan kekangan itu. Sebelum keluaran, satu ujian membina pangkalan data berbentuk production dengan setiap jadual diisi, menggunakan migrasi, dan menegaskan bahawa setiap nilai sedia ada adalah sama selepas itu. Ciri ini masuk ke production dalam keluaran 28 September 2026. Skrin konfigurasinya hanya untuk Super Admin dan, seperti daftar, penulisannya berada di sebalik kunci tulis production.",
      ],
    },
    {
      "heading": "Apa yang boleh diumumkan",
      "body": [
        {
          "items": [
            "Berikan data induk yang dikongsi satu rekod dan satu identiti, dan jadikan setiap modul menghala kepadanya melalui ID.",
            "Takrifkan \"benda yang sama\" sekali, dalam fungsi tulen yang digunakan oleh pelayar dan server, dan enggan memilih apabila ada dua calon.",
            "Kira isu kualiti data daripada data dan bukannya menyimpannya. Isu yang disimpan menyimpang; isu terbitan tidak boleh.",
            "Asingkan isu konfigurasi daripada penolakan operasi.",
            "Sokong peraturan skrin dengan kekangan pangkalan data, dan jangan sekali-kali mengisi semula pautan yang terpaksa anda teka.",
          ],
        },
        "Peraturan pengesanan yang divalidasi oleh ini diterangkan dalam [Mengesan Model Peranti Daripada Nombor Sirinya](/blog/serial-number-model-detection-by-prefix-rules), dan kod permintaan muncul dalam [Nombor Permintaan Bulanan Yang Tidak Pernah Melangkau](/blog/gapless-monthly-request-numbers-in-postgres). Kedua-duanya sebahagian daripada [RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
