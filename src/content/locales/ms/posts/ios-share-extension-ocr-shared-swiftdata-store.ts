// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membina Share Extension iOS yang Membaca Tangkapan Skrin dan Menyimpan ke Pangkalan Data Aplikasi",
  "description": "Cara Share Extension SpenDrop memuatkan imej daripada mana-mana aplikasi, kekal dalam had memori, menjalankan OCR Vision dan menyimpan ke stor SwiftData yang dikongsi.",
  "tags": [
    "iOS",
    "Share Extension",
    "SwiftUI",
    "Apple Vision",
    "SwiftData",
    "App Groups",
    "NSItemProvider",
  ],
  "seoTitle": "Share Extension iOS dengan OCR Vision dan SwiftData",
  "sections": [
    {
      "heading": "Tangkapan mesti berlaku di tempat bayaran itu berada",
      "body": [
        "Tujuan [SpenDrop](/work/spendrop) ialah anda tidak perlu menaip perbelanjaan yang sudah dipaparkan oleh telefon anda. Pengesahan bayaran muncul dalam Touch 'n Go, aplikasi bank atau Wallet; anda mengambil tangkapan skrin, ketik Share, pilih SpenDrop, dan borang semakan yang sudah diisi muncul di atas aplikasi yang sedang anda gunakan. Itulah Share Extension iOS, dan ia bahagian aplikasi yang paling memerlukan ketelitian untuk dijadikan boleh dipercayai.",
        "Extension bukan salinan kecil aplikasi anda. Ia proses berasingan dengan kitaran hayatnya sendiri, bajet memori yang jauh lebih ketat, tiada akses terus ke fail aplikasi anda, dan sangat sedikit keterlihatan apabila sesuatu gagal. Panduan ini menerangkan bahagian-bahagian yang diperlukan SpenDrop, mengikut urutan imej melaluinya.",
        {
          "steps": [
            "Share sheet menyerahkan lampiran",
            "UI dilampirkan serta-merta",
            "Muatkan imej (UTI × strategi)",
            "Turunkan sampel kepada 1280 px",
            "OCR Vision dan penghuraian",
            "Semakan pendua dan semakan",
            "Simpan ke stor App Group",
            "completeRequest",
          ],
          "caption": "Laluan Share Extension. Pembacaan dan penghuraian tidak pernah meninggalkan telefon.",
        },
      ],
    },
    {
      "heading": "Paparkan sesuatu sebelum melakukan apa-apa",
      "body": [
        "Kelas utama extension ialah `ShareViewController` UIKit kecil yang mengehos paparan SwiftUI. Versi pertama memaparkan skrin hitam pada sesetengah perkongsian. Pembetulan yang direkodkan dalam kod ialah melampirkan akar SwiftUI secara segerak dalam `viewDidLoad`, dipasak dengan kekangan eksplisit dan warna `systemBackground`, dan hanya selepas itu mula memuatkan imej secara tak segerak. Komen dalam sumber menyatakan matlamatnya dengan jelas: extension tidak sepatutnya sekali-kali memaparkan skrin hitam.",
        "Bahagian SwiftUI ialah view model dengan fasa eksplisit: menerima, memproses, menyemak, tiada teks ditemui, dan ralat. Setiap fasa mempunyai skrin. \"Tiada teks ditemui\" menawarkan \"Enter Details Manually\", yang membuka borang semakan kosong dengan imej dilampirkan, dan \"Retry\". OCR berjalan dalam tugas yang boleh dibatalkan dengan kawalan re-entrancy, jadi membatalkan sheet menghentikan kerja dan pencetus berganda tidak boleh memulakan dua pengecaman.",
      ],
    },
    {
      "heading": "Mendapatkan imej daripada NSItemProvider",
      "body": [
        "Photos, Files, tangkapan skrin baharu dan butang kongsi aplikasi bank sendiri tidak menyerahkan imej dengan cara yang sama. Satu memberikan `UIImage`, satu lagi URL fail security-scoped, satu lagi `Data` mentah, dan masing-masing mendaftarkan pengecam jenis yang berbeza. Peraturan pengaktifan extension menerima `public.image`, `public.file-url`, `public.png`, `public.jpeg` dan `public.heic`.",
        "Pemuat mencuba setiap gabungan dan bukannya meneka. Bagi setiap lampiran, ia membina senarai pengecam jenis calon, yang benar-benar didaftarkan oleh penyedia dahulu dan kemudian senarai mengikut keutamaan (PNG, JPEG, HEIC, imej, URL fail, URL, data), dan bagi setiap pengecam ia mencuba tiga strategi pemuatan mengikut urutan:",
        {
          "items": [
            "`loadItem(forTypeIdentifier:)`, mengendalikan `UIImage`, `URL` (dibuka dengan `startAccessingSecurityScopedResource`) atau `Data`",
            "`loadDataRepresentation(forTypeIdentifier:)`",
            "`loadFileRepresentation(forTypeIdentifier:)`",
          ],
        },
        "Yang pertama menghasilkan imej yang boleh dinyahkod akan menang. Ia panjang lebar, tetapi ia mengubah \"kadang-kadang tiada apa berlaku\" menjadi urutan percubaan yang dilog, dan itulah yang menjadikan kegagalan boleh dibaiki.",
      ],
    },
    {
      "heading": "Kekal dalam had memori extension",
      "body": [
        "Share Extension diberi memori yang jauh lebih sedikit berbanding aplikasi penuh, dan tangkapan skrin resolusi penuh yang dinyahkod pada skala 3× skrin sudah menjadi bitmap besar sebelum Vision memperuntukkan apa-apa untuk dirinya sendiri. SpenDrop menurunkan sampel kepada sisi terpanjang 1280 piksel sebaik sahaja imej tiba, dengan render pada skala 1.0 supaya hasilnya tidak digandakan tiga lagi. Komen dalam kod menetapkan sasaran di bawah 30 MB.",
        {
          "caption": "Daripada ShareViewController.swift. Perkhidmatan OCR menurunkan sampel sekali lagi dengan peraturan yang sama, jadi laluan aplikasi utama juga diliputi.",
        },
        "Permintaan Vision itu sendiri berjalan dalam `Task.detached(priority: .userInitiated)` di dalam `autoreleasepool`, jadi objek sementara daripada pengecaman dilepaskan sebaik sahaja ia selesai dan bukannya pada akhir run loop yang mungkin tidak sempat dilihat oleh extension. 1280 piksel cukup untuk Vision membaca teks tangkapan skrin telefon; penghurai yang menukar teks itu kepada amaun, peniaga dan penyedia diterangkan dalam [RM Mana Satu Bayaran?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
      ],
    },
    {
      "heading": "Satu pangkalan data, dua proses",
      "body": [
        "Perbelanjaan yang disimpan daripada share sheet mesti berada di papan pemuka pada kali seterusnya aplikasi dibuka, dan semakan pendua dalam extension mesti melihat semua yang telah disimpan oleh aplikasi. Jadi ada satu stor SwiftData, dalam bekas App Group, dibuka oleh kedua-dua sasaran dengan skema yang serupa. SpenDrop tidak menggunakan framework yang dikongsi: setiap fail model dan enjin dikompil ke dalam kedua-dua sasaran. Ini memastikan build kekal ringkas dan ada kosnya, seperti yang ditunjukkan sejarah: satu commit pembetulan wujud hanya kerana fail data sampel tiada dalam sasaran extension.",
        "Lokasi sebenar stor itu ternyata lebih penting daripada yang saya sangka; [Stor SwiftData yang Saya Konfigurasikan Tidak Pernah Digunakan](/blog/app-group-swiftdata-store-was-never-the-one-in-use) menceritakan kisah itu. Extension menyimpan dengan jenis sumber `shareExtension`, jadi setiap rekod menyatakan bagaimana ia tiba, dan kemudian memanggil `extensionContext.completeRequest` untuk ditutup.",
        "Sejak versi 1.4.0, semakan dalam extension boleh menyimpan sebagai Expense, Money In atau Money Out, dipilih terlebih dahulu hanya apabila perkataan pada skrin jelas, dan ia memautkan akaun pembiayaan serta-merta. Pindahan tidak ditawarkan di situ, kerana ia memerlukan dua akaun.",
      ],
    },
    {
      "heading": "Berikan extension keterlihatannya sendiri",
      "body": [
        "Output standard extension sukar dipantau: ia proses yang berbeza daripada aplikasi yang anda lancarkan dari Xcode. Extension SpenDrop menulis setiap langkah melalui helper `shareLog()` ke stdout, ke `NSLog`, dan ke fail append-only dalam App Group. Aplikasi utama mencetak fail itu apabila dilancarkan dengan `--read-share-logs`, jadi selepas perkongsian yang gagal anda membuka aplikasi dengan flag itu dan membaca dengan tepat pengecam jenis dan strategi mana yang gagal.",
        "Idea yang sama menghasilkan mod diagnostik imej. Melancarkan dengan `--run-image-diagnostics` menghantar tiga sampel yang dibundel, PNG, JPEG dan HEIC, melalui lapan langkah: pemuatan data, `UIImage`, `CGImage`, turun sampel, penulisan sementara, penulisan dan bacaan App Group, OCR dan penghurai. Ia mengasingkan sama ada masalah berpunca daripada penyahkodan, storan atau pengecaman.",
        {
          "label": "Apa yang telah disahkan",
          "text": "Kedua-dua aplikasi dan Share Extension berjaya di-build, dan extension telah berjalan pada simulator untuk tangkapan skrin di halaman projek, yang diambil sebelum versi 1.4.0. Nota projek sendiri menyenaraikan extension semasa runtime dalam share sheet sebagai belum diuji semula untuk 1.4.0, dan 1.4.0 belum dijalankan pada iPhone fizikal. SpenDrop tidak berada di App Store.",
        },
      ],
    },
  ],
};
