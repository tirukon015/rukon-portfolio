// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyusun pada Lajur yang Dilayan Index: 160 ms ke Bawah 1 ms pada 250,000 Router",
  "description": "Halaman Registry RPOMS menyusun pada salinan teks timestamp, jadi index pada lajur sebenar tidak digunakan. Diukur pada salinan 250,000 baris: satu ORDER BY dan had masa bacaan.",
  "tags": [
    "PostgreSQL",
    "Index",
    "Prestasi Query",
    "EXPLAIN",
    "Penomboran",
    "Next.js",
  ],
  "seoTitle": "Susunan Dilayan Index: 160 ms ke Bawah 1 ms pada 250,000 Baris",
  "sections": [
    {
      "heading": "Daftar yang dibina untuk 2,928 baris, dirancang untuk 250,000",
      "body": [
        "Registry dalam [RPOMS](/work/rpoms) menyenaraikan setiap router yang diterima bersama model, kotak dan tarikhnya. Production memegang 2,928 router dalam jadual live dan 8,332 dalam arkib sejarah; arkib unit KAON dan Huawei program itu mencecah 250,000, dan alatan import untuknya telah dibina dan diukur secara bersemuka pada salinan terasing pada pertengahan Oktober. Sebelum import itu boleh dijalankan, halaman yang akan menyenaraikan hasilnya perlu diketahui mampu berskala, dan dua insiden pada minggu yang sama menunjukkan ia tidak mampu.",
        "Pada 12 Oktober halaman Registry tamat masa disebabkan lencana konfigurasi yang perlahan, dan pada 18 Oktober bacaan senarai, jumlah dan nama sekali lagi melebihi masa. Kedua-duanya dibetulkan dengan mengehadkan bacaan di bawah had masa lapan saat halaman, jadi halaman menyatakan ia tidak dapat memuatkan sesuatu bahagian dan bukannya tergantung. Itu tingkah laku yang betul untuk query yang perlahan, tetapi ia bukan query yang pantas.",
      ],
    },
    {
      "heading": "Susunan yang membuang index",
      "body": [
        "Query senarai memilih timestamp penciptaan router dua kali: sekali sebagai lajur, dan sekali diformat sebagai teks untuk paparan. ORDER BY menggunakan alias teks. PostgreSQL tidak boleh melayan ORDER BY pada nilai teks yang dikira daripada index B-tree pada timestamp asas, jadi planner membaca baris yang sepadan, memformatnya, dan menyusun hasilnya dalam memori sebelum mengambil halaman pertama. Pada 2,928 baris kosnya kecil. Pada 250,000 baris dalam salinan terasing, kosnya 160 hingga 200 ms untuk halaman pertama, setiap kali.",
        "Pembetulannya satu klausa: susun pada lajur created_at jadual, lajur yang sudah diliputi oleh idx_routers_created. Planner kini menelusuri index mengikut urutan dan berhenti selepas saiz halaman, sebab itulah query halaman pertama jatuh ke bawah satu milisaat pada salinan 250,000 baris yang sama. Baris kembali dalam urutan yang sama seperti sebelumnya; susunan pada teks yang diformat dan susunan pada timestamp bersetuju untuk format berbentuk ISO, dan ujian menyemak bahawa ia memang bersetuju.",
        {
          "steps": [
            "Asalnya: SELECT created_at, to_char(created_at) AS created_text ... ORDER BY created_text",
            "Planner: index tidak boleh digunakan untuk susunan; bacaan berjujukan, susunan dalam memori, kemudian LIMIT",
            "Sebaliknya ORDER BY created_at",
            "Planner: index scan mengikut urutan, berhenti pada LIMIT",
            "160 hingga 200 ms menjadi bawah 1 ms pada 250,000 baris dalam salinan terasing",
          ],
          "caption": "Perubahannya pada ORDER BY, bukan pada index.",
        },
      ],
    },
    {
      "heading": "Mengukur pada salinan, bukan pada production",
      "body": [
        "Tiada satu pun daripada ini diukur terhadap production. Angka 250,000 baris datang daripada salinan terasing yang dibina untuk penanda aras import sejarah, di mana dua reka bentuk, jadual dikongsi dengan penapis keahlian dan pangkalan data berasingan, dibandingkan secara bersemuka dengan query yang sama. Rig yang sama menghasilkan masa registry sebelum dan selepas perubahan ORDER BY, dan itulah yang menjadikan kedua-dua angka itu boleh dibandingkan.",
        "Had masa bacaan dikekalkan. Bacaan terhad yang melaporkan bahagian mana tidak dimuatkan ialah jawapan yang betul kepada soalan apa yang berlaku apabila query yang tidak dijangka perlahan, dan pembetulan index ialah jawapan kepada soalan yang lain, mengapa query yang dijangka itu perlahan. Release yang membawa pembetulan itu juga menjadikan aplikasi enggan mencipta atau mengubah schema pada production, jadi index yang melayan halaman itu ialah index yang dicipta dengan sengaja oleh fail migrasi, bukan yang ditambah oleh aplikasi semasa cold start.",
        {
          "items": [
            "Susun pada lajur yang diliputi index; alias yang dikira daripadanya ialah ungkapan berbeza bagi planner.",
            "Ukur pada salinan dengan bilangan baris sasaran, bukan bilangan semasa.",
            "Kekalkan had masa: query pantas dan timeout yang jujur ialah dua jaminan berasingan.",
          ],
        },
      ],
    },
  ],
};
