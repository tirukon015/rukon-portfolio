// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ujian yang Memanggil Setiap Laluan API Next.js Tanpa Sesi",
  "description": "Lima bacaan API dalam RPOMS lulus typecheck dan lint tetapi terbuka kepada sesiapa sahaja. Ia ditemui dengan menguji aplikasi yang di-build, dan kini satu ujian merangkumi setiap route.ts.",
  "tags": [
    "Next.js",
    "Kebenaran Akses",
    "Vitest",
    "Keselamatan API",
    "Route Handlers",
    "Pengujian",
  ],
  "seoTitle": "Uji Bahawa Setiap Laluan API Next.js Memerlukan Auth",
  "sections": [
    {
      "heading": "Halamannya berpagar; data di belakangnya tidak",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan baik pulih router, memaparkan kebanyakan halaman di pelayan dengan membaca pangkalan data secara langsung. Halaman-halaman itu menyemak peranan. Di sampingnya ada route handler API, dan pada September 2026 saya menjalankan aplikasi yang telah di-build dan memanggil setiap endpoint tanpa log masuk. Lima handler GET memberikan jawapan.",
        {
          "head": [
            "Endpoint",
            "Apa yang dipulangkan",
            "Kini memerlukan",
          ],
          "rows": [
            [
              "`GET /api/report`",
              "laporan harian terkini, termasuk output setiap individu yang dinamakan",
              "sebarang sesi yang log masuk",
            ],
            [
              "`GET /api/routers/box/building`",
              "sejarah pemindahan kotak: siapa memindahkan kotak mana, dan bila",
              "admin",
            ],
            [
              "`GET /api/employees`",
              "senarai kakitangan",
              "admin",
            ],
            [
              "`GET /api/inventory`",
              "pergerakan stok",
              "admin",
            ],
            [
              "`GET /api/settings`",
              "konfigurasi perniagaan",
              "sebarang sesi yang log masuk",
            ],
          ],
        },
        "Komen dalam papan pemuka itu sendiri menyatakan tiada data production diambil atau dipaparkan sehingga pelawat log masuk, dan ia memaparkan pagar kerahsiaan kepada sesiapa yang tiada peranan. Pagar itu ada pada halaman, bukan pada data. Salah satu daripada lima itu ialah kod saya sendiri, daripada dua commit sebelumnya: komen dokumentasinya menyatakan \"Readable by any admin\" dan kodnya tidak menyemak apa-apa.",
        "Ini untuk sesiapa yang mempunyai route handler Next.js yang tidak lagi dipanggil oleh apa-apa dalam aplikasi, kerana halaman membaca pangkalan data secara langsung. Itulah tepatnya endpoint yang tiada siapa periksa.",
      ],
    },
    {
      "heading": "Mengapa semakan statik tidak pernah melihat ini",
      "body": [
        "Kesemua lima dikompil, lulus typecheck dan lint dengan sempurna. `if (!isAdmin())` yang tertinggal bukanlah ralat jenis. Grep pertama saya ke atas handler juga menanda satu laluan yang sebenarnya dilindungi, melalui helper yang tidak dipadankan oleh corak saya; permintaan langsung terhadap id yang tidak wujud memulangkan 401, jadi ia disemak dan bukan sekadar didakwa. Grep ialah petunjuk, bukan keputusan. Memanggil handler itulah keputusannya.",
        "Kunci tulis production juga tidak membantu. Ia hanya menyekat penulisan, mengikut reka bentuk, dan tidak pernah menyekat bacaan. Itulah perbezaan antara kunci yang menentukan apa yang boleh berubah dan kawalan akses yang menentukan siapa yang boleh melihat.",
      ],
    },
    {
      "heading": "Satu ujian untuk setiap laluan, sekarang dan akan datang",
      "body": [
        "Pembaikan untuk lima laluan itu hanya satu baris setiap satu. Pembaikan untuk keseluruhan kelas masalah ialah ujian yang mengimport setiap `route.ts` di bawah `src/app/api`, memanggil setiap method yang dieksport dengan permintaan kosong tanpa cookie, dan menjangkakan 401 atau 403, tidak pernah 200 dan tidak pernah 500:",
        {
          "caption": "Diringkaskan daripada ujian RPOMS. Segmen dinamik seperti [id] diisi dengan nilai pemegang tempat.",
        },
        "`import.meta.glob` yang menjadikannya tahan lama: laluan yang ditambah esok diliputi sebaik sahaja fail itu wujud, tanpa sesiapa perlu ingat untuk menambah ujian. Satu semakan kewarasan memastikan glob menemui lebih daripada tiga puluh laluan, jadi corak yang rosak tidak boleh lulus dengan menguji kosong. Setiap laluan mesti mengeksport sekurang-kurangnya satu handler, dan badan respons yang menyatakan `ok: true` akan gagal walaupun statusnya kelihatan betul.",
      ],
    },
    {
      "heading": "Pengecualian juga disahkan",
      "body": [
        "Tiga laluan sengaja dibuka, dan setiap satu mendapat ujiannya sendiri mengikut syaratnya sendiri dan bukannya dilangkau secara senyap:",
        {
          "items": [
            "Log masuk menolak kelayakan kosong dengan 401 dan tidak menetapkan sebarang cookie.",
            "Log keluar dibuka kerana ia hanya mengosongkan cookie pelayar; ujian menyemak bahawa cookie itu dikosongkan.",
            "Endpoint kesihatan dibuka dan memulangkan tepat enam kunci, semuanya rentetan atau boolean, dan tiada apa-apa yang sepadan dengan connection string, hos atau `@`.",
          ],
        },
        "Satu butiran praktikal: import pertama laluan yang memuatkan pustaka hamparan atau dokumen boleh mengambil masa berpuluh saat pada cache sejuk, sedangkan handler itu sendiri menjawab dalam milisaat. Setiap kes diberi timeout yang longgar untuk import pertama itu.",
      ],
    },
    {
      "heading": "Ia masih memerlukan manusia dengan pelayar",
      "body": [
        "Matriks itu membuktikan bahawa tiada laluan menjawab permintaan tanpa nama. Ia tidak membuktikan bahawa setiap laluan menggunakan peranan yang betul, atau bahawa sesuatu halaman tidak membocorkan data melalui rendering pelayannya sendiri. Semakan keluaran untuk kerja konfigurasi model menemui tepat perkara itu: halaman admin membaca dan menghantar laporan hari itu serta nama model kepada sesi yang log keluar, Ecommerce dan viewer. Halaman itu kini tidak membaca apa-apa untuk mereka, dan semakan keluaran merekodkan 32 daripada 32 penulisan tanpa kebenaran ditolak.",
        "Jadi rutinnya merangkumi kedua-duanya: ujian automatik yang meliputi setiap laluan secara binaan, dan pengujian aplikasi yang di-build, dalam keadaan log keluar dan sebagai setiap peranan, sebelum keluaran. Sesi itu sendiri diterangkan dalam [Daripada Cookie Tetap Setiap Peranan kepada Sesi Bertandatangan HMAC yang Tamat Tempoh](/blog/hmac-signed-session-cookies-without-a-library), dan sistemnya dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
