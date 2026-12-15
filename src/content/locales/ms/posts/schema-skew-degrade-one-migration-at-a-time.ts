// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apabila Kod Dihantar Sebelum Migrasi: Menurunkan Satu Tahap Skema pada Satu Masa",
  "description": "Memilih lajur yang ditambah oleh migrasi yang belum dijalankan menyebabkan PostgREST menggagalkan setiap bacaan pustaka. Pembaikannya turun satu tier migrasi pada satu masa, jadi urutan deploy tidak lagi penting.",
  "tags": [
    "PostgreSQL",
    "PostgREST",
    "Supabase",
    "Migrasi",
    "Deployment",
    "Python",
  ],
  "seoTitle": "Schema Skew: Kod Di-deploy Mendahului Migrasi",
  "sections": [
    {
      "heading": "Masalahnya: kod dan skema tidak berubah pada saat yang sama",
      "body": [
        "Setiap aplikasi dengan pangkalan data mempunyai tempoh di mana kod dan skema tidak sepadan. Migrasi berjalan sebelum deploy, atau selepasnya, atau seseorang terlupa selama sehari. Artikel ini untuk sesiapa yang membaca daripada PostgreSQL melalui PostgREST, termasuk Supabase, di mana tempoh itu boleh menjatuhkan seluruh ciri. Ia ialah regresi yang saya hantar ke pengeluaran dalam [ResearchForge](/work/researchforge) dan dua pembaikan yang diperlukannya.",
      ],
    },
    {
      "heading": "Apa yang rosak: satu lajur yang tiada menggagalkan setiap bacaan",
      "body": [
        "Migrasi 004 menambah empat lajur provenans pada jadual `analyses`: `model_provider`, `fallback_used`, `fallback_provider` dan `processing_time_ms`. Kod yang membaca pustaka penyelidikan dikemas kini untuk memilihnya dalam resource `analyses(...)` yang terbenam, dan di-deploy. Migrasi itu belum dijalankan.",
        "PostgREST tidak mengabaikan lajur yang tidak dapat ditemuinya. Select yang menamakan lajur yang tiada menggagalkan keseluruhan permintaan dengan ralat PostgreSQL 42703, `undefined_column`. Jadi setiap bacaan pustaka memulangkan ralat, backend memetakannya kepada 502, dan My Papers menjadi kosong bagi setiap pengguna. Empat medan metadata telah menjatuhkan keseluruhan pustaka. Ia ditemui di pengeluaran sejurus selepas deploy, bukan semasa semakan.",
      ],
    },
    {
      "heading": "Pembaikan pertama: kesan 42703 dan minta kurang",
      "body": [
        "Repositori kini mengenali ralat itu dengan tepat dan menimbulkan `_SchemaBehindError` dalaman. Laluan bacaan, iaitu menyenaraikan kertas, mengambil satu kertas dan mengambil kertas untuk ulasan, mencuba semula dengan senarai lajur yang lebih lama. Simpanan menggugurkan kunci baharu dan tetap menulis analisis, kerana analisis lebih penting daripada metadata mengenainya.",
        "Dua butiran menghalang pembaikan itu daripada menjadi masalah baharu. Hanya 42703 yang mencetuskan cubaan semula: 400 yang tidak berkaitan masih gagal, jika tidak, pepijat query yang sebenar akan dicuba semula dan dilaporkan sebagai sihat selama-lamanya. Dan penemuan itu diingati dalam pemboleh ubah peringkat modul, jadi ia hanya memakan satu round trip tambahan bagi setiap proses serverless yang panas dan bukannya satu bagi setiap permintaan. Ia hanya pernah turun, kerana lajur tidak boleh berhenti wujud, dan cold start mempelajarinya semula, jadi deploy selepas migrasi mengambil lajur tersebut tanpa sebarang campur tangan.",
      ],
    },
    {
      "heading": "Pepijat kedua: fallback itu semua atau tiada",
      "body": [
        "Beberapa jam kemudian, migrasi 005 akan menambah satu lagi lajur, `cache_hit`. Menyemak sama ada perubahan itu selamat untuk di-deploy sebelum 005 dijalankan menunjukkan kelemahan dalam pembaikan pertama: ia menggugurkan setiap lajur provenans sebaik sahaja mana-mana satu tiada.",
        "Pengeluaran berada tepat dalam keadaan yang mendedahkannya, dengan 004 sudah digunakan dan 005 belum. Bacaan pertama akan gagal pada `cache_hit`, dan cubaan semula akan turut melepaskan empat lajur 004, lajur yang memang ada dalam pangkalan data. Setiap entri dalam My Papers akan kehilangan lencana penyedianya sehingga 005 dijalankan. Ia ditangkap sebelum dihantar.",
      ],
    },
    {
      "heading": "Reka bentuk yang kekal: tier yang dipetakan kepada migrasi",
      "body": [
        "Lajur pilihan dikumpulkan mengikut migrasi yang memperkenalkannya, dan kegagalan turun tepat satu tier:",
        {
          "caption": "Dipermudahkan daripada src/db/supabase.py. Embed meminta lajur asas ditambah tier sehingga tahap semasa.",
        },
        {
          "head": [
            "Tier",
            "Lajur yang diminta",
            "Keadaan pangkalan data yang dilayaninya",
          ],
          "rows": [
            [
              "2",
              "Asas, provenans 004, cache_hit 005",
              "Dimigrasi sepenuhnya",
            ],
            [
              "1",
              "Asas dan provenans 004",
              "004 digunakan, 005 belum",
            ],
            [
              "0",
              "Lajur asas sahaja",
              "Kedua-duanya belum digunakan",
            ],
          ],
        },
        "Operasi tulis mengikut peraturan yang sama. Tier yang tiada dalam pangkalan data diabaikan daripada insert dan bukannya dihantar sebagai NULL, kerana PostgREST juga menolak INSERT yang menamakan lajur yang tidak wujud, dan satu lajur yang tiada akan menggagalkan keseluruhan operasi tulis. Bacaan sudah menggunakan `.get()` untuk medan ini, jadi ketiadaannya tidak berbahaya setelah ia tidak diminta.",
        "Ujian regresi dinamakan `test_only_the_MISSING_tier_is_dropped`. Ia menegaskan bahawa dengan hanya `cache_hit` yang tiada, `model_provider` masih diminta, dan ia gagal terhadap pelaksanaan pertama.",
      ],
    },
    {
      "heading": "Sifat yang berbaloi dimiliki",
      "body": [
        "Dengan tier, kod boleh dihantar sebelum atau selepas migrasi dan tiada urutan yang kehilangan apa-apa yang benar-benar ada dalam pangkalan data. Itulah matlamat yang patut menjadi asas reka bentuk, dan bukannya senarai semak deploy yang menyatakan \"jalankan migrasi dahulu\" dan bergantung pada seseorang mengingatinya. Migrasi tambahan juga membantu: migrasi ResearchForge menambah jadual dan lajur dan bukannya menggugurkannya, jadi kod lama terus berfungsi terhadap skema yang lebih baharu, dan fallback ini meliputi arah sebaliknya.",
        "Ia juga contoh kecil mengapa penyelenggaraan ialah tempat banyak kejuruteraan sebenar berlaku, iaitu hujah dalam [Mengapa Penyelenggaraan Sistem Penting Selepas Deployment](/blog/why-system-maintenance-matters-after-deployment). Cache yang diperkenalkan oleh migrasi 005 diterangkan dalam [Caching Analisis LLM Mengikut Hash Kandungan](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
