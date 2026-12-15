// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "OCR Resit Luar Talian di Android: Pengecaman Teks Google ML Kit pada Peranti dengan Jetpack Compose",
  "description": "Cara enjin Android natif SpenDrop menghurai resit pembayaran dan ringkasan peniaga secara luar talian pada peranti dengan Google ML Kit, Jetpack Compose dan Room SQLite, tanpa API awan pihak ketiga.",
  "tags": [
    "Android",
    "Kotlin",
    "Jetpack Compose",
    "ML Kit",
    "OCR",
    "Luar Talian Dahulu",
    "Room SQLite",
  ],
  "seoTitle": "OCR Resit Android Luar Talian dengan Google ML Kit & Compose",
  "sections": [
    {
      "heading": "Cabaran privasi dan latensi dalam penjejakan perbelanjaan mudah alih",
      "body": [
        "Kebanyakan aplikasi kewangan mudah alih komersial melaksanakan pengimbasan resit dengan memuat naik foto pengguna ke API penglihatan komputer di awan. Walaupun mudah bagi pembangun, pendekatan ini membawa kompromi yang serius: ia menjejaskan privasi kewangan pengguna dengan menghantar dokumen transaksi mentah melalui internet, gagal serta-merta apabila pengguna mempunyai sambungan mudah alih yang lemah di kedai runcit di tingkat bawah tanah, dan menimbulkan kos API berulang bagi setiap imbasan.",
        "Semasa membangunkan pelaksanaan Android natif [SpenDrop](/work/spendrop), kami komited kepada seni bina luar talian dahulu: resit mesti dibaca terus pada telefon pengguna tanpa sebarang kebergantungan kepada awan.",
      ],
    },
    {
      "heading": "Pengecaman teks pada peranti dengan Google ML Kit",
      "body": [
        "Di Android, OCR pada peranti dilaksanakan melalui pustaka ML Kit Text Recognition kendiri Google (`com.google.android.gms:play-services-mlkit-text-recognition:19.0.0`). Model pengecaman berjalan sepenuhnya di dalam runtime aplikasi tempatan, dipercepatkan oleh Neural Networks API (NNAPI) peranti atau GPU jika tersedia.",
        "Dalam `ReceiptOcrEngine.kt`, bitmap imej dibalut menjadi `InputImage` dan diproses melalui saluran paip coroutine tak segerak:",
        {},
      ],
    },
    {
      "heading": "Saluran paip pengekstrakan kewangan berasaskan peraturan",
      "body": [
        "OCR mentah memulangkan kotak sempadan dan blok teks yang tidak tersusun. Menukar teks mentah menjadi rekod perbelanjaan yang boleh dipercayai memerlukan penghuraian deterministik yang berstruktur:",
        {
          "steps": [
            "Imej resit input diproses oleh model ML Kit pada peranti",
            "Blok teks dikumpulkan menjadi baris teks yang dinormalkan mengikut ketinggian baris",
            "Penapis regex mengesan tarikh transaksi, nombor rujukan dan penyedia pembayaran",
            "Calon amaun diberi skor mengikut kedekatan visual dengan token mata wang ('RM', 'MYR')",
            "Harga iklan, peratusan cukai dan baki akaun disingkirkan",
            "Calon dengan keyakinan tertinggi mengisi skrin semakan Jetpack Compose",
          ],
          "caption": "Saluran paip penghuraian kewangan deterministik di Android.",
        },
        "Satu peraturan penting yang dipindahkan terus daripada enjin iOS SpenDrop ialah **penyahtaksaan calon amaun**. Resit kerap menyenaraikan beberapa angka wang: subjumlah, cukai perkhidmatan, pelarasan pembundaran dan baki wang. Parser memberi skor kepada setiap calon berdasarkan kedudukan menegak dan kedekatan token, memastikan jumlah transaksi sebenar dipilih manakala harga iklan atau baki disingkirkan.",
      ],
    },
    {
      "heading": "Mengendalikan orientasi kamera dan metadata putaran EXIF",
      "body": [
        "Perangkap yang terkenal dalam pengimbasan dokumen mudah alih ialah putaran imej. Apabila pengguna menangkap resit menggunakan kamera peranti atau memilih tangkapan skrin daripada galeri, sensor perkakasan Android sering menyimpan buffer piksel dalam orientasi landskap asli sensor bersama tag putaran EXIF (0, 90, 180 atau 270 darjah).",
        "Jika enjin OCR menyuap dimensi bitmap mentah terus kepada ML Kit tanpa mengambil kira orientasi sensor, pengecaman teks gagal sepenuhnya atau menghasilkan jujukan aksara yang bercelaru kerana model neural cuba membaca teks menegak secara mengiring. SpenDrop mengekstrak darjah orientasi daripada metadata imej sebelum membina `InputImage`:",
        {},
      ],
    },
    {
      "heading": "Penyimpanan tempatan dahulu dengan Room SQLite dan aritmetik integer",
      "body": [
        "Sebaik sahaja nilai transaksi yang dihuraikan muncul pada skrin semakan Jetpack Compose dan pengguna meluluskan entri itu, SpenDrop terus menyimpan rekod ke storan tempatan. Dalam apa jua keadaan, aplikasi tidak menyekat interaksi pengguna untuk menunggu respons HTTP daripada awan.",
        "Untuk mengelakkan ralat pembundaran titik apung IEEE 754 semasa mengira bil kongsi atau cukai jualan, semua amaun wang ditukar kepada perwakilan sen integer (contohnya, RM 45.80 disimpan dengan ketat sebagai `4580` sen). Transaksi tempatan dimasukkan ke dalam Room SQLite bersama peristiwa baris gilir outbox dalam satu transaksi pangkalan data:",
        {},
        "Worker coroutine latar belakang yang memerhati `ConnectivityManager` Android mengosongkan baris gilir outbox apabila akses internet tersedia, menjadikan pengalaman utama pengguna langsung tidak terjejas oleh kelajuan rangkaian.",
      ],
    },
    {
      "heading": "Seni bina dan kerangka ujian",
      "body": [
        "Pelaksanaan Android distrukturkan dalam lapisan modular yang kemas:",
        {
          "items": [
            "**Persembahan (`:app`):** UI deklaratif yang dibina dengan Jetpack Compose BOM, mesin keadaan ViewModel dan aliran tangkapan kamera.",
            "**Domain (`:core`):** Logik perniagaan neutral platform, pengiraan mata wang dalam sen integer dan peraturan pembahagian.",
            "**Data (`:core-database`):** Room SQLite dengan penyimpanan tersulit dan penyegerakan WorkManager di latar belakang.",
          ],
        },
        "Enjin ini disokong oleh **298 ujian unit JVM** yang merangkumi vektor pengiraan kewangan dan **52 ujian unit Android** yang dijalankan melalui Robolectric, memastikan keselarian matematik sepenuhnya dengan pelaksanaan iOS dan Web.",
      ],
    },
  ],
};
