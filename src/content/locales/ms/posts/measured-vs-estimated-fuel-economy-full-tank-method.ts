// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Diukur atau Dianggarkan: Mengira Penggunaan Bahan Api Hanya Daripada Tangki Penuh",
  "description": "Membahagikan jarak dengan isian separa memberikan angka penggunaan bahan api yang tidak bermakna. Cara DriveKeep mengukur km/L hanya daripada tangki penuh dan melabel anggaran.",
  "tags": [
    "Penggunaan Bahan Api",
    "TypeScript",
    "Next.js",
    "Enjin Pengiraan",
    "Kualiti Data",
    "Log Kenderaan",
  ],
  "seoTitle": "Pengiraan Bahan Api Tangki Penuh: Diukur vs Dianggarkan",
  "sections": [
    {
      "heading": "Mengapa angka penggunaan dalam log bahan api melompat-lompat",
      "body": [
        "[DriveKeep](/work/drivekeep) ialah log untuk mengurus sebuah kereta dan sebuah motosikal yang saya bina untuk diri sendiri: bahan api, perbatuan, servis dan kos lain. Ia bermula daripada hamparan isian minyak dan pembaikan, dan lajur penggunaan bahan api dalam hamparan itu ialah nombor yang paling tidak boleh dipercayai. Ada bulan ia menunjukkan 9 km/L, ada bulan 25, untuk kereta yang sama dipandu dengan cara yang sama.",
        "Puncanya sudah diketahui oleh sesiapa yang pernah menjejak bahan api secara manual. Jika anda membahagikan jarak sejak isian terakhir dengan liter yang baru dibeli, jawapannya hanya bermakna apabila kedua-dua isian itu memenuhkan tangki hingga penuh. Isian tambahan 10 liter selepas 300 km memberikan 30 km/L; isian penuh selepas beberapa isian tambahan memberikan angka yang terlalu rendah. Artikel ini untuk sesiapa yang membina penjejak bahan api atau apa-apa pengiraan di mana sesetengah input ialah ukuran dan sesetengahnya bukan: cara DriveKeep memutuskan bila penggunaan benar-benar telah diukur, cara ia menganggarkan apa yang tidak dapat diukurnya, dan cara skrin membezakan kedua-duanya.",
      ],
    },
    {
      "heading": "Peraturan tangki penuh dalam kod",
      "body": [
        "Setiap isian merekod sama ada tangki diisi hingga penuh dan sama ada ada isian yang terlepas sebelumnya (isian penuh yang terlupa direkod memutuskan rantaian sama seperti isian tambahan). Penggunaan bagi sesuatu isian hanya dikira apabila tangki diisi penuh dan tiada yang terlepas; jika tidak, nilainya `null`, bukan sifar dan bukan anggaran.",
        {
          "caption": "Daripada enjin pengiraan web DriveKeep, src/lib/calculations.ts.",
        },
        "Jarak itu sendiri mempunyai disiplin yang sama. `calculateDistance` memulangkan `null` apabila tiada bacaan sebelumnya atau apabila odometer baharu tidak lebih tinggi daripada yang sebelumnya; ia tidak pernah memulangkan nombor negatif. Semasa menyimpan, API web menolak odometer yang lebih rendah daripada isian terakhir dengan 400, melainkan pilihan tetapan semula odometer yang eksplisit dihantar, dan menanda isian yang berkemungkinan pendua dengan 409: bacaan odometer yang sama, atau hari yang sama dengan liter dan kos yang hampir sama.",
        "Purata kenderaan ialah jumlah jarak dibahagi jumlah liter bagi sehingga sepuluh isian layak yang terakhir, yang memberikan pemberat yang betul kepada perjalanan jauh dan bukannya mengambil purata nisbah. Jika tiada isian yang layak, puratanya `null`.",
      ],
    },
    {
      "heading": "Menganggarkan apa yang tidak diukur",
      "body": [
        "Dua angka pada papan pemuka tidak boleh sekali-kali diukur oleh log: berapa banyak bahan api dalam tangki sekarang, dan berapa jauh ia boleh pergi. DriveKeep menganggarkannya dengan membawa baki bahan api ke hadapan melalui sejarah isian, bermula dengan yang terlama:",
        {
          "steps": [
            "Isian pertama: tangki penuh, atau liter yang ditambah",
            "Setiap isian berikutnya: anggaran sebelumnya − jarak ÷ purata penggunaan",
            "Tambah liter yang dibeli (atau tetapkan semula kepada penuh pada isian penuh)",
            "Hadkan antara 0 dan kapasiti tangki",
            "Tolak jarak sejak isian terakhir",
            "Jarak boleh dilalui = baki bahan api × purata penggunaan",
          ],
          "caption": "Baki bahan api dalam calculateFuelBalance dan calculateVehicleStats.",
        },
        "Daripada baki bahan api, papan pemuka menerbitkan peratusan tangki, anggaran jarak boleh dilalui, dan odometer sasaran untuk isian seterusnya, dengan \"Fuel Low\" pada 15% atau kurang dan \"Reserve reached\" pada 30% atau kurang. Setiap satu daripadanya bergantung pada purata penggunaan, sebab itulah sangat penting purata itu tidak pernah direka-reka. Jika tiada purata yang diukur, jarak boleh dilalui dan sasaran isian ialah `null` dan kad itu meminta isian sebaliknya. Mengapa peraturan itu wujud, dan apa yang dahulunya dilakukan enjin, dibincangkan dalam artikel pengiring tentang nilai lalai yang kelihatan seperti data.",
      ],
    },
    {
      "heading": "ACTUAL dan ESTIMATED pada skrin",
      "body": [
        "Aplikasi web meletakkan lencana pada setiap angka: ACTUAL untuk penggunaan yang diukur antara tangki penuh, ESTIMATED untuk baki bahan api dan jarak boleh dilalui. Sejarah isian memaparkan lencana km seliter ACTUAL hanya pada isian di mana penggunaan dikira. Isian separa hanya tiada angka penggunaan.",
        "Pelabelan itulah produknya, lebih daripada mana-mana carta. Nombor yang boleh dipercayai pemilik dan nombor yang merupakan tekaan munasabah kelihatan sama dalam hamparan. Setelah dilabel, anggaran jarak boleh dilalui yang mengejutkan difahami sebagai anggaran, dan angka penggunaan yang diukur boleh dibandingkan dari bulan ke bulan.",
      ],
    },
    {
      "heading": "Di mana peraturan ini masih terlalu longgar",
      "body": [
        "Jika dibaca dengan teliti, peraturan bagi setiap isian lebih lemah daripada kaedah tangki penuh dalam buku teks. Kaedah buku teks mengukur dari satu isian penuh ke isian penuh seterusnya, menjumlahkan liter mana-mana isian separa di antaranya. Peraturan DriveKeep menyemak bahawa isian semasa adalah penuh dan tiada isian yang terlepas, tetapi ia hanya membahagi dengan liter isian semasa dan mengukur jarak hanya dari isian sebelumnya, tidak kira jenisnya. Isian penuh yang mengikuti isian separa oleh itu mendapat angka penggunaan yang dikira merentasi tempoh yang salah.",
        "Ada jurang berkaitan dalam baki bahan api. Apabila kenderaan mempunyai isian tetapi belum ada purata yang diukur, penggunaan dikira sebagai sifar, jadi tahap anggaran selepas isian penuh pertama kekal pada tangki penuh walau sejauh mana kenderaan telah dipandu sejak itu. Jarak boleh dilalui masih `null` dalam keadaan itu, kerana ia memerlukan purata, tetapi peratusan tangki dipaparkan. Kedua-dua pembetulan adalah kecil: kumpulkan liter sejak isian penuh terakhir, dan jangan pulangkan tahap bahan api sehingga purata wujud.",
        "Isian pertama diukur dari odometer awal kenderaan, yang hanya betul jika tangki penuh semasa odometer itu direkodkan.",
      ],
    },
    {
      "heading": "Pengesahan dan status",
      "body": [
        "Skrip ujian enjin web lulus 21 daripada 21 pada commit terkini: 12 senario, termasuk penggunaan baki bahan api, formula kapasiti tangki, jarak boleh dilalui yang berubah mengikut odometer dan pengasingan antara kereta dan motosikal, serta 9 semakan regresi. Aplikasi web live di Vercel, di-deploy dari branch main, belum ada log masuk. Aplikasi iOS mempunyai enjin pengiraannya sendiri, yang didokumenkan sebagai menerapkan peraturan yang sama; ia belum di-build atau dijalankan untuk audit projek (mesin audit menjalankan Windows) dan tiada ujian automatik.",
        "Memasukkan odometer ke dalam log pada mulanya, daripada foto kluster instrumen, dibincangkan dalam artikel berasingan tentang OCR odometer. Idea yang sama, bahawa nilai yang tiada tidak boleh secara senyap menjadi nombor, muncul dalam konteks pembuatan dalam [Kosong Bukan Sifar](/blog/blank-is-not-zero-production-report-inputs).",
      ],
    },
  ],
};
