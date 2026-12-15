// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kunci Tulis Pengeluaran yang Gagal dengan Selamat: Hanya Modul Dinamakan Boleh Menulis",
  "description": "Bagaimana RPOMS menghalang modul siap daripada menulis di pengeluaran sehingga diluluskan: kunci middleware yang aktif secara lalai di pengeluaran dan allowlist dipadankan mengikut segmen laluan.",
  "tags": [
    "Next.js",
    "Middleware",
    "Feature Flag",
    "Mod Baca Sahaja",
    "Keselamatan",
    "Vercel",
  ],
  "seoTitle": "Kunci Tulis Pengeluaran Gagal-Selamat dalam Next.js",
  "sections": [
    {
      "heading": "Siap tidak sama dengan diluluskan",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, mempunyai lebih banyak modul daripada yang telah diluluskan oleh program. Dashboard dan Laporan Pengeluaran Harian sudah langsung di pengeluaran: angka dimasukkan secara sebenar dan stok ditolak secara sebenar. Modul daftar nombor siri, pembungkusan, penghantaran, tenaga kerja dan inventori sudah lengkap, tetapi program masih melalui proses kelulusan, jadi di pengeluaran modul-modul itu tidak boleh menulis.",
        "Menyimpannya di branch berasingan bermakna perlu menyelenggara dua versi sistem. Sebaliknya, satu build berjalan di semua tempat dan kunci tulis peringkat deployment menentukan modul mana yang boleh mengubah data. Ini untuk sesiapa yang memerlukan mod baca sahaja atau separa baca sahaja dalam aplikasi Next.js yang tidak boleh dihidupkan secara tidak sengaja.",
      ],
    },
    {
      "heading": "Nilai lalai bergantung pada tempat kod dijalankan",
      "body": [
        "Kunci itu dikawal oleh satu pemboleh ubah, `DEMO_MODE`, yang dipatuhi dalam kedua-dua arah di mana sahaja ia ditetapkan: `0` membuka kunci, nilai lain mengunci. Bahagian yang menarik ialah apa yang berlaku apabila ia langsung tidak ditetapkan:",
        {
          "caption": "Daripada kod sumber RPOMS.",
        },
        "Pengeluaran mengunci dirinya sendiri, kerana terlupa pemboleh ubah di sana mesti menjadikan sistem tidak berbahaya dan bukannya langsung secara senyap. Deployment preview dan tempatan tidak mengunci secara lalai, kerana di situlah kerja dilakukan, dan kunci yang mesti dimatikan sebelum apa-apa boleh diuji ialah kunci yang orang akan belajar untuk matikan di mana-mana.",
      ],
    },
    {
      "heading": "Allowlist, dipadankan mengikut segmen laluan penuh",
      "body": [
        "Kunci itu menamakan apa yang langsung, bukan apa yang dikunci. Modul yang ditambah kemudian kekal dikunci sehingga seseorang menambahkannya ke senarai, dan bukannya menjadi langsung kerana tiada siapa ingat untuk menyekatnya.",
        {
          "caption": "Diringkaskan daripada kod sumber RPOMS; senarai sebenar membawa komen bagi setiap entri.",
        },
        "Pemadanan segmen adalah penting. `startsWith(\"/api/report\")` biasa juga akan membuka kunci endpoint lain yang kebetulan bermula dengan huruf yang sama. Log masuk dan log keluar ada dalam senarai kerana ia mengubah cookie, bukan data pengeluaran, dan tanpanya tiada apa-apa boleh dipaparkan langsung. Modul Ecommerce ada dalam senarai kerana permintaan dan pemindahannya ialah kerja sebenar untuk pasukan sebenar; keselamatannya datang daripada semakan peranan pada setiap laluan dan transaksi di sekeliling setiap pemindahan, bukan daripada senarai ini.",
      ],
    },
    {
      "heading": "Satu titik sempit dalam middleware",
      "body": [
        "Setiap permintaan melalui satu middleware, jadi di situlah kunci dikenakan, selepas pengawal persekitaran pangkalan data:",
        {},
        "Responsnya ialah 200 dengan `ok: false` secara sengaja. Skrin sudah tahu cara memaparkan penolakan dalam bentuk itu, jadi simpanan yang disekat memaparkan mesej dan bukannya keadaan ralat. Mesej itu diungkapkan sebagai kerja yang sedang dijalankan (\"modul ini masih dalam pembangunan dan akan tersedia dalam keluaran seterusnya\") kerana memang itulah keadaannya, dan bukannya sesuatu yang sengaja ditahan.",
        "Halaman yang dikunci pergi selangkah lebih jauh. Pada deployment yang dikunci, halaman untuk modul yang dikunci memulangkan skrin \"dalam pembangunan\" sebelum ia membaca apa-apa, jadi angka modul itu tidak pernah diambil dan tidak boleh muncul dalam halaman atau dalam sumber di sebaliknya. Kunci pada operasi tulis sahaja masih membenarkan seseorang membaca data yang belum diluluskan oleh program untuk khalayak itu.",
      ],
    },
    {
      "heading": "Apa yang bukan fungsi kunci itu",
      "body": [
        "Ia ialah pertahanan berlapis, bukan kawalan akses. Semakan peranan masih berjalan dalam setiap halaman dan laluan di bawahnya, dan kunci itu sengaja tidak tahu apa-apa tentang peranan. Ia juga hanya menyekat operasi tulis. Ia tidak melindungi bacaan, dan menganggapnya begitu adalah satu kesilapan: semakan kemudian ke atas aplikasi yang dibina menemui beberapa bacaan API tanpa sebarang semakan sesi, yang tidak pernah diliputi oleh kunci itu. Ia ditutup dengan semakan sesi, dan satu ujian kini memanggil setiap laluan API tanpa sesi dan menjangkakan penolakan.",
        {
          "head": [
            "Kawalan",
            "Menentukan",
            "Di mana",
          ],
          "rows": [
            [
              "Pengawal persekitaran",
              "sama ada deployment ini boleh membuka pangkalan data ini",
              "sebelum sambungan pertama, dan middleware",
            ],
            [
              "Kunci tulis",
              "sama ada modul ini boleh menulis pada deployment ini",
              "middleware",
            ],
            [
              "Semakan peranan",
              "sama ada orang ini boleh melakukan perkara ini",
              "setiap halaman dan laluan",
            ],
          ],
        },
        "Menjadikan modul langsung ialah satu baris dalam allowlist dan redeploy, atau `DEMO_MODE=0` untuk keseluruhan deployment. Tiada perkara lain berubah: kod yang sama berjalan secara sebenar. Sistem dan status modul semasanya terdapat dalam [kajian kes RPOMS](/work/rpoms), dan pengawal persekitaran yang berjalan sebelum kunci diterangkan dalam [Menghalang Deployment Preview Vercel daripada Menyentuh Pangkalan Data Pengeluaran](/blog/stop-vercel-preview-deployments-using-production-database).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
