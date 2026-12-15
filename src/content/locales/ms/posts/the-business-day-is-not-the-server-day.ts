// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Hari Perniagaan Bukan Hari Pelayan: Zon Waktu dalam Sistem Operasi di Malaysia",
  "seoTitle": "Hari Perniagaan Bukan Hari Pelayan: Zon Waktu dalam Amalan",
  "description": "Pelayan yang di-deploy menggunakan UTC. Lantai gudang di Malaysia menggunakan UTC+8. Sehingga pukul lapan pagi, kedua-duanya tidak sepakat tentang tarikh, cukup lama untuk penghantaran pagi tercatat di bawah semalam.",
  "location": "Cyberjaya, Malaysia",
  "tags": [
    "Zon Waktu",
    "Malaysia",
    "Next.js",
    "Vercel",
    "Intl",
    "Operasi",
  ],
  "sections": [
    {
      "heading": "Lubang lapan jam",
      "body": [
        "Malaysia ialah UTC+8 sepanjang tahun; tiada waktu jimat siang yang perlu difikirkan. Fungsi Vercel, seperti kebanyakan pelayan yang di-deploy, menggunakan UTC. Jadi antara tengah malam dan pukul lapan pagi waktu Malaysia, `new Date()` pada pelayan masih berada pada hari kalendar sebelumnya.",
        "Bagi kebanyakan aplikasi web, perkara itu tidak kelihatan. Bagi sistem yang menghantar laporan pengeluaran harian, menolak stok hari itu, dan merekod hari sesuatu penghantaran keluar, ia ialah pepijat ketepatan yang hanya tercetus pada waktu pagi. RPOMS mengendalikan barisan baik pulih router di Malaysia, dan syif pertamanya bermula jauh sebelum pukul 8 pagi. Penghantaran yang diimbas pada 7:30 akan mengambil tanggapan pelayan tentang hari ini, `toISOString().slice(0, 10)`, dan tercatat di bawah tarikh semalam, dalam laporan semalam, berbanding sasaran semalam.",
        "Pepijat ini tidak pernah muncul pada waktu petang, tidak pernah muncul dalam pembangunan pada komputer riba yang ditetapkan kepada waktu tempatan, dan tidak pernah muncul dalam ujian yang tidak mengawal jam. Ia jenis perkara yang anda temui dengan berada di lantai operasi ketika ia berlaku.",
      ],
    },
    {
      "heading": "Tentukan hari di tempat kerja itu berlaku",
      "body": [
        "Pembaikannya ialah berhenti bertanya kepada pelayan hari apa sekarang dan sebaliknya bertanya hari apa sekarang di lantai operasi. `Intl.DateTimeFormat` dengan `timeZone` yang eksplisit melakukannya tanpa dependency:",
        {
          "caption": "Dibina sekali semasa modul dimuatkan: membina formatter jauh lebih mahal daripada menggunakannya.",
        },
        "`formatToParts` dan bukannya `format` kerana matlamatnya ialah kunci `YYYY-MM-DD`, bukan rentetan paparan, dan menyusunnya daripada bahagian-bahagian adalah kalis locale. Parameter `now` wujud supaya ujian boleh menghantar 23:30 UTC dan mengesahkan bahawa jawapannya ialah esok, iaitu satu-satunya kes yang penting.",
      ],
    },
    {
      "heading": "Simpan saatnya, terbitkan harinya",
      "body": [
        "Jalan pintas yang menggoda ialah menyimpan tarikh tempatan di mana-mana. Peraturan yang lebih baik ialah yang membosankan: cap masa disimpan dalam UTC, dan hari kalendar lantai operasi diterbitkan daripadanya di tepi sistem, dengan formatter yang sama digunakan pada saat yang disimpan dan bukannya pada masa kini.",
        {},
        "Sepuluh aksara pertama cap masa UTC yang disimpan ialah hari UTC, yang bagi lapan jam pertama setiap hari di Malaysia ialah semalam. Di mana-mana sahaja kod dahulunya memotong cap masa untuk mendapatkan tarikh kini melalui fungsi ini.",
        "Tarikh perniagaan juga mempunyai lajur tersendiri. Laporan mempunyai `report_date`, penghantaran mempunyai `delivery_date`, dan ia disimpan di sebelah `created_at` dan bukannya diterbitkan daripadanya. Itulah perbezaan antara bila sesuatu berlaku dan bila ia dimasukkan, dan sistem operasi memerlukan kedua-duanya: laporan yang dihantar lewat masih laporan untuk hari yang diterangkannya, dan entri bertarikh ke belakang kekal bertarikh ke belakang.",
      ],
    },
    {
      "heading": "Tarikh yang benar-benar wujud",
      "body": [
        "Apabila tarikh menjadi rentetan, ia perlu disemak sebagai kalendar, bukan sebagai bentuk. Ungkapan nalar menerima `2026-02-31`; kalendar tidak, dan `new Date(2026, 1, 31)` secara senyap menjadi 3 Mac. Jadi semakan itu membina tarikh dan membandingkan semula setiap bahagian:",
        {},
        "Formatter paparan menggunakan peraturan yang sama secara terbalik: rentetan yang bukan tarikh sebenar dipulangkan seperti yang diberikan, tidak pernah dibetulkan menjadi hari yang lain. Membetulkan tarikh secara senyap ialah cara tarikh yang salah menjadi tarikh yang kelihatan meyakinkan.",
      ],
    },
    {
      "heading": "Kejutan yang lebih kecil: \"Sept\"",
      "body": [
        "Satu lagi perkara muncul semasa menyeragamkan tarikh. Data ICU yang lebih baharu mengeja September sebagai \"Sept\" untuk `en-GB`, dan tarikh yang dibaca \"15 Sept 2026\" pada pelayan dan \"15 Sep 2026\" pada telefon lebih teruk daripada satu ejaan yang tetap. Jadi format paparan membina hari dan tahun daripada bahagian `en-GB` dan mengambil singkatan bulan daripada `en-US`, yang masih menyebut \"Sep\". Ia pembaikan kosmetik, tetapi pasukan operasi membaca tarikh ini pada dokumen bercetak, dan dokumen yang berubah antara dua mesin mengundang soalan tentang apa lagi yang berubah.",
      ],
    },
    {
      "heading": "Mengapa ini artikel tentang Malaysia",
      "body": [
        "Tiada satu pun kod di atas khusus untuk Malaysia. Yang khusus ialah bentuk kegagalannya: offset yang besar dan tetap, tiada peralihan waktu jimat siang untuk mengingatkan sesiapa bahawa zon waktu wujud, dan operasi yang harinya bermula awal. Pasukan di zon yang berhampiran UTC mungkin tidak pernah tersandung masalah ini. Pasukan di Kuala Lumpur atau Cyberjaya, yang deploy ke pelayan yang menggunakan UTC, akan tersandung pada pagi pertama pengguna sebenar melakukan kerja sebenar sebelum pukul lapan.",
        "Offset yang sama muncul di tempat lain dalam sistem yang sama: lembaran kerja yang menulis tarikh dengan hari dahulu, yang perlu dibaca oleh [import CSV](/blog/staged-csv-import-for-operational-data) mengikut cara ia ditulis, dan dokumen yang dijangka pelanggan dalam format tertentu. Membina untuk operasi di Malaysia kebanyakannya bermaksud mengambil serius konvensyen tempatan dan menyelesaikannya di tepi sistem, sekali sahaja, dan bukannya menaburkan `+8` di seluruh kod.",
        "Sistem asal tulisan ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Penentuan hari perniagaan mempunyai ujiannya sendiri, yang menghantar kepada fungsi itu masa di kedua-dua belah tengah malam UTC dan menyemak hari mana yang dipulangkan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
