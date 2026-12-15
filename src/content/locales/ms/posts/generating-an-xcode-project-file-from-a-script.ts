// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menjana Fail Projek Xcode daripada Skrip, dengan ID yang Stabil",
  "description": "Kedua-dua aplikasi iOS saya menulis project.pbxproj daripada skrip. Cara ID objek dibuat, mengapa hash nama lebih baik daripada counter, dan kosnya.",
  "tags": [
    "Xcode",
    "pbxproj",
    "Python",
    "Node.js",
    "iOS",
    "Tooling Build",
  ],
  "seoTitle": "Jana project.pbxproj Xcode daripada Skrip",
  "sections": [
    {
      "heading": "Fail yang tiada siapa mahu merge",
      "body": [
        "Projek Xcode berada dalam `project.pbxproj`, fail property-list yang besar di mana setiap rujukan fail, fail build, kumpulan, fasa build dan target ialah objek yang dikunci dengan ID heksadesimal 24 aksara. Xcode menjana ID tersebut secara rawak dan menulis semula fail setiap kali anda menambah fail. Hasilnya ialah fail yang sukar disemak, menyakitkan untuk di-merge, dan mudah rosak jika disunting secara manual.",
        "Untuk [SpenDrop](/work/spendrop) dan [DriveKeep](/work/drivekeep), saya langsung tidak menyuntingnya dalam Xcode. Setiap repositori mempunyai skrip yang menulis keseluruhan fail daripada senarai sumber: `scripts/generate_xcodeproj.py` dalam SpenDrop dan `scripts/generate-pbxproj.js` dalam DriveKeep. Nota ini menerangkan cara kedua-duanya menjana ID, mengapa satu pendekatan lebih baik daripada yang lain, dan kosnya. Ia untuk pembangun iOS yang mahukan fail projek yang boleh disemak tanpa menggunakan alat penjanaan projek yang lengkap.",
      ],
    },
    {
      "heading": "ID daripada hash nama objek",
      "body": [
        "Penjana SpenDrop menerbitkan setiap ID daripada hash SHA-1 bagi nama deskriptif objek itu:",
        {
          "caption": "Daripada scripts/generate_xcodeproj.py SpenDrop (baris terakhir diringkaskan daripada gelung).",
        },
        "Oleh kerana ID hanya bergantung pada nama objeknya, menjana semula projek selepas menambah satu fail hanya mengubah baris yang melibatkan fail itu. Semua yang lain sama bait demi bait, jadi diff dalam pull request menunjukkan apa yang sebenarnya berubah.",
      ],
    },
    {
      "heading": "ID daripada counter: deterministik, tetapi rapuh",
      "body": [
        "Penjana DriveKeep menggunakan counter dengan prefix pendek:",
        {
          "caption": "Daripada scripts/generate-pbxproj.js DriveKeep.",
        },
        "Itu deterministik, kerana senarai fail yang sama sentiasa memberikan ID yang sama, tetapi ia tidak stabil. Masukkan satu fail di awal senarai dan setiap ID selepasnya beralih, jadi fail yang dijana semula berbeza hampir di mana-mana. Hash nama mengelakkannya; jika saya menyatukan kedua-duanya, counter akan dibuang.",
      ],
    },
    {
      "heading": "Keahlian target menjadi eksplisit, yang ada baik dan buruknya",
      "body": [
        "SpenDrop mempunyai tiga target: aplikasi, Share Extension dan ujian UI. Extension tidak berkongsi framework dengan aplikasi; sebaliknya, sumber model, data dan OCR yang diperlukannya disenaraikan secara eksplisit dalam `share_source_paths` penjana dan dikompil ke dalam kedua-dua target. Ini menjadikan keahlian boleh disemak: senarainya ialah array biasa dalam skrip, bukan set kotak semak dalam inspector Xcode.",
        "Ia juga menjadikan keahlian satu senarai yang perlu diselenggara seseorang. Satu commit dalam sejarah SpenDrop wujud semata-mata untuk membaiki fail data sampel yang tiada dalam target extension, dan dalam DriveKeep satu commit menambah sumber servis dan tetapan baharu ke dalam senarai penjana. Sumber yang ditambah ke folder tetapi tidak ke skrip langsung tidak dikompil.",
      ],
    },
    {
      "heading": "Drift dengan Xcode",
      "body": [
        "Skrip ialah sumber kebenaran yang didokumenkan untuk keahlian target, tetapi Xcode tidak tahu itu. Dokumentasi SpenDrop merekodkan bahawa Xcode 27 kemudiannya menyimpan semula fail projek, meninggalkan perbezaan yang belum di-commit, jadi projek yang di-commit dan output skrip boleh berbeza; ia juga mencatat bahawa scheme yang di-commit merujuk ID target yang lebih lama, walaupun build masih berfungsi. Membuka projek dalam Xcode tidak mengapa; mengubah tetapan di sana dan bukan dalam skrip secara senyap memisahkan kedua-duanya.",
        {
          "label": "Pengesahan",
          "text": "Aplikasi, Share Extension dan target ujian UI SpenDrop semuanya berjaya di-build pada simulator iOS 27 daripada projek ini (29 September 2026). Aplikasi iOS DriveKeep belum di-build untuk audit projek, yang dijalankan pada Windows; mesej commit-nya merekodkan build yang berjaya pada masa commit tersebut.",
        },
        "Share Extension yang bergantung pada senarai sumber yang dikongsi itu diterangkan dalam [Membina iOS Share Extension yang Membaca Tangkapan Skrin](/blog/ios-share-extension-ocr-shared-swiftdata-store).",
      ],
    },
  ],
};
