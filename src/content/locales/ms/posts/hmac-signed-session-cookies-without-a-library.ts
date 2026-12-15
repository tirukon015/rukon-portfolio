// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Daripada Cookie Tetap Setiap Peranan kepada Sesi Bertandatangan HMAC yang Tamat Tempoh",
  "description": "Cookie sesi RPOMS ialah bait yang sama untuk setiap admin, selama-lamanya. Menggantikannya dengan payload bertandatangan berisi masa dikeluarkan dan id sesi, serta throttle log masuk tanpa Redis.",
  "tags": [
    "Pengesahan",
    "Sesi",
    "HMAC",
    "Node.js crypto",
    "Had Kadar",
    "Next.js",
  ],
  "seoTitle": "Cookie Sesi Bertandatangan HMAC Tanpa Pustaka",
  "sections": [
    {
      "heading": "Cookie yang sama untuk setiap sesi",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk line baik pulih router, mempunyai empat peranan: viewer, Ecommerce, admin dan super admin. Setiap peranan log masuk dengan kelayakannya sendiri, dan peranan yang kata laluannya tidak dikonfigurasi dimatikan sepenuhnya dan tidak jatuh kembali kepada nilai lalai. Sehingga September 2026, cookie sesi kelihatan seperti ini: `<role>.<hmac(\"rpoms-<role>-v1\")>`.",
        "HMAC itu meliputi satu pemalar. Setiap sesi admin yang pernah wujud membawa bait yang sama, yang membawa tiga akibat. Cookie yang dibaca sekali dari belakang bahu seseorang ialah kelayakan admin selagi rahsia itu tidak berubah. `Max-Age` ialah satu-satunya masa tamat, dan pelayarlah yang mematuhinya, jadi nilai yang disalin keluar dari bekas cookie tidak pernah tamat tempoh. Dan tiada satu sesi pun boleh ditamatkan. Audit kod menilainya sebagai penemuan keselamatan, SEC-01. Artikel ini untuk sesiapa yang menandatangani cookie sesi sendiri dalam Node, dengan atau tanpa pustaka.",
      ],
    },
    {
      "heading": "Tandatangani apa yang menjadikan sesi itu sesi",
      "body": [
        "Cookie baharu membawa versi, peranan, masa ia dikeluarkan, dan id rawak, dan HMAC meliputi keempat-empatnya:",
        {
          "caption": "Diringkaskan daripada modul auth RPOMS.",
        },
        "Masa dikeluarkan ialah ukuran yang digunakan pelayan untuk mengukur usia, di tempat yang tidak dapat dicapai klien. Id sesi menjadikan setiap cookie berbeza, iaitu apa yang akan digunakan sebagai kunci senarai pembatalan dan apa yang boleh digunakan log audit untuk mengaitkan tindakan. Cookie itu sendiri ialah httpOnly, sameSite, dan secure dalam production, dan `SESSION_SECRET` yang tiada menghentikan aplikasi dalam production dan bukannya menandatangani dengan sesuatu yang boleh diteka.",
      ],
    },
    {
      "heading": "Sahkan tandatangan dahulu, kemudian usia",
      "body": [
        {},
        "Urutan penting. Cookie dengan tandatangan buruk ditolak sebagai palsu sebelum usianya dirujuk, jadi tiada apa yang bocor tentang medan mana yang salah. Perbandingan menggunakan `crypto.timingSafeEqual` di sebalik semakan panjang, kerana ia membaling ralat pada buffer yang berbeza panjang. Sesi viewer luput selepas dua puluh empat jam dan sesi kakitangan selepas tujuh hari, dikuatkuasakan di pelayan. Toleransi perbezaan jam selama seminit menghalang sesi yang baru dikeluarkan sebentar tadi daripada dibaca sebagai dikeluarkan pada masa hadapan.",
      ],
    },
    {
      "heading": "Kosnya: semua orang perlu log masuk sekali",
      "body": [
        "Cookie dalam format dua bahagian lama gagal semakan bentuk, jadi deploy yang menghantar format baharu mengeluarkan setiap sesi sekali. Itu disengajakan dan ditulis dalam senarai semak deployment, kerana cookie lama bukan sekadar lapuk; ia kelayakan yang tiada siapa boleh batalkan. Menaikkan string versi melakukan perkara yang sama pada masa hadapan.",
        "Membatalkan setiap sesi sekali gus ialah memutar `SESSION_SECRET` dan deploy semula. Perkara yang sama terpakai pada kelayakan secara umum: semakan awal modul auth pernah membawa kata laluan sandaran dalam kod sumber sebelum mekanisme itu dibuang. Ia sudah tiada dalam kod semasa tetapi masih boleh dibaca dalam sejarah repositori, jadi pembaikan yang didokumenkan ialah menganggapnya sebagai awam dan memutarnya, bukan menulis semula sejarah repositori yang sudah di-clone dan di-deploy.",
      ],
    },
    {
      "heading": "Throttle log masuk tanpa Redis",
      "body": [
        "Audit yang sama mendapati tiada had pada cubaan log masuk (SEC-03). Pembaikannya ialah sepuluh cubaan bagi setiap alamat setiap lima minit, dalam memori, ditetapkan semula apabila log masuk berjaya:",
        {
          "items": [
            "Setiap kunci memegang senarai masa cubaan; masa yang lebih lama daripada tetingkap dipangkas pada semakan seterusnya.",
            "Apabila had dicapai, cubaan yang ditolak tidak direkodkan. Penyerang yang terus mencuba tidak boleh terus memanjangkan sekatan pengguna sebenar.",
            "Map itu terhad (10,000 kunci secara lalai) dan mengusir kunci paling lama dahulu, jadi `X-Forwarded-For` palsu pada setiap permintaan tidak boleh membesarkannya sehingga instance kehabisan memori.",
            "Kuncinya ialah entri `X-Forwarded-For` paling kiri, yang ditetapkan oleh platform di Vercel. Tanpa header sedemikian, ia jatuh kembali kepada satu kunci dikongsi, jadi deployment tanpa proksi meng-throttle semua orang bersama dan bukannya tiada siapa.",
          ],
        },
        {
          "label": "Dinyatakan dengan jujur dalam kod",
          "text": "Tetingkap itu berada dalam memori satu instance yang aktif. Di Vercel, itu satu counter bagi setiap instance, bukan setiap deployment, jadi penyerang yang tersebar merentasi banyak cold start melihat had yang lebih tinggi. Ia menghapuskan kes murah, satu klien menghentam satu endpoint, tanpa menambah datastore pada laluan permintaan. Counter dikongsi boleh menggantikannya kemudian di sebalik antara muka yang sama.",
        },
      ],
    },
    {
      "heading": "Apa yang dimungkinkannya, dan cara ia diuji",
      "body": [
        "Id sesi ternyata penting melangkaui keselamatan. Dua peranan berkongsi satu kata laluan setiap satu, jadi peranan sahaja tidak dapat membezakan dua admin, tetapi id setiap sesi boleh. Itulah yang kemudiannya membolehkan log audit merekodkan siapa melakukan apa daripada cookie bertandatangan dan bukan daripada apa-apa yang didakwa oleh badan permintaan.",
        "Ujian menegaskan bahawa dua sesi untuk peranan yang sama ialah string yang berbeza, bahawa tandatangan meliputi setiap medan, bahawa format lama ditolak, dan bahawa masa tamat dikuatkuasakan di sisi pelayan mengikut peranan. Ujian pengehad menyemak bahawa cubaan yang ditolak tidak memanjangkan sekatan dan bahawa map kunci kekal terhad.",
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Kunci tulis yang berada di hadapan laluan ini diterangkan dalam [Kunci Tulis Production yang Gagal dengan Selamat](/blog/production-write-lock-read-only-mode-nextjs-middleware).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
