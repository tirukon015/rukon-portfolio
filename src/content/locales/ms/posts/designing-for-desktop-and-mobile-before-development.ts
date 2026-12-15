// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mereka Bentuk untuk Desktop dan Mudah Alih Sebelum Pembangunan",
  "description": "Merancang tingkah laku responsif sebagai sebahagian daripada fasa reka bentuk, dan bukannya membiarkannya sebagai masalah untuk diselesaikan oleh pembangunan sahaja.",
  "tags": [
    "UI/UX",
    "Reka Bentuk Responsif",
  ],
  "sections": [
    {
      "heading": "Apa yang terlibat dalam mereka bentuk untuk desktop dan mudah alih sebelum pembangunan?",
      "body": [
        "Mereka bentuk untuk desktop dan mudah alih sebelum pembangunan bermaksud memutuskan bagaimana susun atur, skala jenis huruf dan interaksinya berubah merentas saiz skrin sebagai sebahagian daripada kerja reka bentuk, dan bukannya bertindak balas terhadap breakpoint semasa tapak sedang dibina.",
      ],
    },
    {
      "heading": "Mengapa memutuskan susun atur desktop dan mudah alih sebelum pembangunan?",
      "body": [
        "Reka bentuk yang hanya wujud sebagai satu bingkai desktop menyerahkan setiap keputusan mudah alih kepada sesiapa yang membinanya, di bawah tekanan masa, tanpa konteks yang dimiliki pereka. Merancang tingkah laku responsif lebih awal memastikan niat itu kekal utuh.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi pada halaman utama production",
      "body": [
        "Pada platform e-sisa, reka bentuk yang diluluskan sudah mentakrifkan susun atur desktop dan mudah alih, dipisahkan pada 1080px dalam JavaScript; tugas pembinaan ialah membawa niat itu dengan setia, termasuk cara aliran empat langkah dilipat pada mudah alih.",
        "Ia tetap perlu diperiksa dan bukannya diandaikan. Membina semula reka bentuk yang diluluskan menemukan dua takrifan grid yang memaksa tatal mendatar di bawah 400px, dibaiki dengan saiz lajur minimum dan rentang lajur yang dilepaskan, dan keputusan desktop-atau-mudah-alih prototaip, yang dikiranya dalam JavaScript daripada lebar tetingkap, menjadi media query pada breakpoint yang sama supaya susun atur yang betul dipaparkan pada bingkai pertama. Rancangan responsif yang dibuat semasa reka bentuk itulah yang menjadikan kedua-duanya cepat diselesaikan; ia tidak menjadikannya hilang.",
      ],
    },
    {
      "heading": "Apa yang masih perlu diperiksa dalam pelayar?",
      "body": [
        "Rancangan responsif menerangkan lebar yang dilukis seseorang. Pelayar mempunyai setiap lebar di antara dan di bawahnya.",
        {
          "items": [
            "Skrin paling sempit yang realistik. Pada platform e-sisa, dua takrifan grid memaksa tatal mendatar di bawah 400px, lebar yang tidak diliputi oleh mana-mana bingkai dalam reka bentuk.",
            "Bingkai pertama. Susun atur yang dipilih oleh JavaScript memaparkan versi yang salah sehingga skrip dijalankan. Media query memaparkan versi yang betul serta-merta.",
            "Pergerakan semasa dimuatkan. Setiap imej pada halaman platform e-sisa membawa lebar dan tinggi intrinsik supaya tiada apa-apa beralih semasa ia tiba.",
            "Kedua-dua tema, jika ada dua. Pada RPOMS, satu keluaran lulus 32 semakan viewport responsif dari 320 px hingga 1280 px merentas tema gelap dan cerah sebelum ia dikeluarkan.",
          ],
        },
      ],
    },
    {
      "heading": "Adakah merancang tingkah laku responsif lebih awal menghapuskan keperluan untuk menguji?",
      "body": [
        "Tidak. Ia mengubah kos sesuatu kegagalan. Dengan rancangan, susun atur yang rosak pada sesuatu lebar ialah kecacatan berbanding niat yang dipersetujui dan mengambil beberapa minit untuk dibaiki. Tanpanya, kerosakan yang sama memulakan perbincangan tentang apa sepatutnya susun atur itu. Keputusan berkaitan sama ada untuk mereka bentuk sebelum membina langsung dibincangkan dalam [Mereka Bentuk Laman Web dalam Figma Sebelum Pembangunan](/blog/designing-a-website-in-figma-before-development).",
      ],
    },
    {
      "heading": "Apa yang patut diputuskan oleh rancangan responsif?",
      "body": [
        "Putuskan lebih awal elemen mana yang teras kepada pengalaman pada setiap saiz, dan yang mana penambahbaikan desktop.",
        "Uji jenis huruf dan jarak pada lebar paling kecil yang realistik, bukan hanya yang paling biasa.",
        "Kekalkan aliran pengguna teras (langkah sebenar yang diambil seseorang) sama merentas saiz, walaupun susun atur di sekelilingnya berubah.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Reka bentuk responsif yang dilakukan dengan baik tidak kelihatan: tapak itu masuk akal pada apa jua saiz yang digunakan seseorang.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
