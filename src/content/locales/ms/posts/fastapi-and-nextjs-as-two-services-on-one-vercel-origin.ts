// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menjalankan FastAPI dan Next.js sebagai Dua Servis di Sebalik Satu Origin Vercel",
  "description": "Satu projek Vercel, frontend Next.js dan backend FastAPI pada origin yang sama. Routing, gangguan CORS yang dibaikinya, image optimizer yang hilang, dan perincian pembungkusan Python.",
  "tags": [
    "Vercel",
    "FastAPI",
    "Next.js",
    "Python",
    "Deployment",
    "CORS",
  ],
  "seoTitle": "FastAPI + Next.js pada Satu Origin Vercel",
  "sections": [
    {
      "heading": "Masalahnya: backend Python dan frontend Next.js, satu deployment",
      "body": [
        "[ResearchForge](/work/researchforge) ialah projek universiti yang saya bina untuk BIT4543 Artificial Intelligence di University of Cyberjaya. Pengguna yang log masuk memuat naik PDF akademik dan menerima ringkasan, analisis jurang penyelidikan dan kajian literatur. Saluran analisis ditulis dalam Python dan FastAPI; antara mukanya Next.js 16. Artikel ini untuk sesiapa yang mahukan gandingan itu di Vercel tanpa menjalankan dua projek, dua domain dan konfigurasi CORS yang perlu betul untuk setiap URL yang akan menyajikan aplikasi itu.",
        "Jawapan yang akhirnya saya pilih ialah satu projek Vercel yang menjalankan dua servis di sebalik satu origin. Untuk sampai ke situ, ia mengambil satu gangguan, satu logo yang hilang dan satu ralat pembungkusan, dan setiap satunya wajar diketahui sebelum anda bermula.",
      ],
    },
    {
      "heading": "Satu vercel.json, dua servis, tiga rewrite",
      "body": [
        "Keseluruhan susunan diisytiharkan dalam konfigurasi projek. Servis frontend berakar di `app/`, backend di root repositori, dengan aplikasi FastAPI sebagai entrypoint-nya:",
        {
          "caption": "vercel.json daripada repositori ResearchForge.",
        },
        "Urutan penting: catch-all diletakkan terakhir, jadi ia hanya menerima apa yang tidak dituntut oleh dua peraturan backend. `maxDuration: 300` ada kerana satu analisis membuat tiga panggilan model dan mengambil masa satu hingga tiga minit; tanpanya, fungsi mencecah had lalai jauh sebelum panggilan ketiga kembali. `excludeFiles` mengecualikan kod sumber frontend, persekitaran maya, ujian, dokumentasi dan hasil penilaian daripada bundle Python, kerana root backend ialah keseluruhan repositori.",
        "Kedua-dua servis tidak pernah memanggil satu sama lain. Ia berkongsi origin, dan pelayar bercakap dengan kedua-duanya.",
      ],
    },
    {
      "heading": "Mengapa same-origin membaiki domain tersuai, dan mengapa ia mengelakkan CORS untuk preview",
      "body": [
        "Build production pertama menetapkan `NEXT_PUBLIC_API_BASE_URL` kepada alamat `.vercel.app` projek, dan Next.js memasukkan nilai `NEXT_PUBLIC_` terus ke dalam bundle semasa build. Oleh itu, halaman yang disajikan dari domain tersuai mengambil `/health` daripada hos yang berbeza. Senarai benar CORS FastAPI tidak menamakan domain tersuai, pelayar menyekat respons, dan antara muka memaparkan \"Backend offline\" tepat pada domain yang penting, manakala URL `.vercel.app` terus berfungsi kerana kebetulan ia origin yang dibenarkan untuk dirinya sendiri.",
        "Menetapkan API kepada satu hos mutlak itulah pepijatnya. Ia menjadikan setiap hos lain, domain tersuai dan setiap URL preview, sebagai pemanggil cross-origin yang memerlukan entri CORS sendiri. Oleh kerana rewrite sudah membuatkan `/api/*` menjawab pada mana-mana hos yang menyajikan halaman, pembaikannya ialah berhenti menamakan hos langsung:",
        {
          "caption": "Base URL kosong dalam build production menjadikan setiap panggilan laluan relatif yang same-origin.",
        },
        "Pembangunan tempatan ialah satu-satunya kes yang benar-benar dua origin, Next.js pada port 3000 dan uvicorn pada 8000, jadi ia dipilih oleh `NODE_ENV` dan bukan oleh pemboleh ubah yang perlu diingati seseorang. Dalam production, pemboleh ubah itu dibuang. Permintaan same-origin langsung tidak tertakluk kepada CORS, jadi domain tersuai, domain `.vercel.app` dan setiap deployment preview berfungsi daripada satu build tanpa apa-apa untuk ditambah bagi setiap persekitaran. Senarai benar CORS masih wujud, sebagai senarai eksplisit dan tidak pernah `*`, dan masih menamakan domain tersuai; cuma ia tidak lagi berada pada laluan kritikal.",
      ],
    },
    {
      "heading": "Image optimizer yang tidak wujud",
      "body": [
        "Kecacatan seterusnya yang hanya berlaku dalam production ialah logo yang hilang. Setiap `<Image>` Next.js menghala ke `/_next/image`, dan di bawah routing dua servis ini permintaan itu dijawab oleh catch-all aplikasi sendiri dan bukan oleh optimizer platform, jadi pelayar menerima halaman HTML 404 di tempat yang sepatutnya ada imej. `next start` secara tempatan menyajikan optimizer seperti biasa, sebab itulah ia hanya muncul selepas di-deploy. Aset mentahnya mengembalikan 200 sepanjang masa.",
        "Pembaikannya ialah `images: { unoptimized: true }` dalam `next.config.mjs`, supaya `<Image>` mengeluarkan laluan statik biasa. `width` dan `height` masih menempah ruang kotak, jadi tiada apa yang beralih semasa dimuatkan. Akibatnya, fail sumber dihantar sebagaimana adanya, jadi karya seni perlu diubah saiz secara manual: tanda header berubah daripada 1420 x 1108 piksel dan 629 KB kepada 192 x 150 dan 22 KB.",
      ],
    },
    {
      "heading": "Pembungkusan Python, pemboleh ubah persekitaran dan deploy",
      "body": [
        "Tiga perkara kecil memakan masa dan wajar dicatat:",
        {
          "head": [
            "Simptom",
            "Punca",
            "Pembaikan",
          ],
          "rows": [
            [
              "Build gagal dengan \"No `project` table found\"",
              "Builder Python Vercel menjalankan `uv`, yang mengutamakan `pyproject.toml` berbanding `requirements.txt` apabila kedua-duanya wujud",
              "Berikan `pyproject.toml` jadual `[project]` dengan dependency runtime, dan `[tool.uv] package = false`, kerana ini aplikasi, bukan pustaka",
            ],
            [
              "Pemboleh ubah persekitaran baharu tiada kesan",
              "Nilai backend dibaca semasa cold start; nilai `NEXT_PUBLIC_` dikompil semasa build",
              "Deploy semula selepas setiap perubahan",
            ],
            [
              "Production memaparkan kod lama selepas push",
              "Projek Vercel tiada integrasi Git, jadi push tidak membina apa-apa",
              "Deploy dengan `vercel deploy --prod` daripada salinan kerja",
            ],
          ],
          "caption": "Daripada nota deployment dalam repositori ResearchForge.",
        },
        "Yang terakhir ialah pilihan projek dan bukan had platform, tetapi ia memerangkap saya dua kali sebelum ditulis di bahagian atas dokumen deployment. Jika production kelihatan lapuk selepas push, semak sama ada memang ada apa-apa yang akan membinanya.",
      ],
    },
    {
      "heading": "Apa yang diberikan susun atur ini kepada anda",
      "body": [
        "Satu build menyajikan setiap domain yang dimiliki projek. Frontend tidak perlu tahu di mana backend berada. Ada satu set pemboleh ubah persekitaran dan satu deployment untuk di-rollback. Pertukarannya ialah fungsi Python membawa had 300 saat yang sama untuk setiap laluan, ciri Next.js yang menjangkakan platform memiliki `/_next/*` perlu disemak, dan peraturan bundle backend perlu mengecualikan frontend secara eksplisit.",
        "Selebihnya sistem, termasuk cara analisis muat dalam 300 saat itu, ada dalam [kajian kes ResearchForge](/work/researchforge/case-study). Lapisan penyedia yang berjalan di dalam backend diterangkan dalam [Bila Tidak Patut Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
