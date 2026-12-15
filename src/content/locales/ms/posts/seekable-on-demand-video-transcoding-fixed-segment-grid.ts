// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Transcoding Video Atas Permintaan yang Boleh Dilompat: Grid Segmen Tetap dan FFmpeg Boleh Dimulakan Semula",
  "description": "Cara pemain video Neks Cloud membolehkan pelayar melompat ke mana-mana dalam filem yang tidak boleh dinyahkod, tanpa menukar fail dahulu: playlist awal, segmen enam saat dan encoder yang dimulakan semula.",
  "tags": [
    "FFmpeg",
    "HLS",
    "Video",
    "Node.js",
    "TypeScript",
    "Self-Hosting",
  ],
  "seoTitle": "Transcoding HLS Atas Permintaan yang Boleh Dilompat dengan FFmpeg",
  "sections": [
    {
      "heading": "Masalahnya: fail yang tidak boleh dimainkan pelayar, dan penonton yang tidak mahu menunggu",
      "body": [
        "[Neks Cloud](/work/neks-cloud) menyimpan apa sahaja yang saya muat naik, dan sebahagian besarnya ialah video dalam format yang tidak akan dinyahkod oleh pelayar: HEVC dalam container MKV, H.264 10-bit, rakaman MPEG-2 lama. Pelayan perlu menukarnya kepada H.264 untuk pelayar.",
        "Dua cara yang jelas untuk melakukannya gagal dalam ujian yang sama. Menukar keseluruhan fail sebelum dimainkan bermakna menunggu beberapa minit untuk menonton saat pertama. Menstrim output encoder semasa ia dihasilkan bermula dengan cepat, tetapi playlist hanya bertambah sepantas encoder berjalan, jadi penonton tidak boleh melompat ke pertengahan filem dua jam sehingga encoder sampai ke situ.",
        "Apa yang saya mahukan ialah tingkah laku fail yang sudah wujud: buka, seret garis masa ke mana-mana, dan ia dimainkan dari situ dalam beberapa saat.",
      ],
    },
    {
      "heading": "Mula-mula tentukan sama ada perlu transcode atau tidak",
      "body": [
        "Transcoding ialah laluan yang mahal, jadi ia pilihan terakhir. Satu fungsi tulen mengambil apa yang ditemui FFprobe dalam fail dan apa yang pelayar katakan boleh dimainkan, lalu memilih satu daripada tiga jawapan:",
        {
          "head": [
            "Keputusan",
            "Bila",
            "Kos",
          ],
          "rows": [
            [
              "Main terus",
              "Container, video dan audio semuanya boleh dimainkan seadanya",
              "Tiada: fail asal dihidangkan dengan HTTP Range",
            ],
            [
              "Remux",
              "Codec video boleh dimainkan tetapi container atau audio tidak",
              "Rendah: video disalin ke dalam HLS fragmented-MP4, tanpa kehilangan kualiti",
            ],
            [
              "Transcode",
              "Codec tidak boleh dimainkan, atau kualiti lebih rendah, sari kata tertanam atau deinterlacing diminta",
              "Tinggi: video dikod semula kepada H.264",
            ],
          ],
        },
        "Pelayar mengukur keupayaannya sendiri dengan `canPlayType` dan `MediaSource.isTypeSupported` dan menghantarnya sebagai senarai ringkas; pelayan hanya menerima id yang dikenalinya. Oleh sebab keputusan itu fungsi tulen tanpa I/O, ia diliputi oleh ujian unit biasa, enam belas kesemuanya semasa artikel ini ditulis.",
      ],
    },
    {
      "heading": "Terbitkan keseluruhan playlist sebelum mengekod apa-apa",
      "body": [
        "Langkah utamanya ialah playlist tidak datang daripada FFmpeg. Pelayan mengetahui tempoh daripada FFprobe, jadi ia menulis playlist VOD lengkap sendiri, serta-merta: setiap segmen tepat enam saat, bernombor dari sifar, dengan segmen terakhir memegang bakinya. Bagi pemain, ini kelihatan seperti video yang sudah siap. Garis masa penuh panjangnya sejak saat pertama dan setiap kedudukan ialah permintaan yang sah.",
        "Tiada satu pun segmen itu wujud lagi. Setiap satu dihasilkan apabila seseorang memintanya.",
      ],
    },
    {
      "heading": "Apa yang berlaku apabila pemain meminta segmen n?",
      "body": [
        "Setiap permintaan segmen melalui satu method, dan ia mempunyai tiga kesudahan:",
        {
          "caption": "Teras sesi transcode, dipangkas sedikit.",
        },
        "Semasa main balik biasa, pemain meminta segmen mengikut urutan dan encoder sentiasa sedikit di hadapan, jadi permintaan dijawab daripada cakera. Selepas lompatan, segmen yang diminta jauh di luar apa yang akan dicapai oleh encoder yang sedang berjalan dalam masa terdekat, jadi encoder dihentikan dan dimulakan semula pada segmen itu. Segmen yang sudah dikod kekal sah dan digunakan semula jika penonton melompat ke belakang.",
      ],
    },
    {
      "heading": "Memastikan setiap larian jatuh pada grid yang sama",
      "body": [
        "Memulakan semula encoder di tengah fail hanya selamat jika segmen yang ditulisnya sama bait demi bait dengan segmen yang dijanjikan oleh playlist: masa mula yang sama, panjang yang sama, timestamp yang sama. Jika tidak, gambar tersekat-sekat atau audio tergelincir pada setiap lompatan. Tiga argumen FFmpeg melakukan kerja itu:",
        {
          "caption": "Argumen yang mengunci encode yang dimulakan semula pada grid playlist.",
        },
        "Keyframe yang dipaksa itulah yang menjadikan segmen tepat enam saat: HLS hanya boleh memotong pada keyframe, dan tanpanya encoder akan memilih sendiri. Offset timestamp bermakna segmen 400 membawa timestamp bermula pada 2,400 saat sama ada ia dihasilkan oleh encoder yang bermula pada sifar atau yang bermula pada 400. Audio sentiasa dikod semula kepada AAC pada laluan ini, jadi permulaan semula tidak perlu menyambung bingkai audio yang disalin.",
        "Bendera `temp_file` penting untuk semakan di bahagian atas laluan permintaan. Segmen hanya muncul dengan nama sebenarnya setelah ia lengkap, jadi \"fail wujud\" bermakna \"fail sudah siap\". Sebelum permulaan semula, sesi menunggu proses lama keluar supaya ia tidak boleh menulis ganti apa-apa, kemudian membuang fail `.tmp` yang tertinggal.",
      ],
    },
    {
      "heading": "Tidak mengekod filem yang tiada siapa tonton",
      "body": [
        "Encoder yang dibiarkan akan menukar keseluruhan fail sepantas yang dibenarkan perkakasan, yang merupakan kerja sia-sia jika penonton berhenti selepas sepuluh minit. Dua peraturan memastikannya berpada:",
        {
          "items": [
            "Apabila encoder lebih daripada 40 segmen (empat minit) mendahului segmen terakhir yang diminta penonton, proses itu dijeda dengan SIGSTOP. Apabila jaraknya jatuh di bawah 20 segmen, ia disambung semula dengan SIGCONT. Proses yang dijeda tidak menggunakan CPU dan bersambung serta-merta, tidak seperti hentikan dan mula semula.",
            "Apabila tiada siapa meminta segmen selama 90 saat, sesi menghentikan encoder sepenuhnya.",
          ],
        },
        "Transcode dijalankan melalui baris gilir kerja kecil dengan had dua serentak secara lalai, dan segmen yang dijana disimpan dalam cache dengan bajet bait yang membuang media yang paling lama tidak digunakan dahulu. Fail asal hanya dibaca.",
      ],
    },
    {
      "heading": "Gunakan GPU hanya selepas terbukti ia berfungsi",
      "body": [
        "Pelayan mempunyai GPU Intel, dan pengekodan perkakasan ialah perbezaan antara selesa dan cukup-cukup untuk sumber 4K. Tetapi FFmpeg menyenaraikan `h264_vaapi` antara encodernya tidak bermakna peranti, driver dan kebenaran container pada mesin ini benar-benar boleh menjalankannya.",
        "Jadi semasa permulaan, pelayan menjalankan encode ujian satu saat bagi corak ujian yang dijana melalui setiap calon (VAAPI dahulu, kemudian Quick Sync) dan merekodkan yang berjaya. Hanya encoder yang disahkan digunakan. VAAPI diutamakan kerana penyahkodan, penskalaan dan pengekodan semuanya boleh kekal pada GPU. Jika encode perkakasan gagal kemudian pada fail sebenar, sesi itu beralih kepada perisian untuk sepanjang hayatnya dan merekodkan sebabnya dalam log.",
      ],
    },
    {
      "heading": "Had yang saya tahu",
      "body": [
        {
          "items": [
            "Pemain ini versi 0.1.0 dan satu-satunya penggunanya ialah Neks Cloud. Ia dibungkus sebagai tiga library dan digunakan sebagai tarball yang telah dibina; ia tidak diterbitkan ke registry.",
            "SIGSTOP dan SIGCONT ialah isyarat POSIX. Bahagian pelayan berjalan pada Linux dalam container dan saya belum mencubanya di tempat lain.",
            "Ujian pipeline menjalankan FFmpeg sebenar terhadap klip sintetik kecil. Nota projek menggunakan filem HEVC 3.7 GB sebagai kes rujukan, tetapi tiada masa yang direkodkan untuk kependaman lompatan yang boleh dipetik.",
            "Antara muka mempunyai jauh lebih sedikit ujian berbanding pipeline: enam untuk pemain React berbanding empat puluh sembilan untuk enjin keputusan, baris gilir, sari kata dan pipeline.",
            "Tingkah laku merentas pelayar dan pada telefon diterangkan dalam nota pemain dan bukannya disahkan oleh larian automatik.",
          ],
        },
      ],
    },
    {
      "heading": "Apa yang saya pelajari",
      "body": [
        "Pengajaran yang terpakai di luar video ialah memisahkan janji daripada kerja. Playlist ialah janji tentang di mana setiap bahagian akan berada; sebaik janji itu tetap dan deterministik, kerja boleh berlaku dalam apa-apa urutan, ditinggalkan dan disambung semula, dan klien tidak perlu tahu. Idea yang sama mendasari bahagian muat naik projek ini, di mana pelayan memiliki satu offset dan klien hanya bertanya di mana kedudukannya: [muat naik boleh sambung dengan semakan offset](/blog/resumable-chunked-uploads-offset-check-compare-and-set).",
      ],
    },
  ],
  "related": [
    {
      "label": "Neks Cloud",
    },
  ],
};
