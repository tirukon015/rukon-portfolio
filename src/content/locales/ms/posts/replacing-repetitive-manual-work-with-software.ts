// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menggantikan Kerja Manual Berulang dengan Perisian",
  "description": "Cara mengetahui sama ada tugas manual yang berulang benar-benar berbaloi untuk diautomasikan, dan apa yang perlu disemak sebelum membina apa-apa.",
  "tags": [
    "Automasi",
    "Sistem Perniagaan",
  ],
  "sections": [
    {
      "heading": "Apakah maksud menggantikan kerja manual berulang dengan perisian?",
      "body": [
        "Menggantikan kerja manual berulang dengan perisian bermakna mencari tugas yang diulang orang secara manual (menaip semula data yang sama, menyelaraskan dua helaian, menghasilkan dokumen yang sama berulang kali) dan memutuskan mana antaranya yang patut diambil alih oleh perisian. Keputusan itu tentang kebolehpercayaan dahulu dan kelajuan kemudian.",
      ],
    },
    {
      "heading": "Mengapa mengautomasikan kerja operasi yang berulang?",
      "body": [
        "Bukan setiap tugas berulang berbaloi untuk diautomasikan. Yang berbaloi ialah tugas di mana pengulangan manual juga merupakan tempat kesilapan berlaku: kesilapan salinan, langkah yang terlepas, format yang tidak konsisten. Itulah tugas di mana perisian menambah kebolehpercayaan sebenar, bukan sekadar kelajuan.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "RPOMS mengautomasikan pengulangan jenis ini dengan tepat: menjana dokumen penghantaran daripada templat dan bukannya melukisnya semula secara manual setiap kali, dan menolak stok secara automatik daripada laporan dan bukannya mengemas kini helaian berasingan selepas itu.",
        "Accessory Links, dikeluarkan pada 6 November 2026, membuang satu lagi langkah menaip: setiap model router dipautkan kepada pengecas, kabel LAN dan kotaknya, dan Laporan Harian yang disimpan tanpa baris aksesori menolaknya daripada varian yang mempunyai baki stok paling banyak.",
      ],
    },
    {
      "heading": "Tugas manual mana yang berbaloi untuk diautomasikan?",
      "body": [
        "Tugas manual berbaloi untuk diautomasikan apabila ia kerap, menyalin maklumat tanpa menambah pertimbangan, mahal jika silap, dan mengikut peraturan yang cukup stabil untuk ditulis. Sesuatu tugas ialah calon yang baik apabila kebanyakan perkara ini benar.",
        {
          "items": [
            "Ia berlaku setiap hari atau setiap syif, bukan sekali setiap suku tahun.",
            "Ia menyalin maklumat dari satu tempat ke tempat lain tanpa menambah pertimbangan.",
            "Kesilapan padanya mahal atau sukar dikesan kemudian.",
            "Peraturan di sebaliknya cukup stabil untuk ditulis.",
          ],
        },
        "Tiga contoh di bawah semuanya daripada RPOMS, dan setiap satu menggantikan kerja menaip, bukan kerja berfikir.",
      ],
    },
    {
      "heading": "Contoh: dokumen penghantaran daripada templat pejabat sendiri",
      "body": [
        "Delivery Order dijana daripada dokumen Word pejabat sendiri dengan butiran diisi, bukan dilukis semula. Pilihan itu mengekalkan format yang sudah dijangka oleh pelanggan. Ia juga ada kerenahnya: Word memecahkan satu baris teks kepada beberapa run, jadi placeholder boleh terpecah di satu tempat dan utuh di tempat lain, dan penjana melakukan dua laluan tepat atas sebab itu. Penjejak mengeksport ke Excel dalam susun atur lajur yang dijangka oleh helaian pelanggan. Tekniknya ada dalam [Mengisi Templat Word dalam Node.js Apabila Word Memecahkan Placeholder Anda](/blog/fill-a-word-template-in-nodejs-with-jszip).",
      ],
    },
    {
      "heading": "Contoh: stok yang menolak dirinya sendiri",
      "body": [
        "Angka pengeluaran hari itu dimasukkan sekali. Menyimpan menolak stok dalam langkah yang sama: router mengikut yang diterima ditambah yang dipersarakan, pengecas dan kabel mengikut pembungkusan. Tiada sesiapa mengemas kini helaian kedua selepas itu, iaitu langkah yang dahulunya sering terlepas. Oleh sebab stok diterbitkan daripada sejarah itu dan bukannya disimpan, laporan yang dibetulkan turut membetulkan stok.",
      ],
    },
    {
      "heading": "Contoh: nombor siri yang diimbas, tidak pernah ditaip",
      "body": [
        "Penghantaran dibina dengan mengimbas nombor kotak. Nombor siri di dalamnya datang daripada daftar dan tidak pernah ditaip. Model setiap router dikesan daripada nombor sirinya oleh peraturan yang disimpan sebagai data, jadi model baharu memerlukan peraturan dan bukan keluaran baharu. Kedua-duanya menghapuskan penyalinan, punca paling biasa nombor siri yang salah pada dokumen.",
      ],
    },
    {
      "heading": "Apa yang patut kekal manual?",
      "body": [
        "Keputusan. Dalam RPOMS, admin masih meluluskan atau menolak permintaan stok, hanya Super Admin boleh menerima penghantaran yang kurang daripada muatannya, dan kotak hanya boleh ditutup dengan nombor siri yang ditanda apabila seseorang memaksanya dengan sengaja. Perisian membuang kerja menyalin dan mengekalkan seseorang yang bertanggungjawab atas pengecualian.",
      ],
    },
    {
      "heading": "Apa yang perlu anda semak sebelum mengautomasikan tugas?",
      "body": [
        "Automasikan tugas di mana pengulangan manual juga merupakan tempat kesilapan menyelinap masuk, bukan sekadar tugas yang membosankan.",
        "Pastikan versi automatik melakukan tepat apa yang dilakukan oleh versi manual, melainkan ada sebab yang jelas untuk mengubahnya.",
        "Sediakan cara untuk melihat apa yang dilakukan perisian dan mengapa, supaya output yang salah benar-benar boleh dijejaki.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Sasaran automasi terbaik ialah yang membosankan dan mudah tersilap pada masa yang sama. Gabungan itulah tempat perisian membuktikan nilainya.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
