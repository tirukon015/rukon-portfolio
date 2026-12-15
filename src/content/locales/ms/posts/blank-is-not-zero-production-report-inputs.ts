// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kosong Bukan Sifar: Keputusan Input Kecil Yang Menentukan Ketepatan Laporan",
  "description": "Tiga pepijat daripada laporan harian RPOMS: sasaran 0 dibaca sebagai tidak ditetapkan, output berjalan diringkaskan menjadi satu nombor, dan seorang pekerja terpecah kerana huruf besar.",
  "tags": [
    "Borang",
    "Kemasukan Data",
    "Pengesahan",
    "TypeScript",
    "Operasi",
  ],
  "seoTitle": "Kosong lawan Sifar dan Keputusan Borang Laporan Lain",
  "sections": [
    {
      "heading": "Masalahnya: borang yang kehilangan makna semasa input masuk",
      "body": [
        "Daily Production Report dalam RPOMS, sistem operasi yang saya bina untuk barisan baik pulih penghala, diisi setiap hari bekerja. Ia merekod, bagi setiap orang, berapa banyak penghala yang mereka terima, bersihkan dan bungkus, dan menyimpannya menolak stok dalam langkah yang sama. Ia aktif dalam production, dan angka tenaga kerja digunakan untuk menilai output seseorang berbanding sasaran mereka.",
        "Kebanyakan pepijat yang penting dalam borang ini bukanlah ranap. Ia ialah tempat di mana borang menerima apa yang dimaksudkan seseorang dan kemudian menyimpan sesuatu yang sedikit berbeza. Artikel ini menerangkan tiga daripadanya dan peraturan umum yang diajar oleh setiap satu. Ia untuk sesiapa yang membina skrin kemasukan data yang nombornya kemudian digunakan untuk menilai orang atau menggerakkan stok.",
      ],
    },
    {
      "heading": "Sasaran 0 bukan sasaran yang tiada",
      "body": [
        "Setiap jabatan mempunyai sasaran harian bagi setiap orang, dan satu baris boleh mengatasinya untuk seorang pada satu hari, contohnya seseorang yang dipindahkan ke kerja lain dan tidak diberi sasaran. Kod yang menggunakan penggantian itu berbunyi:",
        {},
        "Penghurai membaca medan kosong dan \"0\" kedua-duanya sebagai 0, jadi selepas penghuraian tiada apa-apa yang dapat membezakan \"tiada siapa menetapkan sasaran\" daripada \"sasarannya ialah tiada\". Pekerja yang sengaja tidak diberi sasaran dinilai berdasarkan angka jabatan dan dipaparkan sebagai gagal tepat sebanyak jumlah yang tidak pernah diminta daripadanya. Jumlah jabatan juga salah dengan jumlah yang sama.",
        "Pembetulannya membuat keputusan pada teks, sebelum ia dihuraikan:",
        {
          "caption": "src/lib/dashboard.ts. Kosong kembali kepada nilai lalai; 0 kekal; nilai negatif dilantaikan pada 0.",
        },
        "Peraturannya: jika kosong dan sifar membawa maksud berbeza kepada pengguna, kekalkan perbezaannya hingga saat terakhir yang mungkin. Penghuraian kepada nombor biasanya ialah tempat perbezaan itu hilang.",
      ],
    },
    {
      "heading": "Simpan jalan kira, bukan sekadar jawapan",
      "body": [
        "Output seorang pekerja bertambah sepanjang hari: 56 pada waktu pagi, 10 selepas makan tengah hari, 5 pada penghujung hari. Medan Output sentiasa menerima `56+10+5` dan membacanya sebagai 71. Tetapi setiap laluan meringkaskan jumlah itu secepat mungkin. Butang + menambah nombor dan menulis semula jumlahnya. Membaikinya pada skrin tidak mencukupi: menyimpan menjalankan setiap output melalui penilai dan hanya menyimpan jumlah, jadi `56+13+5` difailkan sebagai `74`. Sebutan-sebutan itu bertahan semasa menaip dan hilang pada satu-satunya saat ia perlu kekal.",
        "Setelah diringkaskan, entri yang salah hanya boleh dipertikaikan, tidak pernah ditemui. Kini sebutan disimpan seperti asalnya, hanya dinormalkan dari segi jarak, dan setiap baris mempunyai kawalan History yang menyenaraikan sebutan dengan jumlah di bawahnya. Mana-mana entri boleh dibetulkan atau dibuang, dan jumlah turut berubah.",
        "Tiada lajur, jadual atau migrasi diperlukan, kerana sebutan itu ialah rentetan yang memang sentiasa disimpan. Setiap pembaca di hiliran masih melalui penilai yang sama dan melihat satu nombor, jadi papan pemuka dan angka pekerja tidak dapat membezakannya. Logik penyuntingan sebutan ialah modul tulen tanpa React di dalamnya, kerana jumlah berjalan yang digunakan untuk menilai orang sepatutnya boleh diuji tanpa mengklik. Amaun sifar atau yang tidak boleh dibaca tidak menambah apa-apa, jadi tekanan Enter yang tersasar tidak boleh menambah entri hantu, dan suntingan pada entri yang tidak lagi wujud tidak melakukan apa-apa dan bukannya menambah.",
      ],
    },
    {
      "heading": "Seorang, walau bagaimana namanya ditaip",
      "body": [
        "Pekerja yang sama ditulis \"ALEX\" pada satu hari dan \"Alex\" pada hari berikutnya. Jika dianggap sebagai dua nama, output seorang dipecahkan kepada dua baris dalam kedudukan dan kedua-duanya kelihatan salah. Setiap tempat yang mengumpul, memadan atau menyenaraikan nama kini melalui satu modul: kunci perbandingan memangkas, menukar kepada huruf kecil dan meruntuhkan ruang, dan ejaan yang dipaparkan ialah ejaan yang paling kerap digunakan untuk merekod pekerja itu, jadi skrin menggunakan nama yang sudah digunakan oleh pejabat dan bukannya huruf besar yang direka-reka. Modul itu dikongsi oleh pelayan dan skrin admin, jadi kedua-duanya mengumpul orang dengan cara yang sama.",
        "Memadan mengikut nama masih satu kompromi. Memautkan baris tenaga kerja kepada pekerja melalui id ada dalam senarai tunggakan. Sehingga itu, satu fungsi normalisasi yang digunakan di semua tempat ialah pilihan terbaik seterusnya.",
      ],
    },
    {
      "heading": "Sifar juga bukan \"hari pertama\"",
      "body": [
        "Perbezaan yang sama muncul dalam kemajuan kelompok. Completed ialah jumlah kelompok setakat ini ditambah pembungkusan hari ini, dan penghala yang disiapkan melebihi sasaran kelompok dibawa ke kelompok seterusnya. Sama ada hari ini ialah hari pertama kelompoknya ditentukan oleh sama ada laporan terdahulu wujud dalam kelompok itu, bukan oleh sama ada angkanya kebetulan sifar. Kelompok yang tidak mencapai sasarannya tidak menyerahkan apa-apa, bukan hutang.",
        {},
      ],
    },
    {
      "heading": "Peraturan untuk borang kemasukan data yang penting",
      "body": [
        {
          "items": [
            "Wakilkan \"tidak ditetapkan\" secara eksplisit. Jangan biarkan penghurai menukar kosong kepada sifar sebelum logik yang mengambil kira perkara itu berjalan.",
            "Simpan jalan kira pengguna apabila ia muat dalam nilai yang sudah anda simpan. Ia tidak memerlukan apa-apa kos dan menjadikan setiap angka boleh disemak.",
            "Cari setiap laluan yang menulis semula nilai (blur, submit, simpan, import) dan uji perjalanan pergi balik, bukan sekadar input.",
            "Normalkan identiti seperti nama dalam satu fungsi kongsi, dan paparkan ejaan yang paling banyak digunakan.",
            "Tentukan \"pertama\" berdasarkan sama ada sesuatu wujud, bukan berdasarkan sama ada nombor itu sifar.",
          ],
        },
        "Pelayan juga menguatkuasakan had pada apa yang boleh diubah oleh admin biasa. Kelompok dan sasaran dibekukan, hanya dua hari terkini boleh dibuka semula, output sedia ada hanya boleh bertambah, nota hanya boleh ditulis sekali, dan angka yang dipencenkan boleh dibetulkan paling banyak dua kali. Simpanan serentak ditolak apabila sudah lapuk, seperti yang diterangkan dalam [konkurensi optimistik dengan semakan revisi](/blog/optimistic-concurrency-postgres-upsert-revision-409). Cara angka yang disimpan menjadi stok terdapat dalam [Stok Yang Tidak Pernah Disimpan](/blog/derived-inventory-from-a-ledger-not-a-stored-balance). Laporan ini ialah sebahagian daripada [RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
