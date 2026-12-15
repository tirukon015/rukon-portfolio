// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Model Vision Yang Hanya Memerhati: Membina RPOMS AI Tanpa Membiarkan Model Membuat Keputusan",
  "seoTitle": "Model Vision Yang Hanya Memerhati: Keputusan Kekal pada Peraturan",
  "description": "Pemeriksa permukaan penghala di mana model vision melaporkan apa yang dilihatnya dan enjin peraturan deterministik membuat keputusan. Skor sebenar model terbuka 7B, kawalan imej kosong, dan get keselamatan.",
  "tags": [
    "Penglihatan Komputer",
    "LLM",
    "Ollama",
    "Qwen2.5-VL",
    "Next.js",
    "Penilaian",
  ],
  "sections": [
    {
      "heading": "Tugasan dan kekangannya",
      "body": [
        "RPOMS AI ialah sistem berkaitan dalam ekosistem RPOMS, dibina untuk program baik pulih penghala yang sama tetapi diasingkan sepenuhnya daripada RPOMS itu sendiri: ia tidak pernah menyentuh kod, pangkalan data atau deployment RPOMS. Seseorang mengambil gambar satu permukaan sarung penghala, dan sistem menyemaknya berbanding kriteria penerimaan kosmetik bertulis program itu lalu menjawab ACCEPTABLE, NOT ACCEPTABLE atau UNCLEAR dengan penjelasan ringkas.",
        "Kekangannya ialah kos AI wajib mestilah sifar: tiada API berbayar, tiada GPU sewaan. Itu menolak API vision yang dihoskan yang jelas, dan menjadikan pilihan sebuah model sumber terbuka percuma yang berjalan pada mesin yang kami kawal. Fungsi Vercel tidak boleh memuatkan model berbilang gigabait, jadi laman ini memanggilnya dari luar. Penerangan lanjut di bawah.",
      ],
    },
    {
      "heading": "Pemisahan yang penting",
      "body": [
        "Model vision memerhati. Skema outputnya mempunyai medan untuk jenis kesan, bilangan, keluasan dan kebolehlihatan, dan tiada medan untuk menulis keputusan. Enjin peraturan deterministik yang membuat keputusan, dengan menggunakan kategori program seperti yang ditulis, berversi, tulen dan diuji unit. Di antara kedua-duanya terdapat get kelayakan: model aktif hanya boleh mengeluarkan keputusan yang telah dibuktikannya pada set rujukan, dan selainnya menjadi UNCLEAR, yang dilihat oleh orang awam sebagai \"semak secara manual\".",
        {
          "steps": [
            "Foto",
            "Get kualiti",
            "Model vision (pemerhatian sahaja)",
            "Enjin peraturan (membuat keputusan)",
            "Get kelayakan",
            "Keputusan",
          ],
          "caption": "Satu fungsi melaksanakan aliran ini, digunakan oleh endpoint awam dan oleh larian regresi, jadi apa yang diuji ialah apa yang berjalan.",
        },
        "Ini bukan soal citarasa gaya. Model yang boleh dipujuk untuk memberi sesuatu jawapan tidak boleh sekali-kali menjadi pihak yang menghasilkan jawapan itu. Prinsip yang sama terdapat dalam [ResearchForge](/blog/making-an-llm-admit-the-paper-does-not-say), di mana skema memberi model cara untuk menolak; di sini ia pergi selangkah lagi dan mengambil keputusan daripada model sepenuhnya.",
        "Get kualiti berjalan dahulu dan tidak memanggil sebarang model. Resolusi, kekaburan, kegelapan, dedahan berlebihan, silau, sama ada penghala ada dan cukup besar, sama ada permukaan kosong kelihatan. Foto yang gagal dijawab dengan petua mengambil semula gambar, dan kawalan deterministik ini menangkap setiap imej ujian yang kabur, silau, gelap dan kosong.",
      ],
    },
    {
      "heading": "Tiga belas rujukan, dan tiada ambang yang direka-reka",
      "body": [
        "Kriteria penerimaan program wujud sebagai tiga belas contoh bergambar dalam hamparan, setiap satu dengan nota dan keputusan ya atau tidak. Tiga belas itulah keseluruhan asas bertulisnya. Ia dipin melalui hash, dilindungi oleh trigger pangkalan data yang menolak kemas kini dan pemadaman, dan dianggap sebagai fakta yang telah diputuskan.",
        "Ada dua komplikasi yang perlu diakui. Setiap imej rujukan mempunyai bulatan dan anak panah merah yang dilukis ke dalam pikselnya, jadi imej asal tidak boleh digunakan untuk menilai model; salinan tanpa anotasi diterbitkan daripadanya, juga dipin melalui hash. Dan nota-nota itu menggunakan perkataan seperti \"panjang\", \"berbilang\", \"minimum\" dan \"kecil\" tanpa ambang berangka. Tiada satu pun yang direka-reka. Perkataan itu dikekalkan sebagai kategori program, sempadan antara kategori direkod sebagai tidak didokumenkan, dan apa-apa yang jatuh di antara contoh yang didokumenkan adalah UNCLEAR mengikut reka bentuk.",
      ],
    },
    {
      "heading": "Skor sebenar model itu",
      "body": [
        "Modelnya ialah Qwen2.5-VL 7B di bawah Ollama, berlesen Apache-2.0. Diukur pada tiga belas rujukan dengan anotasi dibuang, prompt yang dikeluarkan memperoleh 3 betul, 6 penerimaan palsu, 1 penolakan palsu dan 3 tidak jelas. Prompt terdahulu pada Apple M4 memperoleh 4 betul dan 5 penerimaan palsu. Perbezaannya berada dalam lingkungan hingar tiga belas contoh, dan kedua-duanya tidak bagus. Pada tiga belas rujukan itu ia melaporkan \"calar\" lapan belas kali, dan merentas tiga prompt ia tidak pernah sekali pun melaporkan kemik atau sisa pita pelekat. Itu had persepsi, dan tiada perubahan pada peraturan boleh membaikinya.",
        {
          "head": [
            "Eksperimen",
            "Hasil",
          ],
          "rows": [
            [
              "Pengesanan kesan deterministik (kesan terang, penindasan lubang udara dan cetakan)",
              "Kira-kira satu perlima kesan yang dikesan jatuh di dalam kecacatan yang dibulatkan. Dikekalkan untuk get kualiti dan sebagai bukti untuk admin sahaja, tidak pernah untuk keputusan.",
            ],
            [
              "Few-shot leave-one-out dengan lapan contoh berlabel",
              "Menolak ketiga-tiga rujukan yang diterima, 30 hingga 160 s setiap foto. Tidak diguna pakai.",
            ],
            [
              "Prompt senarai semak mengikut kategori",
              "Memulangkan kemik, calar berbilang dan kesan putih sebagai tidak rosak. Dihentikan selepas lima rujukan.",
            ],
            [
              "Memangkas foto kepada penghala dahulu",
              "Tiada perubahan pada sepuluh daripada tiga belas; pada satu, ia memotong tepi atas tempat kemik berada. Tidak diguna pakai.",
            ],
          ],
          "caption": "Semua yang dicuba direkod, termasuk yang tidak berjaya, kerana jika tidak, orang seterusnya akan mencubanya lagi.",
        },
        "Jadi tiada model percuma yang kini layak untuk menerima sesuatu unit, dan get kelayakan mengekodkan perkara itu dengan tepat: model ini tidak boleh menjawab ACCEPTABLE langsung, dan boleh menjawab NOT ACCEPTABLE hanya bagi dua kriteria yang digunakannya tanpa kesilapan, iaitu calar berbilang yang kelihatan dan calar panjang yang kelihatan. Di bawah get itu, dalam penilaian terkini pada 22 September, kelakuannya pada rujukan ialah 2 penolakan betul, 11 UNCLEAR dan 0 keputusan salah. Sebelas itu bukan tanda sistem terlalu berhati-hati. Membuang get itu akan menukar lapan daripadanya kepada enam penghala rosak yang diluluskan, demi mendapat satu penerimaan betul.",
      ],
    },
    {
      "heading": "Kawalan yang mengubah prompt",
      "body": [
        "Skor rujukan menyembunyikan ukuran yang lebih berguna. Apabila diberi imej kelabu kosong tanpa sebarang penghala, prompt terdahulu menjawab bahawa permukaan kelihatan sepenuhnya dengan satu calar kecil yang jelas kelihatan, dan tanpa tatabahasa JSON ia mereka enam kecacatan lengkap dengan lokasi. Model yang sama, apabila hanya diminta menerangkan imej itu, menyatakan ia kosong, dan dapat membaca nama jenama pada foto sebenar. Model itu boleh melihat. Prompt itulah yang memimpinnya: ia bermula dengan meminta kerosakan yang boleh dilihat, menghabiskan panjangnya menerangkan jenis-jenis kerosakan, dan membenarkan jawapan kosong dalam klausa di hujungnya.",
        "Prompt yang dikeluarkan menyatakan terlebih dahulu bahawa kebanyakan penghala tidak rosak dan senarai kosong adalah betul, mewajibkan sesuatu kesan ditunjukkan sebelum dilaporkan, dan menamakan ciri produk yang bukan kerosakan. Pada kawalan kosong, ia kini tidak melaporkan apa-apa. Ia tidak memperbaiki skor tiga belas rujukan, dan dokumentasi menyatakan demikian. Apa yang dibuangnya ialah kegagalan yang spesifik dan berbahaya, iaitu melaporkan kerosakan yang tiada, yang paling penting pada foto yang tidak diliputi rujukan: objek yang salah, penutup kanta, bingkai yang gelap.",
      ],
    },
    {
      "heading": "Menjalankan model 7B secara percuma, dan apa kosnya sebagai ganti",
      "body": [
        "Model berjalan di bawah Ollama pada mesin yang kami kawal, kini sebuah komputer riba Windows dengan Intel Core i5 generasi ke-11 dan grafik bersepadu Iris Xe. Laman ini mencapainya melalui gateway dilindungi token di belakang Cloudflare quick tunnel percuma. Gateway menolak setiap permintaan tanpa token, hanya meneruskan panggilan chat dan senarai model bagi model yang dibenarkan, dan melayan satu analisis pada satu masa. Port Ollama sendiri tidak pernah didedahkan, kerana Ollama tidak mempunyai pengesahan sendiri. Apabila mesin atau tunnel dimatikan, laman ini terus berfungsi: foto disemak kualitinya, disimpan untuk semakan dan dijawab \"perlu semakan manusia\".",
        "Kos yang menggantikan wang ialah masa. Ollama secara lalai mengabaikan GPU bersepadu, yang menyebabkan model berjalan pada CPU dengan 119 saat setiap foto. Mengaktifkan GPU bersepadu melalui Vulkan menurunkan foto baharu kepada median 41 saat, julat 38 hingga 82, dengan kira-kira 28 saat daripadanya untuk mengekod imej. Disampel setiap saat merentas sepuluh foto, GPU lebih separuh sibuk dalam 198 daripada 200 saat. Semakan awam berjalan dalam had fungsi 60 saat dengan 50 saat diperuntukkan untuk model, jadi ini hampir ke had, dan foto telefon bersaiz penuh dahulu melebihinya sepenuhnya sehingga saluran paip mengehadkan apa yang dilihat model kepada 896 px pada sisi panjang, skala yang digunakan semasa penilaian.",
        {
          "label": "Angka yang salah",
          "text": "Angka terdahulu 21 saat setiap foto datang daripada menghantar imej yang sama dua kali, yang membolehkan Ollama melangkau pengekodan. Tiada pemeriksaan sebenar yang mengulang imej, jadi angka itu tidak pernah terpakai kepada mana-mana pemeriksaan. Ia direkod sebagai pembetulan dan bukannya dipadam.",
        },
      ],
    },
    {
      "heading": "Provenans dan kitaran hayat",
      "body": [
        "Setiap pemeriksaan yang disimpan membawa id model, versi prompt, versi set peraturan, versi set rujukan dan versi penganalisis, jadi keputusan sentiasa boleh dikesan kepada kod dan kriteria tepat yang menghasilkannya. Model bergerak melalui kitaran hayat: calon, penilaian, bayangan, diluluskan, production, bersara; dan model bayangan berjalan selepas setiap semakan awam dengan keputusannya direkod tetapi tidak pernah dipaparkan. Penambahbaikan hanya datang daripada contoh yang telah disahkan secara manual oleh pentadbir; tiada apa-apa yang dipelajari secara automatik.",
        "Kedudukan semasa: infrastrukturnya berfungsi, tetapi kualiti pemeriksaan tidak. Tiada model yang aktif dalam production, dan dokumen status yang jujur menyatakan perkara itu dengan tepat. Apa yang dihasilkan projek ini ialah sistem yang tidak akan berbohong tentang penghala, rekod terukur tentang apa yang boleh dan tidak boleh dilihat oleh model percuma, dan tempat untuk meletakkan model yang lebih baik apabila ia wujud. Bagi alat dalaman yang memutuskan sama ada peralatan layak dihantar, itulah susunan pembinaan yang betul.",
        "Program yang dilayaninya diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
