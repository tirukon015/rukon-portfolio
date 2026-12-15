// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "\"Unclear\" Bukan Satu Jawapan: Lima Keadaan Keputusan untuk Pemeriksaan AI",
  "description": "Semakan AI yang tidak dapat membuat keputusan boleh gagal atas empat sebab yang sangat berbeza. Cara RPOMS AI merekodkannya, memetakannya untuk awam, dan menjadikan pemetaan yang tiada ralat jenis.",
  "tags": [
    "Kejuruteraan AI",
    "TypeScript",
    "Human in the Loop",
    "UX",
    "Keadaan Ralat",
    "Enjin Keputusan",
  ],
  "seoTitle": "Mereka Bentuk Keadaan Keputusan untuk Semakan AI",
  "sections": [
    {
      "heading": "Satu perkataan merangkumi empat kegagalan berbeza",
      "body": [
        "Artikel ini untuk sesiapa yang mereka bentuk output semakan berbantukan AI di mana \"saya tidak tahu\" ialah jawapan yang sah. [RPOMS AI](/work/rpoms-ai) melihat foto casing router dan menjawab ACCEPTABLE, NOT ACCEPTABLE atau UNCLEAR. Kebanyakan jawapan ialah UNCLEAR, dan memang direka begitu. Model terbuka yang lemah hanya dibenarkan memutuskan apa yang telah terbukti mampu diputuskannya, seperti yang diterangkan dalam [Model Visi yang Hanya Memerhati](/blog/a-vision-model-that-only-observes).",
        "UNCLEAR secara bersendirian ternyata jawapan yang lemah, kerana ia merangkumi empat situasi yang memerlukan respons berbeza. Foto mungkin tidak boleh digunakan, yang memerlukan ambil semula. Model mungkin tidak dapat dicapai, yang merupakan masalah kami dan bukan pengguna. Model mungkin telah menjawab tetapi tidak dipercayai untuk soalan itu. Atau model mungkin telah melihat sesuatu dengan jelas yang langsung tidak diliputi oleh kriteria bertulis. Dua yang terakhir kelihatan sama di skrin tetapi membawa maksud bertentangan tentang apa yang perlu dibaiki.",
      ],
    },
    {
      "heading": "Lima keadaan",
      "body": [
        "Sejak 22 September 2026, setiap keputusan membawa satu daripada lima keadaan:",
        {
          "head": [
            "Keadaan",
            "Maksud",
            "Siapa yang boleh membaikinya",
          ],
          "rows": [
            [
              "DECISION_READY",
              "Peraturan mencapai ACCEPTABLE atau NOT ACCEPTABLE",
              "Tiada siapa perlu",
            ],
            [
              "PHOTO_QUALITY_FAILED",
              "Foto tidak dapat dinilai",
              "Orang yang mengambil foto",
            ],
            [
              "AI_UNAVAILABLE",
              "Model tidak dapat ditanya, tidak memberikan apa-apa yang boleh digunakan, atau tiada yang aktif",
              "Operator",
            ],
            [
              "AI_UNCERTAIN",
              "Model menjawab, tetapi tidak dipercayai untuk memutuskan perkara ini",
              "Model yang lebih baik",
            ],
            [
              "CLIENT_RULE_INSUFFICIENT",
              "Pemerhatian jelas, tetapi kriteria bertulis klien tidak meliputinya",
              "Hanya klien, dengan menjelaskan kriteria",
            ],
          ],
        },
        "Dua yang terakhir tidak boleh digabungkan. AI_UNCERTAIN ialah kelemahan model, dan ia bertambah baik apabila model bertambah baik. CLIENT_RULE_INSUFFICIENT ialah jurang dalam sumber. Kriteria penerimaan menerangkan kategorinya dengan perkataan, bukan angka, jadi kesan yang jatuh antara \"kecil\" yang didokumenkan dan \"panjang\" yang didokumenkan tiada jawapan. Tiada model yang boleh menutup jurang itu. Merekodkan kedua-duanya secara berasingan memberitahu anda sama ada perlu menumpukan usaha pada model atau pada perbincangan dengan klien.",
      ],
    },
    {
      "heading": "Menerbitkan keadaan supaya ia tidak boleh bercanggah",
      "body": [
        "Enjin keputusan sudah menghasilkan kod sebab untuk setiap laluan: `quality_failed`, `surface_partial`, `analysis_unavailable`, `model_not_qualified`, `undocumented_case` dan sebagainya. Keadaan diterbitkan daripada sebab itu dalam tepat satu jadual. Ia ialah `Record`, bukan `switch` dengan default:",
        {
          "caption": "Daripada src/lib/erth/decide.ts. Menambah kod sebab tanpa memilih keadaannya akan gagal dikompil.",
        },
        "Dua perincian menjadikannya teguh. Pertama, `decide()` ialah satu-satunya jalan keluar daripada peraturan, dan ia melampirkan keadaan daripada jadual ini pada setiap laluan, jadi keadaan yang disimpan dan sebab yang disimpan tidak boleh bercanggah. Kedua, keputusan yang disimpan sebelum medan keadaan wujud masih mempunyai kod sebab, jadi membacanya semula menerbitkan keadaannya daripada jadual yang sama. Tiada migrasi data diperlukan.",
      ],
    },
    {
      "heading": "Pemetaan yang lebih kasar untuk awam",
      "body": [
        "Orang awam tidak memerlukan lima keadaan. Mereka perlu tahu apa yang perlu dilakukan seterusnya. Jadual kedua meringkaskan lima kepada empat keadaan awam, dan halaman menggayakannya:",
        {
          "head": [
            "Keadaan keputusan",
            "Keadaan awam",
            "Apa yang dipaparkan skrin",
          ],
          "rows": [
            [
              "DECISION_READY",
              "decided",
              "ACCEPTABLE atau NOT ACCEPTABLE",
            ],
            [
              "PHOTO_QUALITY_FAILED",
              "retake",
              "RETAKE PHOTO, dengan petua khusus",
            ],
            [
              "AI_UNAVAILABLE",
              "service_unavailable",
              "AI CHECK UNAVAILABLE",
            ],
            [
              "AI_UNCERTAIN atau CLIENT_RULE_INSUFFICIENT",
              "needs_human",
              "CHECK MANUALLY",
            ],
          ],
        },
        "Perbezaan yang mesti kekal dalam paparan awam ialah gangguan servis. Sebelum 20 September, tiga situasi tiba sebagai UNCLEAR dalam kotak ambar yang sama. Ini bermakna gangguan servis kelihatan seperti foto yang buruk, dan seseorang akan disuruh mengambil semula foto yang sebenarnya baik. Gangguan servis kini menyatakan masalah siapa.",
      ],
    },
    {
      "heading": "Perubahan perkataan yang penting",
      "body": [
        "Satu perubahan tingkah laku datang bersama ini. Tanpa model aktif, orang awam dahulunya melihat \"perlu semakan manusia\". Perkataan itu membayangkan semakan automatik telah melihat dan gagal membuat keputusan, sedangkan ia langsung tidak melihat. Kini ia memaparkan AI CHECK UNAVAILABLE, mesej untuk masalah di pihak kami di mana fotonya baik.",
        "Ini bukan hipotesis. RPOMS AI tiada model yang diaktifkan dalam production, jadi setiap foto langsung yang melepasi [gerbang kualiti](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) kini mengambil laluan tepat ini. Ia juga belum pernah digunakan pada foto line sebenar.",
      ],
    },
    {
      "heading": "Apa yang ditunjukkan keadaan-keadaan ini dalam penilaian",
      "body": [
        "Pada tiga belas foto rujukan, di bawah gerbang kelayakan, sebelas jawapan ialah UNCLEAR. Keadaan-keadaan itu memecahkannya: lapan AI_UNCERTAIN, dua CLIENT_RULE_INSUFFICIENT dan satu PHOTO_QUALITY_FAILED, di mana model menilai permukaan hanya sebahagiannya kelihatan. Tanpa keadaan, itu hanyalah \"sebelas unclear\", dan reaksi semula jadi ialah melonggarkan sesuatu. Dengan keadaan, lapan menunjuk kepada model dan dua kepada kriteria bertulis. Tiada yang menunjuk kepada enjin peraturan. Prinsip yang sama, iaitu membiarkan sistem menyatakan ia tidak dapat menjawab, dan mengapa, terdapat juga dalam [Membuat LLM Mengaku Kertas Itu Tidak Menyatakannya](/blog/making-an-llm-admit-the-paper-does-not-say).",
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
