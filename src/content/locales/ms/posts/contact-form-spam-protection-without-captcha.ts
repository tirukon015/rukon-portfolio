// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Perlindungan Spam Borang Hubungan Tanpa CAPTCHA, dan Hadnya yang Jujur",
  "description": "Honeypot, masa pengisian minimum, semakan same-site, validasi ketat dan had kadar berasaskan pangkalan data pada borang Next.js. Apa yang dihalang setiap lapisan, dan yang mana boleh dilepasi skrip.",
  "tags": [
    "Perlindungan Spam",
    "Borang",
    "Had Kadar",
    "Next.js",
    "Supabase",
    "Keselamatan",
  ],
  "seoTitle": "Anti-Spam Borang Hubungan Tanpa CAPTCHA",
  "sections": [
    {
      "heading": "Masalahnya: borang awam pada halaman yang boleh diimbas sesiapa",
      "body": [
        "[rukon-link](/work/rukon-link) memberikan butiran hubungan saya kepada pelawat yang memintanya melalui borang ringkas, seperti yang diterangkan dalam [Menjauhkan E-mel dan Telefon Anda Daripada Halaman Pautan Awam](/blog/keeping-contact-details-off-a-public-link-page). Borang itu satu-satunya tempat halaman tersebut menerima input daripada orang yang tidak dikenali, jadi ia memerlukan perlindungan spam. CAPTCHA akan menambah skrip pihak ketiga dan geseran pada halaman yang dibuka orang daripada kod QR di telefon. Artikel ini menerangkan lapisan yang lebih murah yang saya gunakan sebagai ganti, mengikut susunan server menggunakannya, dan menyatakan dengan jelas lapisan mana yang boleh dipintas oleh skrip yang disengajakan. Kebanyakan penulisan tentang teknik ini meninggalkan bahagian itu.",
      ],
    },
    {
      "heading": "Lapisan-lapisannya, mengikut susunan",
      "body": [
        {
          "head": [
            "Semakan",
            "Apa yang dihalangnya",
            "Siapa yang boleh melepasinya",
          ],
          "rows": [
            [
              "Permintaan same-site (Sec-Fetch-Site, jika tiada Origin)",
              "Hantaran borang merentas tapak daripada halaman lain",
              "Mana-mana klien yang tidak menghantar kedua-dua header, seperti curl",
            ],
            [
              "Medan honeypot bernama \"company\"",
              "Bot yang mengisi setiap input",
              "Apa-apa yang membiarkannya kosong",
            ],
            [
              "Sekurang-kurangnya 2.5 s antara membuka dan menghantar",
              "Penghantaran automatik serta-merta",
              "Apa-apa yang menghantar cap masa yang lebih lama, kerana klien yang membekalkannya",
            ],
            [
              "Validasi setiap medan",
              "Input yang cacat dan terlalu besar, pautan atau HTML dalam nama",
              "Tiada: ia dikuatkuasakan pada server dan sekali lagi oleh pangkalan data",
            ],
            [
              "Had kadar bagi setiap rangkaian yang di-hash: 3 setiap 10 minit, 10 sehari",
              "Volum",
              "Banyak rangkaian, atau race yang sempit antara permintaan selari",
            ],
          ],
          "caption": "Daripada app/api/contact-request/route.ts dan lib/server/validate.ts.",
        },
      ],
    },
    {
      "heading": "Same-site, honeypot dan masa pengisian",
      "body": [
        "Semakan same-site mengutamakan header `Sec-Fetch-Site`, yang ditetapkan sendiri oleh pelayar moden dan tidak boleh diubah oleh skrip halaman; nilainya mesti `same-origin` atau `same-site`. Tanpanya, hos `Origin` mesti sepadan dengan hos permintaan. Jika kedua-dua header tiada, permintaan dibenarkan, supaya pelayar biasa dan pelayar lama terus berfungsi. Peraturan terakhir itulah yang membolehkan skrip lepas, dan ia pertukaran yang disengajakan, bukan kelalaian.",
        "Honeypot ialah input teks berlabel \"Company\", diletakkan di luar skrin dengan `tabIndex={-1}` dan `autoComplete=\"off\"` supaya manusia dan pengurus kata laluan melangkauinya. Bot pengisi borang melihat input dan mengisinya, dan sebarang nilai di situ mendapat 403.",
        "Semakan masa pengisian merekodkan saat helaian dibuka dan menghantarnya bersama borang. Penghantaran kurang daripada 2,500 ms kemudian ditolak dengan mesej mesra \"That was quick!\" dan 429. Oleh sebab cap masa datang daripada klien, skrip boleh sahaja menghantar cap masa lama. Ia menghalang automasi naif dan tidak lebih daripada itu.",
      ],
    },
    {
      "heading": "Validasi yang tidak boleh dipintas",
      "body": [
        "Setiap medan dibersihkan pada server: dipangkas, aksara kawalan dibuang (baris baharu dikekalkan hanya dalam mesej), dan dipotong kepada panjang maksimum. Kemudian ia divalidasi: nama sekurang-kurangnya dua aksara tanpa URL atau tag HTML di dalamnya, alamat e-mel yang munasabah, nombor telefon pilihan dengan sekurang-kurangnya enam digit, mesej paling banyak 1,000 aksara, sekurang-kurangnya satu kaedah yang diminta, dan bendera persetujuan eksplisit yang mesti `true`.",
        "Pangkalan data mengulangi had penting sebagai kekangan CHECK, termasuk bahawa sekurang-kurangnya satu kaedah hubungan diminta, jadi walaupun ada pepijat dalam route, ia tidak dapat menyimpan permintaan yang kosong atau terlalu besar. Inilah satu-satunya lapisan yang tidak boleh dilepasi skrip, kerana ia sifat data dan bukan sifat permintaan.",
      ],
    },
    {
      "heading": "Had kadar yang disimpan dalam pangkalan data",
      "body": [
        "Batasan sebenar pada volum ialah had kadar yang disimpan dalam PostgreSQL, dikunci oleh hash bergaram yang berputar setiap hari bagi alamat rangkaian klien dan bukannya alamat itu sendiri. Sebelum memasukkan data, route mengira permintaan hash itu dalam sepuluh minit dan 24 jam terakhir, dengan dua pertanyaan kiraan head-only yang dijalankan secara selari:",
        {
          "caption": "Daripada app/api/contact-request/route.ts (pemisah baris ditambah). Indeks pada (ip_hash, created_at) melayani kedua-dua kiraan.",
        },
        "Tidak seperti pembilang dalam memori, ini kekal sah merentas setiap instance serverless, kerana kiraan itu ialah data yang disimpan. Ia mempunyai dua jurang yang jujur. Ia bersifat semak-kemudian-masukkan, jadi beberapa permintaan yang dihantar secara selari boleh semuanya melepasi kiraan sebelum mana-mana satu ditulis. Dan kerana hash berputar setiap hari, tetingkap 24 jam secara berkesan ditetapkan semula pada tengah malam UTC. Kedua-duanya tidak begitu penting untuk borang hubungan pada halaman peribadi; kedua-duanya penting untuk apa-apa yang menelan kos bagi setiap permintaan. Hash itu sendiri diterangkan dalam [Analitik Pihak Pertama Tanpa Kuki](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash).",
      ],
    },
    {
      "heading": "Adakah ia mencukupi?",
      "body": [
        "Untuk halaman ini, ya. Lapisan-lapisan ini tidak membebankan pelawat sebenar, menjadikan pengumpulan pukal perlahan dan mudah dilihat, dan setiap permintaan yang diterima ialah satu baris dalam peti masuk admin di mana penyalahgunaan akan jelas kelihatan. Susunannya penting: penolakan murah dahulu, pangkalan data terakhir. Jika halaman ini menjadi sasaran, langkah seterusnya ialah menjadikan had kadar atomik dalam fungsi pangkalan data dan menambah cabaran yang sebenar, dan reka bentuk semasa tidak perlu berubah untuk menerima mana-mana satu. Had projek yang dinyatakan ada pada [halaman projek rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
