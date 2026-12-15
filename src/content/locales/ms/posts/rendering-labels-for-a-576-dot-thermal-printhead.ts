// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Daripada Milimeter kepada Titik: Rasterisasi Label 50×30 mm untuk Printhead 576 Titik",
  "description": "Bagaimana templat label dalam milimeter menjadi raster 1-bit untuk printhead terma 300 dpi: geometri, thresholding, kod bar titik penuh dan mengapa sesetengah reka bentuk memerlukan lebih banyak paket Bluetooth.",
  "tags": [
    "Pencetakan terma",
    "Canvas 2D",
    "Kod Bar",
    "Kod QR",
    "Raster",
    "TypeScript",
  ],
  "seoTitle": "Rasterisasi Label untuk Printhead Terma 300 dpi",
  "sections": [
    {
      "heading": "Masalahnya: label direka dalam milimeter, dicetak dalam titik",
      "body": [
        "Pencetak terma langsung tidak memahami fon, imej atau kod bar. Ia memahami baris titik yang sama ada dipanaskan atau tidak. Segala-galanya antara reka bentuk label dan baris tersebut ialah tugas aplikasi. Dalam [RPOMS Print Engine](/work/rpoms-print-engine), tugas itu milik renderer yang menukar templat JSON, diukur dalam milimeter, kepada raster 1-bit tepat yang dicetak oleh NIIMBOT B1 Pro.",
        "Artikel ini untuk sesiapa yang menulis renderer sedemikian untuk pencetak terma kecil: geometri, thresholding, dan pilihan yang menentukan sama ada kod bar boleh diimbas. Cara raster itu kemudian bergerak ke pencetak dibincangkan dalam [artikel protokol B1 Pro](/blog/niimbot-b1-pro-ble-protocol-print-sequence).",
      ],
    },
    {
      "heading": "Geometri label 50 × 30 mm pada 300 dpi",
      "body": [
        "Pada 300 dpi terdapat 300 / 25.4 = 11.81 titik bagi setiap milimeter. Label 50 × 30 mm oleh itu kira-kira 591 × 354 titik. Namun printhead itu selebar 576 titik, kira-kira 48.8 mm. Raster yang sebenarnya dihantar ke pencetak ialah 576 × 354: lebar printhead didarab panjang label.",
        {
          "head": [
            "Kuantiti",
            "Nilai",
          ],
          "rows": [
            [
              "Titik bagi setiap mm",
              "11.81",
            ],
            [
              "Label penuh",
              "591 × 354 titik",
            ],
            [
              "Raster dihantar",
              "576 × 354 titik (72 bait bagi setiap baris)",
            ],
            [
              "Tidak boleh dicetak",
              "kira-kira 0.6 mm di setiap sisi (15 titik keseluruhannya)",
            ],
            [
              "Peraturan reka bentuk",
              "pastikan kandungan sekurang-kurangnya 1.5 mm dari tepi kiri dan kanan",
            ],
          ],
        },
        "Templat direka pada label penuh 50 × 30 mm, kerana itulah yang diukur orang dengan pembaris. Raster cetakan ialah tetingkap selebar printhead yang dipotong daripada label penuh. Fail peranti vendor menyatakan kandungan dipusatkan pada printhead, jadi itulah kedudukan lalai tetingkap. Di mana tetingkap itu benar-benar jatuh pada sesebuah pencetak ialah nilai kalibrasi: offset dalam milimeter, digunakan dalam titik penuh, dan putaran 180° pilihan jika label keluar terbalik. Faktor skala juga wujud, tetapi peraturan dalam prosedur kalibrasi ialah membiarkannya pada 1 melainkan grid yang diukur membuktikan kepala atau suapan tidak tepat. Meregangkan templat untuk menyembunyikan masalah yang tidak diukur hanya memindahkan masalah itu.",
        "Pratonton editor menggaris lorek dua jalur yang tidak boleh dicetak, jadi templat tidak akan kelihatan boleh dicetak di tempat pencetak tidak akan mencetak.",
      ],
    },
    {
      "heading": "Merender templat pada canvas",
      "body": [
        "Rendering berlaku dalam empat langkah: ikat data, lukis label penuh, potong tetingkap printhead, threshold kepada satu bit.",
        {
          "steps": [
            "Ikat {{VARIABLES}} kepada setiap elemen; kumpulkan setiap nilai yang tiada",
            "Lukis label 591 × 354 pada canvas, elemen demi elemen",
            "Potong tetingkap 576 titik, gunakan offset kalibrasi dan putaran",
            "Threshold kepada 1-bit: luminans di bawah 128 ialah hitam",
          ],
        },
        "Pengikatan dilakukan dahulu dan gagal secara keseluruhan. Jika mana-mana pemboleh ubah tiada atau kosong, setiap nama yang tiada dilaporkan bersama dan tiada apa-apa sampai ke pencetak. Label dengan nombor siri kosong lebih teruk daripada tiada label.",
        "Teks menggunakan fon Roboto yang dibundel, bukan fon sistem, jadi label dirender sama pada setiap stesen kerja dan di luar talian. Teks mengecil untuk muat dalam kotaknya secara lalai. Imej membawa threshold sendiri, kerana logo sering memerlukan titik potong yang berbeza daripada bahagian lain label.",
        "Threshold bagi setiap imej itu tidak mencukupi untuk satu logo. Templat label peranti membawa logo jenama yang huruf keduanya berwarna teal cerah. Pada threshold luminans, ia hilang begitu sahaja. Pembaikannya ialah skrip build kecil yang menukar setiap piksel yang kelihatan daripada sumber berwarna kepada hitam pekat di atas latar belakang lutsinar dan menulis aset 1-bit khusus. Kertas terma hanya ada satu warna, jadi lebih baik menentukan versi monokrom sekali, dengan sengaja, daripada berharap threshold memilih piksel yang betul.",
      ],
    },
    {
      "heading": "Thresholding dan pembungkusan bit",
      "body": [
        "Canvas memberikan piksel RGBA. Penukaran kepada format pencetak cukup pendek untuk ditunjukkan sepenuhnya:",
        {
          "caption": "Daripada raster.ts. 1 = hitam, dibungkus MSB dahulu: bit 0x80 ialah titik paling kiri bagi setiap bait.",
        },
        "Tiada dithering. Dithering membantu gambar foto dan merosakkan kod bar serta teks kecil, dan label pengeluaran tiada gambar foto. Piksel lutsinar dikira sebagai kertas putih. Hasilnya, `MonoBitmap` dengan lebar, tinggi, stride dan bait, ialah satu-satunya perkara yang dilihat oleh bahagian lain sistem. Pratonton menunjukkan raster ini dengan tepat, bukan canvas asalnya, jadi apa yang ditunjukkan editor ialah apa yang diterima pencetak.",
      ],
    },
    {
      "heading": "Kod bar dengan modul titik penuh",
      "body": [
        "Code 128 dikod secara dalaman, dengan pertukaran automatik antara set kod A, B dan C. Keputusan penting terletak pada cara melukisnya. Simbol Code 128 ialah beberapa modul, iaitu bar atau ruang yang paling sempit. Renderer memilih bilangan titik penuh terbesar bagi setiap modul yang muat dalam kotak elemen, dan melukis setiap bar pada sempadan titik.",
        "Untuk nombor siri router 16 aksara, simbolnya ialah 145 modul. Pada 3 titik bagi setiap modul, itu 435 titik, 36.8 mm pada label. Dalam versi aplikasi vendor bagi label yang sama, kod bar diregangkan kepada kira-kira 45.6 mm, yang bermakna modul pecahan: sesetengah bar dibundarkan kepada satu titik lebih daripada yang lain. Saya sengaja tidak menyamainya. Pada kepala terma 300 dpi, bar yang semuanya gandaan tepat satu titik lebih mudah diimbas berbanding kod bar yang lebih lebar dengan bar yang tidak sekata.",
        "Kod QR mengikut peraturan yang sama. Matriks modul datang daripada pustaka `qrcode` dan setiap modul dilukis sebagai bilangan titik penuh, yang terbesar yang muat dalam kotak, di tengah. Untuk templat label peranti, satu ujian pergi lebih jauh: ia membaca semula QR daripada raster cetakan akhir dan membandingkannya modul demi modul dengan pengekodan nilai input yang tepat. Itu menangkap kes di mana perubahan rendering masih menghasilkan sesuatu yang kelihatan seperti kod QR tetapi bukan lagi kod yang betul.",
      ],
    },
    {
      "heading": "Mengapa sesetengah label memerlukan lebih banyak paket Bluetooth",
      "body": [
        "Pencetak menerima baris, dan satu paket boleh mewakili sehingga 200 baris berturut-turut yang sama. Jadi kos label melalui Bluetooth bukan saiznya tetapi berapa banyak jujukan baris berbeza yang dimilikinya.",
        "Label router kebanyakannya jalur mendatar: logo, pembahagi, nama model, kod bar yang semua barisnya sama, dan nombor siri. Ia dikod kepada 132 paket baris. Label peranti meletakkan kod QR di kiri di sebelah teks yang dibalut dan logo di kanan. Kod QR mengubah hampir setiap baris modul, dan teks serta logo di sebelahnya juga berubah, jadi sedikit baris yang berulang. Ia memerlukan 179 paket.",
        {
          "head": [
            "Label",
            "Paket baris",
            "Masa pemindahan minimum pada 10 ms bagi setiap paket",
          ],
          "rows": [
            [
              "Label router (kod bar)",
              "132",
              "kira-kira 1.3 s",
            ],
            [
              "Label peranti (QR di sebelah teks dan logo)",
              "179",
              "kira-kira 1.8 s",
            ],
          ],
          "caption": "Paket mesti sekurang-kurangnya 10 ms antara satu sama lain, jadi bilangan paket menetapkan masa pemindahan minimum yang tidak boleh dihapuskan oleh sebarang perubahan perisian.",
        },
        "Di sisi perisian, keseluruhan langkah render dan raster mengambil kira-kira 7 hingga 12 ms bagi setiap label dalam simulator, sekitar 40 ms untuk render pertama dalam sesi, sebab itulah templat dipanaskan semasa permulaan. Itu tidak bermakna berbanding had minimum Bluetooth. Jika anda mereka label untuk pencetak Bluetooth dan mementingkan kelajuan, reka bentuk itu sendiri ialah tuasnya: kandungan yang disusun dalam jalur mendatar dipindahkan lebih pantas berbanding kandungan yang disusun bersebelahan.",
      ],
    },
    {
      "heading": "Apa yang memastikan output stabil",
      "body": [
        "Reka bentuk label ditetapkan sejak awal, dan setiap perubahan kemudian mesti membiarkan output fizikal tidak berubah. Tingkah laku renderer baharu oleh itu bersifat opt-in. Pembalutan teks, yang diperlukan untuk label peranti, ialah sifat yang perlu dihidupkan oleh templat, jadi templat tanpanya dirender tepat seperti sebelumnya. Satu ujian juga melakukan hash pada raster yang dirender bagi setiap templat terbina dalam dan gagal jika satu titik pun berganjak.",
        "Semua ini disahkan pada peringkat raster. Pencetak telah menyiapkan label router dengan setiap pengakuan, tetapi pemeriksaan fizikal yang sistematik, dengan pembaris terhadap grid templat kalibrasi dan pengimbas pengeluaran terhadap setiap kod bar, ialah sebahagian daripada pengesahan perkakasan yang belum direkodkan.",
      ],
    },
  ],
};
