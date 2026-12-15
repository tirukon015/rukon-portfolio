// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Bila Tidak Patut Beralih kepada Provider AI Lain",
  "description": "Failover automatik antara vendor model mudah dibina dan mudah dibina dengan salah. Kebanyakan ralat tidak sepatutnya mencetuskannya.",
  "tags": [
    "LLM",
    "Kejuruteraan AI",
    "Seni Bina",
    "Kebolehpercayaan",
    "Python",
  ],
  "sections": [
    {
      "heading": "Abstraksi dahulu",
      "body": [
        "ResearchForge, projek universiti yang menjadi asal tulisan ini, menjana output melalui antara muka provider dan bukannya SDK vendor. Servis analisis bergantung pada antara muka itu dan tidak pernah pada vendor, SDK setiap vendor hanya diimport di dalam modul provider masing-masing, dan provider konkrit dibina oleh factory menggunakan import tempatan, jadi menambah vendor tidak pernah memaksa setiap pemanggil mengimport setiap SDK.",
        "Manfaat praktikalnya kecil dan berterusan: menukar vendor utama hanyalah satu pemboleh ubah persekitaran, dan menambah vendor hanyalah satu fail baharu. Manfaat yang lebih besar ialah selebihnya codebase tidak pernah tahu model mana yang sedang ia hubungi, jadi tiada keanehan vendor boleh bocor ke dalam logik analisis dan secara senyap menjadi sesuatu yang diharapkan.",
      ],
    },
    {
      "heading": "Fallback ialah bahagian yang mudah tersilap",
      "body": [
        "Dengan dua provider di belakang satu antara muka, failover automatik hanya kira-kira lima belas baris. Tangkap ralat, cuba yang satu lagi, pulangkan mana-mana yang menjawab. Versi itu lebih teruk daripada tiada fallback langsung.",
        "Sebabnya, kebanyakan ralat tidak khusus kepada vendor. PDF yang gagal validasi akan gagal validasi pada vendor lain juga. Respons yang gagal validasi skema berkemungkinan besar akan gagal lagi. Kunci API yang tiada ialah masalah deployment, dan mencuba vendor kedua menukar ralat konfigurasi yang jelas menjadi ralat yang mengelirukan.",
        "Dalam setiap kes itu, fallback membuta tuli menghabiskan kuota vendor kedua, menggandakan masa menunggu pengguna, dan menghasilkan ralat yang sama pada akhirnya. Ia menukar kegagalan yang pantas dan jelas menjadi kegagalan yang perlahan dan kabur.",
      ],
    },
    {
      "heading": "Peraturan yang kekal",
      "body": [
        "Fallback dicetuskan sekali bagi setiap analisis, dan hanya untuk had kadar atau kegagalan provider sementara.",
        "Kedua-dua itulah keseluruhan kategori yang sah: keadaan yang benar-benar berkaitan dengan vendor itu pada saat itu, dan di mana vendor berbeza munasabah memberikan hasil yang berbeza. Selainnya gagal serta-merta dengan sebab sebenar.",
        "Sekali bagi setiap analisis juga penting. Bukan sekali bagi setiap panggilan model, tetapi sekali bagi setiap analisis. Tiga panggilan berturutan yang masing-masing dibenarkan fallback sendiri ialah permintaan yang boleh melantun antara vendor lima kali sebelum gagal, dan semuanya mesti muat dalam siling fungsi 300 saat.",
      ],
    },
    {
      "heading": "Ralat mesti boleh dibezakan untuk dikendalikan",
      "body": [
        "Tiada satu pun daripada di atas boleh dinyatakan melainkan jenis ralat boleh dibezakan sejak awal, sebab itulah exception vendor dibalut dalam jenis milik projek pada sempadan provider.",
        "Kunci API yang tiada diasingkan daripada kegagalan lain khususnya kerana ia masalah operator dan bukan salah pengguna, dan ia dipetakan kepada kod status yang berbeza. Kod status dipilih supaya frontend boleh membezakan kes tanpa menghuraikan teks mesej: terlalu besar, PDF tidak boleh digunakan, balasan model tidak boleh digunakan, tiada kelayakan dikonfigurasi. Tiada perkara yang dijangka memulangkan 500.",
        "Menghuraikan rentetan ralat vendor untuk menentukan aliran kawalan ialah perkara yang perlu dielakkan di sini. Rentetan itu bukan API, ia berubah tanpa notis, dan peraturan fallback yang dibina atas padanan subrentetan gagal terbuka dengan cara yang paling teruk, pada saat vendor sudah pun menghadapi hari yang buruk.",
      ],
    },
    {
      "heading": "Rekodkan apa yang sebenarnya menjawab",
      "body": [
        "Setiap analisis yang disimpan merekodkan provider dan model mana yang sebenarnya menghasilkannya, sama ada fallback digunakan, dan berapa lama panggilan itu mengambil masa.",
        "Ini ternyata ciri yang paling saya tidak mahu buang. Tanpanya, output yang kelihatan pelik tiada penjelasan, dan 'model mana yang menulis yang ini?' tidak dapat dijawab seminggu kemudian. Dengannya, soalan itu hanyalah satu lajur.",
        "Ia juga menjadikan fallback boleh diperhati dan bukannya tidak kelihatan. Failover senyap tidak dapat dibezakan daripada tiada failover sehinggalah bil tiba, atau sehingga kualiti berubah selama seminggu dan tiada siapa boleh menyatakan sebabnya.",
      ],
    },
    {
      "heading": "Bentuk umumnya",
      "body": [
        "Cuba semula keadaan yang berkaitan dengan vendor. Gagal dengan cepat pada keadaan yang berkaitan dengan permintaan. Balut ralat vendor dalam jenis anda sendiri supaya anda boleh membezakan kedua-duanya. Hadkan cubaan semula pada peringkat operasi pengguna, bukan panggilan individu. Rekodkan apa yang menjawab.",
        "Tiada satu pun daripadanya khusus kepada model bahasa. Ia kejuruteraan kebolehpercayaan biasa, dan satu-satunya sebab ia berbaloi dinyatakan tentang provider LLM ialah kos cubaan semula yang tidak perlu adalah luar biasa tinggi dan luar biasa mudah terlepas pandang. Separuh lagi untuk mempercayai output, iaitu membuat model menyatakan apabila sumber tidak menyokong sesuatu dakwaan, ada dalam [Membuat LLM Mengaku Kertas Itu Tidak Menyatakannya](/blog/making-an-llm-admit-the-paper-does-not-say).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
