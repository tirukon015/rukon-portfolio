// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Dua Cara Saya Menggunakan Row Level Security Supabase: Tolak Semua di Belakang Pelayan, atau Polisi Setiap Pemilik",
  "description": "Merentasi lima projek, RLS melakukan satu daripada dua tugas: menutup Data API sementara pelayan dipercayai melakukan kerja, atau membiarkan Postgres menguatkuasakan pemilik setiap baris.",
  "tags": [
    "Supabase",
    "Row Level Security",
    "PostgreSQL",
    "Keselamatan",
    "Next.js",
    "FastAPI",
  ],
  "seoTitle": "RLS Supabase: Tolak Semua lwn Polisi Setiap Pengguna",
  "sections": [
    {
      "heading": "Mengapa RLS penting walaupun tiada pelayar berkomunikasi dengan pangkalan data anda",
      "body": [
        "Supabase menerbitkan skema `public` melalui Data API-nya. Jadual di situ tanpa Row Level Security boleh dibaca dan ditulis oleh sesiapa yang memegang kunci anon awam projek, dan kunci itu memang direka untuk menjadi awam. Jadi setiap jadual memerlukan RLS dihidupkan, sama ada aplikasi anda pernah menggunakan Data API atau tidak. Yang berbeza ialah tujuan RLS itu.",
        "Dalam projek yang saya bina di atas Supabase, ia melakukan satu daripada dua tugas. Sama ada ia menutup Data API sepenuhnya dan pelayan yang dipercayai melakukan semua bacaan dan penulisan, atau ia ialah mekanisme yang menentukan baris mana milik pengguna log masuk yang mana. Artikel ini membandingkan kedua-duanya menggunakan migrasi sebenar, untuk pembangun yang sedang memutuskan mana satu diperlukan oleh aplikasi mereka.",
      ],
    },
    {
      "heading": "Corak A: RLS dihidupkan, tiada polisi, pelayan melakukan segala-galanya",
      "body": [
        "rukon-link, halaman pautan saya dengan permintaan hubungan dan papan pemuka admin, ialah contoh yang paling jelas. Migrasinya menyatakan model itu di bahagian atas: RLS dihidupkan pada setiap jadual tanpa polisi, dan semua keistimewaan ditarik balik daripada `anon` dan `authenticated`. Pelayar langsung tidak boleh membaca atau menulis jadual ini. Pelayan Next.js mengesahkan setiap permintaan, kemudian menggunakan kunci service-role.",
        {
          "caption": "Daripada migrasi rukon-link, diringkaskan.",
        },
        "Menarik balik keistimewaan selain menghidupkan RLS ialah lapisan perlindungan berganda: walaupun polisi ditambah secara tersilap kemudian, ia tidak akan menemui keistimewaan jadual untuk bertindak. Fungsi pangkalan data menerima layanan yang sama, hanya boleh dipanggil oleh `service_role`. Di pihak aplikasi, klien service-role berada dalam modul yang mengimport `server-only`, jadi build akan gagal jika komponen klien pernah mengimportnya.",
        "RPOMS AI melakukan perkara yang sama dengan cara berbeza. Aplikasi menyambung terus ke Postgres sebagai pemilik jadual melalui connection string, yang tidak dihadkan oleh RLS. Ia tidak pernah menggunakan Data API. Jadi satu migrasi melalui setiap jadual dalam `public` dan menghidupkan RLS tanpa polisi, menutup laluan API tanpa menjejaskan aplikasi. Komennya menyatakan tepat perkara itu: jadual tanpa RLS boleh dibaca dan ditulis oleh sesiapa yang mempunyai kunci anon, dan aplikasi ini tidak pernah menggunakan API tersebut.",
        "Corak A sesuai apabila tiada data setiap pengguna di tangan pelayar: halaman awam dengan kawasan admin, alat dalaman yang pelayannya mengesahkan pengguna sendiri, atau apa sahaja di mana pelayan ialah satu-satunya klien. Kelemahannya ialah pengasingan antara pengguna, jika anda mempunyai pengguna, terletak sepenuhnya dalam kod aplikasi.",
      ],
    },
    {
      "heading": "Corak B: polisi setiap pemilik, dengan token pengguna itu sendiri",
      "body": [
        "ResearchForge, pembantu kertas penyelidikan AI dengan pustaka peribadi, memerlukan yang sebaliknya. Setiap kertas, analisis dan ulasan adalah milik tepat satu akaun, dan \"ingat untuk menapis mengikut pemilik\" bukanlah jaminan. Jadi peraturan itu dipindahkan ke dalam pangkalan data:",
        {
          "caption": "Daripada migrasi ResearchForge. Bentuk polisi yang sama meliputi analisis dan ulasan literatur.",
        },
        "`USING` menentukan baris mana yang boleh dilihat oleh query; `WITH CHECK` menghalang sesiapa menulis baris yang bukan miliknya. Bahagian yang menjadikannya berfungsi ialah kelayakan yang digunakan oleh backend. Backend FastAPI memanggil PostgREST dengan dua header: `apikey` membawa kunci awam, yang hanya menghalakan permintaan ke projek, dan `Authorization` membawa token akses pengguna itu sendiri. Postgres kemudian menilai `auth.uid()` sebagai orang itu, dan penapis yang terlupa memulangkan tiada apa-apa dan bukannya segala-galanya. Kelas repositori memerlukan token sebagai argumen constructor tanpa nilai lalai, kerana token pilihan akan menjadikan \"tiada token\" satu state yang sah secara senyap.",
        "Aplikasi natif menggunakan corak yang sama. Sync iOS DriveKeep menulis ke jadual yang polisinya mengehadkan setiap baris kepada pemiliknya; ia wujud tetapi dimatikan secara lalai. Sandaran cloud pilihan SpenDrop menggunakan Supabase Auth, Storage dan Postgres dengan polisi RLS. Saya mahu tepat tentang SpenDrop: polisinya telah diuji terhadap pelayan simulasi, belum lagi dijalankan pada projek Supabase langsung.",
      ],
    },
    {
      "heading": "ResearchForge menggunakan kedua-duanya, secara berturutan",
      "body": [
        "ResearchForge memberi pengajaran kerana ia bermula sebagai Corak A. Migrasi pertamanya menghidupkan RLS tanpa polisi dan membiarkan backend menggunakan kunci service-role, yang memintas RLS, jadi API berfungsi sementara pangkalan data kekal tertutup kepada pelayar. Polisi setiap pengguna ditulis awal, sedia untuk pengesahan, dengan komen yang menerangkan mengapa ia tidak berbahaya pada peringkat itu: `auth.uid()` ialah null untuk kunci service-role, dan `user_id = NULL` tidak pernah benar.",
        "Peralihan itulah tempat ia menjadi salah. Polisinya betul, tetapi selagi backend masih memegang kunci yang memintas RLS, ia tidak menguatkuasakan apa-apa, dan setiap ujian automatik lulus kerana ujian memodelkan RLS dengan stub. Kecacatan itu dan cara ia ditemui diterangkan dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berkesan](/blog/every-policy-was-correct-and-every-policy-was-inert). Pengajaran untuk perbandingan ini: berpindah daripada Corak A ke Corak B tidak selesai apabila polisi wujud. Ia selesai apabila pelayan berhenti memegang kunci yang memintasnya untuk permintaan pengguna.",
      ],
    },
    {
      "heading": "Memilih antara keduanya",
      "body": [
        {
          "head": [
            "",
            "A: tolak semua + pelayan dipercayai",
            "B: polisi setiap pemilik",
          ],
          "rows": [
            [
              "Siapa berkomunikasi dengan Postgres",
              "Hanya pelayan, sebagai service_role atau pemilik jadual",
              "Pelayan (atau aplikasi) sebagai pengguna yang log masuk",
            ],
            [
              "Di mana pengasingan pengguna terletak",
              "Kod aplikasi",
              "Pangkalan data",
            ],
            [
              "Polisi",
              "Tiada; keistimewaan ditarik balik",
              "USING dan WITH CHECK pada lajur pemilik",
            ],
            [
              "Penapis yang terlupa",
              "Memulangkan baris pengguna lain, jika ada pengguna",
              "Tidak memulangkan apa-apa",
            ],
            [
              "Sesuai untuk",
              "Halaman awam dengan kawasan admin, aplikasi dalaman yang menyambung sebagai pemilik",
              "Data peribadi setiap pengguna: pustaka, log, sandaran",
            ],
            [
              "Digunakan dalam",
              "rukon-link, RPOMS AI",
              "ResearchForge, sync iOS DriveKeep, sandaran SpenDrop",
            ],
          ],
        },
        "Dua nota praktikal daripada menjalankannya. Pertama, corak mana pun yang anda pilih, hidupkan RLS pada setiap jadual dalam `public`; gelung ke atas `pg_tables` dalam migrasi, seperti yang dilakukan RPOMS AI, menjadikannya sukar untuk dilupakan. Kedua, jika dua aplikasi berkongsi satu projek Supabase, seperti rukon-link berkongsi projek DriveKeep, letakkan awalan pada setiap jadual dan fungsi (`link_` di situ) supaya sempadan antara keduanya kelihatan dalam setiap query dan setiap senarai polisi.",
        "Halaman projek untuk [rukon-link](/work/rukon-link), [ResearchForge](/work/researchforge) dan [RPOMS AI](/work/rpoms-ai) menerangkan sistem yang memiliki migrasi ini.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes LinkNest",
    },
  ],
};
