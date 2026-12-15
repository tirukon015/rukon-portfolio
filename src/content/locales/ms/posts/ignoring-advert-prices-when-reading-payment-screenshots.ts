// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "RM Mana Satu Bayaran? Mengelaskan Setiap Amaun pada Tangkapan Skrin Resit",
  "description": "Tangkapan skrin bayaran memaparkan caj, baki dan harga iklan selain bayaran itu. Cara SpenDrop melabel setiap nilai RM menggunakan kata kunci dan kedudukan skrin.",
  "tags": [
    "OCR",
    "Apple Vision",
    "Swift",
    "Penghuraian Resit",
    "Touch 'n Go",
    "iOS",
  ],
  "seoTitle": "Memilih Jumlah Sebenar Daripada OCR Resit, Bukan Iklan",
  "sections": [
    {
      "heading": "Skrin bayaran jarang mempunyai satu nombor sahaja",
      "body": [
        "[SpenDrop](/work/spendrop) ialah penjejak perbelanjaan iOS yang saya bina untuk bayaran harian di Malaysia. Anda berkongsi pengesahan bayaran daripada Touch 'n Go, aplikasi bank atau Apple Pay, rangka kerja Vision Apple membaca teks itu pada telefon, dan penghurai berasaskan peraturan mengisi borang semakan. Perkara pertama yang mesti betul bagi penghurai itu ialah amaun, dan itu lebih sukar daripada yang disangka.",
        "Pengesahan pindahan Touch 'n Go boleh membawa sepanduk promosi di bawah bayaran, dengan penghawa dingin berharga RM 450 di bawah pindahan RM 22.00. Resit menyenaraikan subjumlah, caj perkhidmatan, cukai dan jumlah. Skrin bank mungkin memaparkan baki yang tinggal dalam akaun, dan skrin e-dompet mungkin memaparkan cashback. Setiap satu daripadanya ialah nilai RM, dan mana-mana ungkapan nalar yang ditulis untuk mencari bayaran akan menemui kesemuanya.",
        "Artikel ini untuk sesiapa yang mengekstrak jumlah daripada teks OCR, sama ada daripada resit, invois atau tangkapan skrin aplikasi. Pendekatannya mudah: berikan makna kepada setiap amaun dahulu, dan hanya selepas itu pilih satu.",
      ],
    },
    {
      "heading": "Cari setiap calon dahulu",
      "body": [
        "Penghurai tidak mencari amaun itu. Ia mengumpul setiap nilai RM pada setiap baris OCR ke dalam senarai calon. Corak yang digunakan menerima cara skrin Malaysia menulis wang: `RM 22.00`, `RM22.00`, `MYR 22.00`, `22.00 RM`, `RM450` tanpa perpuluhan, `Total:` atau `Jumlah` berlabel diikuti nombor, `-RM12.00` pada pemberitahuan (tanda itu tidak ditangkap, jadi amaun yang disimpan adalah positif), dan perpuluhan tanpa label seperti `12.50`. Nilai mesti melebihi sifar dan kurang daripada 500,000, dan amaun yang sama pada baris yang sama hanya direkodkan sekali.",
        "Setiap calon menyimpan lebih daripada nilainya. Ia menyimpan indeks baris, teks penuh baris itu dan kotak sempadan yang dipulangkan oleh Vision untuk baris tersebut, kerana langkah seterusnya memerlukan ketiga-tiganya.",
      ],
    },
    {
      "heading": "Berikan makna kepada setiap amaun",
      "body": [
        "Setiap calon dilabel dengan salah satu daripada sepuluh jenis semantik. Tujuh daripadanya tidak boleh sekali-kali menjadi bayaran:",
        {
          "head": [
            "Jenis",
            "Boleh jadi bayaran?",
            "Cara ia dikenal pasti",
          ],
          "rows": [
            [
              "Baki",
              "Tidak",
              "perkataan baki atau had kredit pada baris itu atau sebagai label tepat di atasnya, termasuk bahasa Melayu (\"baki akaun\", \"baki tersedia\")",
            ],
            [
              "Iklan",
              "Tidak",
              "perkataan iklan pada baris itu, baris di atas atau di bawah, atau berhampiran bahagian bawah skrin (bahagian seterusnya)",
            ],
            [
              "Caj",
              "Tidak",
              "\"service fee\", \"processing fee\", \"caj perkhidmatan\", serta SST dan GST",
            ],
            [
              "Cashback",
              "Tidak",
              "\"cashback\", \"rebate\", \"rebat\" dan \"duit pulangan\"",
            ],
            [
              "Diskaun",
              "Tidak",
              "\"discount\", \"diskaun\", \"potongan\" dan \"voucher applied\"",
            ],
            [
              "Promosi, harga produk",
              "Tidak",
              "dikhaskan untuk harga promosi dan harga item",
            ],
            [
              "Jumlah",
              "Ya, diutamakan",
              "\"grand total\", \"total paid\", \"jumlah bayaran\"; baris yang mengandungi \"subtotal\" tidak sekali-kali dikira",
            ],
            [
              "Amaun transaksi",
              "Ya",
              "\"amount paid\", \"transfer amount\", \"paid to\", \"jumlah pindahan\", atau amaun tanpa label di sebelah status dan penerima",
            ],
            [
              "Tidak diketahui",
              "Hanya sebagai sandaran",
              "selain itu, diberi skor lebih rendah berhampiran bahagian bawah",
            ],
          ],
          "caption": "Susunan semakan itu penting: baki dahulu, kemudian iklan, caj, cashback dan diskaun, dan hanya selepas itu jumlah dan amaun transaksi.",
        },
        "Susunan itu disengajakan. Baris seperti `Cashback up to RM 5` juga mengandungi amaun dan mungkin perkataan \"total\" di suatu tempat berhampirannya. Menyemak jenis yang dikecualikan dahulu bermakna nilai yang kelihatan seperti caj atau baki tidak akan dinaikkan menjadi jumlah hanya kerana ada kata kunci jumlah berhampiran.",
        "Amaun tanpa label biasa ditemui pada skrin pindahan, di mana nombor besar di bahagian atas langsung tiada label. Bagi amaun ini, penghurai melihat tetingkap dua baris di setiap sisi: amaun di antara status seperti \"Transferred\" atau \"berjaya\" dan label penerima mendapat skor tertinggi, amaun berhampiran salah satunya mendapat skor sedikit lebih rendah, dan amaun dengan awalan mata wang di bahagian atas skrin mendapat skor lebih rendah lagi.",
      ],
    },
    {
      "heading": "Kedudukan ialah isyarat: menggunakan kotak sempadan Vision",
      "body": [
        "Kata kunci sahaja tidak dapat menangkap setiap iklan. Sepanduk ditulis supaya kelihatan seperti kandungan, dan bukan setiap promosi menyebut \"promo\". Persamaan antara mereka ialah tempat ia diletakkan: iklan pada skrin pengesahan bayaran diletakkan di bahagian bawah, di bawah transaksi.",
        "Vision memulangkan kotak sempadan yang dinormalkan untuk setiap baris, dengan titik asal di bahagian kiri bawah. Ini menjadikan ujian kedudukan hanya satu perbandingan:",
        {},
        "Senarai kata kunci iklan mempunyai lebih daripada lima puluh entri, dibina daripada sepanduk sebenar: \"shop now\", \"min spend\", \"lucky draw\", \"terms and conditions\", \"near me\", \"validity:\", dan beberapa nama jenama yang kerap muncul. Perkataan pendek seperti \"ad\", \"ads\", \"promo\" dan \"off\" hanya dipadankan sebagai perkataan penuh, jadi \"address\" atau \"office\" tidak mencetuskannya.",
        "Berada berhampiran bahagian bawah sahaja tidak mencukupi. Jumlah pada resit juga sering berada berhampiran bahagian bawah. Peraturan itu memerlukan kedua-dua kedudukan dan perkataan iklan pada baris di sekelilingnya, sebab itulah jumlah di kaki resit tetap menang.",
      ],
    },
    {
      "heading": "Memilih, dan membenarkan pengguna mengatasinya",
      "body": [
        "Setelah setiap calon mempunyai jenis, yang dikecualikan dibuang dan selebihnya diisih: jumlah mengatasi yang lain, kemudian skor tertinggi. Pada resit sintetik yang digunakan dalam ujian, dengan `Amount: RM50.00`, `Service Fee: RM1.00`, `Total: RM51.00`, `Balance: RM948.00` dan `Cashback: RM5.00`, penghurai memulangkan RM 51.00. Ujian Touch 'n Go dengan iklan RM 450 memulangkan RM 22.00.",
        "Jawapan penghurai ialah cadangan, bukan keputusan. Skrin semakan mengisi terlebih dahulu amaun yang dipilih, dan apabila lebih daripada satu calon sah masih ada, ia memaparkan yang lain sebagai cip \"Possible amounts\" sekali ketik bersama labelnya. Nilai yang dikecualikan tidak ditawarkan, jadi harga iklan tidak pernah muncul sebagai pilihan; apabila hanya tinggal satu calon sah, cip itu disembunyikan. Tiada apa-apa yang disimpan sehingga pengguna mengesahkannya.",
        "Ada satu sandaran yang wajar diketahui. Jika setiap calon telah dikecualikan, penghurai tidak berputus asa secara senyap: ia mengambil calon dengan skor tertinggi pada separuh tahap keyakinannya, yang menolak skrin semakan ke keadaan \"Possible Expense Detected\" yang lebih lemah supaya pengguna menyemak dengan lebih teliti.",
        {
          "steps": [
            "Baris OCR Vision dengan kotak sempadan",
            "Kumpul setiap nilai RM",
            "Label setiap satu (baki, iklan, caj, cashback, diskaun, jumlah, amaun)",
            "Buang jenis yang dikecualikan",
            "Jumlah dahulu, kemudian skor tertinggi",
            "Borang semakan dengan alternatif",
          ],
          "caption": "Langkah amaun dalam saluran pemprosesan pada peranti SpenDrop.",
        },
      ],
    },
    {
      "heading": "Di mana ia masih gagal",
      "body": [
        "Resit kertas yang dijajarkan mengikut lajur mematahkan model ini. Pada resit sintetik di mana perkataan TOTAL terletak jauh di sebelah kiri amaunnya, Vision memulangkan \"TOTAL\" dan \"RM 19.08\" sebagai cerapan berasingan. Amaun itu kehilangan labelnya, menjadi calon tanpa label, dan satu item baris mendapat skor lebih tinggi. Skrin semakan memang turun ke \"Possible Expense Detected\", dan kes ini direkodkan sebagai had yang diketahui. Cara baris-baris itu disusun pada mulanya ialah masalah tersendiri, yang dibincangkan dalam nota tentang mengisih teks Vision ke dalam baris.",
        "Peraturan ini dipacu kata kunci, jadi susun atur yang tidak dikenali atau gaya sepanduk baharu akan jatuh kepada tekaan berkeyakinan rendah sehingga peraturan ditambah. Ujian penghurai itu sendiri menggunakan teks OCR sintetik, bermakna ia menguji penghurai, bukan sejauh mana Vision membaca tangkapan skrin sebenar. SpenDrop disahkan pada simulator iOS dan tidak berada di App Store.",
        {
          "label": "Pengajarannya",
          "text": "Susun atur ternyata menjadi isyarat yang lebih kuat daripada teks semata-mata. Jika enjin OCR anda memberikan geometri, simpanlah ia bersama setiap baris sepanjang penghurai, bukan hanya rentetannya.",
        },
        "Idea yang sama, iaitu pengekstrakan mencadangkan dan manusia memutuskan, wujud di seluruh aplikasi ini. [Halaman projek SpenDrop](/work/spendrop) menerangkan saluran pemprosesan penuh, dan [Model Vision yang Hanya Memerhati](/blog/a-vision-model-that-only-observes) menggunakan prinsip yang sama pada sistem yang berbeza.",
      ],
    },
  ],
};
