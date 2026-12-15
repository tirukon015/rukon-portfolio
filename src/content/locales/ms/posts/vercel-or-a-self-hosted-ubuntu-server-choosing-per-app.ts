// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vercel atau Pelayan Ubuntu Sendiri? Cara Saya Memilih Hosting Aplikasi demi Aplikasi",
  "description": "Lapan aplikasi di-deploy, tiga bentuk hosting: Vercel untuk halaman dan API serverless, pelayan Ubuntu sendiri untuk API berkeadaan, dan hibrid untuk model yang tidak boleh dijalankan Vercel.",
  "tags": [
    "Vercel",
    "Hos Sendiri",
    "Ubuntu",
    "nginx",
    "systemd",
    "Deployment",
  ],
  "seoTitle": "Vercel lwn Ubuntu Hos Sendiri: Memilih Mengikut Aplikasi",
  "sections": [
    {
      "heading": "Soalannya mengikut aplikasi, bukan mengikut pembangun",
      "body": [
        "\"Patutkah saya menggunakan Vercel atau pelayan sendiri?\" biasanya ditanya seolah-olah ada satu jawapan. Merentasi sistem yang telah saya deploy, ia mempunyai tiga. Kebanyakannya berjalan di Vercel. Satu berjalan pada pelayan Ubuntu yang dihoskan sendiri dengan nginx, systemd dan PostgreSQL. Satu lagi hibrid: aplikasi web di Vercel, bahagian yang berat pada mesin yang saya kawal, dicapai melalui terowong.",
        "Ini untuk pembangun yang menimbang pilihan yang sama untuk aplikasi tertentu. Tiada satu dokumen pun yang merekodkan peraturan yang saya ikuti; apa yang berikut ialah corak yang muncul apabila deployment itu diletakkan bersebelahan, dengan sifat yang sebenarnya diharapkan oleh setiap satu.",
      ],
    },
    {
      "heading": "Apa berjalan di mana",
      "body": [
        {
          "head": [
            "Aplikasi",
            "Hosting",
            "Apa yang diharapkannya",
          ],
          "rows": [
            [
              "Halaman utama platform e-waste (statik)",
              "Vercel, preset Vite",
              "Fail statik, caching immutable jangka panjang untuk aset dan fon yang di-hash, header keselamatan daripada vercel.json",
            ],
            [
              "Portfolio ini",
              "Vercel",
              "Halaman statik serta beberapa route handler (borang hubungan, akses CV); revalidation setiap jam untuk artikel berjadual",
            ],
            [
              "ResearchForge",
              "Vercel, dua servis dalam satu projek",
              "Frontend Next.js dan backend FastAPI di belakang satu origin melalui rewrite; Supabase untuk auth dan Postgres",
            ],
            [
              "rukon-link",
              "Vercel",
              "Next.js dengan Supabase Postgres terurus; header edge Vercel untuk analitik negara/bandar",
            ],
            [
              "DriveKeep web",
              "Vercel",
              "Aplikasi web Next.js tanpa log masuk",
            ],
            [
              "RPOMS",
              "Vercel + Supabase",
              "Next.js serverless dengan Postgres terurus",
            ],
            [
              "RPOMS AI",
              "Vercel + mesin yang saya kawal",
              "Aplikasi web di Vercel; model penglihatan pada Ollama di belakang gateway dilindungi token dan terowong HTTPS",
            ],
            [
              "RPOMS Print Engine",
              "Ubuntu hos sendiri",
              "nginx, API Node di bawah systemd, PostgreSQL pada localhost, skrip deploy/sandaran/pemulihan",
            ],
          ],
          "caption": "Diambil daripada README atau dokumen deployment setiap repositori. RPOMS AI tiada model aktif dalam production.",
        },
      ],
    },
    {
      "heading": "Di mana Vercel jelas sesuai",
      "body": [
        "Semua dalam baris Vercel berkongsi bentuk yang sama: kerja permintaan/respons, state dalam pangkalan data terurus atau tiada langsung, dan tiada proses yang perlu kekal hidup antara permintaan. Untuk semua itu, Vercel menghapuskan seluruh kategori kerja: TLS, deploy daripada git, preview deployment bagi setiap branch, dan CDN di hadapan output statik.",
        "Halaman platform e-waste ialah kes yang paling ekstrem. Ia build statik, jadi hosting hanyalah penyajian fail dengan header cache yang baik: `vercel.json` memberikan `/assets/*` dan `/fonts/*` caching immutable jangka panjang, kerana Vite meng-hash nama fail tersebut, dan menambah header keselamatan asas. ResearchForge lebih menarik: backend Python dan frontend Next.js di-deploy sebagai dua servis dalam satu projek Vercel, dengan rewrite menghantar `/api/*` dan `/health` ke FastAPI dan selebihnya ke Next.js. Susunan itu diterangkan dengan terperinci dalam [FastAPI dan Next.js sebagai Dua Servis pada Satu Origin Vercel](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin).",
        "Preview deployment ialah kekuatan yang ada sisi tajamnya. Setiap branch mendapat deployment langsung, dan setiap satunya menjalankan kod anda terhadap mana-mana pangkalan data yang dinamakan oleh pemboleh ubah persekitarannya. Jika preview dan production berkongsi pangkalan data, preview boleh mengubah production. Pada RPOMS, itu membawa kepada pengawal persekitaran yang menolak gandingan tersebut, seperti yang diterangkan dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends).",
      ],
    },
    {
      "heading": "Mengapa satu aplikasi berada pada pelayan Ubuntunya sendiri",
      "body": [
        "RPOMS Print Engine ialah aplikasi pelayar yang mencetak label melalui Web Bluetooth. Pencetakan itu sendiri tidak pernah menyentuh pelayan. Backend pilihan adalah untuk sekumpulan stesen: log masuk Google, penyediaan peranti, kebenaran akses dan penyegerakan, dengan stor PostgreSQL. Ia aktif sejak 29 September 2026 di print.rukon.dev pada pelayan Ubuntu yang dihoskan sendiri.",
        "Deployment itu kecil dan eksplisit. nginx menyajikan PWA yang telah di-build daripada direktori keluaran dan mem-proxy `/api/` ke proses Node yang terikat pada `127.0.0.1:8787`. PostgreSQL mendengar pada localhost sahaja, jadi pangkalan data tidak pernah boleh dicapai dari luar mesin. API berjalan sebagai pengguna khusus di bawah unit systemd yang diperkukuh (`NoNewPrivileges`, `ProtectSystem=strict`, `PrivateTmp`, penapis system call, tiada capability) dan dimulakan semula apabila gagal. Pelayan enggan bermula dalam production dengan origin `http://`, rahsia sesi yang pendek, tiada URL pangkalan data, cookie yang tidak selamat atau bind yang bukan loopback.",
        {
          "steps": [
            "Pelayar meminta https://print.rukon.dev/",
            "nginx menyajikan PWA statik daripada keluaran semasa",
            "Permintaan ke /api/ di-proxy ke Node pada 127.0.0.1:8787",
            "Node membaca dan menulis PostgreSQL pada 127.0.0.1:5432",
          ],
          "caption": "Satu hos, satu origin. Pangkalan data tidak pernah didedahkan.",
        },
        "Deploy menarik kod, menjalankan migrasi, build dan memulakan semula API, kemudian menukar laman statik dengan menukar secara atomik symlink `current` ke direktori keluaran baharu, sambil menyimpan lima keluaran terkini. Sandaran setiap malam mengambil `pg_dump` format tersuai serta konfigurasi yang diperlukan untuk membina semula hos, dengan tempoh simpanan 30 hari. Skrip pemulihan wujud, dengan mod pengesahan yang memulihkan ke pangkalan data sementara dan mengira baris, tetapi pemulihan belum lagi dilaksanakan pada deployment ini, dan saya tidak akan menganggap sandaran itu terbukti sehingga ia dilaksanakan.",
        "Apa yang diperoleh ialah kawalan: proses yang berjalan lama, pangkalan data di sebelahnya, header dan had kadar dalam nginx, dan tiada caj bagi setiap panggilan. Kosnya ialah semua perkara di atas menjadi tanggungjawab saya untuk diselenggara: kemas kini OS, sijil, ruang cakera, dan sandaran itu sendiri.",
      ],
    },
    {
      "heading": "Satu origin dalam kedua-dua cara",
      "body": [
        "Deployment Ubuntu dan Vercel akhirnya bersetuju tentang satu perkara: frontend dan API menjawab pada origin yang sama. Di Vercel, ResearchForge melakukannya dengan rewrite; di Ubuntu, Print Engine melakukannya dengan location nginx. Hasilnya sama dalam kedua-duanya. Frontend memanggil API dengan laluan relatif, yang berfungsi tanpa perubahan pada domain tersuai, pada subdomain platform dan pada setiap URL preview. Tiada preflight CORS untuk dikonfigurasi bagi panggilan aplikasi sendiri. Dan cookie sesi boleh kekal `SameSite=Strict`, kerana ia tidak pernah dihantar merentas laman. Menghalakan frontend ke origin API mutlak pula akan menjadikan setiap hos lain sebagai pemanggil cross-origin dan memerlukan perubahan pada `connect-src` CSP serta origin yang dibenarkan oleh pelayan.",
      ],
    },
    {
      "heading": "Hibrid: apabila platform tidak dapat menjalankan beban kerja",
      "body": [
        "RPOMS AI memerlukan model penglihatan bersaiz beberapa gigabait, dan Vercel tidak dapat menjalankannya. Persediaan yang didokumenkan mengelakkan hos GPU berbayar sepenuhnya (panduannya menyatakan \"Nothing here costs money\"): aplikasi web kekal di Vercel dan memanggil model sumber terbuka percuma melalui Ollama pada mesin yang saya kawal, melalui gateway dilindungi token dan terowong HTTPS. Sifat reka bentuk yang penting ialah kegagalan: semasa mesin atau terowong itu dimatikan, laman terus berfungsi, foto masih disemak kualiti dan disimpan, dan jawapannya ialah \"perlu semakan manusia\". Tiada model aktif dalam production, jadi laluan ini telah dibina dan didokumenkan tetapi tidak digunakan setiap hari. Gateway itu sendiri diterangkan dalam [Mendedahkan Ollama Tempatan kepada Vercel melalui Token Gateway](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway).",
      ],
    },
    {
      "heading": "Coraknya, sebagai panduan ringkas",
      "body": [
        {
          "items": [
            "Output statik atau API permintaan/respons dengan pangkalan data terurus: platform seperti Vercel, dan gunakan masa yang dijimatkan untuk aplikasi.",
            "Proses yang mesti kekal hidup, pangkalan data yang anda mahu di sebelahnya, atau peraturan rangkaian yang anda mahu kawal sendiri: pelayan kecil yang anda tadbir, dengan kerja operasi ditulis sebagai skrip.",
            "Beban kerja yang langsung tidak dapat dijalankan oleh platform: kekalkan lapisan web pada platform dan letakkan bahagian berat di belakang antara muka yang sempit dan disahkan, yang boleh dimatikan tanpa menjatuhkan laman.",
            "Apa pun hosnya, sajikan frontend dan API daripada satu origin melainkan ada sebab untuk tidak berbuat demikian.",
          ],
        },
        "Deployment yang dihoskan sendiri, dengan butiran nginx dan systemd-nya, ialah sebahagian daripada [kajian kes RPOMS Print Engine](/work/rpoms-print-engine/case-study).",
      ],
    },
  ],
};
