// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mereka Bentuk Laman Web dalam Figma Sebelum Pembangunan",
  "description": "Mengapa melakukan kerja reka bentuk dalam Figma terlebih dahulu, dan bukannya mereka bentuk dalam pelayar, mengubah cara pembinaan berjalan.",
  "tags": [
    "Figma",
    "UI/UX",
    "Reka Bentuk",
  ],
  "sections": [
    {
      "heading": "Apakah maksud mereka bentuk laman web dalam Figma sebelum pembangunan?",
      "body": [
        "Mereka bentuk laman web dalam Figma sebelum pembangunan bermaksud susun atur, tipografi, komponen dan aliran pengguna semuanya diselesaikan dan boleh disemak sebelum sebarang kod ditulis. Artikel ini tentang keputusan untuk bekerja dengan cara itu dan apa yang diselesaikannya. Pembinaan itu sendiri dibincangkan dalam [Daripada Reka Bentuk Figma kepada Laman Web Production](/blog/from-figma-design-to-production-website).",
      ],
    },
    {
      "heading": "Mengapa mereka bentuk laman web dalam Figma sebelum menulis kod?",
      "body": [
        "Mereka bentuk terus dalam kod cenderung mengunci keputusan awal hanya kerana ia sudah dibina. Bekerja dalam Figma terlebih dahulu memastikan segala-galanya mudah diubah, iaitu susun atur dan tipografi, jarak, malah keseluruhan aliran, sebelum mana-mana daripadanya menjadi mahal untuk disentuh.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi pada halaman utama production",
      "body": [
        "Pada platform e-sisa, reka bentuk diselesaikan dan diluluskan sebagai satu fail sebelum pembinaan bermula, dan bahagian saya bermula dengan fail yang diluluskan itu. Mempunyai struktur halaman, hala tuju visual dan aliran pengguna daripada memilih peranti hingga pembayaran diselesaikan lebih awal itulah yang membolehkan pembinaan yang setia kepada reka bentuk.",
        "Fail yang diluluskan cukup spesifik untuk dibina terus berdasarkannya, dan pembinaan memastikan janjinya boleh diukur: halaman yang dihantar mengurangkan JavaScript daripada kira-kira 250 kB kepada 3.7 kB dan imej daripada 12.0 MB kepada 2.7 MB tanpa mengubah apa yang telah diluluskan klien.",
        "Asas itulah yang kemudiannya digunakan untuk membina versi production. Klien meluluskan satu fail reka bentuk sebagai muktamad, dan tapak dibina daripadanya sebagai HTML, CSS dan JavaScript vanilla statik. Meneliti reka bentuk yang diluluskan elemen demi elemen menemukan empat kecacatan yang dibawa prototaip tanpa disedari, termasuk elemen pembalut yang ditutup terlalu awal dan meninggalkan tajuk berwarna hitam di atas latar belakang yang hampir hitam. Pendekatan reka bentuk dahulu tidak menghalang kecacatan itu; tetapi ia bermaksud setiap satu ditemui berbanding rujukan yang sudah dipersetujui semua orang, dan bukannya dipertikaikan.",
      ],
    },
    {
      "heading": "Apa yang perlu diselesaikan sebelum pembinaan bermula?",
      "body": [
        "Lima perkara perlu diselesaikan sebelum pembinaan bermula: struktur halaman, hala tuju visual, aliran pengguna, tingkah laku responsif dan set komponen.",
        {
          "items": [
            "Struktur halaman: bahagian mana yang wujud dan dalam susunan apa.",
            "Hala tuju visual: jenis huruf, jarak dan warna sebagai satu sistem, bukan bagi setiap skrin.",
            "Aliran pengguna. Pada platform e-sisa, itu ialah laluan daripada memilih peranti hingga pembayaran.",
            "Bagaimana susun atur berubah antara desktop dan mudah alih, dibincangkan dalam [Mereka Bentuk untuk Desktop dan Mudah Alih Sebelum Pembangunan](/blog/designing-for-desktop-and-mobile-before-development).",
            "Elemen berulang mana yang merupakan satu komponen, dibincangkan dalam [Menterjemah Komponen Figma kepada Kod Boleh Guna Semula](/blog/translating-figma-components-into-reusable-code).",
          ],
        },
        "Apa sahaja yang dibiarkan terbuka di sini akan diputuskan kemudian oleh sesiapa yang membina, biasanya di bawah tekanan masa yang lebih besar dan dengan konteks yang kurang.",
      ],
    },
    {
      "heading": "Apa yang diubah oleh reka bentuk yang diluluskan terhadap taklimat?",
      "body": [
        "Pada platform e-sisa, keputusan klien ialah satu fail reka bentuk adalah muktamad dan setiap semakan terdahulu telah digantikan. Itu menjadikan taklimat luar biasa tepat: bukan bina sesuatu seperti ini, tetapi hantar tepat ini, dengan betul.",
        "Reka bentuk yang dikunci ialah kekangan sebenar. Memenuhi senarai panjang keperluan kandungan, carian dan kebolehcapaian adalah mudah jika bahagian boleh ditambah. Memenuhinya dalam reka bentuk yang tiada siapa boleh ubah ialah masalah yang berbeza, dan ia hanya wujud kerana reka bentuk dipersetujui terlebih dahulu.",
      ],
    },
    {
      "heading": "Apa yang tidak dapat diberitahu oleh fail reka bentuk?",
      "body": [
        "Sama ada halaman itu berfungsi. Membina semula reka bentuk Malaysia's No. 1 E-Waste Recycling Company yang diluluskan bahagian demi bahagian menemukan empat kecacatan yang dibawa prototaip tanpa disedari: pembalut yang ditutup terlalu awal, dialog yang memuatkan URL yang tidak wujud, enam pautan yang menghala ke bahagian yang sudah mereka berada di dalamnya, dan dua grid yang memaksa tatal mendatar di bawah 400px. Semakan reka bentuk tidak menemui perkara ini, kerana ia sifat markup dan bukan sifat gambar. Reka bentuk dahulu menetapkan sasaran. Ia tidak menggantikan pengesahan pembinaan.",
      ],
    },
    {
      "heading": "Apa yang patut ada dalam proses reka bentuk dahulu?",
      "body": [
        "Lalui keseluruhan aliran pengguna dalam Figma, bukan hanya skrin individu secara berasingan.",
        "Putuskan jenis huruf, jarak dan warna sebagai satu sistem lebih awal, supaya pembangunan tidak perlu meneka konsistensi kemudian.",
        "Anggap fail Figma sebagai sumber kebenaran semasa pembinaan, dan pastikan ia selaras apabila keputusan berubah.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Reka bentuk dahulu tidak lebih perlahan. Ia memindahkan keputusan yang mahal lebih awal, ketika ia masih murah untuk diubah.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes National E-Waste Circularity Platform",
    },
  ],
};
