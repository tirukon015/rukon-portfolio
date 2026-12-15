// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Perbelanjaan, Aliran Tunai dan Siapa Berhutang dengan Siapa: Memodelkan Bil Kongsi dalam Aplikasi Kewangan Peribadi",
  "description": "Apabila bil dikongsi, 'berapa yang saya belanjakan?' ada tiga jawapan jujur. Peraturan SpenDrop untuk perbelanjaan, aliran tunai, bayaran balik dan baki.",
  "tags": [
    "Pemodelan Data",
    "Kewangan Peribadi",
    "Swift",
    "SwiftData",
    "Perbelanjaan Kongsi",
    "Reka Bentuk Produk",
  ],
  "seoTitle": "Memodelkan Perbelanjaan Kongsi: Perbelanjaan lwn Aliran Tunai",
  "sections": [
    {
      "heading": "Satu bil, tiga nombor berbeza",
      "body": [
        "Anda membayar RM 30.00 untuk makan malam empat orang dan setiap orang berhutang RM 7.50 kepada anda. Berapa yang anda belanjakan? RM 30.00 keluar dari akaun anda. Bahagian anda untuk hidangan itu ialah RM 7.50. Dan tiga orang kini berhutang RM 22.50 kepada anda secara keseluruhan. Ketiga-tiga nombor itu benar, dan aplikasi perbelanjaan yang menunjukkan hanya satu daripadanya, atau lebih teruk lagi, menjumlahkan dua daripadanya, memberi anda gambaran yang salah tentang bulan anda.",
        "Versi 1.4.0 [SpenDrop](/work/spendrop) mengubah log perbelanjaan menjadi model kewangan peribadi yang kecil: bil kongsi, wang masuk dan keluar, pinjaman dan bayaran balik pinjaman, pemindahan antara akaun anda sendiri, dan baki dengan orang dalam PayBook anda. Artikel ini menerangkan definisi yang digunakannya dan satu peraturan struktur di sebaliknya. Ia ditujukan kepada sesiapa yang mereka bentuk model data untuk perbelanjaan berpecah, belanjawan atau kewangan isi rumah.",
      ],
    },
    {
      "heading": "Setiap nombor menjawab satu soalan",
      "body": [
        "Reka bentuknya bermula daripada jadual, bukan daripada skrin. Setiap angka yang ditunjukkan oleh aplikasi ditakrifkan sekali sahaja, dan setiap satu menjawab tepat satu soalan:",
        {
          "head": [
            "Konsep",
            "Peraturan",
          ],
          "rows": [
            [
              "Jumlah perbelanjaan",
              "Sentiasa bil penuh. Tidak pernah diubah oleh pembahagian atau bayaran balik.",
            ],
            [
              "Perbelanjaan",
              "Jumlah penuh jika saya yang membayar; bahagian saya jika orang lain yang membayar.",
            ],
            [
              "Tunai keluar (untuk perbelanjaan)",
              "Jumlah penuh jika saya yang membayar; tiada apa-apa jika orang lain yang membayar.",
            ],
            [
              "Money In",
              "Pendapatan, pinjaman yang diterima, bayaran balik pinjaman yang diterima, bayaran balik pembelian, wang masuk lain.",
            ],
            [
              "Money Out",
              "Tunai keluar bagi perbelanjaan yang saya bayar, serta pinjaman yang diberi, bayaran balik pinjaman yang dibuat, wang keluar lain.",
            ],
            [
              "Pemindahan sendiri",
              "Memindahkan wang antara akaun saya sendiri; dikecualikan daripada perbelanjaan, Money In, Money Out dan bersih.",
            ],
            [
              "Aliran tunai bersih",
              "Money In tolak Money Out.",
            ],
            [
              "Bayaran balik",
              "Money In yang dipautkan kepada perbelanjaan asal. Perbelanjaan kasar tidak berubah; perbelanjaan bersih ditunjukkan secara berasingan.",
            ],
            [
              "Baki orang",
              "Mengikut mata wang: bahagian yang orang lain hutang kepada saya apabila saya membayar (+), bahagian saya apabila mereka membayar (−), pinjaman dan bayaran balik pinjaman (±). Positif bermaksud mereka berhutang kepada saya.",
            ],
          ],
          "caption": "Model kewangan SpenDrop, daripada dokumentasi projek.",
        },
        "Dua peraturan dalam jadual itu melakukan sebahagian besar kerja. Jumlah perbelanjaan tidak boleh disentuh: ia ialah apa yang tertera pada resit, jadi ia tidak pernah berubah, dan semua yang lain diterbitkan daripadanya dan bahagian-bahagiannya. Dan perbelanjaan serta aliran tunai ialah dua paksi yang berbeza. Perbelanjaan berkaitan penggunaan, iaitu berapa kos bulan itu kepada saya. Aliran tunai berkaitan wang yang bergerak melalui akaun saya. Skrin Home, pengepala Transactions dan tab Breakdown sentiasa menunjukkannya secara berasingan, dan tiada apa-apa dalam aplikasi yang menambah satu kepada yang lain.",
      ],
    },
    {
      "heading": "Makan malam yang sama, dari dua arah",
      "body": [
        "Suite ujian mengunci contoh makan malam itu dari kedua-dua belah. Jika saya membayar RM 30.00 dibahagi empat: perbelanjaan RM 30.00, tunai keluar RM 30.00, bahagian saya RM 7.50, dan setiap seorang daripada tiga yang lain berhutang RM 7.50 kepada saya. Jika seorang rakan yang membayar: perbelanjaan saya RM 7.50, tunai keluar saya sifar, dan saya berhutang RM 7.50 kepada rakan itu. Bahagian dua orang yang lain ialah urusan antara mereka dan pembayar; aplikasi tidak mencipta hutang antara orang yang bukan saya.",
        "Bayaran balik dimodelkan dengan cara yang sama. Pembelian RM 100.00 dengan bayaran balik RM 30.00 mengekalkan pembelian pada RM 100.00 (perbelanjaan kasar), merekodkan Money In sebanyak RM 30.00 yang dipautkan kepadanya, dan menunjukkan perbelanjaan bersih RM 70.00. Memadam atau menyunting bayaran balik itu tidak pernah menyentuh rekod asal.",
        "Inilah teras pengiraannya. Ia ialah fungsi tulen ke atas rekod yang diberikan kepadanya, dalam sen integer, dan ia tidak pernah menjumlahkan amaun dalam mata wang yang berbeza:",
        {
          "caption": "Daripada FinancialCalculator.swift, dipendekkan sedikit.",
        },
        "Bahagian-bahagian itu sendiri datang daripada kalkulator pembahagian yang berfungsi dalam sen integer dan sentiasa berjumlah tepat sama dengan bil, seperti yang dibincangkan dalam [Membahagi RM 10 kepada Tiga](/blog/splitting-a-bill-in-integer-sen-largest-remainder). Ketepatan itulah yang membolehkan baki sifar bermaksud \"selesai\".",
      ],
    },
    {
      "heading": "Kira baki, jangan sekali-kali simpan",
      "body": [
        "Peraturan strukturnya ialah tiada apa-apa dalam jadual di atas yang disimpan. Baki, jumlah perbelanjaan, aktiviti akaun dan garis masa Transactions yang bersatu semuanya dikira daripada rekod asas apabila sesuatu skrin memerlukannya.",
        "Baki yang disimpan akan menyimpang. Setiap suntingan, pemadaman, bayaran balik dan bayaran balik pinjaman perlu mengemas kininya dengan betul, dalam setiap laluan kod, selama-lamanya, termasuk Share Extension, tindakan Shortcuts dan pemulihan sandaran. Baki yang dikira tidak boleh bercanggah dengan rekod kerana ia ialah rekod itu sendiri. Kosnya ialah pengiraan semula pada setiap render, yang dinyatakan secara terbuka dalam nota projek: tiada caching atau penomboran halaman, dan tiada penanda aras yang direkodkan. Untuk log perbelanjaan peribadi, saya mengutamakan ketepatan dan menangguhkan kerja prestasi sehingga ia diukur.",
        "Tab Transactions mengikut peraturan yang sama. Ia menunjukkan perbelanjaan dan pergerakan wang dalam satu garis masa, tetapi garis masa itu dibina serta-merta daripada dua jenis rekod dan tidak pernah disimpan, jadi tiada apa-apa yang boleh dikira dua kali. Pemindahan dipaparkan sebagai \"From → To · Not spending\".",
      ],
    },
    {
      "heading": "Akaun merekodkan aktiviti, bukan baki",
      "body": [
        "Setiap akaun menunjukkan Recorded In, Recorded Out dan Recorded Net, dengan nota bahawa ini bukan baki bank. Model akaun sengaja tidak mempunyai medan baki. SpenDrop hanya tahu apa yang direkodkan di dalamnya, bukan apa yang dipegang oleh bank, dan medan bernama \"balance\" akan mengundang pengguna untuk mempercayainya. Perbelanjaan yang dibayar oleh orang lain langsung tidak dikira terhadap akaun saya, kerana tiada wang yang keluar daripadanya.",
        "Akaun boleh dinamakan semula dan diarkibkan tetapi tidak boleh dipadam, jadi sejarah dikekalkan. Orang mengikut peraturan yang serupa: pemadaman seseorang disekat selagi bakinya bukan sifar, dan aplikasi menawarkan \"Archive instead\". Memadam orang yang sudah selesai urusannya mengekalkan semua rekod mereka di bawah nama yang disimpan bersamanya.",
      ],
    },
    {
      "heading": "Mengekalkan kes biasa supaya mudah",
      "body": [
        "Semua ini tidak menjadikan perbelanjaan biasa lebih sukar dimasukkan. Helaian Add dibuka pada Expense sama seperti sebelum ini; pembahagian, memilih siapa yang membayar dan bertukar kepada Money In atau pemindahan hanya muncul apabila diminta. Modelnya lebih kaya, tetapi laluan harian tidak berubah.",
        "Definisi ini disemak oleh pelari ujian aplikasi itu sendiri: suite model kewangan (46 semakan), akaun serta wang masuk dan keluar (10), perbelanjaan kongsi (15), baki PayBook (11) dan garis masa (12) semuanya lulus pada simulator iOS 27 pada 29 September 2026. SpenDrop hanya disahkan pada simulator dan tiada di App Store; amaun dalam RM, dan peraturan mengikut mata wang wujud supaya mata wang lain tidak boleh merosakkan sesuatu jumlah kemudian. [Halaman projek SpenDrop](/work/spendrop) menunjukkan bagaimana bahagian-bahagian ini sesuai dengan keseluruhan aplikasi.",
      ],
    },
  ],
};
