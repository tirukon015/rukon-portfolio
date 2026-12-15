// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Konkurensi Optimistik untuk Upsert Postgres, Menggunakan updated_at Baris Itu Sendiri",
  "description": "Dua admin menyimpan hari yang sama bermakna yang kedua secara senyap menggantikan yang pertama. Satu pernyataan INSERT ... ON CONFLICT berpengawal dan 409 membetulkannya, diikuti dua pepijat.",
  "tags": [
    "PostgreSQL",
    "Konkurensi",
    "Penguncian Optimistik",
    "postgres.js",
    "Next.js",
    "Reka Bentuk API",
  ],
  "seoTitle": "Penguncian Optimistik pada Upsert Postgres (HTTP 409)",
  "sections": [
    {
      "heading": "Kemas kini hilang yang tiada siapa nampak",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, menyimpan satu Daily Production Report bagi setiap tarikh. Menyimpannya ialah upsert yang dikunci pada tarikh tanpa sebarang prasyarat. Dua admin boleh membuka hari yang sama, masing-masing mengira angka mereka daripada apa yang telah dibaca, dan masing-masing menulis. Penulisan kedua menggantikan penulisan pertama sepenuhnya. Tiada ralat, tiada amaran dan tiada apa-apa dalam mana-mana log. Kerja sepanjang petang seorang admin hilang begitu sahaja, dan bagi super admin, yang tidak terikat dengan peraturan tambah sahaja pada baris tenaga kerja, keseluruhan baris itu hilang.",
        "Audit baca sahaja ke atas pangkalan kod pada September 2026 menyenaraikannya sebagai dapatan CONC-01. Artikel ini untuk sesiapa yang mempunyai endpoint \"simpan rekod ini\" yang boleh diakses oleh dua orang serentak, dan pangkalan data yang dengan senang hati menerima kedua-duanya.",
      ],
    },
    {
      "heading": "Gunakan revisi yang sudah ada pada baris",
      "body": [
        "Jadual laporan sudah mempunyai lajur `updated_at timestamptz`. Ia ditulis pada setiap simpanan dan tidak pernah dibaca. Ini menjadikannya token konkurensi percuma: apabila borang memuatkan laporan, ia turut menerima `updated_at` sebagai teks, dan menghantar nilai itu kembali sebagai `revision` semasa menyimpan.",
        "Simpanan kemudian hanya menulis jika nilai itu masih sama dengan yang ada dalam baris. Jika orang lain menyimpan di antaranya, `updated_at` telah berubah dan penulisan tidak melakukan apa-apa. Revisi yang tiada bermaksud \"saya tidak melihat laporan untuk hari ini\", jadi dua admin yang mencipta hari baharu yang sama juga akan berkonflik dan bukannya berlumba.",
        {
          "steps": [
            "Muatkan hari itu, termasuk updated_at sebagai revisi",
            "Admin menyunting",
            "POST bersama revisi",
            "Upsert hanya jika updated_at masih sama dengan revisi",
            "Baris dipulangkan: disimpan. Tiada baris: 409, muat semula",
          ],
        },
      ],
    },
    {
      "heading": "Satu pernyataan: INSERT ... ON CONFLICT DO UPDATE ... WHERE",
      "body": [
        "PostgreSQL membenarkan cabang kemas kini upsert membawa `WHERE` sendiri. Jika syaratnya palsu, baris yang berkonflik dibiarkan dan `RETURNING` tidak memulangkan apa-apa. Ini memberikan prasyarat dan penulisan dalam satu pernyataan, yang atomik tanpa transaksi eksplisit:",
        {
          "caption": "Dipermudahkan daripada stor RPOMS. Sifar baris dipulangkan bermakna prasyarat gagal.",
        },
        "Kedua-dua bahagian penting. Pada tarikh yang benar-benar baharu, tiada konflik, jadi `INSERT` dijalankan dan `WHERE` tidak pernah dinilai. Pada tarikh sedia ada, kemas kini hanya berjalan apabila revisi masih sepadan. Stor melaporkan `saved` apabila baris dipulangkan dan `conflict` apabila tiada.",
        "Saya mempertimbangkan untuk membalut ini dalam transaksi bersama dua penulisan tetapan yang berkaitan (stamp garis dasar kelompok dan override sasaran) dan memutuskan untuk tidak berbuat demikian. Kedua-duanya sudah boleh bertolak ansur dengan kegagalan secara bersendirian. Menyalurkan pemegang transaksi melalui modul tetapan akan memegang sambungan, daripada pool sepuluh di belakang pooler mod transaksi, merentas tiga perjalanan pergi balik untuk melindungi keadaan yang tiada apa-apa membacanya sebagai tidak konsisten.",
      ],
    },
    {
      "heading": "Jawab dengan 409 dan beritahu orang itu apa yang perlu dilakukan",
      "body": [
        "Konflik bukan kegagalan pelayan, dan mencuba semula payload yang sama hanya akan menimpa kerja yang sama sekali lagi. Route menjawab 409 dengan mesej yang dipaparkan oleh borang sebagaimana adanya:",
        {},
        "Ia sengaja bukan 503. 503 bermaksud \"ada sesuatu yang rosak, cuba lagi\", dan itu laluan yang berasingan: apabila semakan yang menjadi sandaran simpanan langsung tidak dapat dibaca, route menolak dengan 503 dan bukannya meneka.",
      ],
    },
    {
      "heading": "Pepijat pertama: updated_at NULL menjadikan sesuatu hari tidak boleh disimpan",
      "body": [
        "Pengawal itu dihantar dengan `=` dalam predikat, dan simpanan yang di-deploy mula gagal dengan konflik pada setiap cubaan selepas yang pertama. Log menunjukkan satu kejayaan dan kemudian enam kegagalan berturut-turut, merentas log keluar, log masuk baharu dan muatan halaman baharu, jadi ia bukan tab pelayar yang lapuk.",
        "Diagnosis saya pada masa itu ialah sesetengah baris mempunyai `updated_at` NULL, dan `= NULL` tidak pernah benar, jadi pengawal tidak akan sepadan. Saya menukar perbandingan kepada `IS NOT DISTINCT FROM`, membuatkan kedua-dua upsert menetapkan `updated_at` secara eksplisit semasa sisipan dan bukannya bergantung pada nilai lalai lajur, dan membetulkan `catch` dalaman yang telah meratakan 409 dan 503 menjadi 500 generik \"Could not save the report.\" Bahagian terakhir itulah sebabnya skrin tidak menyatakan apa-apa yang berguna sedangkan log menamakan puncanya.",
        "Diagnosis itu salah. Lajur live sudah pun `NOT NULL DEFAULT now()`, dan sifar baris adalah null. Perubahan `IS NOT DISTINCT FROM` masih berbaloi dikekalkan, tetapi simpanan terus gagal, dan punca sebenarnya ialah cast.",
      ],
    },
    {
      "heading": "Pepijat kedua: revisi kehilangan mikrosaatnya",
      "body": [
        "Token revisi ialah `updated_at::text`, contohnya `2026-09-06 04:57:54.791364+00`. Apabila diikat sebagai `$1::timestamptz`, driver mensirikannya melalui `Date` JavaScript, yang menyimpan milisaat, jadi pangkalan data membandingkan dengan `.791` dan bukannya `.791364`. Diukur secara baca sahaja terhadap pangkalan data live, revisi yang baru dibaca diterima untuk 0 daripada 64 baris laporan. Pembetulannya ialah cast di tengah, `::text::timestamptz`, yang menghantar aksara tanpa diubah dan membiarkan PostgreSQL menghuraikannya.",
        "Kedua-dua pepijat tidak muncul dalam ujian tempatan, kerana stor berasaskan fail yang digunakan dalam pembangunan tiada upsert berpengawal dan kembali kepada upsert biasa. Pengawal itu kini dijalankan terhadap PostgreSQL sebenar dalam ujian, dan revisi lapuk serta revisi null pada hari sedia ada kedua-duanya ditegaskan sebagai ditolak.",
        {
          "label": "Pengajaran umum",
          "text": "Pengawal konkurensi yang tidak pernah dicetuskan dan yang sentiasa dicetuskan kelihatan sama dalam ujian unit dengan stor palsu. Uji predikat terhadap enjin pangkalan data sebenar dan driver sebenar, dan tegaskan kedua-dua arah: revisi segar disimpan, revisi lapuk ditolak.",
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Dapatan lain daripada audit yang sama, dan bagaimana saiz pool membentuk pilihan ini, dibincangkan dalam [Satu Antara Muka Storan, Tiga Backend](/blog/one-storage-interface-three-backends).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
