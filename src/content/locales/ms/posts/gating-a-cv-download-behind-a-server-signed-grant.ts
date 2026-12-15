// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengawal Muat Turun CV dengan Grant Ditandatangani Pelayan dalam Next.js",
  "description": "Portfolio awam, CV yang mengandungi nombor telefon, dan repositori awam. Cara laman ini melepaskan tiga medan hubungan dan satu PDF hanya selepas borang, tanpa pangkalan data dan tanpa mempercayai pelayar.",
  "tags": [
    "Next.js",
    "Keselamatan",
    "Route Handlers",
    "HMAC",
    "Privasi",
  ],
  "sections": [
    {
      "heading": "Masalahnya lebih kecil daripada rupanya, dan itu penting",
      "body": [
        "Halaman CV laman ini memaparkan keseluruhan CV sebagai HTML: ringkasan, pengalaman, pendidikan, latihan. Semuanya awam dan boleh diindeks. Tiga medan tidak: alamat e-mel, nombor telefon dan alamat pos. Medan-medan itu, dan PDF yang mengandunginya, hanya dilepaskan selepas pelawat memberikan nama dan e-mel.",
        "Wajar untuk tepat tentang apa yang dicapai. Alamat e-mel sudah diterbitkan di footer dan bahagian hubungan, dengan sengaja. Jadi mengawalnya pada halaman CV tidak menjadikannya sulit; ia menjadikan tiga medan itu berkelakuan secara konsisten pada satu halaman itu. Nombor telefon dan alamat tidak muncul di tempat lain, jadi kedua-duanya benar-benar dilindungi. Dan nama serta e-mel bukan identiti. Borang itu ialah log akses, dan tiada apa dalam sistem yang berpura-pura ia pengesahan.",
        "Berlaku jujur tentang skop itulah yang memastikan reka bentuk kekal kecil. Tiada sistem akaun, tiada pangkalan data, dan tiada cubaan melakukan sesuatu yang tidak dapat disampaikan oleh mekanisme ini.",
      ],
    },
    {
      "heading": "Dokumen itu bukan fail statik",
      "body": [
        "Kesilapan pertama yang perlu dielakkan ialah meletakkan PDF di bawah `public/`, di mana ia mempunyai URL sama ada ada yang memautkannya atau tidak. Yang kedua, yang saya lakukan dan kemudian betulkan, ialah meletakkannya di mana-mana dalam repositori awam langsung: PDF yang di-commit ialah PDF yang diterbitkan, tidak kira dalam direktori mana ia berada.",
        "Jadi PDF disimpan dalam storan peribadi, diambil di sisi pelayan melalui URL yang dibaca daripada pemboleh ubah persekitaran dan tidak pernah dihantar ke pelayar. Salinan pembangunan tempatan berada dalam folder yang di-gitignore. Laluan yang menyajikannya menyemak bahawa bait bermula dengan `%PDF-`, kerana URL storan yang salah konfigurasi cenderung mengembalikan halaman ralat HTML dengan 200, yang sebaliknya akan diserahkan kepada pelayar sebagai dokumen rosak.",
        {
          "steps": [
            "Borang: nama + e-mel",
            "POST ke /api/cv/request-access",
            "Cookie bertandatangan dikeluarkan",
            "GET /api/cv/contact",
            "GET /api/cv/document",
          ],
          "caption": "Satu penghantaran melepaskan tiga medan dan membuka muat turun. Kedua-dua laluan GET mengesahkan cookie yang sama; tiada yang merujuk pandangan halaman itu sendiri tentang sama ada akses telah diberikan.",
        },
      ],
    },
    {
      "heading": "Grant yang boleh disahkan pelayan dan tidak boleh dipalsukan pelayar",
      "body": [
        "Grant ialah cookie berbentuk `<expiry-epoch-seconds>.<signature>`, di mana tandatangan ialah HMAC-SHA256 bagi masa tamat di bawah rahsia pelayan. Mengesahkannya: pisahkan pada titik terakhir, kira semula tandatangan, bandingkan dengan `timingSafeEqual`, kemudian semak masa tamat masih pada masa hadapan. Dua belas jam, `httpOnly`, `sameSite=lax`, `secure` dalam production.",
        {
          "caption": "timingSafeEqual membaling ralat jika panjang tidak sepadan, jadi panjang dibandingkan dahulu.",
        },
        "Halaman tidak pernah membaca cookie ini; ia tidak boleh, kerana ia `httpOnly`. Apabila pelawat yang kembali memuatkan halaman CV, klien bertanya kepada laluan hubungan sama ada ia masih diberi akses, dan hanya berbuat demikian jika petunjuk `sessionStorage` menyatakan tab ini pernah diberi akses. Ini mengelakkan kos 401 yang pasti pada setiap lawatan pertama.",
      ],
    },
    {
      "heading": "Gagal secara tertutup, ke setiap arah",
      "body": [
        {
          "items": [
            "Dalam production, rahsia penandatanganan diwajibkan. Tanpanya, laluan permintaan menjawab 503 dan bukannya mengeluarkan grant yang tidak akan dapat disahkan. Dalam pembangunan, rahsia rawak bagi setiap proses dijana, jadi kerja tempatan tidak memerlukan persediaan dan rahsia itu mati bersama proses.",
            "Nombor telefon dibaca daripada pemboleh ubah persekitaran dan tiada nilai sandaran dalam kod sumber: repositori ini awam, jadi nilai lalai yang ditulis dalam kod ialah nombor yang diterbitkan. Jika pemboleh ubah itu tiada, halaman meninggalkan baris telefon. E-mel dan bandar jatuh kembali kepada nilai yang sudah diterbitkan laman ini di tempat lain.",
            "Setiap respons daripada laluan yang dikawal membawa `Cache-Control: no-store, private` dan `X-Robots-Tag: noindex, nofollow`. Cache yang dikongsi tidak boleh menyimpan dokumen yang hanya dilepaskan kepada seorang pelawat, dan laluan dokumen tidak boleh berakhir dalam indeks.",
            "Keadaan terkunci pada halaman memaparkan geometri placeholder, bukan nilai yang dikaburkan. Tiada apa dalam markup untuk dinyahkaburkan, kerana nilai itu langsung belum dihantar ke pelayar.",
          ],
        },
      ],
    },
    {
      "heading": "Antara muka, pada mulanya dengan mock di belakangnya",
      "body": [
        "Merekodkan siapa yang meminta ialah tujuan ciri ini, jadi laluan permintaan memanggil `CVAccessService` dengan satu kaedah, `requestCVAccess`. Pelaksanaan pertama ialah mock dalam memori yang merekodkan rekod ke konsol pelayan dan menyimpannya sepanjang hayat proses. Pada platform serverless, itu tidak kekal: instance datang dan pergi, begitu juga rekod. Ia wujud supaya aliran itu nyata dari hujung ke hujung dan antara muka diuji, bukan supaya log itu boleh diharapkan.",
        "Pada Disember 2026, mock itu digantikan dengan pelaksanaan PostgreSQL di sebalik antara muka yang sama, dan tiada pemanggil yang berubah. PDF dipindahkan pada masa yang sama: dahulu ia fail dalam repositori, yang dalam repositori awam ialah fail yang diterbitkan walau apa pun nama direktorinya, dan kini ia baris dalam jadual peribadi yang hanya dibaca oleh laluan dokumen. Jenis rekod sengaja tidak menyertakan alamat IP, user agent dan sebarang fingerprint. Tiada apa yang dikumpul melainkan yang diperlukan oleh log akses.",
      ],
    },
    {
      "heading": "Apa yang bukan dicapai oleh ini",
      "body": [
        "Ia bukan pengesahan identiti, dan ia bukan kerahsiaan untuk alamat e-mel. Ia cara untuk mengekalkan nombor telefon dan alamat rumah di luar halaman awam dan di luar repositori awam sambil masih menyerahkan CV lengkap kepada sesiapa yang meminta dan meninggalkan nama. Itu jaminan yang sederhana, dan ia jaminan yang jujur, yang saya kini fikir ialah jenis yang betul untuk laman peribadi.",
        "Halaman CV penuh ada di [/cv](/cv). Modul grant kurang daripada seratus baris TypeScript tanpa dependency selain `crypto` Node.",
      ],
    },
  ],
  "related": [
    {
      "label": "Halaman CV",
    },
  ],
};
