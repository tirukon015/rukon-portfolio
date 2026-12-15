// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Merekod Ketikan Apple Pay Secara Automatik dengan App Intent dan Automasi Wallet",
  "description": "App Intent membolehkan automasi Wallet dalam Shortcuts menyerahkan setiap pembelian Apple Pay kepada SpenDrop. Intent itu, kawalan pendua, dan apa yang iOS benarkan aplikasi lihat.",
  "tags": [
    "App Intents",
    "Shortcuts",
    "Apple Pay",
    "iOS",
    "Swift",
    "Automasi",
  ],
  "seoTitle": "App Intents + Automasi Wallet untuk Merekod Apple Pay",
  "sections": [
    {
      "heading": "Menangkap bayaran tanpa tangkapan skrin",
      "body": [
        "[SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, biasanya menangkap bayaran daripada tangkapan skrin yang dikongsi. Bagi Apple Pay ada laluan yang lebih baik. Aplikasi Shortcuts mempunyai automasi Wallet \"Transaction\" yang berjalan apabila anda mengetik kad, dan ia boleh menghantar peniaga, amaun dan nama kad kepada sesuatu tindakan. Jika aplikasi menyediakan tindakan itu, pembelian Apple Pay boleh direkodkan tanpa tangkapan skrin dan tanpa menaip.",
        "Nota ini menunjukkan App Intent yang disediakan SpenDrop untuk tujuan itu, kawalan yang menghalang satu ketikan menjadi dua perbelanjaan, dan hadnya. Ia untuk pembangun iOS yang mahu aplikasi mereka bertindak balas terhadap pembelian Apple Pay.",
        {
          "label": "Belum diuji pada peranti",
          "text": "Automasi Wallet hanya berjalan pada iPhone fizikal, dan SpenDrop versi 1.4.0 belum disahkan pada iPhone fizikal. Intent itu berjaya di-build, metadatanya dijana, dan logik rakaman diliputi oleh ujian dalam aplikasi pada simulator iOS 27; automasi hujung ke hujung belum dijalankan. SpenDrop tidak berada di App Store.",
        },
      ],
    },
    {
      "heading": "Intent itu",
      "body": [
        "App Intent ialah struct dengan parameter bertaip dan kaedah `perform()`. Shortcuts memaparkannya sebagai tindakan dan membenarkan automasi mengisi parameter daripada pemboleh ubahnya:",
        {
          "caption": "Daripada App/ApplePayIntent.swift SpenDrop, diformat semula sedikit.",
        },
        "`openAppWhenRun = false` penting: pembelian direkodkan di latar belakang dan automasi memaparkan hasil satu baris, jadi membayar kopi tidak membuka aplikasi. Semakan kesihatan juga penting. Jika pangkalan data SpenDrop tidak dapat dibuka dan aplikasi berjalan dalam mod selamatnya, intent enggan menulis dan bukannya menyimpan ke stor sementara yang akan dibuang. Mod selamat itu diterangkan dalam [Migrasi SwiftData yang Tidak Boleh Kehilangan Data](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
        "Untuk menggunakannya, pengguna mencipta automasi peribadi dalam Shortcuts: Wallet, pilih kad, kemudian tambah \"Log Apple Pay Purchase\" dengan pemboleh ubah Merchant, Amount dan Card.",
      ],
    },
    {
      "heading": "Merekod pembelian, sekali sahaja",
      "body": [
        "Intent menyerahkan semuanya kepada fungsi kecil `ApplePayAutomation.record`, yang merupakan Swift biasa dan oleh itu boleh diuji tanpa Shortcuts. Ia menolak amaun yang bukan nombor terhingga melebihi sifar, menggunakan \"Apple Pay purchase\" apabila peniaga kosong, dan menukar amaun kepada sen integer sebelum membandingkan apa-apa.",
        "Automasi boleh dicetuskan dua kali untuk satu ketikan, jadi fungsi itu melangkau pembelian apabila perbelanjaan dengan amaun yang sama dan peniaga yang sama (tanpa mengira huruf besar atau kecil) sudah wujud dalam tempoh sepuluh minit, dan memberitahu pengguna bahawa ia tidak ditambah lagi.",
        "Kemudian ia menyimpan perbelanjaan dengan saluran Apple Pay, nota yang menyatakan ia direkodkan oleh automasi, dan kategori daripada peraturan peniaga yang dipelajari SpenDrop. Nama kad digunakan untuk mencari bank di sebalik kad itu: \"Maybank Visa Debit\" dipetakan kepada Maybank, dan nama kad yang tidak dikenali menyebabkan bank kekal tidak diketahui dan bukannya diteka. Perbelanjaan dipautkan kepada akaun yang sepadan. Apabila rekod bank sendiri bagi pembelian yang sama tiba kemudian sebagai tangkapan skrin, penyelarasan yang diterangkan dalam [Apple Pay Bukan Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation) menawarkan untuk menggabungkan kedua-duanya dan bukannya mengira pembelian itu dua kali.",
      ],
    },
    {
      "heading": "Apa yang iOS tidak benarkan aplikasi lihat",
      "body": [
        "Ini berfungsi untuk Apple Pay kerana Apple menyediakan automasi itu. Ia tidak meliputi apa-apa yang lain. Aplikasi iOS tidak boleh membaca pemberitahuan aplikasi lain, jadi bayaran Touch 'n Go, bayaran DuitNow QR daripada aplikasi bank atau amaran pengeluar kad tidak boleh mencetuskan SpenDrop. Semua itu masih melalui laluan tangkapan skrin dan Share Extension.",
        "Dua butiran pelaksanaan wajar diperbaiki. Kawalan pendua mengambil setiap perbelanjaan dan menapis dalam memori, sedangkan pengambilan yang dihadkan tarikh sudah memadai. Dan penyimpanan mengabaikan ralat dengan `try?`, yang disenaraikan dalam nota projek sendiri antara penyimpanan tempatan yang masih perlu ditukar kepada ralat yang dikendalikan.",
      ],
    },
  ],
};
