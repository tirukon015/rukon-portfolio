// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Cetakan Label Berterusan Tanpa Pendua: Pembilang Halaman dan Kerja \"Tidak Pasti\"",
  "description": "Mengapa satu kerja pencetak bagi setiap label membuat kertas keluar dan tergulung semula, bagaimana kerja berbilang halaman membaikinya, dan bagaimana baris gilir memilih antara cuba semula dan label yang mungkin sudah wujud.",
  "tags": [
    "Baris gilir cetakan",
    "Pencetak terma",
    "Web Bluetooth",
    "Semantik cuba semula",
    "Idempotensi",
    "TypeScript",
  ],
  "seoTitle": "Cetakan Berterusan, Pembilang Halaman dan Kerja Tidak Pasti",
  "sections": [
    {
      "heading": "Dua masalah apabila mencetak label satu kerja pada satu masa",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) mencetak label untuk setiap router yang diimbas pekerja, pada pencetak terma Bluetooth NIIMBOT B1 Pro. Versi pertama menghantar setiap label sebagai kerja pencetak tersendiri. Pada hari pertama dengan pencetak sebenar, iaitu 24 September 2026, ada dua perkara yang salah dengan cara itu.",
        "Yang kelihatan: selepas setiap label, pencetak menyuap kertas keluar dan menariknya semula sebelum label seterusnya, sesuatu yang tidak dilakukan oleh aplikasi vendor. Yang tidak kelihatan: jika sambungan Bluetooth terputus di tengah-tengah kerja, baris gilir tidak dapat mengetahui sama ada label itu sudah keluar. Mencuba semula boleh mencetak pendua. Tidak mencuba semula boleh meninggalkan router tanpa label. Di barisan pengeluaran, kedua-duanya salah, dan yang kedua ialah jenis pepijat yang tiada siapa perasan sehingga dua kotak membawa nombor siri yang sama.",
        "Artikel ini untuk sesiapa yang membina baris gilir cetakan di hadapan pencetak sebenar, terutamanya pencetak yang melaporkan kemajuan melalui pembilang dan bukannya \"selesai\" yang jelas bagi setiap label.",
      ],
    },
    {
      "heading": "Mengapa kertas keluar dan tergulung semula",
      "body": [
        "Dalam protokol B1 Pro, kerja bermula dengan PrintStart dan berakhir dengan PrintEnd, dan PrintEnd menyuap label yang siap keluar ke bar koyak. Mulakan kerja seterusnya dan pencetak menarik kertas kembali ke kedudukan cetak. Satu kerja bagi setiap label bermaksud satu suapan-dan-gulung-semula bagi setiap label. Ia juga bermaksud setiap label menanggung keseluruhan persediaan kerja (ketumpatan, jenis label, PrintStart dan saiz halaman, kira-kira 378 ms dalam pemasaan perkakasan pertama) serta penamatnya, dan pemindahan Bluetooth label B tidak boleh bermula sehingga label A dicetak sepenuhnya.",
        "Protokol itu sudah ada jawapannya. PrintStart membawa jumlah bilangan halaman. Dalam satu kerja, setiap halaman mendapat SetPageSize, baris-barisnya dan PageEnd sendiri, dan hanya halaman terakhir diikuti oleh PrintEnd. Pembaikannya ialah mengikut model sesi peranti itu sendiri dan bukannya menala pemasaan.",
        {
          "steps": [
            "Baris gilir: ambil label menunggu yang paling lama, sehingga 50",
            "PrintStart dengan jumlah bilangan label",
            "Bagi setiap halaman: SetPageSize, baris, PageEnd",
            "Kekal paling banyak dua halaman di hadapan pembilang halaman pencetak",
            "Tunggu pembilang mencapai jumlah",
            "Satu PrintEnd",
          ],
          "caption": "Label yang menunggu dihantar sebagai satu kerja pencetak berterusan.",
        },
        "Pandangan ke hadapan ialah dua halaman. Selepas menghantar halaman i, jika ada halaman lebih awal yang belum dicetak oleh pencetak, adapter menunggu pembilang mencapai halaman i tolak dua sebelum menghantar lagi. Label seterusnya dipindahkan semasa label sebelumnya dicetak, tetapi penimbal pencetak tidak pernah dipenuhi dengan kelompok panjang yang akan ditinggalkan dalam keadaan tidak diketahui jika berlaku kegagalan.",
        "Cetakan berterusan menjadi lalai selepas hari pertama itu. Ia diuji dengan pencetak simulasi. Kerja berbilang halaman pada B1 Pro ialah tingkah laku rujukan, disahkan pada B1 Pro sebenar oleh salah satu projek sumber terbuka yang saya jadikan rujukan, dan larian 10, 25, 50 dan 100 label pada unit saya sendiri masih belum direkodkan.",
      ],
    },
    {
      "heading": "Pembilang halaman ialah satu-satunya bukti label telah dicetak",
      "body": [
        "PageEnd diakui apabila pencetak telah menimbal halaman, bukan apabila ia telah mencetaknya. Yang benar-benar menjejak cetakan ialah pembilang halaman dalam balasan PrintStatus. Adapter meninjaunya setiap 40 ms dan hanya menghantar PrintEnd apabila kiraan mencapai jumlah kerja, kerana PrintEnd yang terlalu awal memotong label.",
        "Versi berbilang halaman yang pertama masih ada kelemahan. Ia menyelesaikan setiap label dalam kelompok hanya apabila keseluruhan kerja pencetak selesai. Dengan 50 label dalam baris gilir, kesemua 50 memaparkan \"Printing\" sehingga akhir. Lebih teruk, jika sambungan terputus selepas label 30, label 1 hingga 30 dianggap tidak pasti, walaupun pembilang pencetak sendiri telah mengesahkannya.",
        "Adapter meninjau pembilang tetapi tidak memberitahu sesiapa. Pembaikannya ialah callback kemajuan daripada tinjauan status adapter. Baris gilir menyusuri kelompok mengikut susunan cetakan, menjumlahkan salinan setiap kerja, dan menandakan kerja sebagai dicetak sebaik sahaja pembilang melepasinya:",
        {
          "caption": "Dipermudahkan daripada PrintQueue.ts.",
        },
        "Satu ujian mengunci perkara ini: dalam kelompok berterusan, setiap label diselesaikan apabila pembilang pencetak melepasinya, bukan apabila kelompok berakhir.",
      ],
    },
    {
      "heading": "Cuba semula yang selamat atau \"Tidak Pasti\": memutuskan daripada satu bit",
      "body": [
        "Apabila cetakan gagal, persoalannya ialah sama ada apa-apa mungkin telah keluar. Adapter menjawabnya dengan satu bendera pada ralat: `jobStarted`, ditetapkan sebaik sahaja pencetak mengakui PrintStart. Bersama-samanya, ralat membawa `labelsConfirmed`, kiraan halaman terakhir yang dilaporkan pencetak. Baris gilir kemudian mengasingkan setiap label dalam kelompok yang gagal:",
        {
          "head": [
            "Situasi",
            "Label menjadi",
            "Apa yang berlaku seterusnya",
          ],
          "rows": [
            [
              "Pembilang sudah melepasi label ini",
              "printed",
              "Selesai. Pencetak telah mengesahkannya.",
            ],
            [
              "Kegagalan berlaku sebelum PrintStart diterima",
              "waiting",
              "Dicetak secara automatik apabila pencetak sedia semula. Tiada apa-apa yang mungkin telah keluar.",
            ],
            [
              "Kerja tidak sah (salinan salah, saiz salah)",
              "failed",
              "Seseorang membetulkan input.",
            ],
            [
              "Apa-apa yang lain selepas PrintStart",
              "held (dipaparkan sebagai Uncertain)",
              "Seseorang melihat pencetak dan memilih Reprint atau Discard.",
            ],
          ],
        },
        "Ralat yang tidak diketahui mengambil kes terburuk: jika ralat tidak menyatakan sama ada kerja telah bermula, baris gilir menganggap ia telah bermula. Peraturan yang dilindungi oleh keseluruhan reka bentuk ialah baris gilir tidak sekali-kali menduakan label dengan sendirinya. Label yang tidak pasti menunggu seseorang, yang boleh melihat sama ada ada label di bar koyak. Panel baris gilir menyatakannya dengan jelas: label yang tidak pasti mungkin telah atau belum dicetak, periksa pencetak, tiada apa-apa dicetak semula secara automatik.",
        "Satu lagi perbezaan penting. Kegagalan semasa sambungan masih aktif, seperti penutup terbuka atau label habis, menjeda keseluruhan baris gilir sehingga seseorang menekan Resume, supaya label seterusnya tidak dihantar ke dalam kerosakan yang sama. Pemutusan sambungan tidak menjeda: baris gilir menunggu pencetak sedia semula dan menyambung semula dengan sendirinya, dengan label yang ditahan masih ditahan.",
      ],
    },
    {
      "heading": "Status yang membawa tepat satu maksud",
      "body": [
        "Setiap hasil label menjadi satu rekod sejarah tempatan, ditulis hanya selepas baris gilir menyelesaikan kerja itu. Rekod itulah yang kemudiannya disegerakkan ke server, jadi status-statusnya mesti tidak samar:",
        {
          "head": [
            "Status",
            "Maksud",
          ],
          "rows": [
            [
              "waiting",
              "Dalam baris gilir tempatan, belum dihantar",
            ],
            [
              "printing",
              "Dihantar ke pencetak, menunggu pembilang halaman",
            ],
            [
              "printed",
              "Pembilang pencetak telah mengesahkannya",
            ],
            [
              "failed",
              "Tiada apa-apa sampai ke pencetak; disimpan untuk dicetak semula oleh seseorang",
            ],
            [
              "held",
              "Gagal selepas PrintStart; mungkin telah atau belum dicetak",
            ],
            [
              "cancelled",
              "Dibuang oleh seseorang; tidak direkodkan",
            ],
          ],
        },
        "Tiada apa-apa ditandakan printed tanpa pengesahan pencetak. \"Sent\" ialah dakwaan tentang perisian; \"printed\" mesti dakwaan tentang label, dan hanya pembilang pencetak boleh membuatnya.",
      ],
    },
    {
      "heading": "Apa yang dibawa kepada pemanggil lain",
      "body": [
        "Semantik yang sama penting sekali lagi apabila aplikasi lain mula mencetak melalui engine ini: pemanggil mesti diberitahu \"printed\", \"not printed, safe to retry\" atau \"may have printed, check\", tidak sekali-kali hanya \"queued\". Sisi protokol bagi perkara ini, termasuk mengapa PrintEnd sentiasa dihantar walaupun selepas kegagalan supaya label tidak tertinggal di bawah kepala cetak, ada dalam [artikel protokol B1 Pro](/blog/niimbot-b1-pro-ble-protocol-print-sequence).",
        "Jika anda membina sesuatu yang serupa, bahagian yang boleh dipindahkan adalah kecil: cari satu isyarat yang diberikan peranti yang bermaksud \"selesai secara fizikal\", dedahkannya sebagai kemajuan dan bukannya menyembunyikannya dalam driver, dan rekodkan pada saat kegagalan sama ada titik tanpa kembali telah dilepasi. Segala yang lain menyusul daripada dua fakta itu.",
      ],
    },
  ],
};
