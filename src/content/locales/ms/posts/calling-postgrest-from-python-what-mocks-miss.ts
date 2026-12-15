// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memanggil PostgREST Supabase Terus Dari FastAPI: Butiran Yang Tidak Akan Diberitahu Oleh Mock",
  "description": "Backend Python yang berkomunikasi dengan PostgREST Supabase melalui httpx biasa. Susunan terbenam, kiraan dalam header, delete yang memulangkan 200, aksara terpelihara, dan had ujian mock.",
  "tags": [
    "PostgREST",
    "Supabase",
    "Python",
    "httpx",
    "FastAPI",
    "Ujian",
  ],
  "seoTitle": "PostgREST Dari Python: Perangkap dan Ujian",
  "sections": [
    {
      "heading": "Kenapa berkomunikasi terus dengan PostgREST",
      "body": [
        "Supabase mendedahkan PostgreSQL melalui PostgREST, API REST yang dijana daripada skema. Pustaka klien rasmi membalutnya, tetapi dalam [ResearchForge](/work/researchforge) backend FastAPI memanggilnya dengan `httpx` biasa, yang sudah pun menjadi kebergantungan, di sebalik antara muka repositori yang bebas daripada storan. Ini memastikan lapisan data kecil dan eksplisit, dan bermakna setiap konvensyen PostgREST perlu dibetulkan oleh kod itu sendiri. Ini senarai konvensyen yang penting, untuk sesiapa yang melakukan perkara yang sama dari Python atau bahasa lain.",
        "Permintaan dibuat sebagai pengguna yang log masuk: kunci anon projek dalam header `apikey` dan token akses orang itu dalam `Authorization`, jadi Row Level Security terpakai pada setiap pertanyaan. Kunci dan token tidak pernah muncul dalam mesej ralat.",
      ],
    },
    {
      "heading": "Menyusun dan mengehadkan sumber terbenam",
      "body": [
        "Perpustakaan menyenaraikan kertas dengan analisis terkini setiap kertas dibenamkan. Versi pertama meletakkan susunan di dalam select:",
        {},
        "PostgREST menyusun dan mengehadkan sumber terbenam dengan parameter pertanyaan yang berasingan, diawali dengan nama sumber, tidak pernah di dalam kurungan select. Select itu ditolak, repositori memetakan kegagalan umum kepada 502 tepat seperti yang direka, dan My Papers, ruang kerja dan sebahagian proses menyimpan semuanya gagal dalam production. Pembetulannya:",
        {
          "caption": "Daripada src/db/supabase.py, digunakan pada ketiga-tiga tempat panggilan yang membenamkan analisis.",
        },
        "Bentuk yang dibetulkan disemak terhadap instans PostgREST yang aktif dan juga dalam ujian: select lama memulangkan 400 PGRST100 dan yang baharu memulangkan 200. Tiga ujian regresi menyemak bentuk parameter secara terus, kerana mock tidak boleh menolak sintaks yang salah, dan pepijat ini sudah pun sampai ke production sekali.",
      ],
    },
    {
      "heading": "Konvensyen yang mudah tersilap",
      "body": [
        {
          "head": [
            "Kelakuan",
            "Apa yang dilakukan repositori",
          ],
          "rows": [
            [
              "Jumlah kiraan tiada dalam badan respons",
              "Hantar `Prefer: count=exact` dan baca jumlah daripada header `Content-Range`, supaya \"12 daripada 40\" tidak boleh terkurang lapor dengan mengira halaman sahaja",
            ],
            [
              "DELETE yang tidak sepadan dengan apa-apa memulangkan 200 dengan senarai kosong, bukan 404",
              "Anggap hasil kosong sebagai tidak ditemui, supaya memadam kertas orang lain dibaca sebagai \"tiada dalam perpustakaan anda\"",
            ],
            [
              ", . : ( ) adalah terpelihara di dalam nilai penapis",
              "Buangnya daripada input carian, supaya \"et al., 2019\" menjadi carian dan bukannya ralat sintaks atau penapis yang disuntik",
            ],
            [
              "Pelanggaran kunci asing tiba sebagai 23503",
              "Petakan kepada konflik: inilah `ON DELETE RESTRICT` yang menghalang pemadaman kertas yang menjadi asas ulasan tersimpan",
            ],
            [
              "Lajur yang tiada menggagalkan keseluruhan permintaan dengan 42703",
              "Turun satu peringkat skema dan cuba semula, hanya untuk kod itu",
            ],
          ],
        },
        "Baris terakhir mempunyai artikelnya sendiri, [Apabila Kod Dikeluarkan Sebelum Migrasi](/blog/schema-skew-degrade-one-migration-at-a-time), kerana ia memerlukan dua percubaan untuk dibetulkan.",
      ],
    },
    {
      "heading": "Dua penulisan bukan satu transaksi",
      "body": [
        "Menyimpan kertas menulis baris `papers` dan kemudian baris `analyses`, dan menyimpan ulasan merentas kertas menulis ulasan itu dan kemudian pautannya kepada kertas. Melalui REST, itu ialah permintaan berasingan. Jika yang kedua gagal, yang pertama sudah berjaya, dan pengguna melihat entri perpustakaan yang rosak: kertas tanpa analisis, atau ulasan yang tidak menamakan sebarang kertas.",
        "Jadi repositori melakukan pampasan. Apabila penulisan kedua gagal, ia memadam yang pertama dan melontar semula ralat, jadi simpanan itu sama ada berlaku atau tidak. Wajar untuk menyebutnya dengan jujur: ia rollback usaha terbaik, bukan transaksi. Jika pemadaman pampasan itu sendiri gagal, ia dilog sebagai ralat. Untuk entri perpustakaan seorang pengguna, pertukaran itu boleh diterima; untuk wang ia tidak boleh, dan kerja itu sepatutnya diletakkan dalam fungsi pangkalan data.",
      ],
    },
    {
      "heading": "Apa yang dibuktikan oleh 37 ujian mock, dan apa yang tidak",
      "body": [
        "Untuk beberapa ketika, lapisan Supabase tidak pernah dijalankan. Ujian endpoint dijalankan terhadap repositori dalam memori yang memenuhi antara muka yang sama, yang membuktikan API dan kod statusnya tetapi tidak menyatakan apa-apa tentang sama ada lapisan ini membina permintaan yang betul atau membaca balasan dengan betul.",
        "37 ujian menutup jurang itu menggunakan `httpx.MockTransport`, yang memulangkan balasan berbentuk seperti yang didokumenkan oleh PostgREST. Ia menyemak perkara di atas: kedua-dua header pengesahan ditetapkan dan tidak pernah bocor, kiraan dibaca daripada `Content-Range`, aksara terpelihara dibuang, rollback pada penulisan kedua yang gagal, 23503 menjadi konflik, delete kosong menjadi tidak ditemui, dan kertas sesuatu ulasan dipulangkan mengikut susunan pilihan pengguna dengan id yang tiada menggagalkan keseluruhan permintaan.",
        {
          "label": "Had sesuatu mock",
          "text": "Ujian ini membuktikan bahawa, berdasarkan kelakuan PostgREST yang didokumenkan, kod itu betul. Ia tidak membuktikan pangkalan data sebenar berkelakuan begitu. Pepijat susunan terbenam ialah buktinya: ia sampai ke production selepas ujian ini wujud, kerana mock memulangkan apa sahaja yang disuruh dan tidak boleh menolak sintaks yang ditolak oleh pelayan sebenar.",
        },
        "Jurang antara tiruan yang setia dan sistem sebenar ialah jurang yang sama di sebalik [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert), di mana ujian menggantikan Row Level Security dengan stub dan oleh itu tidak dapat melihat bahawa ia dipintas. Ujian unit terhadap kelakuan yang didokumenkan, ditambah semakan langsung yang ringkas terhadap apa-apa yang perlu ditiru oleh tiruan, ialah gabungan yang terbukti kukuh.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
