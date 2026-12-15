// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Gerbang Kelayakan: Mengira Apa yang Boleh Diputuskan Model daripada Keputusannya Sendiri",
  "description": "Daripada sekadar mempercayai model atau tidak, RPOMS AI mengira bagi setiap verdict dan kriteria apa yang layak dikatakan model, daripada larian rujukan. Polisi, kod dan pertukarannya.",
  "tags": [
    "Kejuruteraan AI",
    "Penilaian Model",
    "Keselamatan AI",
    "TypeScript",
    "Model Visi",
    "Qwen2.5-VL",
  ],
  "seoTitle": "Gerbang Kelayakan untuk Verdict Model AI",
  "sections": [
    {
      "heading": "Kepercayaan bukan satu suis tunggal",
      "body": [
        "Ini untuk sesiapa yang men-deploy model yang ketepatannya berbeza mengikut kelas, iaitu kebanyakan model. Pilihan biasa ialah mempercayainya atau tidak, mungkin dengan ambang keyakinan di antaranya. [RPOMS AI](/work/rpoms-ai) memerlukan sesuatu yang lebih halus. Model visinya boleh dipercayai untuk mengesan beberapa jenis kerosakan dan tidak boleh dipercayai, ke arah yang berbahaya, tentang sama ada sesebuah router itu bersih.",
        "Jawapannya ialah gerbang kelayakan. Daripada larian ke atas set rujukan, sistem mengira apa yang dibenarkan untuk diputuskan oleh model khusus ini, dengan prompt khusus ini. Apa-apa yang belum layak menjadi UNCLEAR, dan orang awam melihat \"semak secara manual\". Seni bina keseluruhan dan skornya ada dalam [Model Visi yang Hanya Memerhati](/blog/a-vision-model-that-only-observes). Artikel ini tentang cara gerbang itu sendiri berfungsi.",
      ],
    },
    {
      "heading": "Dua tahap berbeza untuk dua verdict berbeza",
      "body": [
        "Kedua-dua verdict membawa risiko yang berbeza, jadi ia mendapat peraturan yang berbeza. Meluluskan unit yang rosak secara salah ialah kesilapan yang mahal. Menggagalkan unit yang bersih secara salah hanya memerlukan semakan kedua.",
        {
          "items": [
            "ACCEPTABLE hanya dibenarkan jika model membuat sifar penerimaan palsu pada sepuluh rujukan yang ditolak dan mendapat sekurang-kurangnya dua daripada tiga rujukan yang diterima dengan betul. Ia satu tahap untuk keseluruhan verdict.",
            "NOT ACCEPTABLE dibenarkan bagi setiap kriteria penolakan. Sesuatu kriteria hanya dibenarkan jika model menggunakannya pada sekurang-kurangnya satu rujukan ditolak milik kriteria itu sendiri dan tidak pernah menggunakannya pada rujukan yang diterima.",
          ],
        },
        "Peraturan bagi setiap kriteria adalah penting. \"Model menolak dengan betul\" tidak mencukupi, kerana model boleh mencapai verdict yang betul atas sebab yang salah. Dalam satu larian terdahulu, rujukan yang kemek ditolak dengan betul kerana model melaporkan calar padanya. Mengikat setiap kebenaran kepada contoh kriteria itu sendiri bermakna kejayaan bernasib baik melalui kriteria lain tidak melayakkan apa-apa.",
      ],
    },
    {
      "heading": "Kodnya",
      "body": [
        "Setiap rujukan mula-mula diputuskan tanpa had, sebagai `UNRESTRICTED`, dan setiap keputusan dikelaskan sebagai betul, penerimaan palsu, penolakan palsu atau tidak jelas. Kebenaran kemudian dibaca daripada baris-baris tersebut:",
        {
          "caption": "Dipermudahkan daripada src/lib/erth/qualification.ts (versi polisi qualification-1).",
        },
        "`rows.length === GOLD_REFERENCE.length` ialah pengawal kecil dengan kesan yang besar. Larian separa tidak boleh membuka ACCEPTABLE. Jika satu rujukan gagal dijalankan, model belum diukur padanya, dan gerbang menganggapnya sebagai belum terbukti.",
        "Enjin keputusan kemudian menggunakan hasilnya. Penolakan yang kriterianya tiada dalam `rejectCriteria` menjadi UNCLEAR dengan sebab `model_not_qualified`. Penerimaan apabila `canAccept` bernilai false menjadi UNCLEAR dengan cara yang sama. Kedua-duanya muncul sebagai AI_UNCERTAIN, salah satu daripada [lima keadaan keputusan](/blog/four-kinds-of-unclear-decision-states-for-an-ai-check), jadi rekod menunjukkan model itu dihentikan, bukan peraturan yang gagal.",
      ],
    },
    {
      "heading": "Dikira, disimpan dan diikat kepada prompt",
      "body": [
        "Tiada sesiapa yang memilih kelayakan. Ia dikira daripada larian di sisi pelayan dan disimpan bersama rekod penilaian model. Pelayar yang mencetuskan penilaian hanya menyatakan rujukan mana yang perlu dijalankan seterusnya. Ia tidak pernah membekalkan keputusan. Model tanpa penilaian tersimpan tidak boleh diluluskan, dijalankan secara shadow atau diaktifkan, dan sehingga ia dinilai ia mempunyai kelayakan kosong: tiada ACCEPTABLE dan tiada kriteria penolakan.",
        "Prompt ialah sebahagian daripada identiti model. Id model yang direkodkan pada setiap pemeriksaan ialah `ollama:qwen2.5vl:7b:prompt-3`. Ubah prompt dan ia menjadi model berbeza yang mesti dilayakkan semula sebelum ia boleh memutuskan apa-apa. Sebab itulah suntingan kosmetik pada fail prompt tidak dibuat sesuka hati: sebarang suntingan membatalkan penilaian.",
      ],
    },
    {
      "heading": "Apa yang dilakukan gerbang kepada model ini",
      "body": [
        "Untuk Qwen2.5-VL 7B dengan prompt yang dihantar, kelayakan yang dikira ialah `canAccept: false`, dengan `rejectCriteria` terhad kepada beberapa calar yang kelihatan dan satu calar panjang yang kelihatan. Itulah dua kriteria yang digunakannya tanpa ralat. Ia tidak boleh sesekali menyatakan ACCEPTABLE.",
        {
          "head": [
            "Pada 13 rujukan (22 Sep 2026)",
            "Betul",
            "Salah",
            "Tidak jelas",
          ],
          "rows": [
            [
              "Mentah: peraturan digunakan, tanpa gerbang",
              "3",
              "7 (6 penerimaan palsu, 1 penolakan palsu)",
              "3",
            ],
            [
              "Bergerbang: apa yang akan dilihat orang awam",
              "2",
              "0",
              "11",
            ],
          ],
        },
        "Bantahan yang jelas ialah sebelas daripada tiga belas UNCLEAR tidak berguna. Penilaian menjawabnya secara langsung. Lapan daripada sebelas itu ialah kes yang dihentikan oleh gerbang. Membuang gerbang akan menukarkannya kepada enam penerimaan palsu, bermakna enam router rosak diluluskan, ditambah satu penolakan palsu dan satu penerimaan yang betul. Jadi membuang gerbang memberi satu jawapan betul dengan kos enam unit rosak diluluskan. UNCLEAR itu bukan berhati-hati semata-mata. Setiap satunya menandakan pemerhatian yang salah.",
      ],
    },
    {
      "heading": "Had yang tidak akan saya sembunyikan",
      "body": [
        "Tiga belas contoh jauh terlalu sedikit untuk statistik. Komen kod menyebutnya \"lantai, bukan pensijilan\", dan tiada angka ketepatan didakwa. Tugas gerbang lebih sempit: menghalang model yang jelas gagal pada contoh pelanggan sendiri daripada bercakap bagi pihak pelanggan. Lulus gerbang membuktikan sedikit. Gagal gerbang membuktikan banyak.",
        "Gerbang itu juga mewarisi jurang set rujukan. Tiada foto router bersih yang disahkan dan tiada kes sempadan, jadi tingkah laku dunia sebenar tidak diketahui dalam mana-mana arah. RPOMS AI tiada model aktif di pengeluaran dan tidak pernah digunakan pada foto barisan sebenar. Langkah seterusnya ialah foto pemeriksaan sebenar yang disahkan untuk dinilai, bukan gerbang yang lebih longgar. Apabila foto itu wujud, gerbang yang sama dijalankan padanya tanpa diubah.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
