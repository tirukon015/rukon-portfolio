// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mendedahkan Ollama Tempatan kepada Aplikasi Vercel: Gateway Token 90 Baris dan Cloudflare Quick Tunnel",
  "description": "Ollama tiada pengesahan, jadi port-nya tidak boleh terdedah ke internet. Gateway Node kecil yang diletakkan RPOMS AI di hadapannya, tunnel, dan cara setiap hop didiagnosis.",
  "tags": [
    "Ollama",
    "Cloudflare Tunnel",
    "Vercel",
    "Node.js",
    "Keselamatan",
    "AI Self-hosted",
  ],
  "seoTitle": "Dedahkan Ollama Tempatan kepada Vercel dengan Selamat",
  "sections": [
    {
      "heading": "Masalahnya: laman web di Vercel, model di laptop",
      "body": [
        "Artikel ini untuk sesiapa yang mahu aplikasi web yang dihoskan memanggil model yang berjalan pada perkakasan sendiri. [RPOMS AI](/work/rpoms-ai) ialah aplikasi Next.js di Vercel. Model visinya, Qwen2.5-VL 7B di bawah Ollama, tidak boleh berjalan di sana: fungsi Vercel tidak mampu memuatkan model berbilang gigabait, dan peraturan projek ini ialah tiada kos AI wajib. Jadi model berjalan pada mesin yang kami kawal, dan laman web memanggilnya melalui HTTPS.",
        "Langkah yang jelas ialah membuat tunnel bagi port Ollama, 11434, ke internet. Itu satu kesilapan. Ollama tiada pengesahan, jadi port yang terdedah memberikan masa GPU percuma, dan setiap model pada mesin itu, kepada sesiapa yang menemui alamatnya. Reka bentuk ini meletakkan gateway kecil di hadapan dan menghalakan tunnel hanya kepada gateway itu.",
        {
          "steps": [
            "Pelayar",
            "Fungsi Vercel",
            "Cloudflare quick tunnel (melalui HTTPS)",
            "Gateway di 127.0.0.1:8787 (token)",
            "Ollama di 127.0.0.1:11434",
            "qwen2.5vl:7b",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang dibenarkan gateway, dan tiada yang lain",
      "body": [
        "Gateway ini ialah satu fail Node kurang daripada sembilan puluh baris tanpa sebarang dependency selain Node itu sendiri. Ia terikat pada 127.0.0.1, jadi satu-satunya jalan masuk dari luar ialah melalui tunnel. Bagi setiap permintaan, ia melakukan perkara berikut mengikut urutan:",
        {
          "items": [
            "Menyemak `Authorization: Bearer <token>` dengan perbandingan masa malar, dan menjawab 401 jika tidak sepadan. Ia langsung enggan bermula jika token lebih pendek daripada 32 aksara.",
            "Memajukan tepat dua laluan: `GET /api/tags` dan `POST /api/chat`. Selainnya mendapat 404. Menarik, memadam atau mencipta model memang tidak boleh dicapai.",
            "Hanya membenarkan model yang dinamakan dalam `ALLOWED_MODELS`. Permintaan chat untuk model lain mendapat 403, malah senarai tags juga ditapis, jadi pemanggil tidak dapat mengetahui apa lagi yang dipasang.",
            "Mengehadkan badan permintaan kepada 8 MB dan memaksa `stream: false`.",
            "Menjalankan permintaan chat satu demi satu.",
          ],
        },
        {
          "caption": "Semakan token dan baris gilir satu demi satu, daripada scripts/inference-gateway.mjs (gabungan string dipermudahkan).",
        },
        "Baris gilir bersiri itu disengajakan. Hos ialah laptop dengan GPU bersepadu yang sudah tepu oleh satu analisis. Dua serentak akan sama-sama menjadi perlahan dan sama-sama terlepas had masa. Beratur sekurang-kurangnya membolehkan yang pertama selesai. Kosnya dicatat: dua orang yang menghantar serentak bermakna orang kedua menunggu kira-kira 40 saat untuk yang pertama dan biasanya akan tamat masa.",
      ],
    },
    {
      "heading": "Tunnel dan token",
      "body": [
        "Tunnel ini ialah Cloudflare quick tunnel daripada `cloudflared`, yang percuma dan tidak memerlukan akaun: `cloudflared tunnel --url http://127.0.0.1:8787`. Ia memaparkan alamat HTTPS rawak yang berubah setiap kali dimulakan semula. Named tunnel akan memberikan alamat yang stabil tetapi memerlukan domain di Cloudflare, jadi ia ialah naik taraf yang dirancang, bukan persediaan semasa.",
        "Satu arahan, `npm run inference`, memulakan apa sahaja yang belum berjalan: Ollama, kemudian gateway, kemudian tunnel. Ia kemudian memaparkan dua nilai untuk ditampal ke dalam Vercel, iaitu URL endpoint dan token. Token dijana sekali dengan 32 bait rawak dan disimpan dalam fail yang di-gitignore, ditulis dengan mod 0600. Jadi selepas dimulakan semula, hanya alamat yang berubah, dan token dalam Vercel kekal sah.",
        "Aplikasi menguatkuasakan peraturan yang sama dari pihaknya. Endpoint visi yang bukan localhost diabaikan melainkan ia HTTPS dan token telah dikonfigurasi:",
        {
          "caption": "Daripada src/lib/env.ts. Tanpa endpoint, laman web masih berfungsi: foto disemak kualitinya, disimpan dan dijawab dengan mesej semakan manusia.",
        },
      ],
    },
    {
      "heading": "Mendiagnosis hop mana yang terputus",
      "body": [
        "Tiga hop boleh gagal, dan setiap satu memerlukan pembaikan yang berbeza. \"AI offline\" sebagai satu titik merah menghantar anda ke hop yang salah. Diagnosis penyedia membaca jawapan kepada satu `GET /api/tags` melalui gateway:",
        {
          "head": [
            "Apa yang dikembalikan",
            "Maksudnya",
            "Apa yang perlu dilakukan",
          ],
          "rows": [
            [
              "Tiada respons atau tamat masa",
              "Tunnel atau mesin dimatikan",
              "Hidupkan mesin, mulakan semula tunnel, kemas kini URL",
            ],
            [
              "401 atau 403",
              "Gateway berjalan, token tidak sepadan",
              "Salin fail token ke dalam Vercel dan deploy semula",
            ],
            [
              "502",
              "Gateway berjalan, Ollama tidak berjalan",
              "Mulakan Ollama",
            ],
            [
              "200 tanpa model",
              "Ollama berjalan, model belum ditarik",
              "Jalankan ollama pull",
            ],
            [
              "200 dengan model",
              "Ketiga-tiga hop sihat",
              "Tiada",
            ],
          ],
        },
        "Gateway sudah membezakan kes-kes ini pada wire, dengan mengembalikan 502 apabila ia tidak dapat mencapai Ollama. Halaman admin hanya membacanya, dan memaparkan baris perincian tanpa pernah menyertakan token.",
      ],
    },
    {
      "heading": "Cara ia disemak",
      "body": [
        "Pada 20 September 2026, probe terhadap tunnel langsung memberikan hasil berikut. Tanpa token: 401. Token salah: 401. Token betul: 200, menyenaraikan model yang dibenarkan sahaja. Laluan yang tidak dimajukan oleh gateway: 401, kerana semakan token dilakukan dahulu. Port 11434 tidak dapat dicapai dari internet. Satu pemeriksaan sebenar kemudian berjalan hujung ke hujung melalui pelayar, fungsi Vercel, tunnel, gateway dan Ollama.",
        "Hadnya ialah bahagian yang jujur. Inferens hanya wujud semasa laptop terjaga dan arahan sedang berjalan. Alamat berubah apabila dimulakan semula. Satu analisis berjalan pada satu masa. RPOMS AI tiada model yang diaktifkan dalam production dan belum digunakan pada foto line sebenar, jadi laluan ini hanya membawa trafik ujian. Untuk kelajuan hos di sebalik gateway, lihat [Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan). Untuk sebab foto bersaiz penuh perlu dihadkan agar muat dalam bajet masa, lihat [artikel 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
    {
      "label": "Model Visi yang Hanya Memerhati",
    },
  ],
};
