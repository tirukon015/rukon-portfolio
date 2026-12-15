// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe dengan Ollama dan Vulkan: 119 s kepada 41 s",
  "description": "Menyediakan model visi 7B pada komputer riba Windows tanpa GPU diskret: menghidupkan Iris Xe di bawah Ollama, ke mana masa sebenarnya pergi, dan apa yang ditunjukkan profil GPU.",
  "tags": [
    "Ollama",
    "Qwen2.5-VL",
    "Intel Iris Xe",
    "Vulkan",
    "Windows",
    "AI Hos Sendiri",
  ],
  "seoTitle": "Qwen2.5-VL pada Intel Iris Xe melalui Ollama Vulkan",
  "sections": [
    {
      "heading": "Kekangannya: model visi 7B dan tiada GPU diskret",
      "body": [
        "Ini untuk sesiapa yang cuba menjalankan model bahasa-visi terbuka pada komputer riba biasa, khususnya yang mempunyai grafik bersepadu Intel dan tiada kad NVIDIA. Projeknya ialah [RPOMS AI](/work/rpoms-ai), alat pemeriksaan selongsong router yang peraturannya ialah kos AI wajib adalah sifar: tiada API berbayar dan tiada GPU sewaan. Modelnya ialah Qwen2.5-VL 7B, berlesen Apache-2.0, dihidangkan oleh Ollama. Ia berjalan pada mesin yang kami kawal dan dipanggil dari laman web melalui tunnel.",
        "Hos inferens sementara ialah komputer riba Windows dengan Intel Core i5-1145G7, grafik Intel Iris Xe dan RAM 32 GB. Ukuran pertama, pada 20 September 2026, ialah 119 saat untuk satu foto. Itu kerana model itu berjalan sepenuhnya pada CPU.",
      ],
    },
    {
      "heading": "Persediaan di Windows, tanpa hak admin",
      "body": [
        "Ollama dan cloudflared kedua-duanya dipasang bagi setiap pengguna melalui winget. Model itu kira-kira 6 GB.",
        {},
        "Kemudian datang tetapan yang paling penting pada perkakasan ini. Pada mesin ini Ollama tidak menggunakan GPU bersepadu secara lalai, yang meninggalkan keseluruhan model 7B pada CPU i5. Satu pemboleh ubah persekitaran mengubahnya:",
        {
          "caption": "Ditetapkan pada skop pengguna di mesin itu, dan juga dihantar secara eksplisit kepada proses Ollama yang dimulakan oleh pelancar projek.",
        },
        "Dengan ia ditetapkan, Ollama menjalankan model pada Iris Xe melalui backend Vulkan-nya. Arahan `npm run inference` projek memulakan Ollama dengan pemboleh ubah ini jika Ollama belum berjalan, kemudian memulakan token gateway dan tunnel. Jadi mula semula tidak bergantung pada sesiapa mengingatinya.",
      ],
    },
    {
      "heading": "Apa yang membentuk 41 saat itu",
      "body": [
        "Angka-angka ini diukur pada 22 September 2026 dengan prompt pengeluaran, menggunakan penanda aras khusus tanpa apa-apa lagi yang berjalan. Setiap angka adalah untuk foto yang belum pernah dilihat model, kerana setiap pemeriksaan sebenar ialah foto baharu.",
        {
          "head": [
            "Peringkat",
            "Masa",
          ],
          "rows": [
            [
              "Memuatkan model selepas ia dinyahmuat",
              "6.2 s",
            ],
            [
              "Mengekod imej",
              "26.5 hingga 29.5 s (purata 27.7 s)",
            ],
            [
              "Menjana jawapan",
              "4.9 hingga 5.7 token sesaat",
            ],
            [
              "Satu foto baharu, hujung ke hujung",
              "median 41 s, julat 38 hingga 82 s",
            ],
            [
              "CPU sahaja, iGPU dimatikan (20 September)",
              "119 s",
            ],
          ],
        },
        "Yang mengejutkan ialah pembahagiannya. Mengekod imej, iaitu pengekod visi menukar piksel kepada token yang boleh diberi perhatian oleh model bahasa, memakan kira-kira 28 saat dan tetap bagi saiz imej tertentu. Menjana jawapan JSON agak murah, tetapi ia tidak tetap: ia bertambah mengikut panjang jawapan. Model kadangkala menyenaraikan jenis kecacatan yang sama beberapa kali dan bukannya sekali dengan kiraan. Satu foto yang jawapannya menamakan \"scratch\" lapan kali berasingan mengambil masa 82 saat. Semakin rosak router itu, semakin panjang jawapannya, dan semakin besar kemungkinan ia melepasi timeout.",
      ],
    },
    {
      "heading": "Profil GPU: iGPU ialah kesesakannya",
      "body": [
        "Saya mengambil sampel penggunaan setiap saat sepanjang larian sepuluh foto. GPU bersepadu lebih daripada 50% sibuk dalam 198 daripada 200 saat, dengan purata 96%, manakala CPU berpurata 48%. Proses llama-server memegang kira-kira 7.1 GB RAM, memuncak pada 7.4 GB.",
        "Profil itu menjawab soalan tentang apa yang perlu dinaik taraf. RAM yang lebih pantas atau CPU yang lebih baik hampir tidak akan menggerakkan angka itu, kerana kerja berada pada GPU dan GPU sudah tepu. Ia juga bermakna anda tidak boleh menganggar kelajuan mesin lain daripada mesin ini. Sama ada grafiknya boleh digunakan langsung menentukan sebahagian besar jawapan, dan itu perlu diukur pada mesin itu sendiri.",
      ],
    },
    {
      "heading": "Tetapan di sisi permintaan",
      "body": [
        "Penyedia menghantar setiap analisis dengan pilihan yang sama. Temperature 0 dan seed tetap menjadikan output boleh dihasilkan semula: tiga belas verdict rujukan daripada penilaian 22 September sepadan tepat dengan larian 20 September. JSON Schema yang dihantar sebagai `format` mengekang output, dan aplikasi mengesahkannya sekali lagi dengan Zod tanpa mengira apa-apa.",
        {
          "caption": "Body bagi setiap panggilan /api/chat, daripada src/lib/vision/provider.ts (pemboleh ubah imej dinamakan semula).",
        },
        "`keep_alive: \"30m\"` meminta Ollama mengekalkan model dalam memori selama tiga puluh minit selepas setiap panggilan, jadi tempoh sibuk tidak membayar muatan 6.2 saat berulang kali. Untuk menyematkannya tanpa tamat tempoh, jalankan `OLLAMA_KEEP_ALIVE=-1 ollama serve`. `num_predict` mengehadkan panjang jawapan, iaitu satu-satunya bahagian kos yang boleh dipengaruhi oleh prompt.",
        {
          "label": "Perkakasan mengubah jawapan, bukan sekadar kelajuan",
          "text": "Model yang sama dan prompt yang sama memberikan keputusan berbeza pada Apple M4 dan pada persediaan Vulkan ini merentasi tiga belas rujukan. Perbezaannya kecil, tetapi nyata. Jadi model yang dilayakkan pada satu mesin perlu dinilai semula pada mesin lain sebelum ia dipercayai di sana.",
        },
      ],
    },
    {
      "heading": "Apa yang boleh dan tidak boleh dilakukan oleh hos ini",
      "body": [
        "Menghidupkan iGPU membuat perbezaan antara tidak boleh digunakan dan hampir-hampir boleh. Untuk permintaan web yang mesti selesai dalam function serverless 60 saat, median 41 saat meninggalkan sedikit ruang. Ia hanya berfungsi setelah pipeline berhenti menghantar foto bersaiz penuh kepada model. Sebelum itu, foto telefon 1600 px mengambil masa 114 saat, dan pembaikannya ialah kisah tersendiri. Komputer riba itu juga hanya melayan satu analisis pada satu masa, mesti berada dalam keadaan jaga, dan menukar alamat quick-tunnel setiap kali dimulakan semula.",
        "Ia pilihan yang tepat untuk hos ujian berkos sifar. Tulisan terdahulu, [Model Visi yang Hanya Memerhati](/blog/a-vision-model-that-only-observes), membincangkan skor sebenar model itu, dan [artikel persekitaran pembangunan](/blog/building-software-in-cyberjaya-the-development-environment) membincangkan tugas-tugas lain komputer riba itu. Ia bukan pelayan inferens pengeluaran. RPOMS AI tiada model aktif di pengeluaran dan belum digunakan pada foto barisan sebenar. Memindahkan inferens ke mesin khusus dirancang tetapi belum dimulakan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
    {
      "label": "Gerbang Kualiti Foto Sebelum Model Visi",
    },
  ],
};
