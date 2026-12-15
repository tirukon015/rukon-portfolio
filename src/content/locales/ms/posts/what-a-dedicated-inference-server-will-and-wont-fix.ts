// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apa yang Akan dan Tidak Akan Dibaiki dengan Memindahkan Inferens Hos Sendiri ke Pelayan",
  "description": "Pelan migrasi, bukan keputusan: mengapa memindahkan model RPOMS AI dari komputer riba ke pelayan khusus akan meningkatkan ketersediaan tetapi bukan ketepatan, dan get yang mesti dilepasi dahulu.",
  "tags": [
    "AI Hos Sendiri",
    "Ollama",
    "Infrastruktur",
    "Perancangan",
    "Inferens",
    "Penanda Aras",
  ],
  "seoTitle": "Inferens LLM Hos Sendiri: Rancang Sebelum Membeli Perkakasan",
  "sections": [
    {
      "heading": "Tarikan ke arah perkakasan baharu",
      "body": [
        "Ini untuk sesiapa yang menjalankan model pada mesin sementara dan berasa tertarik ke arah perkakasan yang \"sepatutnya\". [RPOMS AI](/work/rpoms-ai) menjalankan model penglihatannya, Qwen2.5-VL 7B di bawah Ollama, pada komputer riba Windows dengan grafik bersepadu. Laman di Vercel mencapainya melalui [token gateway dan quick tunnel](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway). Hos kekal yang dirancang ialah pelayan khusus: Core i5 generasi ke-8 dengan RAM 32 GB, menjalankan Ubuntu Server, digunakan untuk inferens sahaja.",
        "Untuk jelas: artikel ini ialah pelan. Migrasi belum bermula, dan mengikut get kesediaan projek itu sendiri, ia belum bersedia untuk bermula. Ia tetap berbaloi untuk ditulis, kerana memikirkannya secara menyeluruh telah mengubah apa yang dijangka dicapai oleh perpindahan itu.",
      ],
    },
    {
      "heading": "Apa yang akan diperbaiki oleh perpindahan: ketersediaan",
      "body": [
        "Komputer riba itu mempunyai masalah ketersediaan yang sebenar. Ia mesti terjaga dengan pelancar berjalan. Ia juga digunakan sebagai stesen kerja. Quick tunnel-nya mendapat alamat baharu pada setiap kali dimulakan semula, yang kemudiannya perlu ditampal ke Vercel. Mesin yang sentiasa hidup, tidak melakukan apa-apa lagi, dan memegang named tunnel yang stabil membaiki semua itu.",
        {
          "caption": "Hanya mesin yang berubah. Gateway, peraturan, kelayakan dan daftar model ialah kod yang sama pada mana-mana hos.",
        },
      ],
    },
    {
      "heading": "Apa yang tidak akan diperbaikinya: ketepatan",
      "body": [
        "Model, prompt dan peraturan akan sama, jadi apa yang dilihat oleh model akan sama. Ketepatan ialah masalah utama hari ini. Pada tiga belas foto rujukan, pemerhatian mentah model memberikan 3 keputusan betul dan 6 penerimaan palsu, dan hanya get kelayakan yang menghalangnya daripada sampai kepada sesiapa. Menukar hos bukan pembaikan untuk \"terlalu banyak foto kembali dengan semak secara manual\". Menyatakannya dari awal menghalang pembelian perkakasan daripada dijual secara dalaman sebagai peningkatan kualiti.",
      ],
    },
    {
      "heading": "Kelajuan tidak boleh diramal, hanya diukur",
      "body": [
        "Pada komputer riba, foto baharu mengambil masa median 41 saat, dan GPU bersepadu ialah kesesakannya. Ia lebih separuh sibuk dalam 198 daripada 200 saat yang disampel, manakala purata CPU ialah 48%. Dengan GPU dimatikan, foto yang sama mengambil masa 119 saat. Butirannya ada dalam [Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
        "Jadi kelajuan pelayan kebanyakannya bergantung pada sama ada Ollama boleh menggunakan grafiknya sama sekali, dan pada kelajuan CPU-nya jika tidak. Kedua-duanya tidak boleh dibaca daripada komputer riba, dan pelan itu sengaja tidak memberikan anggaran. Itu penting kerana ada had yang ketat. Semakan awam ialah satu permintaan segerak di dalam fungsi 60 saat, dengan 50 saat dibenarkan untuk model. Hos yang memerlukan lebih lama daripada itu bagi setiap foto baharu akan menjawab \"AI tidak tersedia\" untuk setiap pemeriksaan sebenar, walau setepat mana pun ia. [Had 896 px](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit) wujud atas sebab yang sama.",
      ],
    },
    {
      "heading": "Empat get sebelum migrasi",
      "body": [
        {
          "items": [
            "Saluran pemprosesan betul pada foto sebenar. Had 896 px telah di-deploy dan foto telefon bersaiz penuh dianalisis dalam had masa di production.",
            "Terdapat foto sebenar yang disahkan untuk dinilai. Tiga belas rujukan itu ialah ekstrak resolusi rendah daripada hamparan, tidak mencukupi untuk menilai perkakasan atau model.",
            "Pelayan ditanda aras dengan alat yang sama pada foto yang sama dan memenuhi keperluan latensi: foto baharu dari hujung ke hujung dalam masa kurang 50 saat, termasuk satu dengan jawapan yang panjang.",
            "Model dilayakkan semula pada pelayan. Model dan prompt yang sama menghasilkan keputusan berbeza pada Apple M4 dan pada backend Vulkan komputer riba, jadi kelayakan tidak boleh dipindahkan antara mesin.",
          ],
        },
        "Status yang didokumenkan ialah get 1 dan 2 belum dipenuhi dan get 3 belum dicuba. Tiada GPU akan dibeli sebelum pelayan ditanda aras.",
      ],
    },
    {
      "heading": "Jika pelayan ternyata terlalu perlahan",
      "body": [
        "Pilihan disusun mengikut kos, dan keputusan akan dibuat selepas pengukuran.",
        {
          "head": [
            "Pilihan",
            "Apa yang diperoleh",
            "Apa kosnya",
          ],
          "rows": [
            [
              "Jadikan semakan tak segerak",
              "Membuang siling 60 saat. Kelajuan menjadi soal menunggu, bukan kegagalan",
              "Baris gilir, endpoint status dan halaman polling",
            ],
            [
              "Model yang lebih kecil",
              "Inferens lebih pantas",
              "Kelayakan semula penuh. Ia mungkin lebih teruk, dan Qwen2.5-VL 3B di bawah lesen bukan komersial",
            ],
            [
              "Tambah GPU",
              "Kelajuan mentah",
              "Wang, hanya wajar dengan keperluan yang diukur",
            ],
          ],
        },
        "Pilihan pertama ialah yang menarik. Ia satu-satunya perubahan yang menjadikan kelajuan hos tidak relevan kepada ketepatan. Sama ada mahu menghos sendiri sama sekali ialah keputusan yang berkaitan, dibincangkan untuk aplikasi lain dalam [Vercel atau Pelayan Ubuntu Hos Sendiri](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app).",
        "Komputer riba kekal sebagai fallback sehingga pelayan melepasi keempat-empat get. Menukar kembali hanyalah perubahan pemboleh ubah persekitaran dan deploy semula. Bajet hari ini ialah sifar: Ollama berlesen MIT, Qwen2.5-VL 7B dan cloudflared ialah Apache-2.0, dan named tunnel Cloudflare adalah percuma dengan domain di Cloudflare. RPOMS AI tiada model aktif dalam production dan tidak pernah digunakan pada foto barisan sebenar. Semua di atas ialah persediaan untuk apabila ia digunakan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
