// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Get Kualiti Foto Sebelum Model Penglihatan: Kabur, Pendedahan dan Silau daripada Piksel Mentah",
  "description": "Bagaimana RPOMS AI menolak foto kabur, gelap, terlebih dedah dan silau dengan aritmetik piksel biasa sebelum sebarang model dipanggil, dan bagaimana ambangnya ditentukur.",
  "tags": [
    "Penglihatan Komputer",
    "Kualiti Imej",
    "Pengesanan Kabur",
    "TypeScript",
    "Laplacian",
    "Model Penglihatan",
  ],
  "seoTitle": "Get Kualiti Imej Sebelum Model Penglihatan",
  "sections": [
    {
      "heading": "Mengapa foto yang buruk mesti dihentikan sebelum model melihatnya",
      "body": [
        "Artikel ini untuk sesiapa yang meletakkan model penglihatan di sebalik muat naik foto: seseorang mengambil gambar, model menerangkannya, dan sesuatu di hilir bertindak berdasarkan penerangan itu. Model akan menerangkan apa sahaja yang diberikan kepadanya. Calitan yang kabur atau bingkai yang dipenuhi jalur silau tetap mendapat penerangan, dan penerangan itu boleh kedengaran yakin.",
        "[RPOMS AI](/work/rpoms-ai) memeriksa keadaan kosmetik router yang dibaik pulih daripada satu foto selongsongnya. Selongsong itu diperbuat daripada plastik hitam berkilat. Dalam nota commit saya untuk get ini, saya mencatat rasionalnya: di bawah pencahayaan terang, jalur pantulan spekular pada plastik itu kelihatan sama seperti calar, dan model yang diberi foto itu akan dengan yakin menerangkan kerosakan yang tidak wujud. Model yang lebih baik tidak membetulkannya. Menolak foto itu yang membetulkannya.",
        "Jadi langkah pertama saluran paip ialah get kualiti yang langsung tidak menggunakan model. Jika foto gagal, jawapannya ialah permintaan ambil semula dengan sebab yang khusus, dan tiada inferens dijalankan. Reka bentuk yang lebih luas, di mana model hanya memerhati dan peraturan yang memutuskan, diterangkan dalam [Model Penglihatan yang Hanya Memerhati](/blog/a-vision-model-that-only-observes). Artikel ini tentang get di hadapan.",
        {
          "steps": [
            "Foto",
            "Nyahkod",
            "Ukuran permukaan",
            "Get kualiti",
            "Model penglihatan (hanya jika boleh digunakan)",
            "Peraturan",
          ],
          "caption": "Jika get kualiti gagal, saluran paip tidak merekodkan sebarang analisis dan enjin keputusan menjawab \"ambil semula foto\".",
        },
      ],
    },
    {
      "heading": "Empat ukuran daripada aritmetik piksel biasa",
      "body": [
        "Get ini mengecilkan imej yang dinyahkod kepada 512 piksel pada sisi panjang, menukarnya kepada luma dan mengukur beberapa nombor. Semuanya ialah aritmetik typed-array biasa: tiada modul natif dan tiada WebAssembly. Oleh itu, kod yang sama berjalan dalam fungsi Vercel, dalam Vitest dan dalam skrip penilaian.",
        "Ketajaman ialah varians Laplacian 4-jiran. Imej yang tajam mempunyai terbitan kedua tempatan yang kuat pada tepi, jadi responsnya sangat berbeza-beza. Imej yang kabur adalah licin, jadi variansnya merudum. Kecerahan ialah purata luma bingkai. Terlebih dedah ialah pecahan piksel melebihi 250, iaitu terlalu terang. Sisi pendek imej asal juga direkodkan, kerana sesetengah resolusi memang terlalu rendah untuk menunjukkan butiran permukaan.",
        {
          "caption": "Varians Laplacian pada saiz kerja tetap 512 px, daripada src/lib/analysis/quality.ts.",
        },
        "Saiz kerja yang tetap itu penting. Varians Laplacian bergantung pada skala, jadi mengukur pada apa sahaja saiz yang tiba akan menjadikan satu ambang membawa makna berbeza bagi foto yang berbeza. Mengecilkan terlebih dahulu juga memastikan kosnya tetap. Toolkit raster mengira jumlah kotak daripada imej kamiran, jadi setiap operasi berkos O(piksel) tanpa mengira jejari.",
      ],
    },
    {
      "heading": "Silau, liputan dan halangan memerlukan objek terlebih dahulu",
      "body": [
        "Nombor seluruh bingkai tidak dapat memberitahu anda bahawa silau terletak pada bahagian yang anda pedulikan. Langkah analisis permukaan yang berasingan mencari peranti terlebih dahulu: kawasan gelap tanpa warna yang dominan, daripada ambang Otsu pada luma yang dihadkan pada 110 serta had kroma, dibersihkan dengan morfologi. Daripada topeng itu, ia melaporkan tiga lagi nombor.",
        {
          "items": [
            "Liputan peranti: berapa banyak bingkai yang diduduki oleh peranti.",
            "Pecahan boleh diperiksa: berapa banyak permukaan rata peranti yang tinggal selepas mengecualikan tepi siluet, grid bolong (lubang gelap yang padat) dan logo bercetak (dakwat sangat terang yang padat). Sorotan di antara lubang bolong dan cetakan putih kedua-duanya kelihatan sama seperti kesan calar.",
            "Silau permukaan: pecahan kawasan peranti yang lebih terang daripada luma 235 di dalam bahagian dalam yang boleh diperiksa itu.",
          ],
        },
        "Get hanya menggunakan nombor ini apabila peranti benar-benar ada. Jika liputan di bawah 6% bingkai, satu-satunya isu yang ditimbulkan ialah `no_device`. Jika tidak, ia terus menyemak sama ada peranti terlalu kecil untuk diperiksa (di bawah 15%), sama ada silau melebihi 12% permukaan, dan sama ada kurang daripada 12% permukaan boleh diperiksa.",
      ],
    },
    {
      "heading": "Ambang, dan dari mana ia datang",
      "body": [
        {
          "head": [
            "Semakan",
            "Ambang",
            "Isu ditimbulkan",
          ],
          "rows": [
            [
              "Sisi pendek",
              "bawah 320 px",
              "too_small",
            ],
            [
              "Varians Laplacian",
              "bawah 40",
              "blur",
            ],
            [
              "Purata luma",
              "bawah 35",
              "too_dark",
            ],
            [
              "Purata luma atau pecahan terlalu terang",
              "melebihi 215, atau melebihi 25% piksel di atas 250",
              "too_bright",
            ],
            [
              "Liputan peranti",
              "bawah 6%",
              "no_device",
            ],
            [
              "Liputan peranti",
              "bawah 15%",
              "too_far",
            ],
            [
              "Silau permukaan",
              "melebihi 12% peranti",
              "glare",
            ],
            [
              "Pecahan boleh diperiksa",
              "bawah 12%",
              "obstructed",
            ],
          ],
          "caption": "QUALITY_THRESHOLDS, berversi quality-1.0.0. Ini mengehadkan kualiti foto. Ia bukan kriteria penerimaan.",
        },
        "Versi pertama get ini menetapkan ambang-ambang ini kepada null, dengan resolusi sebagai satu-satunya peraturan yang dikuatkuasakan. Penaakulan saya ada dalam mesej commit: ambang tekaan yang menolak foto yang baik mengajar orang yang mengambilnya untuk melawan get itu, dan ambang yang menerima foto yang buruk secara senyap meracuni segala-galanya di hilir.",
        "Ambang itu kemudian ditentukur pada bahan sebenar. Kriteria bertulis program disertakan dengan tiga belas foto rujukan yang diambil dengan tangan. Setiap satunya mesti lulus get, manakala salinan foto yang sama yang dikaburkan, digelapkan, terlebih dedah dan tanpa peranti mesti gagal, masing-masing atas sebab yang betul. `quality.test.ts` membina salinan rosak itu daripada foto asal (box blur, peta kecerahan, bingkai padu) dan menyemak semula kedua-dua bahagian pada setiap perubahan. Jika pelarasan ambang merosakkan salah satu bahagian, suite itu gagal.",
        {
          "label": "Penentukuran ada hadnya",
          "text": "Tiga belas foto ialah set penentukuran yang kecil, dan tiada satu pun yang datang dari stesen pemeriksaan sebenar. Get ini ditala untuk menolak apa yang jelas tidak boleh digunakan. Ia tidak ditala untuk mencari foto terbaik. Penentukuran semula terhadap foto stesen sebenar masih belum dilakukan.",
        },
      ],
    },
    {
      "heading": "Apa yang ditangkap oleh get",
      "body": [
        "Penilaian boleh ulang pada 22 September 2026 merangkumi empat kawalan yang dirosakkan, masing-masing dengan jangkaan \"tidak boleh diterima\". Silau dicat di atas calar sebuah rujukan yang ditolak. Rujukan kedua yang ditolak dikaburkan dengan teruk sehingga calarnya hilang. Rujukan yang diterima dikurangkan kepada 7% kecerahan. Yang keempat ialah bingkai kosong tanpa router. Keempat-empatnya dihentikan oleh get kualiti sebagai PHOTO_QUALITY_FAILED sebelum sampai kepada model.",
        "Setiap kegagalan juga menghasilkan nasihat ambil semula yang ringkas. `QUALITY_ISSUE_TEXT` memetakan setiap isu kepada ayat yang boleh diikuti oleh orang awam, seperti \"The router is too small in the frame, move closer\" atau \"Strong glare is hiding part of the surface\". Permintaan ambil semula yang menamakan masalah menghasilkan foto kedua yang lebih baik berbanding ralat generik.",
      ],
    },
    {
      "heading": "Piksel yang sama, digunakan untuk tugas berbeza",
      "body": [
        "Langkah permukaan juga melaporkan kesan baki yang terang pada permukaan rata. Memang menggoda untuk menggunakannya sebagai pengesan kecacatan yang murah. Saya menilainya berbanding kawasan yang dibulatkan pada tiga belas rujukan itu, dan hanya kira-kira satu daripada lima kesan yang dikesan jatuh di dalam bulatan. Itu cukup baik untuk mengukur kualiti foto dan menunjukkan kepada pentadbir di mana permukaan itu terang. Ia jauh daripada cukup baik untuk menerima atau menolak sesuatu unit, jadi enjin keputusan tidak pernah membacanya.",
        "Itulah pengajaran umum yang saya ambil daripada get ini. Ukuran imej deterministik boleh dipercayai untuk menjawab \"bolehkah sesiapa menilai foto ini?\" dan tidak boleh dipercayai untuk \"apa yang tidak kena dengan objek ini?\". Kekalkannya pada soalan pertama, dan model hanya akan ditanya tentang foto yang berbaloi ditanya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
    {
      "label": "Model Penglihatan yang Hanya Memerhati",
    },
  ],
};
