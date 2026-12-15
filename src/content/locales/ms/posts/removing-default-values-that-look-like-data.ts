// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Nilai Lalai Ialah Dakwaan: Membuang Angka Placeholder yang Kelihatan Seperti Ukuran",
  "description": "Tangki 75%, penggunaan 10 km/L, id pengguna yang dikod keras: nilai lalai dalam DriveKeep yang dipaparkan sebagai data sebenar, apa yang menggantikannya, dan peraturan yang sama dalam SpenDrop.",
  "tags": [
    "Kualiti Data",
    "Keadaan Kosong",
    "Reka Bentuk Produk",
    "Swift",
    "TypeScript",
    "Pengendalian Null",
  ],
  "seoTitle": "Mengapa Nilai Lalai Boleh Mengelirukan Sebagai Data Sebenar",
  "sections": [
    {
      "heading": "Kereta baharu dengan tangki 75%",
      "body": [
        "Tambah kenderaan baharu dalam build awal [DriveKeep](/work/drivekeep), log bahan api dan penyelenggaraan saya, dan dashboard terus kelihatan sihat: tangki kira-kira tiga suku penuh, angka penggunaan bahan api, anggaran jarak, dan cadangan bacaan odometer untuk pengisian seterusnya. Tiada satu pun yang diukur. Kenderaan itu langsung tiada rekod pengisian.",
        "Setiap angka itu datang daripada nilai lalai yang ditaip oleh seseorang, iaitu saya, untuk membolehkan skrin dirender semasa pengiraan sebenar sedang dibina. Nilai lalai seperti itu terasa seperti perancah. Di skrin, ia ialah dakwaan. Artikel ini tentang mencari dan membuangnya, dan tentang peraturan yang menggantikannya. Ia untuk sesiapa yang membina dashboard, kalkulator atau borang di mana sesuatu nilai mungkin tiada.",
      ],
    },
    {
      "heading": "Apakah nilai lalai itu",
      "body": [
        "Laluan kejujuran projek ini berlaku merentasi tiga commit pada September 2026. Mesejnya menyenaraikan apa yang dibuang, dan wajar dilihat betapa biasanya setiap satu kelihatan:",
        {
          "head": [
            "Di mana",
            "Nilai lalai",
            "Apa yang dihasilkannya",
          ],
          "rows": [
            [
              "Purata penggunaan (enjin iOS dan web)",
              "25.0 km/L untuk motosikal, 10.0 untuk kereta apabila tiada sejarah pengisian",
              "jarak dan sasaran pengisian untuk kenderaan yang tidak pernah diisi",
            ],
            [
              "Baki bahan api (kedua-dua enjin)",
              "tangki penuh apabila tiada pengisian",
              "bersama nilai lalai penggunaan: tangki 100% dan jarak 400 km",
            ],
            [
              "Kad tolok bahan api (iOS dan web)",
              "tangki 75%, 75% kapasiti dalam liter, 12 atau 15 km/L apabila statistik tiada",
              "tolok yang dibaca sebagai paras sebenar",
            ],
            [
              "Kad statistik (iOS)",
              "jarak 350 km yang dikod keras",
              "sasaran pengisian tanpa sebarang ukuran di belakangnya",
            ],
            [
              "Tambah kenderaan (iOS)",
              "tangki 40 liter apabila entri tidak dapat dihurai",
              "data kenderaan rekaan yang diwarisi oleh setiap anggaran kemudian",
            ],
            [
              "Pengguna semasa (iOS)",
              "UUID semua-sifar-tambah-satu yang dikod keras apabila log keluar",
              "penyegerakan akan menulis rekod sebenar ke akaun rekaan",
            ],
          ],
          "caption": "Daripada commit DriveKeep b418d76, 72948d7 dan e3df6f6.",
        },
        "Tiada satu pun daripadanya pepijat dalam erti kata biasa. Setiap satu membuatkan skrinnya sendiri berfungsi. Kerosakannya terletak pada cara ia bergabung: nilai lalai penggunaan dan nilai lalai tangki penuh bersama-sama menghasilkan jarak yang meyakinkan untuk kenderaan tanpa data, dan sasaran pengisian dikira daripadanya. Nilai lalai tidak kekal di tempat anda meletakkannya; ia mengalir ke semua yang di hiliran.",
        "Yang terakhir ialah jenis yang paling berbahaya. Id pengguna fallback yang hanya bertujuan menghalang skrin daripada ranap menjadi, sebaik sahaja penyegerakan berjalan, identiti yang di bawahnya rekod sebenar ditulis. Pembaikannya menjadikan id itu pilihan dan menghentikan penyegerakan dengan keadaan tidak disahkan yang eksplisit.",
      ],
    },
    {
      "heading": "Penggantinya: jadikan tidak diketahui boleh diwakili",
      "body": [
        "Membuang nilai lalai tidak mencukupi jika jenis data tidak dapat menyatakan \"tidak diketahui\". Fungsi enjin kini memulangkan `null` (dalam TypeScript) atau `nil` (dalam Swift) apabila tiada apa-apa untuk diukur, dan model statistik diubah supaya paras tangki, jarak atau penggunaan yang tidak diketahui ialah nilai yang sah dan bukannya sesuatu yang perlu direka oleh setiap pemanggil.",
        {
          "caption": "Daripada enjin web DriveKeep. Komen menyatakan sebabnya, supaya orang seterusnya tidak meletakkan semula nilai lalai itu.",
        },
        "Antara muka kemudian menyatakan apa yang benar. Kad tangki, jarak, penggunaan dan pengisian seterusnya memaparkan \"Not available\", dan cadangan memaparkan \"Add a refill to estimate your next one.\" Borang yang tidak dapat menghurai saiz tangki memintanya dan bukannya menggantikannya dengan satu nilai. Mesej commit bagi yang terakhir merekodkan build iOS berjaya dan dashboard memaparkan \"Not available\" pada simulator ketika itu; aplikasi iOS belum dibina semula sejak itu untuk audit projek yang kemudian.",
        "Laluan yang sama membuang data demo yang diisi secara automatik. Pemasangan baharu dahulu mengisi dirinya dengan rekod sampel, dan aplikasi iOS mempunyai butang \"Reset Demo Data\". Kedua-duanya telah dibuang, jadi skrin larian pertama ialah keadaan kosong yang sebenar, dan stor yang tidak dapat dibaca kini menyatakannya dan bukannya mengajak pengguna menambah kenderaan di atas rekod yang mungkin masih wujud.",
      ],
    },
    {
      "heading": "Pertukarannya ialah skrin pertama yang kurang mengagumkan",
      "body": [
        "Membuang nilai lalai menjadikan kenderaan baharu kelihatan lebih kosong. Tanggapan pertama berubah daripada dashboard yang penuh kepada lajur \"Not available\" sehingga pengisian tangki penuh yang pertama, dan saya fikir itu betul. Pengguna yang melihat jarak 400 km pada hari pertama akan mempercayai jarak pada hari ketiga puluh, dan angka hari pertama itu rekaan. Cara angka yang diukur kemudian dikira, dan dilabel ACTUAL atau ESTIMATED, diterangkan dalam [Diukur atau Dianggarkan](/blog/measured-vs-estimated-fuel-economy-full-tank-method).",
        "Nilai lalai bersembunyi di tempat yang tidak akan ditemui oleh carian nombor ajaib. Dalam API pengisian aplikasi web, pengisian yang permintaannya tidak menyertakan flag tangki penuh dianggap sebagai tangki penuh, iaitu nilai lalai yang menentukan sama ada penggunaan dikira. Dalam kod pengekstrakan dalam peranti iOS, nilai keyakinan yang tidak dipulangkan oleh model kembali kepada 0.95. Kedua-duanya wajar diteliti dengan cara yang sama, dan kedua-duanya belum diubah.",
      ],
    },
    {
      "heading": "Peraturan yang sama dalam SpenDrop",
      "body": [
        "[SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, menggunakan peraturan ini pada penghuraian. Setiap pengekstrak memulangkan tiada apa-apa dan bukannya meneka: tiada peniaga lebih baik daripada tajuk yang disangka sebagai peniaga. Saluran pembayaran, iaitu cara anda membayar, kekal \"Unknown\" apabila skrin tidak menyatakannya; nama kad sahaja tidak dianggap bukti tentang cara ia digunakan. Akaun memaparkan \"Recorded In / Out\" dan sengaja tiada medan baki, kerana SpenDrop tahu apa yang direkodkan, bukan apa yang dipegang oleh bank. Penaakulan di sebalik peraturan saluran ada dalam [Apple Pay Bukan Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation).",
        {
          "label": "Senarai semak untuk kod anda sendiri",
          "text": "Cari fallback (?? dan || dalam TypeScript, ?? dalam Swift) pada mana-mana nilai yang akan dibaca pengguna sebagai fakta. Bagi setiap satu, tanya: jika fallback ini dipaparkan, adakah sesiapa akan tahu ia bukan sebenar? Jika tidak, jadikan nilai itu nullable, paparkan \"Not available\", dan nyatakan apa yang akan menjadikannya tersedia.",
        },
        "Aplikasi web DriveKeep sudah langsung di Vercel tanpa log masuk; ujian enjinnya lulus 21 daripada 21. SpenDrop disahkan pada simulator iOS dan tiada di App Store. Idea berkaitan dari domain lain, bahawa input kosong dalam laporan tidak boleh menjadi sifar, ada dalam [Kosong Bukan Sifar](/blog/blank-is-not-zero-production-report-inputs).",
      ],
    },
  ],
};
