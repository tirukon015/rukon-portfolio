// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengesahkan Laman Statik yang Anda Bina Sendiri",
  "description": "HTML tulisan tangan tiada penyemak jenis dan tiada test runner. Pada build production, saya menulis jaminan itu sendiri, sebagai skrip selepas build yang menggagalkan build.",
  "tags": [
    "HTML",
    "Alatan Build",
    "Kualiti",
    "Kebolehcapaian",
    "SEO",
  ],
  "sections": [
    {
      "heading": "Jurang yang tiada siapa sebut",
      "body": [
        "Memilih HTML, CSS dan JavaScript vanilla statik untuk satu halaman biasanya keputusan yang tepat. Ia pantas, tiada permukaan dependency yang berbaloi untuk diserang, dan ia masih boleh di-build dalam lima tahun lagi.",
        "Apa yang anda korbankan biasanya tidak dinyatakan dengan jelas: setiap jaring keselamatan. Tiada penyemak jenis untuk memberitahu anda sesuatu rujukan salah. Tiada ujian komponen untuk menangkap prop yang rosak. Tiada rangka kerja untuk menyedari bahawa perkara yang anda pautkan tidak wujud. Salah taip dalam href hanyalah rentetan yang kebetulan salah, dan tiada apa-apa dalam toolchain yang mempunyai pendapat tentangnya.",
        "Pada halaman dengan seribu baris markup dan berdozen-dozen anchor dalaman, itu bukan risiko teori. Jadi pada halaman utama platform e-waste, jaminan itu ditulis secara manual, sebagai skrip yang berjalan sebagai sebahagian daripada setiap build dan menggagalkannya. Build itu sendiri diterangkan dalam [Membina Semula Prototaip Alat Reka Bentuk sebagai Laman Web Production](/blog/rebuilding-a-design-prototype-as-a-production-website).",
      ],
    },
    {
      "heading": "Apa yang ditolaknya daripada dikeluarkan",
      "body": [
        "Aset yang dirujuk tetapi tiada dalam output build. Kegagalan paling biasa dalam build statik ialah laluan yang betul dalam pokok sumber tetapi salah selepas bundling, dan ia menghasilkan imej rosak dan bukannya ralat.",
        "Pautan dalam halaman atau atribut aria-controls yang menghala ke id yang tidak wujud. Kedua-dua ini ialah kelas pepijat yang sama dan kedua-duanya senyap: pautan tidak berbuat apa-apa, atau kawalan mengumumkan hubungan dengan elemen yang tiada.",
        "Tag head wajib yang tiada. Canonical, description, Open Graph, viewport. Mudah ditambah, mudah hilang dalam suntingan, dan tidak kelihatan sehingga sesuatu di hiliran sudah pun salah.",
        "JSON-LD yang tidak boleh dihuraikan. Data berstruktur ialah satu-satunya bahagian halaman yang pengguna tunggalnya ialah mesin, yang bermakna manusia tidak akan sekali-kali perasan ia rosak. Menghuraikannya semasa build tidak menelan kos dan menutup jurang itu sepenuhnya.",
        "Imej tanpa atribut alt atau tanpa lebar dan tinggi intrinsik. Yang pertama ialah kegagalan kebolehcapaian, yang kedua ialah anjakan susun atur, dan kedua-duanya ialah perkara yang tercicir dalam suntingan yang tergesa-gesa.",
        "Lebih atau kurang daripada tepat satu h1.",
      ],
    },
    {
      "heading": "Semakan yang paling penting",
      "body": [
        "Peraturan terakhir ialah yang akan saya simpan jika saya hanya boleh menyimpan satu: build gagal jika sebarang artifak prototaip terselamat ke dalam output. Binding templat yang tidak diselesaikan, nama kelas yang dijana oleh alat reka bentuk, pengecam dalaman yang mentah.",
        "Ini penting khususnya kerana halaman itu dibina semula daripada eksport alat reka bentuk. Artifak daripada sumber seperti itu tidak kelihatan seperti ralat. Ia kelihatan seperti kandungan. Binding yang tersasar dipaparkan sebagai kurungan kerinting literal di tengah-tengah ayat, dan jika ia berada dalam bahagian yang tiada siapa tatal semasa semakan, ia dikeluarkan dan kekal dikeluarkan.",
        "Peraturan umumnya patut dinyatakan: semakan yang berbaloi untuk diautomasikan ialah semakan yang gagal tanpa kelihatan. Susun atur yang rosak ditemui dalam lima minit oleh orang pertama yang melihat. Tag canonical yang tiada, blok skema yang tidak boleh dihuraikan, binding templat yang terbocor dalam bahagian kelapan belas: semua itu boleh kekal dalam production selama-lamanya, kerana tiada apa-apa tentang halaman itu yang mendedahkannya.",
      ],
    },
    {
      "heading": "Mengapa ia berjalan dalam build, bukan dalam CI",
      "body": [
        "Semakan ini disambungkan ke dalam arahan build itu sendiri dan bukannya berada dalam langkah pipeline yang berasingan. Itu disengajakan. Pengesahan yang boleh anda lupa jalankan ialah pengesahan yang akhirnya akan anda lupa jalankan, dan saat anda paling memerlukannya ialah saat anda tergesa-gesa.",
        "Melampirkannya pada build juga bermakna ia melindungi preview tempatan dan deployment secara sama rata, tanpa sebarang konfigurasi dalam platform hosting. Ada satu arahan, ia sama ada menghasilkan direktori yang boleh di-deploy atau gagal dengan sebab, dan tiada keadaan di antaranya.",
      ],
    },
    {
      "heading": "Mengecilkannya",
      "body": [
        "Ini mungkin hanya beberapa ratus baris Node. Ia bukan rangka kerja dan tidak mahu menjadi satu. Ia menghuraikan HTML yang telah di-build, melalui beberapa penegasan, dan keluar dengan kod bukan sifar beserta mesej yang menamakan elemen yang gagal.",
        "Jika anda mengeluarkan halaman yang dibina secara manual, mulakan dengan tiga semakan: setiap anchor dalaman dapat diselesaikan, setiap imej mempunyai teks alt, dan setiap blok JSON-LD boleh dihuraikan. Tiga semakan itu meliputi sebahagian besar apa yang sebenarnya salah dan ia hanya mengambil masa satu petang.",
        "Intinya bukan senarai khusus itu. Intinya ialah pada projek tanpa sistem jenis, invarian yang anda pedulikan masih wujud. Ia cuma tidak ditulis, dan invarian yang tidak ditulis itulah yang rosak.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
