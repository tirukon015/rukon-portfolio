// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membuat LLM Mengaku Kertas Kajian Tidak Menyatakannya",
  "description": "Kegagalan berbahaya alat AI peringkas bukan jawapan kosong, tetapi jawapan munasabah tentang bahagian yang tiada dalam sumber. Menguatkuasakan asas sumber dalam empat lapisan.",
  "tags": [
    "LLM",
    "Kejuruteraan AI",
    "Output Berstruktur",
    "FastAPI",
    "Python",
  ],
  "sections": [
    {
      "heading": "Kegagalan yang penting",
      "body": [
        "ResearchForge, projek universiti yang saya bina untuk BIT4543 Artificial Intelligence, membaca PDF akademik dan menghasilkan ringkasan berstruktur, analisis jurang penyelidikan, dan kajian literatur tentang kerja terdahulu yang dibincangkan dalam kertas itu. Masalah kejuruteraan yang menarik di situ bukan mendapatkan jawapan yang baik. Model memang pandai memberikan jawapan yang baik.",
        "Masalahnya ialah apa yang berlaku pada kertas yang tidak mengandungi apa yang anda minta. Berikan kertas pendirian kepada sesuatu yang telah diarahkan untuk mengekstrak metodologi, dan ia tidak akan memulangkan kosong. Ia akan memulangkan metodologi: lancar, berstruktur, berhati-hati sewajarnya, dan direka-reka.",
        "Bagi alat penyelidikan, kegagalan itu lebih teruk daripada tiada jawapan, kerana ia tidak dapat dibezakan daripada jawapan yang betul melainkan pembaca sudah mengetahui kertas itu. Dan pembaca yang sudah mengetahui kertas itu tidak memerlukan alat tersebut.",
      ],
    },
    {
      "heading": "Mengapa prompt tidak mencukupi",
      "body": [
        "Respons yang jelas ialah memasukkannya dalam system prompt. Gunakan kertas itu sahaja. Nyatakan jika kertas tidak menyokong sesuatu bahagian. Itu perlu tetapi jauh daripada mencukupi, kerana arahan prompt ialah keutamaan yang dinyatakan dalam saluran yang sama dengan semua perkara lain yang bersaing untuk perhatian model.",
        "Lebih penting lagi, prompt tidak memberi model sebarang bentuk untuk menolak. Jika format respons mempunyai medan metodologi dan tiada cara untuk menyatakan 'tiada', maka laluan paling murah ke jawapan yang sah ialah mengisinya. Anda telah membina struktur di mana kejujuran tiada perwakilan.",
        "Jadi peraturan itu dikuatkuasakan dalam empat lapisan dan bukannya diminta sekali: prompt, skema, pengesahan semasa dipulangkan, dan membuang apa-apa yang gagal.",
      ],
    },
    {
      "heading": "Skema mempunyai tempat untuk 'tidak'",
      "body": [
        "Setiap model respons membawa medan eksplisit untuk menolak. Ada senarai yang menamakan mana-mana bahagian yang tidak disokong oleh kertas, dan boolean serta penjelasan untuk kes di mana keseluruhan analisis langsung tidak boleh disandarkan pada sumber.",
        "Itulah mekanisme sebenarnya. Bukan arahan, tetapi ruang yang disediakan. Apabila diberi slot berstruktur yang bermaksud 'kertas ini tiada bahagian metodologi', model akan menggunakannya, kerana ia kini jawapan sah yang paling murah dan bukannya jawapan tidak sah.",
        "Model respons ditukar kepada JSON Schema dan diserahkan kepada model sebagai format output yang diwajibkan, dengan sifat tambahan dilarang. Setiap balasan disahkan semasa dipulangkan, dan jawapan yang terpotong atau cacat ditolak terus dan bukannya dipaparkan sebahagian. Analisis separuh dihurai yang dipaparkan seolah-olah lengkap ialah pembohongan yang sama jenis dengan analisis yang direka-reka.",
      ],
    },
    {
      "heading": "Sahkan, kemudian buang dan bukannya baiki",
      "body": [
        "Setiap balasan disahkan terhadap skema yang diisytiharkan semasa dipulangkan. Lapisan yang menjadikannya bermakna ialah apa yang berlaku seterusnya: output yang gagal pengesahan ditolak terus, bukan ditampal menjadi sesuatu yang boleh dipaparkan. Analisis separa sah yang dibaiki oleh sistem ialah analisis yang direka-reka, iaitu tepat apa yang dilarang oleh dakwaan berasaskan sumber.",
        "Lapisan terakhir ialah yang paling mudah dilangkau dan paling sukar dijustifikasikan untuk dilangkau. Antara muka memaparkan medan penolakan.",
        "Jika model menyatakan sesuatu bahagian tidak disokong, pembaca melihat bahawa bahagian itu tidak disokong. Medan itu tidak ditelan, tidak dipaparkan sebagai keadaan kosong yang kelihatan seperti kegagalan memuatkan, tidak disorokkan di sebalik pendedahan. Itulah jawapannya.",
        "Medan skema yang tidak dipaparkan oleh sesiapa ialah medan skema yang tidak boleh diharapkan oleh sesiapa, dan ia juga jemputan senyap untuk berhenti mengisinya dengan betul. Memaparkannya menutup kitaran antara apa yang diminta daripada model dan apa yang benar-benar diterima pengguna.",
      ],
    },
    {
      "heading": "Tiga panggilan, bukan satu",
      "body": [
        "Ringkasan, analisis jurang dan kajian literatur dijalankan sebagai tiga panggilan model berasingan dan bukannya satu panggilan yang memulangkan tiga objek.",
        "Ia tugas berbeza dengan peraturan bukti yang berbeza. Memisahkannya bermakna kegagalan pada satu tidak merosakkan yang lain, dan setiap prompt boleh diperbaiki tanpa ujian regresi pada dua yang lain.",
        "Ia dijalankan secara berturutan dan bukannya selari, dengan sengaja. Menyelarikannya akan menggandakan tiga kali beban had kadar puncak untuk memenangi latensi yang tidak disedari sesiapa pada satu muat naik. Itu pertukaran yang buruk, dan ia sering dibuat secara lalai.",
      ],
    },
    {
      "heading": "Bukti di sebelah setiap dakwaan",
      "body": [
        "Khusus untuk analisis jurang, setiap jurang yang dikenal pasti dipulangkan bersama perkataan dalam kertas yang menyokong penamaannya sebagai jurang, dan dipaparkan sedemikian.",
        "Ini idea yang sama pada satu tahap lebih tinggi. Jurang yang disertakan buktinya boleh disemak dalam kira-kira empat saat: baca petikan itu, putuskan sama ada ia bermaksud apa yang dikatakan alat itu. Jurang tanpa bukti ialah sesuatu yang anda sama ada percaya atau tidak, tanpa pilihan ketiga.",
        "Perbezaan itu, antara output yang boleh anda sahkan dan output yang mesti anda percayai, ialah sebahagian besar yang membezakan ciri AI yang bertahan apabila berdepan pengguna yang skeptikal daripada ciri yang hanya digunakan dua kali. Apa yang perlu dilakukan apabila penyedia itu sendiri gagal ialah masalah berasingan, yang dibincangkan dalam [Bila Tidak Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
