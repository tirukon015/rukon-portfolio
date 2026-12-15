// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mereka Bentuk Modul Penghantaran: Imbas Kotak, Jangan Taip Nombor Siri, Bekukan Apa Yang Keluar",
  "description": "Cara modul penghantaran RPOMS berfungsi: kotak diimbas dan bukannya nombor siri ditaip, muatan yang mesti sepadan dengan kuantitinya, dan snapshot apa yang benar-benar keluar.",
  "tags": [
    "Gudang",
    "Penghantaran",
    "Integriti Data",
    "Transaksi",
    "Operasi",
  ],
  "seoTitle": "Mereka Bentuk Modul Penghantaran Dengan Imbasan Kotak",
  "sections": [
    {
      "heading": "Masalahnya: apa sebenarnya yang meninggalkan bangunan?",
      "body": [
        "Penghantaran ialah tempat sistem operasi bertemu pelanggan. Sebaik sahaja trak bertolak, soalan \"router mana yang pergi dalam penghantaran itu?\" mesti mempunyai satu jawapan, dan ia mesti sepadan dengan dokumen yang ditandatangani pelanggan. Dalam spreadsheet, jawapan itu ditaip secara manual, dikira dengan mata, dan disunting kemudian tanpa jejak.",
        "RPOMS ialah sistem operasi yang saya bina untuk barisan pembaikpulihan router. Artikel ini menerangkan bagaimana modul penghantarannya direka bentuk supaya rekod penghantaran adalah apa yang dikira dan bukan apa yang dirancang, dan tidak boleh berubah secara senyap selepas itu. Ia untuk sesiapa yang mereka bentuk pengesahan penghantaran atau dispatch bagi barangan fizikal yang membawa nombor siri.",
      ],
    },
    {
      "heading": "Imbas kotak; nombor siri datang daripada daftar",
      "body": [
        "Router dibungkus ke dalam kotak bernombor sebelum dihantar, dan kandungan setiap kotak sudah ada dalam daftar nombor siri daripada imbasan pembungkusan. Jadi penghantaran dibina dengan mengimbas nombor kotak, tidak sekali-kali nombor siri router. Nombor siri di dalam setiap kotak datang daripada daftar dan tidak pernah ditaip.",
        {
          "steps": [
            "Pilih lokasi pelanggan",
            "CUSTOMER dan SHIP TO diisi",
            "Nombor DO dicadangkan",
            "Pilih kuantiti",
            "Imbas kotak",
            "Muatan sepadan? Simpan",
            "Satu transaksi menulis semuanya",
          ],
          "caption": "Membina penghantaran, seperti yang dilaksanakan.",
        },
        "Kotak yang tiada dalam daftar ditolak, dan kotak yang sama tidak boleh diimbas dua kali. Operator juga memilih warna casing semasa mengimbas, kerana tracker pelanggan mencetak model bersama warnanya. Itu milik penghantaran, bukan daftar.",
        "Memilih lokasi pelanggan mengisi blok CUSTOMER dan SHIP TO daripada data yang disimpan dan memaparkannya sebelum sebarang kotak diimbas, jadi alamat diperiksa sebelum dokumen dikeluarkan dan bukannya selepas. Pelanggan disimpan sebagai data, jadi pelanggan baharu tidak memerlukan keluaran. Membetulkan butiran pelanggan adalah terhad; bagi orang lain, blok itu baca sahaja dan menyatakan kebenaran siapa yang diperlukan.",
      ],
    },
    {
      "heading": "Muatan mesti sepadan dengan kuantiti yang dibuka untuknya",
      "body": [
        "Setiap penghantaran dibuka untuk satu kuantiti: salah satu saiz standard (250, 500, 750, 1,000 atau 1,250) atau angka tersuai yang terhad. Semasa kotak diimbas, skrin mengira berbanding kuantiti itu, contohnya \"20 daripada 250, kurang 230\", dan Save kekal dinyahdayakan sehingga kiraan sama dengan kuantiti.",
        "Menyembunyikan butang bukanlah yang menguatkuasakan peraturan. Server menggunakan semakan yang sama, dan muatan yang kurang atau lebih hanya disimpan oleh Super Admin. Bagi peranan lain, pengatasan itu tidak dipaparkan sebagai dinyahdayakan; ia langsung tidak dirender. Kuantiti disimpan bersama penghantaran, jadi Delivery Order dan tracker-nya membawa angka yang digunakan untuk menyemak muatan, dan angka pada dokumen ialah angka yang benar-benar dikira.",
        {
          "label": "Mengapa kedua-duanya",
          "text": "Butang yang dinyahdayakan menghalang kesilapan jujur. Semakan sisi server menghalang segala yang lain, termasuk tab pelayar lama, skrip, dan skrin masa depan yang terlupa peraturan itu.",
        },
      ],
    },
    {
      "heading": "Simpan sekali, dalam satu transaksi",
      "body": [
        "Menyimpan menulis penghantaran, kotak-kotaknya dan keadaan dihantar setiap router dalam satu transaksi. Sama ada keseluruhan penghantaran wujud atau tiada langsung. Penghantaran yang disimpan separuh, dengan kotak direkodkan tetapi router tidak ditandakan, akan menyebabkan daftar mendakwa router masih berada di rak.",
        "Keadaan dihantar itu sendiri ialah tambahan lewat. Daftar asalnya mengetahui tiga keadaan bagi router: tiada, diterima dan dalam kotak. Tiada apa-apa merekodkan bahawa router dalam kotak telah keluar. Lajur `delivered_at` kini merekodkannya, ditulis oleh transaksi ini, dan baris sedia ada dibiarkan sebagai tidak diketahui dan bukannya ditafsir semula.",
      ],
    },
    {
      "heading": "Snapshot nombor siri, jangan merujuknya",
      "body": [
        "Setiap kotak yang dihantar menyimpan salinan nombor siri yang dipegangnya pada saat penghantaran, bukan rujukan kepada daftar. Pilihan itu ialah teras reka bentuk ini. Jika router kemudiannya disunting, dibungkus semula atau dibuang dalam daftar, rekod tentang apa yang benar-benar meninggalkan bangunan tidak berubah. Rujukan akan membenarkan daftar hari ini menulis semula penghantaran bulan lepas.",
        "Atas sebab yang sama, penghantaran yang disimpan tidak pernah disunting sebahagian. Penghantaran sama ada kekal seperti yang disimpan atau dibuang sepenuhnya. Membuangnya hanya untuk Super Admin, kerana ia membetulkan sesuatu yang dimasukkan secara silap, bukan pengemasan rutin. Segala yang disentuhnya dibatalkan dalam satu transaksi: router yang ditandakannya sebagai dihantar dinyahtanda, melainkan penghantaran lain masih memegangnya, dan mana-mana Delivery Order yang menyenaraikannya berhenti menyenaraikannya. Sebelum itu ditulis, penghantaran yang dipadam meninggalkan router-routernya bertanda dihantar selama-lamanya dan ID-nya tergantung dalam dokumen. Memindahkan penghantaran kepada pelanggan lain juga terhad dengan cara yang sama, kerana lokasi ialah tempat barangan itu pergi secara fizikal.",
      ],
    },
    {
      "heading": "Dokumen menyusul daripada rekod",
      "body": [
        "Delivery Order dinomborkan mengikut bulan, `DO{YY}/ORG{MM}{NNN}`, dan nombor seterusnya dicadangkan daripada nombor tertinggi yang sudah digunakan bulan itu, jadi nombor yang dimasukkan secara manual tidak pernah digunakan semula. Delivery Order boleh merangkumi satu atau lebih penghantaran kepada seorang pelanggan, dengan baris dikumpulkan mengikut model dan warna. Sebaik sahaja ia ditandakan dihantar, ia muktamad dan tidak boleh disunting lagi.",
        "Nota itu sendiri dijana daripada templat Word pejabat sendiri, dan tracker sebagai fail Excel dalam susun atur lajur pelanggan. Kedua-duanya diterangkan dalam [Mengisi Templat Word dalam Node.js](/blog/fill-a-word-template-in-nodejs-with-jszip). Sejarah penghantaran menyenaraikan setiap penghantaran dengan kotak dan nombor sirinya, dan dokumen serta tracker hanya satu klik dari setiap baris.",
      ],
    },
    {
      "heading": "Peraturan reka bentuk yang wajar dikekalkan",
      "body": [
        {
          "items": [
            "Imbas unit terbesar yang sudah direkodkan (kotak), dan tarik butiran daripada rekod.",
            "Jadikan kuantiti yang dijangka sebahagian daripada penghantaran, dan sekat penyimpanan sehingga kiraan sepadan, pada server dan juga pada skrin.",
            "Tulis penghantaran dan perubahan keadaan setiap unit dalam satu transaksi.",
            "Snapshot apa yang dihantar. Sejarah tidak sepatutnya bergantung pada rekod langsung yang boleh berubah.",
            "Benarkan pembuangan, bukan suntingan separa, dan jadikan pembuangan membatalkan segala yang disentuh rekod itu.",
          ],
        },
        "Sisi pengimbasan skrin ini dibincangkan dalam [Membina Skrin Web Di Sekitar Pengimbas Kod Bar](/blog/barcode-scanner-web-app-scan-paste-and-beep). Modul penghantaran ialah sebahagian daripada [RPOMS](/work/rpoms). Ia sudah lengkap, dan tangkapan skrin pada halaman projek datang daripadanya yang berjalan dengan data sintetik, tetapi dalam production ia ditahan di sebalik kunci tulis sementara program melalui proses kelulusan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
