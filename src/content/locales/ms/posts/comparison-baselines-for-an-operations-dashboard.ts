// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Semalam Tidak Mencukupi: Memilih Garis Asas Perbandingan untuk Dashboard Operasi",
  "description": "Lima garis asas yang digunakan dashboard RPOMS untuk membandingkan hari ini, cara setiap satu dikira, mengapa satu metrik yang naik berwarna merah, dan mengapa data hilang dipaparkan N/A.",
  "tags": [
    "Dashboard",
    "KPI",
    "Visualisasi Data",
    "React",
    "Operasi",
  ],
  "seoTitle": "Garis Asas Perbandingan untuk Dashboard Pengeluaran",
  "sections": [
    {
      "heading": "Masalahnya: angka tanpa apa-apa untuk dibandingkan",
      "body": [
        "\"Kami membungkus 180 router hari ini\" tidak memberitahu penyelia sama ada hari itu berjalan baik. Berbanding semalam, angka itu mungkin naik; berbanding minggu lepas, ia mungkin hari paling teruk berturut-turut. Kiraan mentah tidak menyokong keputusan. Perbandingan menyokongnya, tetapi hanya jika perbandingan itu betul dan jujur tentang apa yang dibandingkan.",
        "Dashboard RPOMS ialah skrin langsung baca sahaja yang menunjukkan prestasi barisan pembaikpulihan router. Di samping empat angka harian (diterima, dipersarakan, dibersihkan dan dibungkus), ia mempunyai kad Production Comparison yang membolehkan pembaca memilih garis asas. Artikel ini menerangkan lima garis asas itu, cara setiap satu dikira, dan keputusan kecil yang memastikan perbandingan kekal jujur. Ia untuk sesiapa yang membina perbandingan KPI berdasarkan data operasi harian.",
      ],
    },
    {
      "heading": "Apa maksud \"hari ini\"",
      "body": [
        "Pada kad ini, hari ini ialah laporan terkini dalam fail, bukan tarikh kalendar. Laporan difailkan pada akhir hari bekerja, jadi pada waktu pagi laporan terkini ialah laporan semalam, dan membandingkan hari kalendar yang kosong dengan apa-apa sahaja akan menunjukkan kejatuhan yang tidak berlaku. Setiap garis asas ditakrifkan secara relatif kepada tarikh laporan terkini itu. Tarikh itu ialah hari perniagaan Malaysia, bukan hari pada server.",
      ],
    },
    {
      "heading": "Lima garis asas dan cara setiap satu dikira",
      "body": [
        {
          "head": [
            "Garis asas",
            "Dibandingkan dengan",
            "Menjawab",
          ],
          "rows": [
            [
              "Semalam",
              "Laporan bertarikh satu hari sebelum laporan terkini",
              "Adakah hari ini lebih baik daripada hari sebelumnya?",
            ],
            [
              "Purata 7 hari",
              "Min laporan dalam 7 hari sebelum laporan terkini, tidak termasuk laporan itu",
              "Adakah hari ini normal untuk minggu ini?",
            ],
            [
              "Minggu lepas",
              "Min laporan 7 hingga 13 hari sebelum laporan terkini",
              "Adakah tahap minggu ini berbeza daripada minggu lepas?",
            ],
            [
              "Bulan ini",
              "Min laporan bulan ini, tidak termasuk laporan terkini",
              "Bagaimana kedudukan hari ini berbanding bulan setakat ini?",
            ],
            [
              "Tersuai",
              "Min laporan dalam julat tarikh yang dipilih",
              "Apa-apa yang lain, contohnya sebelum dan selepas perubahan proses",
            ],
          ],
        },
        {
          "caption": "Satu cabang perbandingan, daripada production-comparison.tsx.",
        },
        "Garis asas purata sengaja tidak memasukkan hari ini. Memasukkan hari yang sedang dinilai ke dalam garis asasnya sendiri menarik purata ke arahnya dan mengecilkan setiap perbezaan. Perbezaan yang dipaparkan ialah hari ini tolak garis asas yang dibundarkan, dengan tanda yang jelas.",
        "Satu had perlu dinyatakan. Purata dikira atas hari yang mempunyai laporan. Hari tanpa laporan, seperti hari barisan tidak beroperasi, dikecualikan dan bukannya dikira sebagai sifar. Itu pilihan yang betul untuk menilai hari bekerja, tetapi ia bermaksud \"purata 7 hari\" ialah purata sehingga tujuh hari bekerja, bukan jumlah mingguan dibahagi tujuh.",
      ],
    },
    {
      "heading": "Naik tidak semestinya baik",
      "body": [
        "Setiap metrik membawa bendera yang menyatakan arah mana yang baik. Bagi diterima, dibersihkan dan dibungkus, lebih tinggi lebih baik. Bagi dipersarakan, iaitu router yang dikeluarkan daripada program, kenaikan adalah buruk. Warna ditentukan oleh arah dan bendera bersama-sama, bukan oleh tanda sahaja:",
        {
          "caption": "src/lib/overview.ts. Takrifan terletak bersama metrik, bukan bersama kad.",
        },
        "Meletakkan `positiveIsGood` pada takrifan metrik bermaksud mana-mana kad yang mewarnakan perubahan membaca bendera yang sama, dan metrik baharu perlu menyatakan arahnya apabila ia ditambah.",
      ],
    },
    {
      "heading": "Garis asas yang hilang ialah N/A, bukan sifar",
      "body": [
        "Jika tiada laporan untuk semalam, atau tiada laporan dalam julat yang dipilih, fungsi perbandingan memulangkan `null`, dan kad memaparkan N/A. Ia tidak membandingkan dengan sifar. Perbandingan dengan sifar akan menunjukkan hari ini sebagai peningkatan besar, berwarna hijau, iaitu jenis angka salah yang meyakinkan dan menjadi dasar tindakan orang. Prinsip yang sama digunakan di seluruh RPOMS: angka stok yang tidak dapat dibaca dipaparkan sebagai tidak tersedia, tidak sekali-kali sebagai sifar, seperti yang dibincangkan dalam [Stok Yang Tidak Pernah Anda Simpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
      ],
    },
    {
      "heading": "Memastikan dashboard terkini tanpa menulis ke dalamnya",
      "body": [
        "Dashboard menyegarkan dirinya setiap dua minit, dan sekali lagi apabila seseorang kembali ke tab, jadi skrin yang dibiarkan terbuka di lantai pengeluaran kekal terkini. Ia tidak pernah menulis apa-apa. Kad nota memaparkan nota hari itu dan, untuk admin, baris yang menerangkan permintaan dan pemindahan Ecommerce hari itu. Baris aktiviti itu diterbitkan semasa halaman dirender, bukan ditambah ke nota laporan, kerana lajur itu disimpan secara keseluruhan daripada borang laporan dan baris yang ditambah akan dimusnahkan secara senyap apabila sesiapa menyimpan hari itu lagi.",
        "Kad ini juga diterjemahkan: dashboard diterbitkan dalam bahasa Inggeris dan Arab, dengan label perbandingan diterjemahkan dan angka dikekalkan dalam digit Latin, seperti yang diterangkan dalam [Menambah Bahasa Arab (RTL) pada Dashboard Next.js](/blog/rtl-arabic-dashboard-in-nextjs-with-typed-i18n).",
      ],
    },
    {
      "heading": "Memilih garis asas untuk dashboard anda sendiri",
      "body": [
        {
          "items": [
            "Tawarkan lebih daripada satu garis asas. Semalam banyak gangguan; purata stabil; perbandingan tempoh yang sama minggu lepas mengesan hanyutan.",
            "Takrifkan \"hari ini\" sebagai rekod lengkap terkini, bukan tarikh kalendar.",
            "Kecualikan hari yang sedang dinilai daripada garis asasnya sendiri.",
            "Simpan arah yang baik bersama setiap metrik, supaya setiap paparan mewarnakan perubahan secara konsisten.",
            "Paparkan N/A apabila tiada apa-apa untuk dibandingkan. Jangan sekali-kali menggantikannya dengan sifar.",
            "Nyatakan purata itu dikira atas apa, terutamanya apabila sesetengah hari tiada data.",
          ],
        },
        "Dashboard ini ialah bahagian langsung [RPOMS](/work/rpoms) dan membaca daripada laporan harian, yang juga langsung dalam production. Untuk hujah umum tentang pelaporan daripada data operasi, lihat [Pelaporan Daripada Data Operasi](/blog/reporting-from-operational-data).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
