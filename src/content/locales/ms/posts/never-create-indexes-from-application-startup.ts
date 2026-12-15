// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Aplikasi Saya Tidak Lagi Mencipta Indeks Semasa Deployment",
  "description": "CREATE INDEX biasa dalam binaan skema cold start mengunci jadual yang sibuk sebagai kesan sampingan penghantaran kod. Memindahkan indeks ke migrasi CONCURRENTLY.",
  "tags": [
    "PostgreSQL",
    "Indeks",
    "Migrasi",
    "Penguncian",
    "Deployment",
  ],
  "seoTitle": "Jangan Biarkan Aplikasi Mencipta Indeks Semasa Deploy",
  "sections": [
    {
      "heading": "Preview yang saya enggan deploy",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, membina skema PostgreSQL sendiri pada cold start, dituntut sekali sahaja merentas instance seperti yang diterangkan dalam [Persediaan Skema pada Cold Start](/blog/schema-setup-on-cold-start-without-a-race). Pada September 2026, satu cawangan pembetulan menambah dua indeks yang memang sudah diperlukan oleh pertanyaan: indeks berfungsi pada `lower(trim(person))` untuk penapis orang, dan indeks separa pada lajur tarikh pembungkusan dalam jadual kotak, yang tiada indeks langsung walaupun dibaca pada tiga halaman.",
        "Tempat yang semula jadi untuk meletakkannya ialah binaan cold start, bersebelahan jadual-jadual. Sebelum deploy preview, saya menyemak pemboleh ubah persekitaran dan mendapati satu rentetan sambungan pangkalan data meliputi kedua-dua Preview dan Production. Preview akan bersambung ke pangkalan data langsung dan menggunakan perubahan itu pada permintaan pertamanya, pada bila-bila masa ia berlaku, ketika gudang sedang beroperasi. Jadi preview itu tidak di-deploy. Apabila difikirkan sebabnya, masalah itu ternyata jauh melangkaui preview.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya dikunci oleh CREATE INDEX",
      "body": [
        "`CREATE INDEX` biasa menyekat penulisan ke jadual sepanjang tempoh binaan. Pada jadual kecil, itu hanya milisaat. Pada daftar router, yang boleh mencecah puluhan ribu baris, ia cukup lama untuk setiap imbasan di skrin pembungkusan beratur di belakangnya. Dan dalam binaan cold start, ia berlaku sebagai kesan sampingan deployment kod tanpa sebarang makluman, pada deployment production kelak sama seperti pada preview.",
        "`CREATE INDEX CONCURRENTLY` membina tanpa menghalang penulisan, dengan kos dua laluan ke atas jadual dan satu peraturan: ia tidak boleh dijalankan di dalam blok transaksi. Ini menjadikannya kurang sesuai untuk kod permulaan aplikasi dan sangat sesuai untuk migrasi yang dijalankan oleh operator dengan sengaja.",
      ],
    },
    {
      "heading": "Indeks berpindah ke migrasi; aplikasi mengekalkan satu ADD COLUMN",
      "body": [
        "Perubahannya mudah dari segi kod dan ketat dari segi kesan. Dua indeks itu dikeluarkan daripada binaan cold start dan kini hanya wujud dalam fail migrasi yang mencipta, dan tidak melakukan apa-apa lagi:",
        {
          "caption": "Diringkaskan daripada pengepala dan pernyataan migrasi RPOMS.",
        },
        "Fail itu menyatakan supaya ia dijalankan melalui sambungan terus dan bukan transaction pooler, kerana pooler mod transaksi membalut pernyataan dengan cara yang boleh menggagalkan `CONCURRENTLY`. Untuk pangkalan data baharu atau kosong, di mana tidak mengunci apa-apa tidak menelan kos, satu pemboleh ubah opt-in membenarkan aplikasi membinanya sendiri. Ia tidak boleh ditetapkan pada pangkalan data yang dikongsi.",
        "Aplikasi masih melakukan satu perkara semasa permulaan: ia menambah lajur `delivered_at` baharu dengan nilai lalai malar. Sejak PostgreSQL 11, `ADD COLUMN ... DEFAULT` dengan nilai malar ialah perubahan metadata sahaja, tanpa penulisan semula jadual dan dengan kunci yang diukur dalam mikrosaat. Membiarkan aplikasi melakukannya menjamin lajur itu wujud sebelum kod yang menulis kepadanya dijalankan.",
      ],
    },
    {
      "heading": "Migrasi yang tidak mungkin berjalan seperti yang ditulis",
      "body": [
        "Penstrukturan semula menemui ralat sebenar. Migrasi status penghantaran meletakkan indeksnya sebagai `CREATE INDEX` biasa di dalam blok `BEGIN ... COMMIT`, di mana `CONCURRENTLY` pun tidak sah. Lajur dan backfill kini menjadi transaksi itu, dan indeks dibina secara serentak selepas `COMMIT`.",
        {
          "steps": [
            "BEGIN",
            "ADD COLUMN IF NOT EXISTS (metadata sahaja)",
            "Backfill, dikawal supaya hanya mengisi yang kosong",
            "COMMIT",
            "Jalankan CREATE INDEX CONCURRENTLY IF NOT EXISTS",
            "Pertanyaan pengesahan baca sahaja",
          ],
        },
        "Fail yang sama membawa satu kekangan yang ditulis tetapi sengaja tidak digunakan. Audit mendapati tiada apa-apa yang menghalang kotak yang sama muncul pada dua pesanan penghantaran, dan indeks unik ialah pembetulan yang tepat. Tetapi jika data langsung sudah mengandungi pasangan sedemikian, penambahannya akan gagal, dan memaksanya bermakna memadam salah satu daripada dua rekod penghantaran yang sebenar. Jadi fail itu mempunyai pertanyaan semakan baca sahaja terlebih dahulu, dan kekangan itu dijadikan komen, untuk digunakan hanya jika semakan tidak memulangkan sebarang baris.",
      ],
    },
    {
      "heading": "Manfaat sampingan: stamp tidak lagi berebut",
      "body": [
        "Stamp skema daftar telah dinaikkan untuk dua indeks itu. Apabila indeks itu dibuang, binaannya sama tepat dengan apa yang sudah diterangkan oleh stamp sebelumnya, jadi stamp itu diturunkan semula. Ini menghapuskan sebarang sebab untuk deployment cawangan dan deployment production terus membina semula secara bertindih ketika kedua-duanya berjalan. Stamp penghantaran memang berubah, kerana binaan itu benar-benar berubah; pada pangkalan data yang sudah berada pada stamp lama, larian semula hanyalah beberapa no-op `IF NOT EXISTS` serta satu lajur metadata sahaja.",
        "Kesan bersihnya: deployment cawangan itu melakukan tepat satu perubahan skema. Tiada apa-apa lagi yang menyentuh pangkalan data sehingga operator menjalankan migrasi dengan sengaja.",
      ],
    },
    {
      "heading": "Di mana garisannya sekarang",
      "body": [
        "Ini ialah peraturan tentang jadual yang besar dan sibuk, bukan larangan terhadap perkataan `INDEX` dalam kod permulaan. Langkah tambahan kemudian memang mencipta indeks pada cold start, pada jadual konfigurasi kecil seperti model router dan peraturan nombor siri, di mana binaannya serta-merta. Pelan keluaran untuk langkah-langkah itu menyenaraikan setiap pernyataan yang akan dijalankan oleh cold start pertama terhadap production, dan baris sedia ada yang mana, jika ada, yang ditulisnya.",
        {
          "items": [
            "Jangan sekali-kali membina indeks pada jadual yang besar dan langsung daripada permulaan aplikasi. Letakkannya dalam migrasi dengan `CONCURRENTLY`.",
            "Jalankan binaan indeks serentak melalui sambungan terus, di luar sebarang blok transaksi.",
            "`ADD COLUMN` metadata sahaja dengan nilai lalai malar selamat dihantar bersama kod.",
            "Tulis kekangan yang mungkin dilanggar oleh data sebagai pertanyaan semakan serta pernyataan yang dijadikan komen, bukan sebagai `ALTER` secara membuta tuli.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
