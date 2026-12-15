// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Pembangun Perisian Perlu Memahami Proses Fizikal",
  "description": "Membina perisian untuk operasi sebenar lebih berjaya apabila pembangun memahami proses fizikal yang disokongnya, bukan sekadar model data.",
  "tags": [
    "Sistem IT",
    "Operasi",
    "Kejuruteraan Perisian",
  ],
  "sections": [
    {
      "heading": "Apakah maksud memahami proses fizikal bagi seorang pembangun?",
      "body": [
        "Memahami proses fizikal bermaksud mengetahui apa yang sebenarnya berlaku di lantai operasi yang dilayan oleh perisian itu: siapa melakukan langkah mana, dalam urutan apa, dan apa yang mereka lakukan apabila sesuatu tidak sepadan. Inilah bezanya antara membina berdasarkan spesifikasi yang ditulis orang lain tentang sesuatu proses dengan membina sambil terlibat secara langsung dalam proses itu.",
      ],
    },
    {
      "heading": "Mengapa pembangun perisian perlu memahami proses fizikal?",
      "body": [
        "Spesifikasi menerangkan sesuatu proses. Ia jarang merangkumi pengecualiannya: apa yang berlaku apabila sebuah kotak kurang satu unit, apa yang berlaku apabila dua orang berada di stesen yang sama pada syif yang berbeza. Pengecualian itulah yang merosakkan perisian yang direka berdasarkan dokumen dan bukannya lantai operasi.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "Saya bekerja sebagai IT Systems & Operations Lead untuk RPOMS, yang meletakkan saya di kedua-dua belah pihak: saya menulis perisian itu, dan saya terlibat dalam proses operasi yang disokongnya. Peraturan seperti tidak sekali-kali membenarkan pembungkus direkodkan sebagai penerima sesebuah router datang terus daripada mengetahui bahawa itu adalah tugas yang berbeza di lantai operasi, bukan daripada dokumen keperluan.",
        "Satu contoh daripada November 2026: router yang diterima pada satu hari dan dipersarakan kemudian mesti mengambil daripada stok sekali, bukan dua kali. Keluaran 27 November hanya mengira persaraan yang diluluskan, pada hari kelulusannya, iaitu peraturan yang hanya masuk akal setelah anda melihat sendiri cara lantai operasi mengendalikan unit yang dipersarakan.",
      ],
    },
    {
      "heading": "Peraturan mana yang hanya datang dari lantai operasi?",
      "body": [
        "Peraturan yang hanya datang dari lantai operasi ialah peraturan yang sudah pun diikuti oleh sesebuah operasi tanpa menyebutnya sebagai peraturan. Kesemuanya ada dalam RPOMS hari ini, dan tiada satu pun yang akan muncul dalam dokumen keperluan.",
        {
          "items": [
            "Kotak pembungkusan tidak dikira dengan fungsi siling. Kiraannya satu kotak bagi setiap sepuluh unit yang dibungkus, ditambah satu lagi apabila bakinya mencecah tujuh, kerana kotak yang hampir penuh sudah dibuka dan dihantar, manakala baki yang lebih kecil akan dihabiskan oleh kerja hari berikutnya dan akan terkira dua kali jika tidak. Lihat [Apabila Dua Hari Mengisi Satu Kotak](/blog/counting-shared-packaging-consumption-across-days).",
            "Hari perniagaan ialah hari mengikut waktu Malaysia, bukan waktu pelayan. Pelayan yang di-deploy menggunakan UTC dan tidak akan bertukar hari sehingga pukul lapan pagi waktu tempatan, cukup lama untuk kerja pembungkusan awal pagi tercatat di bawah hari sebelumnya.",
            "Stok kotak bermula di tengah-tengah operasi, dengan beribu-ribu router sudah dibungkus. Mengira kesemuanya akan menghasilkan defisit yang tidak dapat dijelaskan oleh mana-mana catatan penerimaan stok yang betul, jadi stok kotak bermula daripada angka pembukaan pada tarikh tetap dan hanya pembungkusan selepas itu dikira.",
            "Pembersihan direkodkan sebagai kiraan harian bagi setiap orang dan tidak lebih terperinci daripada itu, kerana begitulah cara lantai operasi mengukurnya. Tiada status pembersihan bagi setiap nombor siri, dan sistem tidak berpura-pura ada.",
            "Pelanggan sudah menjangkakan dokumen penghantaran dalam format tertentu, jadi Delivery Order diisi ke dalam dokumen Word pejabat sendiri dan bukannya direka semula.",
            "Juruteknik yang mengimbas router tidak boleh terus-menerus mendongak ke skrin, jadi setiap imbasan dijawab dengan bunyi.",
          ],
        },
      ],
    },
    {
      "heading": "Mengapa barisan baik pulih lebih sukar dispesifikasikan daripada yang disangka?",
      "body": [
        "Unit tiba dalam keadaan yang tidak diketahui dan dalam kuantiti yang tidak dapat dijangka, dan setiap satu membawa nombor siri yang tidak dipilih oleh sistem. Sesetengahnya gagal ujian kemudian dan dihantar semula untuk kerja semula. RPOMS memodelkan gelung itu secara langsung: router yang dihantar untuk kerja semula mengekalkan nombor siri penerimaan asal, asal kelompok dan nota ujiannya semasa ia memulakan pusingan kedua, jadi sejarahnya kekal walaupun proses diulang.",
        "Spesifikasi yang ditulis berdasarkan carta alir menunjukkan satu laluan melalui barisan itu. Lantai operasi mempunyai beberapa laluan, dan perisian perlu menampung kesemuanya tanpa kehilangan jejak unit mana yang mana.",
      ],
    },
    {
      "heading": "Apakah yang diperoleh pembangun dengan berada dekat dengan kerja itu?",
      "body": [
        "Terutamanya, keupayaan untuk membezakan keperluan sebenar daripada kebiasaan. Apabila orang yang sama menulis perisian dan bekerja bersama barisan yang disokongnya, soalan yang memerlukan mesyuarat hanya mengambil masa seminit di bangku kerja. Ia juga mengubah apa yang diuji: kes yang berbaloi ditulis ialah kes yang pernah dilihat gagal, bukan kes yang dicadangkan oleh templat. Hujah yang lebih luas tentang perkara ini ada dalam [Apakah Sistem Pengurusan Pengeluaran?](/blog/what-is-a-production-management-system).",
      ],
    },
    {
      "heading": "Bagaimanakah pembangun boleh mempelajari proses itu?",
      "body": [
        "Tanya apa yang berlaku dalam kes-kes pinggir sebelum menulis laluan biasa.",
        "Luangkan masa bersama orang yang benar-benar melaksanakan proses itu, jika boleh, dan bukan hanya dengan sesiapa yang menulis keperluan.",
        "Anggap pengecualian yang sudah ditangani secara tidak formal oleh operasi sebagai keperluan sebenar, bukan sebagai gangguan.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Memahami proses fizikal tidak menggantikan kejuruteraan yang baik. Ia yang memberitahu anda keputusan kejuruteraan mana yang benar-benar penting.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "Pengalaman saya di sebuah syarikat teknologi Malaysia yang mantap",
    },
  ],
};
