// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Masalah Biasa Penjejakan Pengeluaran Manual Dengan Spreadsheet",
  "description": "Cara khusus penjejakan pengeluaran berasaskan spreadsheet gagal dalam amalan, tanda bahawa sudah tiba masanya untuk beralih, dan apa yang perlu dihapuskan oleh penggantinya.",
  "tags": [
    "Sistem Pengeluaran",
    "Operasi",
    "Spreadsheet",
  ],
  "sections": [
    {
      "heading": "Tentang apa artikel ini",
      "body": [
        "Ringkasan mod kegagalan konkrit yang muncul apabila spreadsheet digunakan untuk menjejak proses pengeluaran yang sedang berjalan dan bukannya rekod statik, serta titik di mana proses manual berasaskan spreadsheet tidak lagi cukup boleh dipercayai untuk menjalankan operasi fizikal.",
        "Spreadsheet yang dikongsi berfungsi apabila satu atau dua orang mengemas kininya dengan teliti. Ia berhenti berfungsi apabila ada beberapa orang, beberapa peringkat, dan akibat sebenar jika angkanya salah: stok yang tidak sepadan dengan apa yang ada di rak, penghantaran yang tidak sepadan dengan apa yang diimbas, laporan yang sudah lapuk sebelum sesiapa sempat membacanya.",
      ],
    },
    {
      "heading": "Mengapa ia penting",
      "body": [
        "Masalah ini mudah diketepikan satu per satu. Satu entri pendua di sini, satu salinan lapuk di sana. Tetapi ia bertimbun, dan apabila ia mula kelihatan, operasi biasanya sudah membuat keputusan berdasarkan angka yang salah.",
      ],
    },
    {
      "heading": "Empat mod kegagalan",
      "body": [
        {
          "items": [
            "Tiada validasi. Spreadsheet menerima apa sahaja yang ditaip ke dalamnya, termasuk angka yang tidak mencerminkan apa yang berlaku dan nombor siri yang tidak pernah diterima.",
            "Tiada satu sumber kebenaran. Beberapa salinan semakin berbeza, dan tiada siapa pasti yang mana satu terkini.",
            "Tiada jejak audit. Jarang jelas siapa mengubah apa, atau bila, apabila sesuatu kelihatan salah.",
            "Keterlihatan yang lewat. Masalah timbul dalam semakan mingguan, lama selepas ia berlaku di lantai pengeluaran.",
          ],
        },
      ],
    },
    {
      "heading": "Tandanya",
      "body": [
        "Perhatikan saat orang mula menyimpan salinan peribadi mereka sendiri bagi spreadsheet yang dikongsi, untuk berjaga-jaga. Itu biasanya tandanya. Salinan peribadi ialah undi tidak percaya terhadap salinan yang dikongsi, dan sebaik sahaja dua salinan wujud, soalan angka mana yang betul tidak mempunyai jawapan yang boleh diberikan oleh spreadsheet itu.",
        "Itu juga sebabnya keputusan untuk meninggalkan spreadsheet kurang berkaitan dengan skala berbanding yang disangka. Operasi kecil dengan tiga orang boleh melepasi garis ini; operasi besar dengan tabiat yang berdisiplin boleh kekal di sebelah yang betul untuk masa yang lama. Soalannya ialah sama ada angka itu masih boleh dipercayai.",
      ],
    },
    {
      "heading": "Apa yang perlu dihapuskan oleh penggantinya",
      "body": [
        "Sebelum RPOMS, program pembaikpulihan router yang saya usahakan berjalan menggunakan spreadsheet. Sistem yang menggantikannya sengaja dibina di sekitar mod kegagalan ini secara tepat, bukan di sekitar corak kemasukan data generik.",
        {
          "items": [
            "Validasi pada titik kemasukan: nombor siri diperiksa berdasarkan peraturan pengesanan yang boleh dikonfigurasi, dan skrin pembungkusan memeriksanya berbanding daftar dan bukannya mempercayai nilai yang ditaip.",
            "Satu rekod bagi setiap unit, dengan stok diterbitkan daripada keseluruhan sejarah pelarasan dan penggunaan dan bukannya disimpan sebagai jumlah berjalan yang boleh menyimpang secara senyap.",
            "Import diperingkatkan sebelum ditulis, supaya pendua ditunjukkan untuk keputusan baris demi baris dan bukannya ditemui kemudian. Mekanismenya ada dalam [Import CSV Berperingkat untuk Data Operasi](/blog/staged-csv-import-for-operational-data).",
            "Penghantaran yang tidak boleh disimpan melainkan muatan yang diimbas sepadan dengan kuantiti yang dibuka untuknya, supaya ketidakpadanan dikesan di pintu dan bukannya dalam laporan.",
            "Angka dimasukkan sekali, dengan dashboard dan potongan stok dikemas kini dalam langkah yang sama, supaya angka mencerminkan apa yang sedang berlaku dan bukannya apa yang terakhir ditaip.",
          ],
        },
        "Sistem digital tidak perlu kompleks untuk berbaloi. Ia perlu menghapuskan mod kegagalan khusus yang ada pada spreadsheet, dan ia hanya berfungsi jika ia sesuai dengan cara operasi sebenarnya berjalan, bukan sebaliknya.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Ini bukan sebab untuk tidak menyukai spreadsheet secara umum. Ini sebab mengapa proses fizikal yang sedang berjalan biasanya mengatasi kemampuan spreadsheet, dan saat ia berlaku kelihatan dalam tingkah laku orang sebelum ia kelihatan dalam angka.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
