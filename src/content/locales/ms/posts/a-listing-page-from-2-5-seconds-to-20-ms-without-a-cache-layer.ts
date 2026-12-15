// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Halaman Senarai Dari 2.5 Saat ke 20 ms Tanpa Lapisan Cache",
  "description": "Halaman kerja di laman ini mengambil 2.3 hingga 3.2 saat setiap permintaan kerana mengira semula unjuran artikel yang sama empat belas kali. Kiraan satu laluan, senarai sekali sehari dan render pelayan menurunkannya ke kira-kira 20 ms.",
  "tags": [
    "Next.js",
    "Prestasi",
    "React Server Components",
    "TypeScript",
  ],
  "sections": [
    {
      "heading": "Ke mana perginya masa itu?",
      "body": [
        "Setiap kad projek di `/work` menunjukkan berapa banyak artikel yang merujuk projek itu. Halaman itu mengira bilangannya dengan gelung: bagi setiap projek, minta artikel projek tersebut. Meminta artikel sesuatu projek bermakna meminta setiap artikel yang diterbitkan dalam bentuk awamnya, dan menghasilkan bentuk awam itu menjalankan satu set penggantian teks ke atas setiap medan bagi setiap artikel. Dengan empat belas projek dan 173 artikel, setiap permintaan menjalankan unjuran itu kira-kira empat belas kali ke atas keseluruhan koleksi.",
        "Halaman itu di-render pada setiap permintaan, jadi kosnya ditanggung oleh setiap pelawat: 2.3 hingga 3.2 saat sebelum bait pertama, diukur pada build production yang dijalankan secara tempatan.",
      ],
    },
    {
      "heading": "Kenapa tidak tambah cache sahaja?",
      "body": [
        "Cache di hadapan kod yang perlahan menyembunyikannya sehingga cache itu sejuk, dibatalkan atau dipintas, dan di sini bahagian yang perlahan bukanlah kerja mahal yang berbaloi disimpan; ia ialah kerja yang sama yang diulang. Membuang pengulangan itu lebih mudah dan turut membaiki setiap pemanggil lain fungsi yang sama.",
      ],
    },
    {
      "heading": "Apa yang berubah?",
      "body": [
        {
          "items": [
            "Kira dalam satu laluan. Fungsi baharu `getPostCountsByProject(slugs)` mengambil senarai yang diterbitkan sekali dan mengira untuk setiap projek daripadanya.",
            "Kira senarai yang diterbitkan sekali sehari. Artikel mana yang diterbitkan hanya berubah apabila tarikh berubah, kerana artikel dikeluarkan mengikut jadual. Senarai awam dikira pada panggilan pertama bagi satu hari kalendar Malaysia dan diguna semula sehingga hari berikutnya; pemanggil menerima salinan, jadi tiada apa-apa yang boleh mengubah senarai yang dikongsi.",
            "Render kad di pelayan. Penapis di sisi klien kini menerima slug, kategori dan markup siap bagi setiap kad, dan bukannya objek projek penuh yang kemudian di-render sendiri olehnya.",
          ],
        },
        {
          "caption": "Senarai yang diterbitkan, dikira sekali sehari bagi setiap instans pelayan.",
        },
      ],
    },
    {
      "heading": "Apakah hasilnya?",
      "body": [
        {
          "head": [
            "Ukuran",
            "Sebelum",
            "Selepas",
          ],
          "rows": [
            [
              "Masa ke bait pertama /work (build production tempatan)",
              "2.3–3.2 s",
              "kira-kira 20 ms",
            ],
            [
              "Dokumen HTML /work (tidak dimampatkan)",
              "416 KB",
              "294 KB",
            ],
            [
              "Masa ke bait pertama halaman artikel",
              "kira-kira 200 ms",
              "kira-kira 18 ms",
            ],
          ],
          "caption": "Permintaan berulang terhadap build production tempatan yang sama.",
        },
        "Perubahan yang sama menyediakan laman ini untuk koleksi yang lebih besar: indeks blog kini dipaginasi pada 40 artikel setiap halaman, jadi saiznya kekal mendatar apabila artikel ditambah, dan halaman senarai tidak lagi melakukan kerja yang berkadar dengan bilangan projek darab bilangan artikel.",
      ],
    },
    {
      "heading": "Bagaimana regresi dikesan pada masa akan datang?",
      "body": [
        "Semakan pelayar yang berjalan dalam CI merekod masa ke bait pertama, largest contentful paint, anjakan susun atur dan saiz JavaScript bagi halaman-halaman utama, dan [penulisan tentang ujian](/blog/testing-a-portfolio-like-a-production-application) menerangkan caranya. Halaman itu sendiri ialah [indeks kerja](/work).",
      ],
    },
  ],
  "related": [
    {
      "label": "Semua projek",
    },
  ],
};
