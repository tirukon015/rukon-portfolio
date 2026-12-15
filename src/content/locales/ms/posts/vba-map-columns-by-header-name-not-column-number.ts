// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa VBA Saya Memetakan Lajur Mengikut Nama Pengepala, Bukan Nombor Lajur",
  "description": "Satu buku kerja memegang kedua-dua pendekatan: makro event dengan nombor lajur tetap yang tersasar apabila lajur ditambah, dan makro kemas kini yang mencari lajur melalui teks pengepala.",
  "tags": [
    "VBA",
    "Excel",
    "Penyelenggaraan",
    "Scripting.Dictionary",
    "Kod Bar",
    "Kualiti Data",
  ],
  "seoTitle": "VBA: Petakan Lajur Mengikut Nama Pengepala, Bukan Indeks",
  "sections": [
    {
      "heading": "Masalahnya: lajur hamparan berpindah, dan VBA tidak perasan",
      "body": [
        "Buku kerja operasi berubah bentuk semasa orang menggunakannya. Satu pasukan meminta lajur baharu, sekumpulan lajur masa ditambah, satu bahagian dipisahkan. Formula yang menggunakan rujukan berstruktur mengikut lajurnya. VBA yang menyatakan `Cells(r, 32)` tidak. Ia terus menulis ke lajur 32, walau apa pun lajur 32 kini menjadi.",
        "Ini nota penyelenggaraan daripada Stock Tracker dalaman, buku kerja Excel berdaya makro yang saya usahakan dan selenggara (halaman projek: [/work/itms](/work/itms)). Salinan yang saya baca, bertarikh April 2026, kebetulan mengandungi kedua-dua gaya bersebelahan, yang menjadikan perbezaannya luar biasa mudah dilihat. Ia bukan tentang siapa menulis apa. Buku kerja itu melalui banyak versi, dan penyasaran itu ialah jenis yang terkumpul dari semasa ke semasa pada mana-mana indeks tetap.",
      ],
    },
    {
      "heading": "Rupa penyasaran dalam amalan",
      "body": [
        "Makro event buku kerja mengenal pasti lajur mengikut nombor, dengan huruf dalam komen. Perekod status, yang diterangkan dalam [Merekod Setiap Perubahan Status dalam Excel dengan VBA](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time), menyimpan cache setiap baris bagi status terakhir yang direkod. Satu pengendali kecil mencapkan tarikh hari ini apabila status jualan sesuatu unit ditanda:",
        {
          "caption": "Pemalar dan komennya bersetuju antara satu sama lain. Kedua-duanya tidak bersetuju dengan helaian.",
        },
        "Dalam susun atur April 2026, lajur AF hingga AI ialah empat lajur masa dalam peringkat (minit perkakasan, perisian, QC dan e-dagang), dan status jualan serta tarikh jualan berada lebih ke kanan. Lajur telah berpindah, dan nombornya tidak. Hasilnya senyap dan bukan dramatik. Pengendali tarikh jualan mendengar lajur yang kini memegang minit perkakasan. Lajur minit e-dagang, yang berkongsi kedudukannya dengan cache status, mempunyai formulanya dalam hanya sebahagian kecil barisnya, sedangkan tiga lajur saudaranya mempunyai formula dalam setiap baris, dan baris data pertamanya memegang perkataan status dan bukannya nombor. Corak itulah yang anda jangkakan jika perekod telah menulis cache-nya di atas formula. Saya menggambarkannya sebagai konsisten dengan penyasaran, bukan sebagai urutan peristiwa yang disahkan.",
        "Tiada ralat. Itulah masalah sebenar dengan indeks kedudukan: lajur yang salah masih lajur yang sah, jadi makro berjaya melakukan perkara yang salah.",
      ],
    },
    {
      "heading": "Makro yang satu lagi: cari lajur melalui teks pengepalanya",
      "body": [
        "Buku kerja yang sama mempunyai butang Update, ditambah atas permintaan pada Ogos 2025 supaya kakitangan boleh mengimbas unit dan menyunting RAM dan SSD-nya. Ia diolah semula pada Januari 2026 menjadi helaian kemas kini berasingan \"untuk meminimumkan kesilapan manusia\". Makro itu tidak pernah menggunakan nombor lajur untuk data. Ia membaca baris pengepala kedua-dua helaian ke dalam dictionary dan memadankan lajur mengikut nama:",
        {
          "caption": "Dipermudah daripada modul kemas kini tracker itu.",
        },
        "Kemas kini kemudian melalui pengepala helaian input dan menulis setiap nilai ke lajur induk yang mempunyai nama yang sama. Lajur yang wujud pada satu pihak sahaja dilangkau. Memasukkan, membuang atau menyusun semula lajur dalam helaian induk tidak mengubah apa-apa, selagi teks pengepala kekal sama. Lajur kunci juga mempunyai pengawal: jika helaian induk tiada pengepala \"Barcode SKU\", makro berhenti dengan mesej dan bukannya meneka.",
      ],
    },
    {
      "heading": "Tiga peraturan yang menjadikan kemas kini selamat",
      "body": [
        "Pemetaan mengikut nama menghapuskan penyasaran. Tiga lagi peraturan dalam makro yang sama menghalang suntingan rutin daripada memusnahkan data, dan ia patut ditiru bersama:",
        {
          "items": [
            "Jangan sekali-kali menulis ganti kunci. Gelung melangkau lajur barcode SKU walaupun ia muncul pada kedua-dua helaian, jadi suntingan boleh mengubah atribut unit tetapi bukan unit mana ia.",
            "Kosong bermaksud \"tiada perubahan\", bukan \"kosongkan\". Bendera konfigurasi, `OVERWRITE_BLANKS = False`, bermakna sel input yang kosong membiarkan nilai induk tidak diusik. Tanpanya, menyunting satu medan akan memadam setiap medan yang tidak diisi oleh pengguna.",
            "Jangan sekali-kali menulis ke baris formula. Helaian kemas kini mempunyai baris \"nilai semasa\" yang dipacu formula yang mencari SKU yang diimbas, dan baris input yang berasingan. Makro hanya membaca baris input dan hanya menulis ke helaian induk. Satu komen menandakan baris formula sebagai larangan.",
          ],
        },
        {
          "steps": [
            "Imbas SKU ke dalam sel imbasan",
            "Baris semasa dikira semula melalui carian",
            "Baris input diisi awal daripada induk",
            "Pengguna menyunting baris input",
            "Butang Update: padankan pengepala, langkau kunci, langkau sel kosong",
            "Baris input dimuat semula daripada induk",
          ],
          "caption": "Memuat semula selepas penulisan menunjukkan kepada pengguna apa yang sebenarnya disimpan.",
        },
        "Satu event helaian kecil melengkapkan aliran itu. Apabila sel imbasan berubah, ia memaksa pengiraan semula supaya baris carian terkini, kemudian menyalinnya ke baris input. Pengguna bermula daripada nilai sebenar dan bukannya borang kosong.",
      ],
    },
    {
      "heading": "Jika anda mesti menggunakan kedudukan, terbitkannya",
      "body": [
        "Kadangkala kedudukan tidak dapat dielakkan, contohnya di dalam pengendali event yang ketat. Walaupun begitu, ia boleh diterbitkan dan bukannya ditaip. Jika data ialah jadual Excel, `ListObject.ListColumns(\"Sold Status\").Index` memulangkan kedudukan semasa lajur bernama. Jika ia julat biasa, `Application.Match(\"Sold Status\", headerRow, 0)` melakukan perkara yang sama. Carinya sekali pada permulaan prosedur dan gagal dengan jelas jika pengepala tiada, seperti yang dilakukan makro kemas kini untuk kuncinya.",
        "Kosnya ialah satu carian bagi setiap larian. Manfaatnya ialah menamakan semula pengepala, yang dilakukan orang lebih jarang daripada memasukkan lajur, menjadi satu-satunya perubahan yang boleh merosakkan makro, dan ia rosak dengan mesej dan bukannya menulis ke tempat yang salah.",
      ],
    },
    {
      "heading": "Apa yang saya ambil daripadanya",
      "body": [
        "Pengajarannya bukanlah bahawa makro berasaskan kedudukan itu cuai. Ia betul ketika ditulis, dan buku kerja terus berubah di bawahnya, iaitu apa yang dilakukan oleh alat operasi yang aktif. Pengajarannya ialah kontrak makro hamparan patut dibuat dengan pengepala yang boleh dilihat orang, bukan huruf lajur yang tidak dapat mereka lihat. Apabila aliran kerja tracker itu kemudiannya berpindah ke aplikasi web yang dibina oleh pembangun lain di syarikat itu, medan menjadi lajur pangkalan data bernama dan keseluruhan kelas masalah ini hilang. Sehingga itu, peta pengepala ialah cara paling murah untuk mendapatkan sifat yang sama dalam VBA.",
      ],
    },
  ],
};
