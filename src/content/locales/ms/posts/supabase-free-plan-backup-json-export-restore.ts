// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Backup Pangkalan Data pada Pelan Tanpa Backup, dan Refresh Staging Sehala",
  "description": "Prosedur dan skrip yang saya reka untuk pangkalan data Supabase production pada pelan Free: eksport JSON baca sahaja, restore yang hanya ke staging, dan refresh yang menganonimkan.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Backup",
    "Pemulihan Bencana",
    "Staging",
    "Node.js",
  ],
  "seoTitle": "Backup Supabase pada Pelan Free",
  "sections": [
    {
      "heading": "Satu-satunya salinan ialah pangkalan data live",
      "body": [
        "Pada 24 September 2026, dokumen backup untuk RPOMS, sistem operasi yang saya bina untuk barisan baik pulih router, bermula dengan status yang tidak selesa: tiada backup pangkalan data production wujud. Projek Supabase berada pada pelan Free, yang tidak termasuk backup projek, tiada apa-apa dalam repositori pernah mengambil backup, dan satu-satunya salinan rekod program itu ialah pangkalan data live itu sendiri.",
        "Artikel ini menerangkan prosedur dan skrip yang saya tulis untuk situasi itu. Ia ialah reka bentuk dan runbook, dan saya akan tepat tentang apa yang sudah dan belum diuji. Ia untuk sesiapa yang menjalankan sistem sebenar pada peringkat pangkalan data percuma yang memerlukan asas keselamatan sebelum pelan berbayar tiba.",
      ],
    },
    {
      "heading": "Eksport baca sahaja bagi setiap jadual",
      "body": [
        "`npm run db:export` menulis setiap jadual dalam schema public ke `backups/<timestamp>/<table>.json`, serta `manifest.json` dengan bilangan baris. Satu-satunya kenyataan yang dihantarnya ialah `SELECT` terhadap `information_schema` dan setiap jadual. Jadual ditemui dan bukannya disenaraikan, jadi jadual yang ditambah oleh release kemudian akan diambil tanpa menyunting skrip. Folder output diabaikan oleh git, kerana data operasi tidak sepatutnya berada dalam repositori.",
        {
          "caption": "Connection string dimasukkan dalam arahan dan tidak di tempat lain.",
        },
        "Runbook kemudian meminta manusia membaca manifest berbanding jangkaan kasar, seperti laporan dalam puluhan dan pelarasan stok dalam ratusan. Jadual dengan sifar baris yang diketahui mempunyai data bermakna eksport itu salah, dan arahannya ialah berhenti dan maklumkan. Folder itu kemudian disalin keluar dari mesin, disulitkan, dengan sekurang-kurangnya tiga puluh hari disimpan, dan eksport pra-deployment disimpan selagi deployment itu berada dalam production. Setiap eksport direkodkan dengan tarikh, bilangan baris, lokasi dan siapa yang mengambilnya.",
      ],
    },
    {
      "heading": "Backup yang tidak pernah di-restore hanyalah harapan",
      "body": [
        "Ayat itu ada dalam runbook kerana itulah bahagian yang paling kerap dilangkau. Membuktikan restore tidak boleh menyentuh production, jadi skrip restore dibina supaya tidak mampu melakukannya. Ia membaca pemboleh ubah sambungan staging yang berasingan, menolak sebarang sasaran yang menamakan projek production, memerlukan bendera `--confirm-staging` yang eksplisit, dan tidak pernah menyalin log audit. Alternatifnya ialah memuatkan eksport ke dalam PostgreSQL in-process tempatan.",
        "Skrip eksport asal menyatakan, dalam headernya, bahawa restore sengaja tidak dijadikan bendera padanya: memulihkan data ialah keputusan dengan runbook, bukan pilihan pada skrip. Itulah sebabnya eksport dan restore ialah arahan berasingan dengan pemboleh ubah sambungan berasingan.",
      ],
    },
    {
      "heading": "Refresh staging sehala",
      "body": [
        "Dua skrip yang sama digabungkan menjadi `npm run staging:refresh -- --confirm-staging`, yang menyalin production ke pangkalan data staging:",
        {
          "steps": [
            "Eksport production secara baca sahaja (string staging tidak diberikan)",
            "Muatkan ke staging, induk sebelum anak (string production tidak diberikan)",
            "Gantikan nama dengan \"Employee N\" melainkan --keep-names",
            "Kosongkan id sesi; jangan sekali-kali salin log audit",
            "Padam folder eksport melainkan --keep-export",
          ],
        },
        "Setiap langkah hanya diberi connection string yang diperlukannya, jadi langkah eksport tidak boleh tersilap menulis ke staging dan langkah muat tidak boleh menyentuh production. Tarikh perniagaan dibawa tanpa perubahan di sebelah timestamp dicipta dan dikemas kini, jadi entri yang ditarikh ke belakang kekal sedemikian dalam staging. Id disalin seadanya dan jadual dimuatkan mengikut urutan kebergantungan, jadi penghantaran mengekalkan kotaknya dan permintaan mengekalkan peristiwanya. Cap schema turut disalin, jadi kod staging melihat cap yang ada pada production dan tidak membina semula pada permintaan pertamanya.",
        "Ia menolak sumber atau sasaran yang tiada, sasaran yang sama dengan sumber, sasaran yang menamakan production, dan sebarang larian tanpa bendera pengesahan. Setiap penolakan telah diuji. Tiada laluan terbalik, mengikut reka bentuk.",
      ],
    },
    {
      "heading": "Apa yang belum diuji, dan apa yang bukan ini",
      "body": [
        {
          "label": "Status",
          "text": "Pangkalan data staging yang menjadi sasaran refresh ini belum wujud: mencipta projek pangkalan data lain disekat oleh had pelan dan kebenaran akaun. Jadi refresh telah dibina dan penolakannya diuji, tetapi ia belum pernah dijalankan dari hujung ke hujung, dan restore eksport production ke staging belum ditunjukkan.",
        },
        "Eksport ini bukan point-in-time recovery, dan ia tidak menangkap tetapan peringkat pangkalan data seperti role dan extension. Cadangan runbook sendiri ialah backup harian terurus pada pelan berbayar ditambah eksport ini, dengan eksport berjadual setiap malam sebagai langkah seterusnya; eksport ini sahaja hanyalah asas minimum. Runbook juga menyatakan bila perlu mengambilnya: sebelum setiap deployment production yang mengubah cap schema, dan sebelum sebarang migrasi yang diluluskan.",
        "Semakan yang dijalankan bersamanya semasa release, gerbang bilangan baris dan ujian pemeliharaan seluruh pangkalan data, ada dalam [Membuktikan Release Tidak Memadam Apa-apa](/blog/data-preservation-check-before-production-release), dan guard yang menghalang preview menggunakan production ada dalam [Menghalang Preview Deployment Vercel daripada Menyentuh Pangkalan Data Production](/blog/stop-vercel-preview-deployments-using-production-database). Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
