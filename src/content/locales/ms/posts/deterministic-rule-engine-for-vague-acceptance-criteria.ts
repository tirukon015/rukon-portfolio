// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengekod Kriteria Penerimaan Yang Kabur Tanpa Mereka Ambang",
  "description": "Kriteria yang menyebut panjang, berbilang dan kecil tanpa angka: cara enjin peraturan tulen menggunakan perkataan kabur sebagai kategori, menyusun semakan demi keselamatan dan menjawab UNCLEAR.",
  "tags": [
    "Enjin Peraturan",
    "TypeScript",
    "Peraturan Perniagaan",
    "Fungsi Tulen",
    "Kejuruteraan AI",
    "Pemversian",
  ],
  "seoTitle": "Enjin Peraturan untuk Kriteria Kabur, Tanpa Angka Rekaan",
  "sections": [
    {
      "heading": "Kriteria yang ditulis dalam perkataan, bukan angka",
      "body": [
        "Ini untuk sesiapa yang menukar peraturan penerimaan bertulis klien kepada kod apabila peraturan itu bersifat kualitatif. Dalam [RPOMS AI](/work/rpoms-ai), alat pemeriksaan casing router, kriteria kosmetik tiba sebagai tiga belas foto contoh dengan nota ringkas. Nota itu menggunakan perkataan seperti panjang, berbilang, minimum, kecil dan kelihatan. Tiada satu pun disertai angka. Berapa panjang dikira panjang? Berapa banyak dikira berbilang? Tiada siapa yang menyatakannya.",
        "Langkah yang menggoda ialah memilih angka: katakan calar melebihi sekian milimeter dikira panjang, atau tiga tanda dikira berbilang. Saya tidak melakukannya. Ambang yang saya reka akan kelihatan sama seperti ambang yang telah diluluskan klien, dan setiap keputusan yang dibina atasnya akan membawa keputusan yang tiada siapa buat. Jadi enjin itu bekerja dalam kategori klien, dan di mana contoh-contoh meninggalkan jurang, ia menyatakannya.",
        "Model penglihatan membekalkan pemerhatian dalam kategori yang sama: jenis tanda, kiraan, takat kecil, sederhana atau panjang, dan keterlihatan samar atau jelas. Ia tidak pernah membekalkan keputusan. Pemisahan itu diterangkan dalam [Model Penglihatan Yang Hanya Memerhati](/blog/a-vision-model-that-only-observes). Artikel ini tentang separuh lagi: kod yang membuat keputusan.",
      ],
    },
    {
      "heading": "Fungsi tulen, supaya ia boleh dimainkan semula",
      "body": [
        "`decide()` mengambil hasil kualiti foto, pemerhatian model dan kelayakan model, dan memulangkan keputusan bersama sebab-sebabnya. Ia tidak melakukan I/O, tidak membaca jam dan tidak menggunakan kerawakan. Itu menjadikannya boleh diuji secara menyeluruh, dan bermaksud mana-mana pemeriksaan yang disimpan boleh dimainkan semula melalui versi baharu peraturan untuk melihat apa yang akan berubah.",
        "Setiap keputusan merekodkan versi set peraturan yang digunakan semasa ia dibuat, seperti `erth-rules-1.0.0`. Apabila pentadbir mengubah pangkalan pengetahuan, versi itu mendapat akhiran semakan seperti `+k3`. Dua keputusan dari tarikh berbeza kemudian sentiasa boleh dijejak kepada peraturan tepat yang menghasilkannya.",
      ],
    },
    {
      "heading": "Susunan semakan ialah model keselamatan",
      "body": [
        "Enjin memeriksa setiap cara untuk tidak benar-benar tahu sebelum ia memeriksa apa-apa yang boleh menghasilkan keputusan. Mengikut susunan:",
        {
          "items": [
            "Foto gagal get kualiti: UNCLEAR, ambil semula.",
            "Tiada model, model tidak dapat dihubungi, atau model gagal: UNCLEAR, tidak sekali-kali meneka.",
            "Model menyatakan permukaan tidak kelihatan atau hanya sebahagian kelihatan: UNCLEAR, ambil semula.",
            "Sebarang dapatan di bawah lantai keyakinan 0.5, di mana model melaporkan keyakinan: UNCLEAR.",
            "Hanya selepas itu peraturan digunakan, dan dalamnya penolakan mengatasi kes yang tidak didokumenkan, yang mengatasi penerimaan.",
          ],
        },
        "Susunan terakhir itu penting apabila foto menunjukkan beberapa jenis tanda. Unit dengan satu tanda yang boleh diterima dan satu tanda yang membatalkan kelayakan ditolak. Unit dengan satu tanda yang boleh diterima dan satu tanda yang tidak didokumenkan ialah UNCLEAR, bukan diterima. Penerimaan hanya dicapai apabila tiada apa-apa yang menentangnya.",
      ],
    },
    {
      "heading": "Peraturan sebagai kategori, dengan UNDOCUMENTED sebagai hasil sebenar",
      "body": [
        "Setiap jenis tanda mempunyai peraturan sendiri, dan setiap peraturan boleh memulangkan tiga hasil, bukan dua: ACCEPTABLE, NOT_ACCEPTABLE atau UNDOCUMENTED. UNDOCUMENTED adalah untuk pemerhatian yang jatuh di antara contoh-contoh klien. Secara ringkas, peraturan calar berbunyi seperti ini:",
        {
          "caption": "Dipermudahkan daripada rule() dalam src/lib/erth/decide.ts.",
        },
        "Bacalah berbanding contoh-contohnya. Contoh yang ditolak menunjukkan beberapa calar yang jelas kelihatan, dan satu calar panjang yang kelihatan. Contoh yang diterima menunjukkan satu garis kecil. Jadi beberapa calar jelas ditolak, satu calar panjang yang jelas ditolak, dan satu calar kecil diterima. Calar sederhana, calar panjang yang samar, atau beberapa calar samar tidak sepadan dengan mana-mana contoh. Ia tidak diregangkan ke kategori terdekat. Ia UNDOCUMENTED, dan orang awam melihat \"semak secara manual\".",
        "Pendekatan yang sama digunakan untuk jenis lain. Kemek atau sisa pita ditolak atas kehadirannya, kerana itulah satu-satunya contoh. Beberapa bintik ditolak, tetapi satu bintik tiada contoh dan tidak didokumenkan. Kesan kotoran yang jelas kelihatan ditolak, dan kesan kotoran yang samar dan minimum diterima. \"Tiada apa-apa diperhatikan\" ialah satu-satunya peraturan terbitan: ia diterima kerana tiada syarat penolakan terpakai. Kod merekodkan asas itu secara eksplisit, dan pentadbir boleh mematikannya.",
        "Sebelum mana-mana peraturan dijalankan, dapatan jenis yang sama dikumpulkan dan kiraannya dijumlahkan. Untuk penjelasan awam, dapatan yang sama digabungkan menjadi satu baris dengan kiraan. Model kadangkala menyenaraikan jenis tanda yang sama beberapa kali dan bukannya sekali dengan kiraan, dan keputusan tidak sepatutnya bergantung pada cara ia diungkapkan.",
      ],
    },
    {
      "heading": "Jurang menjadi senarai, bukan tekaan",
      "body": [
        "Setiap kes UNDOCUMENTED sepadan dengan soalan yang dibiarkan terbuka oleh sumber: di mana garis antara kecil dan panjang, berapa banyak tanda dikira berbilang, sama ada tanda samar dikira, sama ada dua tanda yang masing-masing boleh diterima bersama-sama menjadi penolakan, sama ada kemek di satu zon dikira sama seperti di zon lain. Ini ditulis sebagai soalan terbuka dalam paparan pengetahuan admin. Itulah soalan yang perlu dibawa kembali kepada klien.",
        "Itulah sebabnya [keadaan keputusan](/blog/four-kinds-of-unclear-decision-states-for-an-ai-check) memisahkan CLIENT_RULE_INSUFFICIENT, jurang dalam kriteria bertulis, daripada AI_UNCERTAIN, model yang lemah. Dalam penilaian rujukan, dua daripada sebelas jawapan UNCLEAR ialah jurang peraturan. Tiada model boleh menutupnya. Hanya klien yang boleh, dengan menyatakan apa yang mereka maksudkan.",
      ],
    },
    {
      "heading": "Perubahan yang hanya boleh menjadikannya lebih berhati-hati",
      "body": [
        "Pentadbir boleh menyahdayakan kriteria atau melampirkan penjelasan bersumber. Kriteria yang dinyahdayakan tidak memutuskan apa-apa: kes-kesnya menjadi UNDOCUMENTED dan oleh itu UNCLEAR. Sengaja tiada suis yang menukar UNCLEAR kepada keputusan atau membalikkan penolakan kepada penerimaan. Perubahan pengetahuan bersifat append-only, berversi dan diaudit.",
        "Selepas peraturan datang had model. [Get kelayakan](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) menukar sebarang keputusan yang belum dibuktikan oleh model kepada UNCLEAR. Peraturan menyatakan apa maksud pemerhatian itu. Get menyatakan sama ada pemerhatian model ini boleh dipercayai. RPOMS AI tiada model aktif dalam production dan belum digunakan pada foto sebenar dari barisan, jadi buat masa ini enjin hanya dijalankan pada set rujukan dan dalam ujian.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
