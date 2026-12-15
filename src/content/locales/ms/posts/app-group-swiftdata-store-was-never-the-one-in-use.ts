// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Stor SwiftData Yang Saya Konfigurasikan Tidak Pernah Digunakan",
  "description": "Menukar nama aplikasi iOS membuka pangkalan data kosong. URL stor App Group yang saya konfigurasikan tidak pernah berfungsi; fallback SwiftData yang selama ini melakukan kerjanya.",
  "tags": [
    "SwiftData",
    "App Groups",
    "iOS",
    "Share Extension",
    "Penyahpepijatan",
    "Keselamatan Data",
  ],
  "seoTitle": "Perangkap URL Stor SwiftData App Group pada iOS",
  "sections": [
    {
      "heading": "Pertukaran nama, dan aplikasi yang kosong",
      "body": [
        "[SpenDrop](/work/spendrop) bermula dengan nama \"SpendDrop\". Menukar namanya kepada SpenDrop bermakna bundle identifier baharu untuk aplikasi dan Share Extension-nya dan, dalam percubaan pertama, App Group identifier baharu juga. Pada iPhone saya sendiri, aplikasi yang ditukar nama dibuka dengan stor kosong, sedangkan build lama masih menyimpan 19 transaksi sebenar yang telah saya rekodkan dengannya.",
        "Nota ini untuk sesiapa yang berkongsi stor SwiftData antara aplikasi iOS dan sambungan melalui App Group. Ia menerangkan kenapa data kelihatan hilang, apa yang saya temui apabila mencarinya, dan konfigurasi satu baris yang membaikinya.",
      ],
    },
    {
      "heading": "Kenapa App Group identifier ialah sebahagian daripada data anda",
      "body": [
        "Aplikasi dan sambungannya berjalan sebagai proses berasingan dengan sandbox berasingan. Supaya kedua-duanya boleh membaca dan menulis pangkalan data yang sama, stor perlu berada dalam bekas kongsi, dan pada iOS bekas itu milik App Group. Kedua-dua target mendapat entitlement App Group, kedua-duanya membuka skema yang sama, dan kedua-duanya menghalakan SwiftData kepada fail di dalam bekas kumpulan itu.",
        "Bekas itu dikenal pasti melalui group identifier. Tukar identifier itu dan sistem memberikan anda bekas yang berbeza, baharu dan kosong. Tiada apa-apa yang dimigrasikan; bekas lama masih ada, dimiliki oleh identifier lama, tetapi aplikasi yang ditukar nama tiada sebab untuk melihat ke dalamnya. Jadi penjelasan pertama mudah sahaja: kumpulan baharu itu kosong kerana ia baharu.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya ada di dalam bekas",
      "body": [
        "Sebelum mengubah apa-apa, saya mahu melihat fail sebenar. Saya menyalin bekas kumpulan aplikasi lama dari telefon dengan arahan `devicectl device copy from` Xcode dan membuka pangkalan data dengan `sqlite3`: 19 baris dalam `ZEXPENSE` dan satu dalam `ZPAYBOOKCONTACT`. Data itu utuh.",
        "Nama fail itulah yang mengejutkan. Konfigurasi saya menghalakan SwiftData kepada URL eksplisit, fail bernama `SpenDrop.store` dalam bekas kumpulan, dicipta dengan `ModelConfiguration(schema:url:)`. Fail itu bukan yang menyimpan data. Bekas kumpulan menyimpan `Library/Application Support/default.store`, iaitu tempat SwiftData menulis apabila ia mencipta konfigurasi lalainya untuk aplikasi yang tergolong dalam tepat satu App Group.",
        "Dalam erti kata lain, konfigurasi berasaskan URL itu telah gagal pada peranti sejak awal, dan laluan fallback dalam kod bekas, iaitu `ModelContainer(for:)` biasa, telah melakukan kerja itu secara senyap. Setiap perbelanjaan yang saya simpan, dari aplikasi dan dari Share Extension, telah masuk ke stor yang tidak pernah saya konfigurasikan secara eksplisit. Ia berfungsi, jadi tiada apa-apa yang mendorong saya untuk memeriksanya.",
      ],
    },
    {
      "heading": "Pembetulannya: berhenti menamakan fail, namakan kumpulan",
      "body": [
        "SwiftData boleh diarahkan untuk menggunakan bekas kumpulan melalui identifier dan bukannya URL. Itu merujuk kepada lokasi `default.store` yang sama yang digunakan oleh fallback, jadi stor yang sudah wujud di telefon ialah stor yang dibuka:",
        {},
        "App Group identifier dikembalikan kepada nilai asalnya dan menjadi satu pemalar berdokumen yang digunakan oleh kedua-dua target. Folder resit di dalam bekas mengekalkan nama asalnya atas sebab yang sama. Dengan itu, aplikasi yang ditukar nama membuka stor sedia ada pada peranti tanpa menyalin apa-apa. Sebelum mencubanya di telefon, saya membuktikan konfigurasi itu pada simulator dengan meletakkan stor yang disandarkan pada laluan kumpulan dan menyemak bahawa baris sebenar muncul di papan pemuka. Kedua-dua target masih berjaya di-build dan 48 ujian dalam aplikasi yang wujud ketika itu lulus.",
        "Kod bekas semasa juga mempunyai jaring keselamatan kecil: jika stor wujud di bawah group identifier yang lebih lama dan tiada stor di bawah identifier semasa, tiga fail stor (`default.store`, `-shm`, `-wal`) disalin sebelum stor dibuka. Ia menyalin dan tidak pernah memindahkan, jadi fail asal kekal di tempatnya.",
      ],
    },
    {
      "heading": "Apa yang perlu disemak dalam aplikasi anda sendiri",
      "body": [
        {
          "items": [
            "Ketahui fail mana yang sebenarnya stor anda. Pada simulator, cetak `url` konfigurasi selepas bekas dibuka; pada peranti, salin bekas kumpulan dengan `devicectl` dan periksa.",
            "Anggap fallback yang menelan konfigurasi yang gagal sebagai pepijat. Jika percubaan pertama gagal, log dengan jelas, kerana fallback yang berfungsi menyembunyikan kegagalan itu tanpa had masa.",
            "Anggap App Group identifier, nama stor dan nama folder sebagai kontrak dengan pengguna sedia ada. Pertukaran nama yang menyentuhnya memerlukan migrasi atau keputusan untuk mengekalkannya.",
            "Buktikan pemulihan pada salinan dahulu. Menyuntik stor yang disalin ke dalam bekas kumpulan simulator adalah pantas dan tidak berisiko.",
          ],
        },
        "Keluaran yang sama memindahkan stor SpenDrop kepada skema berversi eksplisit dengan salinan diambil sebelum setiap naik taraf, yang diterangkan dalam [Migrasi SwiftData Yang Tidak Boleh Kehilangan Data](/blog/swiftdata-versioned-schema-migration-without-losing-data). Kedua-dua perubahan datang daripada kesedaran yang sama: dalam aplikasi local-first, lapisan storan ialah ingatan produk, dan tiada apa-apa lagi yang akan perasan apabila ia rosak.",
        {
          "label": "Skop",
          "text": "Siasatan dan pembetulan dilakukan pada build terdahulu, pada iPhone pembangun sendiri dan pada simulator. Versi 1.4.0 hanya disahkan pada simulator, dan SpenDrop tidak ada di App Store.",
        },
      ],
    },
  ],
};
