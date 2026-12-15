// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kenapa Setiap Foto Sebenar Tamat Masa: Mengehadkan Input Vision pada 896 px Untuk Muat dalam Fungsi 60 Saat",
  "description": "Foto telefon bersaiz penuh tidak pernah mendapat jawapan daripada model vision RPOMS AI. Kos pengekodan meningkat lebih pantas daripada bilangan piksel; had pada skala yang dinilai menurunkan 114 s kepada 38 s.",
  "tags": [
    "Model Vision",
    "Qwen2.5-VL",
    "Kependaman",
    "Vercel Functions",
    "Pemprosesan Imej",
    "Tamat Masa",
  ],
  "seoTitle": "Saiz Imej Model Vision lawan Had Masa Serverless",
  "sections": [
    {
      "heading": "Pepijatnya: setiap foto sebenar menjadi \"AI tidak tersedia\"",
      "body": [
        "Ini untuk sesiapa yang memanggil model vision-language daripada permintaan yang mempunyai had masa ketat, seperti fungsi serverless. [RPOMS AI](/work/rpoms-ai) menjalankan semakan awamnya dalam fungsi Vercel dengan `maxDuration = 60`. Di dalamnya, panggilan model ke Qwen2.5-VL 7B yang dihoskan sendiri mempunyai had masa 45 saat.",
        "Sehingga 22 September 2026, saluran paip menghantar foto yang dimuat naik kepada model seadanya. Halaman awam mengecilkan foto dalam pelayar kepada paling besar 1600 px pada sisi panjang. Foto sebesar itu mengambil kira-kira 114 saat untuk dianalisis, jadi setiap foto telefon bersaiz penuh yang sebenar mencecah had masa dan dijawab \"AI tidak tersedia\" tanpa pernah dinilai.",
        "Tiada siapa perasan kerana setiap analisis yang berjaya sebelum itu menggunakan tiga belas imej rujukan, yang diekstrak daripada hamparan dan bersaiz kecil. Ujian lulus, penilaian rujukan berjalan, dan laluan yang akan diambil oleh pengguna sebenar tidak pernah sekali pun berjaya.",
      ],
    },
    {
      "heading": "Kos pengekodan meningkat lebih pantas daripada bilangan piksel",
      "body": [
        "Saya mengukur kandungan yang sama pada dua saiz pada hos inferens Windows (Intel Iris Xe melalui Vulkan):",
        {
          "head": [
            "Imej",
            "Piksel",
            "Token imej",
            "Pengekodan",
            "Jumlah",
          ],
          "rows": [
            [
              "Foto rujukan seperti yang diekstrak",
              "356k",
              "1,454",
              "27 s",
              "38 s",
            ],
            [
              "Kandungan yang sama pada 1600 px",
              "2,366k",
              "3,421",
              "97 s",
              "114 s",
            ],
          ],
        },
        "Bilangan token meningkat kira-kira 2.4 kali, tetapi masa pengekodan meningkat kira-kira 3.6 kali. Pada GPU bersepadu yang sudah tepu, pengekodan imej mendominasi kos setiap permintaan. Jadi saiz imej ialah kawalan kependaman utama yang anda ada.",
      ],
    },
    {
      "heading": "Memilih 896 px, dan kenapa nombor itu",
      "body": [
        "Pembetulannya mengehadkan apa yang ditunjukkan kepada model pada 896 px di sisi panjang. Nombor itu bukan sembarangan, atas tiga sebab.",
        {
          "items": [
            "Ia skala yang digunakan semasa model dinilai. Tiga belas rujukan berjulat dari 422 hingga 921 px pada sisi panjang, dan 896 berada sedikit di bawah yang terbesar. Dua belas daripada tiga belas melepasi had tanpa diubah, jadi penilaian yang melayakkan model masih menggambarkan apa yang dilihat model dalam production.",
            "Ia 32 × 28. Qwen2.5-VL bekerja pada tampalan 28 piksel, jadi sisi yang dihadkan jatuh tepat pada grid token.",
            "Ia muat dalam bajet masa. Foto 1365 × 1600 yang belum pernah dilihat, dihadkan kepada 764 × 896, menghasilkan 1,450 token, mengambil 27.2 s untuk dikod dan 10.3 s untuk dijana, dan selesai dalam 38.2 s.",
          ],
        },
        {
          "caption": "Daripada src/lib/analysis/encode.ts. Satu ujian memastikan dua belas daripada tiga belas rujukan sampai kepada model bait demi bait.",
        },
        "Cabang bait demi bait itu lebih penting daripada yang disangka. Jika setiap imej dikod semula, malah rujukan pun akan berubah sedikit, dan kelayakan yang diukur padanya akan menggambarkan input yang berbeza. Melepaskan imej kecil tanpa diubah memastikan apa yang dinilai sama dengan apa yang berjalan.",
      ],
    },
    {
      "heading": "Had masa, dan kenapa ia tidak boleh dinaikkan begitu sahaja",
      "body": [
        "Dengan had saiz itu, foto baharu mengambil median 41 saat, dan foto pertama selepas model dinyahmuat menambah kira-kira 6 saat. Had masa 45 saat oleh itu menggagalkan permintaan biasa di hujung taburan, jadi ia dinaikkan kepada 50 saat. Ia tidak boleh dinaikkan lagi. Fungsi itu mempunyai 60 saat kesemuanya, dan ia melakukan kerja pangkalan data di kedua-dua belah panggilan model: kiraan had kadar sebelum, dan menyimpan semakan serta foto selepas.",
        "Walaupun pada 50 saat, sesetengah foto tidak akan sempat. Jawapan yang panjang, seperti satu foto yang jawapannya menyenaraikan \"calar\" lapan kali dan mengambil 82 saat, masih melebihi had. Ia dilaporkan sebagai tidak tersedia. Ia tidak diteka. Penghala yang paling rosak paling berkemungkinan mencecah had ini. Itu ditulis sebagai had yang diketahui, tidak disembunyikan.",
      ],
    },
    {
      "heading": "Apa kos had saiz itu",
      "body": [
        "Ia dinyatakan dalam komen kod dan saya akan mengulanginya di sini: foto 1600 px kehilangan separuh resolusi linearnya sebelum model melihatnya, dan calar halus serambut mungkin hilang bersamanya. Alternatifnya bukan jawapan yang lebih tajam. Ia ialah tiada jawapan langsung.",
        "Pembetulan itu juga menyelesaikan masalah masa tanpa menyelesaikan ketepatan. Dalam penilaian yang sama, salinan bersaiz penuh bagi satu rujukan yang diterima kembali dalam had masa, tetapi model menilai permukaannya hanya kelihatan sebahagian, jadi jawapannya ialah \"ambil semula\". Masa kini dalam bajet. Sama ada model melihat dengan cukup baik ialah soalan berasingan, yang diterangkan dalam [Model Vision Yang Hanya Memerhati](/blog/a-vision-model-that-only-observes).",
        "Foto yang disimpan dikendalikan secara berasingan. Salinan yang disimpan untuk semakan pentadbir dikod semula sehingga 1600 px, jadi penyemak manusia masih mendapat imej yang lebih besar.",
      ],
    },
    {
      "heading": "Jika had saiz tidak mencukupi",
      "body": [
        "Pembetulan struktur ialah berhenti menjadikan inferens segerak: terima foto, pulangkan serta-merta, dan biarkan halaman meninjau hasilnya. Itu membuang siling 60 saat sepenuhnya, dengan kos baris gilir dan endpoint status. Ia direkod sebagai pilihan pertama untuk dipertimbangkan jika hos masa depan ternyata lebih perlahan daripada yang ini. Ia belum dibina.",
        "Buat masa ini, RPOMS AI tiada model yang aktif dalam production dan belum digunakan pada foto barisan sebenar, jadi pembetulan ini telah disahkan pada hos pembangunan, bukan di bawah trafik sebenar. Kaedah pengukuran di sebalik nombor-nombor ini terdapat dalam [nota penanda aras imej di-cache](/blog/benchmarking-ollama-vision-models-the-cached-image-trap), dan hos itu sendiri dalam [Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan).",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
