// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menghalang Preview Deployment Vercel daripada Menyentuh Pangkalan Data Production",
  "description": "Setiap preview RPOMS membawa connection string production. Guard dalam kod kini menolak gandingan itu, menjawab 503 dengan sebabnya, dan boleh disemak dari luar.",
  "tags": [
    "Vercel",
    "Supabase",
    "Persekitaran",
    "Preview Deployment",
    "Next.js Middleware",
    "Keselamatan",
  ],
  "seoTitle": "Halang Preview Vercel Menggunakan Pangkalan Data Production",
  "sections": [
    {
      "heading": "Satu connection string untuk setiap deployment",
      "body": [
        "Pada 23 September 2026 saya mengesahkan sesuatu yang sudah separuh saya ketahui sejak sekian lama. Setiap deployment Vercel bagi RPOMS, sistem operasi yang saya bina untuk barisan baik pulih router, membawa `DATABASE_URL` yang sama: production, alias preview yang digunakan operator, dan setiap feature branch. Akibatnya nyata. Cold start pertama sesuatu branch mengubah schema production, kerana jadual dicipta apabila diperlukan. Pemindahan ujian pada preview menggerakkan stok sebenar. Tiga hari kemudian, preview yang berkongsi connection pool production menjadi sebahagian daripada [satu gangguan](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
        "Barisan pertahanan pertama ialah pemboleh ubah persekitaran: Preview sepatutnya menghala ke pangkalan data staging. Itu konfigurasi, dan konfigurasi hanya satu tampalan silap daripada menjadi salah. Artikel ini tentang barisan kedua, dalam aplikasi itu sendiri, supaya preview yang diberi string production enggan menggunakannya. Versi ringkasnya ada dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends); ini mekanisme penuh dan cara saya mengesahkannya.",
      ],
    },
    {
      "heading": "Tiga fakta, tiada satu pun rahsia",
      "body": [
        "Guard ialah fungsi tulen ke atas persekitaran, dipanggil sebelum sambungan pertama dibuka. Ia membuat keputusan berdasarkan tiga perkara:",
        {
          "items": [
            "Di mana deployment berjalan: `VERCEL_ENV` ialah production, preview atau development di Vercel, dan tiada pada laptop atau pelayan yang dihoskan sendiri.",
            "Pangkalan data mana yang dinamakan oleh connection string: URL Supabase membawa rujukan projek, dan satu pemboleh ubah menyenaraikan rujukan mana yang production, dengan nilai lalai yang digunakan production.",
            "Apa yang operator katakan tentang pangkalan data itu: pemboleh ubah label yang ditetapkan di sebelah URL, untuk pangkalan data yang URLnya tidak membawa rujukan.",
          ],
        },
        {
          "head": [
            "Deployment",
            "Pangkalan data",
            "Keputusan",
          ],
          "rows": [
            [
              "preview atau development",
              "production",
              "tolak (satu override bernama bagi setiap branch)",
            ],
            [
              "production",
              "berlabel staging atau apa-apa lagi",
              "tolak",
            ],
            [
              "production",
              "tidak menamakan rujukan production yang diketahui",
              "benarkan, dengan amaran untuk mendaftarkan rujukan baharu",
            ],
            [
              "laptop atau skrip",
              "production",
              "tolak (satu override bernama bagi setiap arahan)",
            ],
            [
              "preview",
              "staging",
              "benarkan",
            ],
          ],
        },
        "Setiap penolakan mempunyai tepat satu override yang disengajakan untuk satu kes yang sah, ditetapkan sebagai pemboleh ubah berskop, jadi pengecualian ialah keputusan yang dibuat seseorang dan bukannya nilai lalai. Override preview wujud untuk build Ecommerce, yang berjalan sebagai preview pada pangkalan data production sehingga ia boleh menjadi deployment production sendiri. Apabila override digunakan, log menyatakan pada setiap permulaan bahawa setiap penulisan ialah penulisan production.",
      ],
    },
    {
      "heading": "Rujukan mengatasi label",
      "body": [
        "Label hanya satu pemboleh ubah daripada menjadi salah, dan ini bukan andaian: pemboleh ubah Preview kemudian didapati dalam keadaan tepat begitu, connection string production berada di sebelah label `staging`. Jadi peraturan diketatkan supaya connection string menang: URL yang menamakan rujukan projek production ialah production, tidak kira apa kata label. Label hanya menentukan apabila URL tidak menamakan rujukan production yang diketahui.",
        {
          "caption": "Daripada guard persekitaran RPOMS.",
        },
        "Oleh sebab fungsi itu membaca objek env dan memulangkan keputusan, setiap gabungan ialah ujian unit. Commit pertama mempunyai tiga belas ujian merentasi matriks, dan peraturan rujukan-mengatasi-label mendapat ujiannya sendiri.",
      ],
    },
    {
      "heading": "Enggan menyambung tidak mencukupi",
      "body": [
        "Untuk menyemaknya, saya memulakan build production secara tempatan sebagai preview palsu dan memberinya rujukan production. Guard berfungsi dan merekodkan bahawa ia enggan membuka pangkalan data. Dan setiap halaman memulangkan 200. Bacaan yang mempunyai nilai lalai selamat kembali kepadanya, jadi laman dipaparkan, sekadar kelihatan kosong. Preview yang secara senyap menunjukkan sifar hampir sama mengelirukan dengan preview yang menunjukkan data production.",
        "Jadi keputusan itu turut dipindahkan ke dalam middleware. Ia menilai gandingan yang sama sekali semasa modul dimuatkan, dan jika ditolak, setiap permintaan mendapat 503 dengan sebabnya: JSON untuk API, halaman biasa untuk yang lain. Sebab itu tidak menamakan sebarang rahsia.",
        {
          "caption": "Diringkaskan daripada middleware RPOMS.",
        },
        "Preview palsu yang sama kemudian menjawab 503 pada `/`, `/admin`, portal Ecommerce, API laporan dan API log masuk, dengan kata laluan tiada dalam setiap respons dan log. Build yang sama yang dimulakan sebagai production berfungsi seperti biasa.",
      ],
    },
    {
      "heading": "Jadikan gandingan boleh disahkan dari luar",
      "body": [
        "Pemboleh ubah persekitaran berubah tanpa perubahan kod, dan pemboleh ubah Vercel hanya sampai ke deployment apabila ia dibina semula. Jadi selepas setiap perubahan pemboleh ubah, seseorang perlu dapat menyemak setiap domain tanpa log masuk dan tanpa melihat rahsia. `/api/health` yang tidak memerlukan pengesahan hanya memulangkan jenis, tidak pernah URL atau hos:",
        {
          "caption": "Apa yang dipulangkan oleh endpoint health production pada 1 Oktober 2026.",
        },
        "Connection string, hos, kiraan dan masa kekal di sebalik route diagnostik super-admin. Skrip kecil, `npm run verify:env`, mengambil endpoint health pada setiap domain, membandingkan deployment dan pangkalan data dengan matriks yang dijangka, dan keluar dengan kod bukan sifar pada sebarang ketidakpadanan atau penolakan, jadi ia boleh menjadi syarat release. Ujian peringkat route memastikan endpoint health sengaja kekal terbuka dan tidak pernah memulangkan URL atau hos.",
      ],
    },
    {
      "heading": "Apa yang masih belum selesai",
      "body": [
        "Guard melindungi production daripada preview. Ia tidak memberi preview tempat lain untuk pergi. Pangkalan data staging berasingan telah direka dan SQL bootstrap-nya ditulis, tetapi mencipta projek pangkalan data lain disekat oleh had pelan hosting dan kebenaran akaun, jadi ia belum wujud. Sehingga ia wujud, preview yang dibina dengan guard hanya enggan berfungsi, dan alias preview lama yang wujud sebelum guard ialah pengecualian yang diketahui, didokumenkan sedemikian.",
        "Storan fail mempunyai penolakan yang sepadan. Di Vercel, deployment tanpa pemboleh ubah pangkalan data dahulunya menerima setiap penyimpanan ke dalam cakera yang lenyap pada cold start seterusnya. Kini ia menolak dengan mesej, melainkan pemboleh ubah menyatakan demo sementara memang dimaksudkan.",
        {
          "items": [
            "Tentukan dalam kod jenis deployment mana yang boleh membuka pangkalan data mana, sebelum sambungan pertama.",
            "Percayai connection string berbanding mana-mana label yang ditulis manusia.",
            "Apabila guard menolak, tolak setiap permintaan secara jelas. Laman yang dipaparkan dengan nilai lalai menyembunyikan masalah.",
            "Dedahkan gandingan, jangan sekali-kali rahsia, pada endpoint health awam, dan jadikan semakan itu skrip.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
