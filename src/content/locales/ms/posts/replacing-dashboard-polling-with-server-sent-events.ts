// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menggantikan Polling Dashboard dengan Server-Sent Events",
  "description": "Bagaimana dashboard RPOMS berhenti polling: simpanan Laporan Harian memaklumkan setiap dashboard melalui Server-Sent Events, dengan polling kekal sebagai fallback. Ukuran keluaran, termasuk apa yang belum disahkan.",
  "tags": [
    "Server-Sent Events",
    "Next.js",
    "PostgreSQL",
    "Vercel",
    "Masa nyata",
  ],
  "sections": [
    {
      "heading": "Apakah masalah yang dihadapi dashboard?",
      "body": [
        "Dashboard RPOMS ialah skrin yang dipantau oleh lantai pengeluaran dan pejabat sepanjang hari: kiraan diterima, dibersihkan dan dibungkus hari ini, kemajuan kelompok dan penugasan tenaga kerja. Apabila seseorang menyimpan Laporan Harian, dashboard lain yang terbuka mengetahuinya dengan polling endpoint versi, enam kali seminit bagi setiap skrin. Itu bermakna sehingga sepuluh saat angka lapuk selepas simpanan, dan aliran permintaan yang berterusan daripada setiap skrin yang melahu walaupun tiada apa-apa yang berubah.",
      ],
    },
    {
      "heading": "Apa yang menggantikan polling?",
      "body": [
        "Laluan Server-Sent Events, `GET /api/dashboard/stream`, dikeluarkan ke pengeluaran pada 21 November 2026. Skrin membuka satu sambungan yang tahan lama. Apabila Laporan Harian disimpan atau dipadam, pelayan yang mengendalikan operasi tulis itu memberitahu setiap dashboard yang bersambung dengannya serta-merta, dan setiap satunya dimuat semula.",
        "Simpanan pada instance pelayan yang berbeza ialah kes yang lebih sukar, kerana pendengar instance itu bukan pendengar instance ini. Oleh itu setiap instance membaca versi dashboard sekali setiap 1.5 saat, tetapi hanya semasa sekurang-kurangnya satu skrin bersambung dengannya, dan menolak kemas kini apabila versi berubah. Polling dari pelayar kekal hanya sebagai fallback jika strim tidak dapat dibuka.",
        {
          "steps": [
            "Laporan Harian disimpan",
            "Instance yang sama: maklumkan skrin yang bersambung serta-merta",
            "Instance lain: bacaan versi setiap 1.5 s semasa skrin bersambung",
            "Setiap skrin dimuat semula sekali",
          ],
          "caption": "Bagaimana simpanan sampai ke setiap dashboard yang terbuka.",
        },
      ],
    },
    {
      "heading": "Mengapa Server-Sent Events dan bukan WebSockets?",
      "body": [
        "Trafiknya sehala: pelayan mengumumkan sesuatu telah berubah, dan pelayar mengambil angka baharu melalui laluan yang sudah digunakannya. Server-Sent Events ialah HTTP biasa, bersambung semula secara automatik, melalui pengesahan sedia ada pada laluan itu, dan tidak memerlukan protokol atau pustaka tambahan di kedua-dua belah pihak. Tiada apa-apa di sini yang memerlukan pelayar menghantar mesej kembali melalui sambungan yang sama.",
      ],
    },
    {
      "heading": "Bagaimana ia disahkan?",
      "body": [
        "Pada staging pelayan, dengan dua sesi yang log masuk dan data staging:",
        {
          "head": [
            "Semakan",
            "Keputusan",
          ],
          "rows": [
            [
              "Simpan melalui borang, skrin kedua memantau",
              "Simpanan 82–121 ms; skrin lain mula dimuat semula 8–75 ms selepas respons simpanan; tepat satu muat semula, sifar polling",
            ],
            [
              "Dashboard dibiarkan terbuka selama 60 saat",
              "6 polling versi seminit sebelum ini; 0 permintaan selepasnya",
            ],
            [
              "Lima klien strim tambahan ditambah pelayar",
              "Setiap satu menerima tepat satu kemas kini bagi setiap simpanan; heartbeat setiap 20 s",
            ],
          ],
          "caption": "Ukuran staging yang direkodkan bersama keluaran.",
        },
        "Kos di sisi pangkalan data ialah pernyataan versi: kira-kira 4 ms di staging, kebanyakannya perancangan. Satu instance dengan skrin yang bersambung menjalankannya 40 kali seminit, sedangkan sebelum ini setiap skrin menjalankannya enam kali seminit, yang tidak ketara pada saiz ini dan memberikan kesegaran merentas instance paling lama 1.5 saat.",
      ],
    },
    {
      "heading": "Apa yang diubah oleh pengehosan serverless?",
      "body": [
        "Di Vercel, strim yang terbuka memegang satu sambungan function yang melahu. Pelayan menamatkan setiap strim pada 240 saat, dalam had maksimum 300 saat laluan itu, dan pelayar bersambung semula. Itu memastikan setiap sambungan kekal dalam had platform dan bukannya bergantung pada ia tidak pernah diputuskan.",
      ],
    },
    {
      "heading": "Apa yang belum disahkan di pengeluaran?",
      "body": [
        "Selepas deployment, laluan strim pengeluaran menjawab permintaan yang tidak disahkan dengan 401, yang menunjukkan laluan itu langsung dan dilindungi. Dashboard yang dikemas kini selepas simpanan sebenar di pengeluaran memerlukan seseorang yang log masuk dengan data pengeluaran, dan semakan itu direkodkan sebagai belum selesai dan bukannya diandaikan.",
        "Sistem di sebalik ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
