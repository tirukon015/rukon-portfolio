// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Get Prestasi Yang Berhenti Memberi Amaran Palsu: Median dan Lantai Hingar",
  "description": "Penanda aras garis dasar lawan semasa menanda regresi pada kod yang sama. Median tiga larian dan peraturan yang mengabaikan metrik kecil menjadikannya get yang boleh dipercayai.",
  "tags": [
    "Penanda aras",
    "Ujian prestasi",
    "CI",
    "Vitest",
    "Git worktree",
    "Ujian regresi",
  ],
  "seoTitle": "Get Regresi Penanda Aras Yang Stabil Dengan Median",
  "sections": [
    {
      "heading": "Get yang gagal pada kod yang tidak berubah",
      "body": [
        "Sebelum kerja semula besar pada [RPOMS Print Engine](/work/rpoms-print-engine) pada 25 September 2026, commit terakhir sebelumnya ditag sebagai garis dasar, dengan satu syarat: kerja semula itu tidak boleh menjadikan laluan perisian lebih perlahan. Untuk menyemaknya, saya menulis alat perbandingan dan get regresi. Pada larian semula, larian tunggal menanda regresi dalam laluan kod yang sama sahaja pada kedua-dua commit.",
        "Jika anda mempunyai semakan prestasi dalam CI yang gagal secara rawak dan dijalankan semula sehingga lulus, nota ini menerangkan kenapa perkara itu berlaku dengan nombor kecil dan dua peraturan yang membaikinya di sini.",
      ],
    },
    {
      "heading": "Cara perbandingan berfungsi",
      "body": [
        "Alat ini membuat checkout tag garis dasar ke dalam git worktree sementara, menyalin fail ujian penanda aras semasa ke dalamnya supaya kedua-dua belah mengukur perkara yang sama, dan memautkan `node_modules` sedia ada dan bukannya memasang semula. Pada Windows, pautan itu ialah directory junction, yang tidak memerlukan keistimewaan khas. Ia menjalankan penanda aras pada garis dasar, membuang worktree, menjalankannya sekali lagi pada working tree, dan menulis laporan Markdown dengan delta bagi setiap metrik.",
        "Penanda aras itu sendiri memacu saluran paip sebenar, daripada imbasan ke pengesanan, templat, render, baris gilir dan penulisan Bluetooth, terhadap pencetak simulasi, pada 1, 10, 25, 50 dan 100 label. Ia merekod sebelas metrik setiap larian: permulaan, pengendalian imbasan, pengesanan, penentuan templat, render, raster, masa menunggu baris gilir, persediaan pencetak, pemindahan baris, jumlah masa kitaran dan label seminit.",
        {
          "label": "Apa nombor-nombor ini",
          "text": "Ia mengukur laluan perisian dengan pencetak simulasi. Kira-kira 1,500 label seminit pada 100 label ialah had atas bagi pihak kami, bukan kelajuan yang akan dilihat oleh sesiapa. Pencetak fizikal jauh lebih perlahan, dan nombor sebenarnya perlu datang daripada perkakasan.",
        },
      ],
    },
    {
      "heading": "Kenapa metrik kecil menipu",
      "body": [
        "Beberapa metrik itu sangat kecil. Me-render label mengambil purata pecahan milisaat setelah panas. Membina raster mengambil satu hingga empat. Pada saiz itu, satu larian didominasi oleh perkara yang tiada kaitan dengan kod: pemanasan JIT pada render pertama, pengumpulan sampah, dan ketaran pemasa dalam pengangkutan simulasi.",
        "Laporan akhir masih menunjukkan rupanya. Dalam larian satu label, langkah raster berubah daripada 2 ms pada garis dasar kepada 4 ms dalam kod baharu. Sebagai peratusan, itu +100%. Sebagai fakta, itu dua milisaat pada satu sampel, pada langkah yang kodnya tidak berubah dengan cara yang penting. Masa render menunjukkan +200% dan +300% pada saiz lain atas sebab yang sama: garis dasarnya hanya beberapa perseratus milisaat.",
        "Get yang membandingkan larian tunggal mengikut peratusan akan menanda perkara itu setiap kali. Dan get yang gagal kerana hingar akan diabaikan, yang lebih teruk daripada tiada get langsung.",
      ],
    },
    {
      "heading": "Dua peraturan",
      "body": [
        "Peraturan pertama: jalankan setiap konfigurasi tiga kali dan bandingkan median. Median tiga larian mengabaikan satu nilai luar dalam mana-mana arah, yang tepat sekali bentuk jeda GC atau JIT yang sejuk.",
        "Peraturan kedua: sesuatu metrik hanya dikira sebagai regresi jika ketiga-tiga syarat ini dipenuhi.",
        {
          "caption": "Daripada alat perbandingan, dinamakan semula supaya mudah dibaca.",
        },
        "Nilai garis dasar mestilah sekurang-kurangnya 10 ms, supaya metrik yang terlalu kecil untuk diukur dengan boleh dipercayai tidak boleh menggagalkan get. Perubahan mestilah lebih daripada 15 peratus, supaya variasi biasa pada nombor yang lebih besar lulus. Dan ia mestilah lebih daripada 5 ms secara mutlak, supaya perubahan 16 peratus pada metrik 12 ms, iaitu 2 ms, juga tidak dikira. Label seminit, di mana lebih tinggi lebih baik, gagal pada penurunan lebih daripada 15 peratus.",
        "Dengan peraturan itu, larian semula lulus. Jumlah kitaran untuk 100 label ialah 3,982 ms pada garis dasar dan 3,968 ms selepas kerja semula, dan setiap jumlah kekal dalam lingkungan kira-kira lima peratus daripada garis dasar. Itulah nombor yang dilindungi oleh get, dan ia cukup besar untuk diukur.",
      ],
    },
    {
      "heading": "Apa yang akan saya kekalkan",
      "body": [
        "Metrik kecil masih ada dalam laporan. Ia berguna untuk dibaca, kerana lonjakan daripada 2 ms kepada 40 ms dalam masa raster wajar diperiksa. Cuma ia tidak menentukan build. Get membuat keputusan berdasarkan apa yang boleh diukur; manusia membaca selebihnya.",
        "Helah worktree ialah bahagian lain yang wajar ditiru. Membandingkan dengan commit bertag pada mesin yang sama, dalam larian yang sama, dengan kod penanda aras yang sama, membuang kebanyakan variasi yang datang daripada membandingkan dengan nombor yang disimpan berminggu-minggu lalu pada perkakasan berbeza.",
        "Semua ini tidak menyatakan apa-apa tentang pencetak fizikal. Mengukurnya ialah kerja berasingan, dengan masa setiap peringkat direkod daripada balasan pencetak itu sendiri, dan diterangkan dalam artikel kemudian tentang instrumentasi saluran paip cetakan.",
      ],
    },
  ],
};
