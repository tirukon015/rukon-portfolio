// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membina Perisian di Cyberjaya: Persekitaran Pembangunan di Sebalik Kerja Saya",
  "seoTitle": "Membina Perisian di Cyberjaya: Persekitaran Pembangunan",
  "description": "Asas sebenar sistem operasi production, laman web klien, pembantu penyelidikan AI dan pemeriksa vision, dari komputer riba di Cyberjaya: mesin, stack, hosting dan butiran tempatan yang membentuk kod.",
  "location": "Cyberjaya, Malaysia",
  "tags": [
    "Cyberjaya",
    "Malaysia",
    "Aliran Kerja Pembangun",
    "Next.js",
    "Vercel",
    "Supabase",
    "Ollama",
  ],
  "sections": [
    {
      "heading": "Dari mana tulisan ini ditulis",
      "body": [
        "Saya bekerja dari Cyberjaya, di Selangor, tidak jauh dari Kuala Lumpur. Saya sedang menamatkan B.Sc. dalam Teknologi Maklumat di University of Cyberjaya dan saya bekerja di sebuah syarikat teknologi Malaysia yang mantap, juga di Cyberjaya, di mana saya mengetuai bahagian sistem bagi program baik pulih penghala. Projek-projek di laman ini dibina di sini: [RPOMS](/work/rpoms), sistem operasi yang menjalankan program itu; halaman utama production untuk [National E-Waste Circularity Platform](/work/e-waste-circularity-platform), perkhidmatan e-sisa Malaysia dengan pusat serahan 24 jam di Cyberjaya; [ResearchForge](/work/researchforge), projek AI universiti; dan pemeriksa RPOMS AI.",
        "Orang kadangkala bertanya apa yang diperlukan secara praktikal, jadi inilah persekitarannya seperti yang sebenarnya, dengan nombor dibaca daripada mesin dan bukan daripada ingatan. Tiada apa-apa yang luar biasa di sini. Itu sebahagian daripada maksudnya.",
      ],
    },
    {
      "heading": "Mesinnya",
      "body": [
        {
          "head": [
            "Komponen",
            "Apa ia",
          ],
          "rows": [
            [
              "Komputer riba",
              "Windows 11 Pro",
            ],
            [
              "CPU",
              "Intel Core i5-1145G7 generasi ke-11, 4 teras, 8 thread",
            ],
            [
              "Memori",
              "32 GB",
            ],
            [
              "Grafik",
              "Intel Iris Xe, bersepadu; tiada GPU diskret",
            ],
            [
              "Storan",
              "512 GB NVMe",
            ],
            [
              "Runtime",
              "Node.js 24, npm 12 dan Git 2.55",
            ],
            [
              "Editor dan shell",
              "VS Code, Git Bash, dengan WSL tersedia",
            ],
          ],
          "caption": "Dibaca daripada mesin pada 24 September 2026.",
        },
        "Sebuah MacBook Apple M4 digunakan untuk Xcode, kerana salah satu projek sampingan ialah aplikasi iOS natif, dan di situlah larian pertama model vision tempatan dibuat. Segala-galanya dalam stack laman ini di-build dan berjalan pada komputer riba Windows itu sahaja.",
        "32 GB itu lebih penting daripada CPU. Pelayan dev Next.js, pelayar dengan laman itu dibuka, Postgres tempatan dan, untuk satu projek, model vision 7 GB yang dimuatkan dalam memori pada masa yang sama, ialah petang yang biasa.",
      ],
    },
    {
      "heading": "Stack, mengikut projek",
      "body": [
        {
          "items": [
            "Portfolio ini: Next.js 16 dengan App Router, React 19, TypeScript strict, Tailwind CSS v4. Lima kebergantungan runtime. Kandungan ialah data bertaip dalam repositori, tiada CMS.",
            "RPOMS: Next.js 15, TypeScript, Tailwind v4, PostgreSQL di Supabase dalam production, MySQL di cPanel sebagai deployment alternatif, dan stor fail JSON untuk komputer riba dan demo. Vitest untuk ujian.",
            "RPOMS AI: Next.js 16, PostgreSQL dengan PGlite sebagai pangkalan data tempatan untuk pembangunan, Ollama untuk model. Zod untuk setiap skema yang dilalui output model.",
            "Halaman utama platform e-sisa: HTML statik, CSS dan JavaScript vanilla yang di-bundle oleh Vite 7, dengan skrip pengesahan selepas build.",
            "ResearchForge: Python 3.12 dan FastAPI di belakang frontend Next.js 16, kedua-dua servis dalam satu projek Vercel di belakang satu origin; Supabase Auth dan Postgres dengan Row Level Security; pytest dan Vitest.",
            "Enjin cetakan RPOMS: Vite, React dan TypeScript tanpa rangka kerja yang memacu pencetak label Bluetooth dari Chrome, dengan 116 ujian yang dijalankan terhadap pencetak simulasi.",
          ],
        },
        "Corak merentas semuanya: TypeScript di hadapan, sama ada route handler Next.js atau FastAPI di belakangnya, Postgres di bawahnya, di-deploy ke Vercel, dengan satu pengecualian iaitu laman statik yang tidak memerlukan apa-apa lebih daripada hos statik.",
      ],
    },
    {
      "heading": "Bekerja tanpa pangkalan data, dengan sengaja",
      "body": [
        "Dua daripada sistem ini boleh berjalan tanpa sebarang pangkalan data dikonfigurasikan. RPOMS kembali menggunakan folder fail JSON; RPOMS AI menjalankan PGlite, Postgres terbenam, pada port tempatan. Kedua-dua keputusan datang dari tempat yang sama: komputer riba di dalam kereta api, demo di bilik mesyuarat dengan Wi-Fi yang lemah, petang pertama untuk orang baharu yang tidak sepatutnya memerlukan kelayakan akses untuk melihat sistem berfungsi. Memilih backend berdasarkan pemboleh ubah persekitaran yang wujud bermakna build yang sama berjalan di ketiga-tiga tempat, dan [artikel storan](/blog/one-storage-interface-three-backends) menerangkan kosnya.",
      ],
    },
    {
      "heading": "Menjalankan model vision pada grafik bersepadu",
      "body": [
        "Perkara paling berat yang dilakukan komputer riba ini ialah menghoskan model vision 7 bilion parameter untuk RPOMS AI, kerana peraturan projek ialah kos AI wajib mestilah sifar. Ollama mengabaikan GPU bersepadu secara lalai, yang meletakkan keseluruhan model pada CPU dengan 119 saat setiap foto. Satu pemboleh ubah persekitaran mengaktifkan Iris Xe melalui Vulkan, dan foto baharu turun kepada median 41 saat, dengan GPU sibuk 96 peratus masa dan proses memegang kira-kira 7 GB memori. Daripada 41 saat itu, kira-kira 28 digunakan untuk mengekod imej, sebab itulah saluran paip mengehadkan apa yang ditunjukkan kepada model pada 896 px di sisi panjang.",
        "Itu perlahan, dan ia diukur dengan jujur, bukan dipetik daripada larian terbaik. Ia juga mencukupi untuk membangun dan menilai, dan itulah fungsi mesin pembangunan. Hos kekal yang dirancang ialah pelayan khusus, dan dokumentasi menyatakan dengan jelas bahawa migrasi mengubah ketersediaan, bukan ketepatan. [Artikel RPOMS AI](/blog/a-vision-model-that-only-observes) mengandungi penilaiannya.",
      ],
    },
    {
      "heading": "Hosting, dan laluan deployment",
      "body": [
        "Vercel menghoskan portfolio, ResearchForge, RPOMS dan RPOMS AI. Deployment production dan preview mendapat rahsia yang berasingan, dan RPOMS langsung tidak membenarkan preview membuka pangkalan data production. Supabase menyediakan Postgres dan, untuk ResearchForge, pengesahan. cPanel dengan MySQL kekal sebagai deployment RPOMS yang disokong untuk situasi di mana sesebuah perniagaan sudah membayar untuk shared hosting dan mahukan sistem itu pada subdomainnya sendiri. Langkah deployment untuk kedua-duanya ialah fail teks biasa dalam repositori, ditulis supaya orang selain saya boleh mengikutinya.",
        "Satu perkara yang diajar oleh laluan Vercel, dua kali: menukar pemboleh ubah persekitaran tidak menjejaskan deployment yang sudah wujud. Sunting, kemudian deploy semula, atau nilai lama kekal aktif.",
      ],
    },
    {
      "heading": "Butiran tempatan yang akhirnya masuk ke dalam kod",
      "body": [
        "Membina untuk pengguna Malaysia dan operasi Malaysia meninggalkan kesan pada kod yang tidak akan disebut oleh mana-mana tutorial.",
        {
          "items": [
            "Masa. Pelayan menggunakan UTC dan gudang menggunakan UTC+8, jadi [hari perniagaan ditentukan dalam Asia/Kuala_Lumpur](/blog/the-business-day-is-not-the-server-day) dan bukan dibaca daripada jam pelayan.",
            "Tarikh. Pejabat menulisnya dengan hari dahulu, 24/07/2026, jadi [import CSV](/blog/staged-csv-import-for-operational-data) membacanya dengan cara itu dan menggunakan nilai yang tidak samar untuk menyemak konvensyen tersebut.",
            "Lebar jalur. Halaman utama platform e-sisa bermula dengan imej sebanyak 12 MB, yang merupakan kos sebenar pada data mudah alih. [Ia dikeluarkan pada 2.7 MB](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb), dihoskan sendiri, tanpa permintaan pihak ketiga.",
            "Bahasa. RPOMS menerbitkan papan pemukanya dalam bahasa Inggeris dan Arab dengan paparan kanan-ke-kiri, dan terjemahannya ditaip berdasarkan bahasa Inggeris supaya rentetan yang tiada menggagalkan build.",
            "Wang. Penjejak perbelanjaan iOS peribadi yang sedang saya bina menghuraikan format resit dan e-dompet Malaysia, RM 25.90 dan MYR 25.90 dan sebagainya, sepenuhnya pada peranti, kerana begitulah rupa resit tempatan.",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang tiada di sini",
      "body": [
        "Tiada persekitaran pembangunan awan, tiada sewaan GPU, tiada alatan monorepo, tiada infrastruktur selain apa yang disediakan oleh platform hosting. Saya tidak memerlukannya. Masalah yang menarik dalam setiap projek ini terletak pada domain, data dan kejujuran sistem, bukan pada rantaian alat, dan komputer riba pertengahan dengan memori yang mencukupi sudah memadai untuk mengerjakan semuanya dari Cyberjaya.",
        "Jika anda pelajar atau pembangun di awal kerjaya di Lembah Klang yang tertanya-tanya apa yang diperlukan untuk membina sesuatu yang sebenar: kurang daripada yang anda sangka, dan lebih banyak memori daripada yang anda sangka.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
