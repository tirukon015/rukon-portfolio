// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Pelaporan daripada Data Operasi",
  "description": "Apa yang menjadikan pelaporan operasi benar-benar berguna untuk membuat keputusan, dan bukan sekadar rekod tentang apa yang telah berlaku.",
  "tags": [
    "Data",
    "Pelaporan",
    "Operasi",
  ],
  "sections": [
    {
      "heading": "Apakah pelaporan daripada data operasi?",
      "body": [
        "Pelaporan operasi menukar data yang dikumpul oleh sistem (kiraan pengeluaran, paras stok, output tenaga kerja) kepada sesuatu yang benar-benar boleh digunakan seseorang untuk membuat keputusan. Laporan dibina daripada rekod yang sama yang menjalankan operasi itu, bukan daripada helaian berasingan yang diisi kemudian.",
      ],
    },
    {
      "heading": "Mengapa membina laporan daripada data operasi itu sendiri?",
      "body": [
        "Laporan yang sekadar longgokan data tidak berguna. Pelaporan yang berguna menjawab soalan khusus: adakah kita mendahului atau ketinggalan daripada sasaran, adakah minggu ini berbeza daripada minggu lepas, adakah satu bahagian proses lebih perlahan daripada yang lain.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "Dashboard RPOMS membandingkan setiap hari dengan semalam, purata 7 hari, atau julat tersuai, dan menjejaki kemajuan kelompok berbanding sasaran, kerana itulah perbandingan yang benar-benar membantu keputusan di lantai pengeluaran, bukan sekadar angka harian mentah semata-mata.",
        "Dua keluaran November 2026 memperketatkannya. Dashboard yang terbuka kini dimuat semula melalui Server-Sent Events sebaik sahaja Laporan Harian disimpan, dan bukannya polling, dan Dashboard boleh dimuat turun sebagai syot PDF atau PNG bagi apa yang ada di skrin dengan tepat, jadi laporan yang dikongsi dan paparan langsung tidak boleh bercanggah.",
      ],
    },
    {
      "heading": "Perbandingan mana yang diperlukan oleh dashboard operasi?",
      "body": [
        "Dashboard RPOMS menjawab satu soalan, bagaimana hari ini berjalan, dan ia melakukannya dengan perbandingan: empat angka hari itu berbanding semalam, purata tujuh hari, minggu lepas, bulan ini atau julat tersuai. Perbandingan menyokong keputusan dan kiraan mentah tidak. Mengapa semalam sahaja ialah garis asas yang lemah menjadi subjek [Semalam Tidak Mencukupi](/blog/comparison-baselines-for-an-operations-dashboard).",
        "Di sebelahnya terdapat kemajuan kelompok, output tenaga kerja hari ini berbanding sasaran setiap orang, dan trend. Setiap satu wujud kerana seseorang di lantai pengeluaran bertanya soalan itu setiap hari.",
      ],
    },
    {
      "heading": "Bagaimana sasaran kelompok dibawa merentasi hari?",
      "body": [
        "Barisan itu bekerja dalam kelompok, setiap satu dengan sasaran, dan satu kelompok mengambil masa lebih daripada sehari. Kelompok dan sasaran dibawa dari laporan sebelumnya, dan Completed ialah kelompok setakat ini ditambah pembungkusan hari ini. Oleh itu kemajuan berterusan, dan tiada sesiapa perlu memasukkan semula jumlah semalam untuk memastikan bar terus bergerak.",
      ],
    },
    {
      "heading": "Mengapa laporan dan angka stok tidak boleh bercanggah?",
      "body": [
        "Kerana ia ialah entri yang sama. Angka hari itu dimasukkan sekali, dan menyimpan mengemas kini dashboard dan menolak stok dalam langkah yang sama: router mengikut yang diterima ditambah yang dipersarakan, pengecas dan kabel mengikut pembungkusan. Stok itu sendiri diterbitkan apabila ia dibaca, jadi menyunting atau memadam laporan tidak boleh meninggalkan angka lapuk. Lihat [Stok yang Tidak Pernah Anda Simpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
        "Keputusan input yang kecil sama pentingnya dengan model. Medan kosong dan sifar ialah kenyataan berbeza tentang hari itu, dan itulah inti [Kosong Bukan Sifar](/blog/blank-is-not-zero-production-report-inputs).",
      ],
    },
    {
      "heading": "Hari mana yang dimiliki oleh sesuatu laporan?",
      "body": [
        "Hari perniagaan ditentukan dalam Asia/Kuala_Lumpur, bukan daripada jam pelayan. Pelayan yang di-deploy menggunakan UTC, yang tidak akan bertukar hari sehingga pukul lapan pagi waktu tempatan, cukup lama untuk pembungkusan awal pagi difailkan di bawah hari sebelumnya. Kisah penuhnya ada dalam [Hari Perniagaan Bukan Hari Pelayan](/blog/the-business-day-is-not-the-server-day).",
      ],
    },
    {
      "heading": "Apa yang menjadikan laporan berguna untuk keputusan?",
      "body": [
        "Reka laporan berdasarkan keputusan yang perlu disokongnya, bukan berdasarkan medan yang kebetulan ada dalam pangkalan data.",
        "Perbandingan (dengan sasaran, tempoh sebelumnya, purata) biasanya lebih berguna daripada satu angka mentah.",
        "Pastikan pelaporan dekat dengan data yang diringkaskannya, supaya angka yang kelihatan salah boleh dijejak kembali ke sumbernya.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Pelaporan hanya berguna sejauh keputusan yang dibolehkannya. Itulah ujian yang wajar dijadikan asas reka bentuk.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
