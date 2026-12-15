// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengukuhkan Muat Naik Foto Awam: Magic Bytes, Dimensi Header dan Membuang EXIF Dua Kali",
  "description": "Endpoint tanpa nama yang menyahkod imej mudah disalah guna. Cara RPOMS AI mengekod semula foto dalam pelayar, tidak mempercayai semua itu di pelayan, dan tidak pernah menyimpan bait yang dimuat naik.",
  "tags": [
    "Muat Naik Fail",
    "Keselamatan",
    "EXIF",
    "Next.js",
    "Pemprosesan Imej",
    "Privasi",
  ],
  "seoTitle": "Muat Naik Foto Selamat: EXIF, Magic Bytes, Kod Semula",
  "sections": [
    {
      "heading": "Endpoint tanpa nama yang menyahkod imej",
      "body": [
        "Artikel ini untuk sesiapa yang menerima foto daripada orang awam pada pelayan Next.js atau yang serupa. Penyemak awam [RPOMS AI](/work/rpoms-ai) tidak memerlukan akaun. Sesiapa sahaja boleh mengambil foto casing router dan menghantarnya. Ini menjadikan `POST /api/check` perkara paling murah di laman ini untuk disalah guna: ia menerima bait sewenang-wenangnya, menyahkodnya sebagai imej dan melakukan kerja sebenar.",
        "Dua risiko membentuk reka bentuk ini. Yang pertama ialah input berniat jahat: fail yang bukan imej, imej dengan dimensi yang tidak munasabah, polyglot. Yang kedua ialah privasi: foto telefon membawa metadata EXIF, selalunya termasuk koordinat GPS dan butiran peranti, dan sistem yang menyimpan foto tidak patut menyimpannya. Pendekatannya ialah melakukan kerja privasi dalam pelayar, kemudian menganggap pelayar tidak melakukan apa-apa dan mengulang semuanya di pelayan.",
      ],
    },
    {
      "heading": "Dalam pelayar: kecilkan dan kod semula",
      "body": [
        "Sebelum muat naik, halaman menyahkod foto yang dipilih, melukisnya pada canvas dengan maksimum 1600 px pada sisi panjang, dan mengeksport JPEG baharu pada kualiti 0.9. Eksport canvas hanya mengandungi piksel, jadi data EXIF dan GPS tidak terselamat.",
        {
          "caption": "Dipermudahkan daripada src/app/checker.tsx (fallback ditulis inline di sana).",
        },
        "`imageOrientation: \"from-image\"` penting. Telefon sering menyimpan foto secara mengiring dengan tag orientasi EXIF. Jika anda membuang metadata tanpa menggunakan putaran dahulu, foto tiba dalam keadaan mengiring. Menyahkod dengan orientasi digunakan dan kemudian melukis akan menyatukan putaran ke dalam piksel sebelum tag itu hilang.",
        "Langkah ini mempunyai faedah kedua. Pemilih juga menerima HEIC dan WebP mengikut nama fail. Pelayar menyahkodnya jika mampu, dan apa yang keluar dari halaman sentiasa JPEG, jauh di bawah had muat naik.",
      ],
    },
    {
      "heading": "Di pelayan: tentukan jenis daripada bait",
      "body": [
        "Tiada langkah pelayar yang boleh diharap, kerana skrip boleh menghantar apa sahaja. Oleh itu pelayan menyemak, mengikut urutan:",
        {
          "items": [
            "Origin. Permintaan mesti datang dari laman itu sendiri, dan penghantaran rentas laman mendapat 403.",
            "Saiz yang diisytiharkan. `Content-Length` melebihi had 4 MB, ditambah sedikit ruang untuk sampul borang, ditolak dengan 413 sebelum badan dibaca. Had 4 MB berada di bawah had badan permintaan 4.5 MB Vercel.",
            "Saiz sebenar. Fail itu sendiri mesti tidak kosong dan paling banyak 4 MB.",
            "Jenis, mengikut magic bytes. `FF D8 FF` ialah JPEG dan tandatangan lapan bait PNG ialah PNG. Selainnya ditolak, termasuk fail boleh laksana, SVG, HTML, PDF dan polyglot dengan bait permulaan yang salah. Jenis yang diisytiharkan klien hanya perlu bermula dengan `image/`, dan ia tidak pernah menjadi penentu.",
            "Dimensi, daripada header, sebelum dinyahkod. Lebar dan tinggi dibaca daripada chunk IHDR PNG atau penanda start-of-frame JPEG, dan apa sahaja melebihi 8000 px pada satu sisi ditolak tanpa menyahkod walau satu piksel.",
          ],
        },
        "Penelusuran header JPEG mempunyai satu perincian yang mudah tersilap. Penanda start-of-frame menduduki `0xC0` hingga `0xCF`, tetapi tiga kod dalam julat itu bukan frame: `0xC4` (jadual Huffman), `0xC8` dan `0xCC`. Anggap ia sebagai frame dan anda akan membaca dimensi mengarut daripada jadual Huffman.",
        {
          "caption": "Daripada src/lib/analysis/sniff.ts.",
        },
      ],
    },
    {
      "heading": "Simpan piksel, jangan sekali-kali fail yang dimuat naik",
      "body": [
        "Pelayan tidak pernah menyimpan bait yang diterimanya. Selepas dinyahkod, salinan yang disimpan untuk semakan ialah JPEG baharu yang dikod daripada piksel yang dinyahkod pada kualiti 85, maksimum 1600 px pada sisi panjang. Jadi walaupun klien melangkau langkah pelayar dan menghantar foto bersaiz penuh dengan GPS dalam EXIF-nya, fail yang disimpan tiada metadata, dan saiznya terhad.",
        "Salinan yang dihantar kepada model visi dikendalikan secara berasingan dan sengaja dengan cara berbeza. Dalam lingkungan 896 px, bait yang dimuat naik dihantar tanpa perubahan, kerana mengekod semula akan mengubah imej yang digunakan untuk menilai model. Penaakulan itu ada dalam [artikel 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit). Bait tersebut dihantar ke model self-hosted melalui tunnel yang disahkan dan tidak disimpan. Hanya salinan yang dikod semula disimpan.",
        "Sebelum semua ini, imej perlu melepasi [gerbang kualiti](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) yang deterministik, jadi frame kosong atau sampah dijawab tanpa sebarang inferens dibelanjakan untuknya.",
      ],
    },
    {
      "heading": "Apa yang didedahkan oleh respons",
      "body": [
        "Kegagalan mengembalikan mesej biasa, seperti \"Hanya foto JPEG dan PNG disokong.\" atau \"Foto itu tidak dapat dibaca.\" Perincian dihantar ke log pelayan berstruktur, yang tidak pernah mengandungi bait foto, alamat atau rahsia. Respons yang berjaya hanya membawa keputusan, penjelasan ringkas, pemerhatian biasa dan kriteria yang terlibat. Ia tidak pernah menyertakan jejak dalaman, identiti model, ukuran atau id storan, dan ujian seni bina menggagalkan suite jika mana-mana perkataan itu muncul dalam kod pembinaan respons.",
        "Foto yang disimpan adalah peribadi: ia hanya disajikan melalui laluan yang dilindungi admin dan tidak pernah mempunyai URL awam. Tempoh simpanan ialah satu tetapan. Had kadar di hadapan semua ini dikunci dengan HMAC alamat, bukan alamat itu sendiri. RPOMS AI telah di-deploy dan penyemak menerima muat naik, tetapi tiada model aktif dalam production dan ia belum digunakan pada foto line sebenar.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
