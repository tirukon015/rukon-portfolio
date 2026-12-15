// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Cubaan Semula yang Tidak Anda Tulis: Had Kadar LLM dan Retry Tersembunyi SDK",
  "description": "Retry lalai pustaka klien mengubah satu analisis yang dihadkan kadar menjadi dua belas permintaan terhadap peringkat percuma dua puluh. Membuang permintaan dan memulangkan 429 dengan Retry-After.",
  "tags": [
    "LLM",
    "Had Kadar",
    "Retry-After",
    "FastAPI",
    "CORS",
    "Python",
  ],
  "seoTitle": "429 LLM, Retry SDK Tersembunyi dan Retry-After",
  "sections": [
    {
      "heading": "Masalahnya: had kadar yang melaporkan dirinya sebagai pepijat",
      "body": [
        "Artikel ini untuk sesiapa yang memanggil model yang dihoskan dengan kuota kecil dan melihat ralat had kadar lebih kerap daripada yang boleh dijelaskan oleh trafik mereka. Dalam [ResearchForge](/work/researchforge), projek universiti yang menganalisis kertas penyelidikan dengan tiga panggilan model bagi setiap muat naik, simptom pertama ialah ralat production yang berbunyi \"Unexpected generation failure: Error code: 429\". Ia kelihatan seperti kecacatan dalam aplikasi dan bukannya kuota yang boleh ditangani oleh pengendali.",
        "Pada masa itu penyedianya ialah Google Gemini, yang sejak itu telah dibuang daripada ResearchForge dan digantikan dengan Anthropic dan Groq. Namun mekanismenya umum, begitu juga pembetulannya.",
      ],
    },
    {
      "heading": "Dua punca, kedua-duanya bukan dalam kod saya",
      "body": [
        "Punca pertama ialah pengecaman ralat. Klien Gemini yang digunakan untuk panggilan ini menimbulkan ralat daripada modul peribadi yang kelas `APIError`nya ialah kelas berbeza daripada kelas awam yang dipadankan oleh kod. Tiada ralat daripada laluan itu pernah dikenal pasti, termasuk kunci API yang ditolak, yang akan dilaporkan sebagai 502 generik dan bukannya 503 yang dikhaskan untuk \"pengendali mesti membaiki deployment\". Mengimport kelas peribadi itu akan membaiki simptomnya sehingga keluaran SDK seterusnya. Sebaliknya, ralat dikenal pasti mengikut sifatnya, iaitu status HTTPnya, yang didedahkan oleh kedua-dua hierarki kelas, dengan kegagalan sambungan dipadankan sepanjang rantaian `__cause__` exception itu.",
        "Punca kedua lebih teruk: retry sudah wujud, dan itulah masalahnya. Lapisan klien itu mencuba semula respons 408, 409, 429 dan 5xx secara lalai, sehingga tiga kali. Satu analisis ialah tiga panggilan berturutan, jadi satu analisis yang dihadkan kadar boleh menghantar dua belas permintaan terhadap peringkat percuma dua puluh, mengubah had sementara menjadi had yang habis. Dan retry itu buta: ia membaca pengepala `Retry-After` tetapi bukan kelewatan retry yang sebenarnya diletakkan oleh API dalam badan respons 429nya, jadi klien tidur setengah saat apabila API meminta empat puluh empat.",
      ],
    },
    {
      "heading": "Pembetulannya membuang permintaan, bukan menambahnya",
      "body": [
        {
          "items": [
            "429 dikeluarkan sepenuhnya daripada set yang boleh dicuba semula oleh SDK. 5xx mengekalkan satu retry, kerana ralat pelayan sementara di tengah analisis adalah nyata, boleh dipulihkan, dan tidak menggunakan kuota apabila berjaya.",
            "Had kadar dicuba semula paling banyak sekali, dan hanya dengan alasan yang jelas: penyedia menyatakan kelewatan, kelewatan itu muat dalam had 60 saat, dan bajet menunggu analisis masih mampu menampungnya. Kod mempunyai dua panggilan hantar dan tiada gelung, jadi \"paling banyak sekali\" ialah bentuk kod itu sendiri dan bukannya pembilang yang boleh disalah urus seseorang.",
            "Kuota yang habis tidak sekali-kali dicuba semula. Kuota harian, atau kelewatan yang terlalu lama untuk ditunggu, dianggap telah habis, kerana permintaan kedua terhadap peruntukan yang habis tidak boleh berjaya.",
            "429 tanpa kelewatan yang dinyatakan dilaporkan sebagai had kadar dengan tempoh yang tidak diketahui. Kelewatan retry kekal kosong dan bukannya menjadi tekaan yang akan dikira detik oleh antara muka.",
          ],
        },
        "Kes terburuk bagi setiap laluan yang dihadkan kadar menjadi dua permintaan, berbanding empat bagi lalai SDK. Sama ada pustaka klien lain mencuba semula secara lalai wajar disemak bagi setiap penyedia yang anda gunakan; penyedia Anthropic dalam ResearchForge, sebagai contoh, mengekalkan retry terhad SDK itu sendiri, dan kodnya menyatakan demikian.",
      ],
    },
    {
      "heading": "Ralat had kadar yang neutral vendor",
      "body": [
        "Lapisan penyedia menimbulkan satu exception milik projek untuk setiap vendor, membawa dua fakta yang membawa kepada nasihat berbeza:",
        {
          "caption": "Dipermudahkan daripada src/rag/llm/base.py.",
        },
        "Penyedia Groq mengisinya daripada pengepala `retry-after`, atau daripada pengepala `x-ratelimit-reset-*` Groq yang ditulis seperti `2m59.56s`, dan menanda kuota sebagai habis hanya apabila kelewatan melebihi dua minit atau mesej menyebut had harian. Perbezaan itu penting kerana menyuruh seseorang mencuba semula dalam seminit apabila peringkat percuma hariannya telah habis membazirkan kuota kecil yang masih tinggal.",
        "Had kadar juga bukan alasan untuk menukar vendor secara membuta tuli; peraturan berasingan untuk itu ada dalam [Bila Tidak Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
    {
      "heading": "429, bukan 502, dan pengepala yang benar-benar boleh dibaca pelayar",
      "body": [
        "API kini menjawab had kadar dengan 429 dan bukannya 502. 502 menyatakan upstream rosak; ia tidak rosak, dan hanya satu daripada kedua-duanya berbaloi dicuba semula. Dua pengepala membawa butirannya, ditetapkan hanya daripada apa yang dinyatakan penyedia:",
        {
          "caption": "Daripada src/api/analyze.py.",
        },
        "Satu butiran yang mudah terlepas: pelayar menyembunyikan setiap pengepala respons di luar senarai selamat CORS yang pendek daripada JavaScript, jadi kedua-dua pengepala ditambah pada `expose_headers` middleware CORS FastAPI. Tanpanya, frontend cross-origin akan menerima 429 tanpa cara untuk membaca berapa lama perlu menunggu.",
      ],
    },
    {
      "heading": "Apa yang dilihat pengguna",
      "body": [
        "Frontend mempunyai jenis ralat \"dihadkan kadar\" yang berasingan, jadi perkataannya bukan lagi \"ini masalah dengan perkhidmatan AI\". Had sementara memaparkan kiraan detik yang diminta penyedia dan menahan butang Analyse sehingga ia tamat. Kuota yang habis menyatakannya dengan jelas dan tidak menawarkan retry. Tanpa kelewatan yang dinyatakan, butang kekal aktif dan notis meminta satu percubaan, kerana menyahdayakannya selama-lamanya akan menyebabkan pengguna terkandas. PDF yang disediakan kekal selepas setiap kegagalan, jadi tiada apa-apa yang perlu dimuat naik semula.",
        "Tindakan analisis juga mendapat kawalan in-flight yang disimpan dalam ref React. Butang itu dinyahlekap semasa bekerja, tetapi itu akibat rendering; dua klik dalam satu batch React akan sama-sama melepasi flag state, dan setiap pendua menelan kos tiga panggilan model.",
        "Kemudian, penilaian menemui had yang tidak dapat dibantu oleh mana-mana dasar retry, kerana satu permintaan lebih besar daripada keseluruhan peruntukan seminit. Kes itu diterangkan dalam [kajian kes ResearchForge](/work/researchforge/case-study) dan dalam [Apabila Had Token Seminit Lebih Kecil Daripada Satu Permintaan](/blog/free-tier-token-limit-smaller-than-one-request).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
