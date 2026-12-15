// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguji Portfolio Seperti Aplikasi Production",
  "description": "Laman ini menjalankan dua semakan pada build production bagi setiap push: crawl HTTP (laluan, pautan, metadata, data berstruktur, suapan, istilah peribadi) dan pelayar sebenar (klik, menu mudah alih, sepuluh lebar skrin, kebolehcapaian). Apa yang ditemui pada larian pertama.",
  "tags": [
    "Pengujian",
    "Next.js",
    "Playwright",
    "Kebolehcapaian",
    "CI",
  ],
  "sections": [
    {
      "heading": "Mengapa perlu menguji portfolio?",
      "body": [
        "Portfolio dibaca oleh orang yang memutuskan sama ada mahu mengambil anda bekerja atau bekerjasama dengan anda. Kad projek yang tidak berbuat apa-apa apabila diklik, halaman yang boleh ditatal ke sisi pada telefon, atau nama peribadi dalam skrip lebih merugikan di situ berbanding hampir di mana-mana tempat lain. Typecheck, lint dan build yang berjaya menunjukkan kod itu dapat dikompil; ia tidak menunjukkan apa-apa tentang apa yang diperoleh pelawat.",
      ],
    },
    {
      "heading": "Apa yang diliputi oleh semakan HTTP?",
      "body": [
        "`npm run check:site` bermula daripada sitemap build production yang sedang berjalan dan gagal pada apa sahaja yang akan ditemui oleh pelawat atau crawler:",
        {
          "items": [
            "setiap URL sitemap menjawab 200, tanpa pendua dan tanpa laluan peribadi",
            "setiap pautan dalaman dan imej pada setiap halaman dapat dicapai, dengan gelung dan rantaian redirect dilaporkan",
            "setiap halaman mempunyai tajuk yang unik, penerangan, URL kanonik yang sepadan dengan dirinya, tag Open Graph dan Twitter, dan tepat satu h1",
            "setiap blok JSON-LD boleh dihuraikan, suapan RSS dibentuk dengan betul dan setiap item memaut ke halaman dalam sitemap",
            "robots.txt menamakan sitemap dan mengecualikan laluan peribadi; URL yang tidak dikenali menjawab 404",
            "tiada istilah terlindung muncul dalam mana-mana halaman, suapan, sitemap, sasaran redirect atau chunk JavaScript pelayar",
          ],
        },
        "Istilah terlindung itu dibaca semasa larian daripada daftar kerahsiaan laman itu sendiri, jadi semakan ini tidak menambah salinan baharu istilah tersebut ke repositori awam.",
      ],
    },
    {
      "heading": "Apa yang diliputi oleh semakan pelayar?",
      "body": [
        "`npm run check:browser` memandu Chrome atau Edge yang dipasang melalui `playwright-core`, jadi CI tidak memuat turun sebarang pelayar. Ia memuatkan halaman pada saiz desktop dan telefon serta merekod ralat konsol, exception yang tidak ditangkap, amaran hydration, permintaan yang gagal, imej rosak dan limpahan mendatar. Ia menjalankan matriks viewport sepuluh lebar dari 320 hingga 1920 piksel, mengklik setiap pautan projek pada halaman utama dan halaman kerja serta mengesahkan halaman yang dituju, menguji menu mudah alih (navigasi, Escape, ketikan di luar, butang kembali dan ke hadapan pelayar), penapis kerja dan muat semula, menjalankan axe-core untuk WCAG 2 A dan AA, serta mengukur anjakan susun atur dan saiz JavaScript.",
      ],
    },
    {
      "heading": "Apa yang ditemui pada larian pertama?",
      "body": [
        {
          "head": [
            "Penemuan",
            "Punca",
            "Pembaikan",
          ],
          "rows": [
            [
              "/work mengambil 2.3 hingga 3.2 saat bagi setiap permintaan",
              "Kiraan artikel menjalankan semula unjuran teks ke atas setiap artikel bagi setiap projek",
              "Satu laluan sehari, di-cache ([butiran](/blog/a-listing-page-from-2-5-seconds-to-20-ms-without-a-cache-layer))",
            ],
            [
              "Bahagian yang tinggi boleh kekal tidak kelihatan",
              "Kesan pendedahan semasa menatal menunggu 15 % elemen kelihatan, yang tidak pernah dicapai oleh bahagian yang lebih tinggi daripada kira-kira enam skrin",
              "Dedahkan pada piksel pertama yang kelihatan; kandungan juga dipaparkan tanpa JavaScript",
            ],
            [
              "Menu mudah alih kekal terbuka selepas butang kembali pelayar",
              "Ia hanya ditutup daripada pengendali klik pautan",
              "Tutup pada sebarang perubahan laluan, pada ketikan di luar, dan kembalikan fokus apabila Escape ditekan",
            ],
            [
              "Kontras rendah pada teks kecil",
              "Dua token warna berada sedikit di bawah 4.5:1, lebih teruk pada panel berwarna",
              "Token dilaraskan kepada sekurang-kurangnya 4.5:1 dalam kedua-dua tema",
            ],
            [
              "Satu URL sitemap di-redirect",
              "Redirect alias menghala ke arah yang salah",
              "Redirect kini hanya menuju ke URL awam",
            ],
            [
              "Kod sebaris yang panjang melimpah pada telefon",
              "Token yang tidak boleh dipecahkan dalam prosa",
              "Benarkan kod sebaris dibalut di mana-mana titik",
            ],
          ],
          "caption": "Penemuan daripada larian pertama, setiap satu dibaiki pada puncanya.",
        },
      ],
    },
    {
      "heading": "Apa yang salah pada semakan itu sendiri?",
      "body": [
        "Beberapa kegagalan pertama berpunca daripada ujian, bukan laman, dan setiap satu dibaiki dalam ujian dan bukannya dengan melonggarkannya. Selector yang dipisahkan koma dengan penapis atribut yang ditambah hanya menapis bahagian terakhirnya, jadi setiap klik memilih projek pertama. Padanan tidak sensitif huruf untuk satu akronim pendek tercetus di dalam perkataan \"afterthought\". Kontras diukur semasa kesan fade-in masih berjalan, jadi axe kini berjalan dengan gerakan dikurangkan. Pelayar yang memulihkan halaman daripada back-forward cache menyelesaikan tindakan kembali sebelum URL dikemas kini, jadi ujian kini menunggu URL.",
      ],
    },
    {
      "heading": "Di mana semakan ini dijalankan?",
      "body": [
        "Dalam CI pada setiap push dan pull request, selepas typecheck, lint, suite kerahsiaan dan build, terhadap laman yang telah di-build dan dimulakan pada runner. Selepas merge, ia dijalankan semula terhadap domain langsung. Laman ini disenaraikan pada [halaman kerja](/work) bersama sistem-sistem yang diterangkannya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Semua projek",
    },
  ],
};
