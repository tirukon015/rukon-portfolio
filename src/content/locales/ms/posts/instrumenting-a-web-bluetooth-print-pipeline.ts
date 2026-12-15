// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ke Mana Perginya Label 4 Saat? Menginstrumentasi Saluran Imbas-untuk-Cetak",
  "description": "Penjejakan peringkat demi peringkat cetakan label Web Bluetooth, audit setiap sleep dalam kod, dan peraturan tidak mendakwa lebih pantas sebelum perkakasan mengukurnya.",
  "tags": [
    "Prestasi",
    "Penjejakan",
    "Web Bluetooth",
    "Pencetak terma",
    "Pemprofilan",
    "TypeScript",
  ],
  "seoTitle": "Memprofil Saluran Cetakan Web Bluetooth Peringkat demi Peringkat",
  "sections": [
    {
      "heading": "\"Rasa perlahan\" bukan ukuran",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) mencetak label pada NIIMBOT B1 Pro melalui Web Bluetooth setiap kali router diimbas. Cetakan sebenar pertama, pada 24 September 2026, mengambil kira-kira empat saat dari mula hingga akhir. Soalan selepas itu ialah soalan biasa: ke mana perginya empat saat itu, dan bahagian mana yang menjadi tanggungjawab kami untuk dibaiki?",
        "Artikel ini tentang menjawabnya tanpa meneka, untuk sesiapa yang menala saluran yang berakhir pada perkakasan: berikan setiap peringkat cap masa, pecahkan setiap nombor yang menyembunyikan dua perkara, senaraikan setiap penantian yang disengajakan bersama sebabnya, dan enggan mendakwa penambahbaikan yang belum disahkan oleh perkakasan.",
      ],
    },
    {
      "heading": "Satu trace event untuk setiap peringkat",
      "body": [
        "Setiap peringkat dari imbasan hingga kertas merekodkan event bernama ke dalam ring buffer bersaiz tetap, dengan cap masa `performance.now()`, label yang berkaitan dan objek butiran kecil seperti bilangan paket atau nombor halaman:",
        {
          "steps": [
            "SCAN_RECEIVED, ENTER_RECEIVED dan SCAN_COMPLETE",
            "DETECTION_START, DETECTION_END dan TEMPLATE_RESOLUTION",
            "RENDER_START, RENDER_END",
            "QUEUE_INSERT, QUEUE_START",
            "BLE_WRITE_START, PACKET_TRANSFER dan ACK",
            "PRINTER_PROCESSING dan STATUS",
            "PRINT_COMPLETE atau PRINT_FAILED",
          ],
        },
        "Merekod hanya melibatkan beberapa peruntukan objek bagi setiap label dan tidak pernah menunggu, jadi ia tidak boleh melambatkan laluan yang diukurnya. Tiada apa-apa ditulis ke console. Skrin diagnostik membaca buffer itu dan menerbitkan masa bagi setiap label: imbasan ke tugas, pengesanan, templat, render, penantian baris gilir, persediaan pencetak, pemindahan, pengakuan dan pencetakan. Halaman Router dan halaman Print Jobs modul label peranti memaparkan masa label terakhir, dan ujian cetakan berterusan mengagregatkannya merentasi 10, 25, 50 atau 100 label.",
        "Satu pepijat dalam pengukuran itu sendiri ditemui kemudian. Bagi modul label peranti, pemasa bermula apabila tugas memasuki baris gilir, yang secara senyap menyembunyikan masa render. Kini ia bermula pada imbasan, sama seperti yang lain. Ukur daripada event yang dialami pengguna, bukan dari titik di mana kod anda mula-mula melihat tugas itu.",
      ],
    },
    {
      "heading": "Memecahkan nombor yang menyembunyikan dua perkara",
      "body": [
        "Laporan perkakasan pertama memecahkan empat saat itu seperti berikut:",
        {
          "head": [
            "Fasa",
            "Masa",
          ],
          "rows": [
            [
              "Persediaan: ketumpatan, jenis label, PrintStart, saiz halaman",
              "kira-kira 378 ms",
            ],
            [
              "Pemindahan: 132 paket baris serta pengakuan PageEnd",
              "kira-kira 2,294 ms",
            ],
            [
              "Pencetak mencetak, disahkan oleh pembilang halamannya",
              "kira-kira 1,586 ms",
            ],
            [
              "PrintEnd",
              "kira-kira 96 ms",
            ],
          ],
          "caption": "Label router, cetakan sebenar pertama, 24 September 2026.",
        },
        "\"Pemindahan\" ialah dua perkara berbeza yang dijumlahkan: penulisan Bluetooth kami, dan masa yang diambil pencetak untuk mengakui hujung halaman. Kedua-duanya mempunyai pemilik berbeza. Satu ialah rentak kami, satu lagi ialah penimbalan pencetak. Apabila digabungkan, sebarang pengoptimuman nombor pemindahan hanyalah tekaan. Jadi adapter kini merekod masa penulisan baris dan masa pengakuan PageEnd secara berasingan, dan persediaan dipecahkan mengikut arahan, supaya arahan perlahan seterusnya kelihatan mengikut nama.",
        "Pemecahan itu juga mendedahkan item terbesar yang kami kawal. Rentak itu tidur 10 ms selepas setiap paket, di atas masa yang diambil oleh penulisan itu sendiri: 132 × 10 ms ialah 1,320 ms masa terbiar yang disengajakan dalam 2,294 itu. Pengatur rentak kini mengekalkan minimum 10 ms yang sama, diukur dari permulaan satu penulisan hingga permulaan penulisan seterusnya, jadi masa yang sudah digunakan dalam penulisan dikira dalam jurang itu. Pencetak masih tidak pernah menerima paket yang jaraknya kurang daripada 10 ms.",
      ],
    },
    {
      "heading": "Audit setiap penantian dalam kod",
      "body": [
        "Sebelum mengubah sebarang masa, saya menyenaraikan setiap `setTimeout`, `setInterval`, sleep, delay dan poll dalam sumber dan menulis sebab setiap satu wujud. Kebanyakannya kekal, dan jadual menjelaskan sebabnya.",
        {
          "head": [
            "Penantian",
            "Nilai",
            "Keputusan",
          ],
          "rows": [
            [
              "Antara penulisan tanpa pengakuan",
              "10 ms, permulaan ke permulaan",
              "Kekal sebagai lalai; mod lebih pantas hanya dalam penanda aras setiap larian",
            ],
            [
              "Selepas paket sambungan",
              "200 ms sekali bagi setiap sambungan",
              "Kekal; tidak sekali-kali bagi setiap label",
            ],
            [
              "Sebelum SetPageSize",
              "30 ms bagi setiap halaman",
              "Kekal; keanehan protokol daripada kedua-dua rujukan, kurang 1% daripada satu label",
            ],
            [
              "Jurang poll pembilang halaman",
              "40 ms (dahulu 150 ms)",
              "Dikurangkan: ia hanya mengehadkan berapa lewat kami menyedari halaman yang siap",
            ],
            [
              "Cuba semula penulisan apabila buffer penuh",
              "4 ms, sehingga 30 kali",
              "Kekal; hanya berjalan apabila gagal",
            ],
            [
              "Timeout balasan protokol",
              "600 hingga 10,000 ms",
              "Kekal; had atas, tidak pernah ditunggu hingga habis",
            ],
            [
              "Penyelesaian pengimbas terbiar",
              "120 ms",
              "Kekal; sandaran untuk pengimbas yang tidak menghantar Enter",
            ],
          ],
        },
        "Kesimpulannya berguna justeru kerana ia membosankan. Selain jarak paket dan jurang poll, tiada apa-apa pada laluan cetakan yang tidur untuk masa tetap kecuali yang diperlukan protokol. Lima hari kemudian, senarai yang sama memudahkan diagnosis masalah lain: apabila tab latar belakang menyebabkan setiap penantian itu mengambil masa sehingga satu saat, jelas kod mana yang perlu dipindahkan, seperti yang diterangkan dalam [artikel pendikitan tab latar belakang](/blog/chrome-background-tab-timer-throttling-web-worker).",
      ],
    },
    {
      "heading": "Dua masalah yang ditemui audit yang bukan tentang kelajuan",
      "body": [
        "Log diagnostik di-render semula pada setiap bingkai Bluetooth. Poll status berjalan setiap 40 ms, jadi semasa mencetak, senarai 2,000 baris di-render semula kira-kira 50 kali sesaat. Hook React yang membaca log kini menggabungkan pemberitahuan kepada satu render setiap 120 ms. Halaman yang digunakan pekerja langsung tidak melanggan log itu.",
        "Memilih pencetak yang sama sekali lagi dalam pemilih peranti menambah pendengar `gattserverdisconnected` kedua, jadi kehilangan sambungan kemudiannya dikendalikan dua kali. Pendengar itu kini dibuang sebelum ditambah. Kedua-dua masalah ini tidak muncul dalam masa peringkat; kedua-duanya ditemui dengan membaca setiap pemilik sesuatu sumber semasa mencari penantian.",
      ],
    },
    {
      "heading": "Kos perisian berbanding fizik",
      "body": [
        "Terhadap pencetak simulasi, bahagian perisian bagi label peranti menelan kos yang sangat kecil: 0.1 hingga 0.3 ms dalam pengendali imbasan, jadi medan imbasan bebas semula serta-merta; kira-kira 7 hingga 12 ms untuk render dan rasterisasi, kira-kira 40 ms untuk render pertama sesuatu sesi, sebab itulah templat dipanaskan semasa permulaan; tiada apa-apa antara baris gilir dan pencetak bermula; dan kira-kira 4 ms untuk gelung yang menghasilkan 179 paket barisnya.",
        "Pada pencetak sebenar, masanya ialah protokol dan perkakasan. Dengan paket berjarak sekurang-kurangnya 10 ms, 179 paket memerlukan sekurang-kurangnya 1.8 saat pemindahan, dan kemudian pencetak memerlukan masanya sendiri untuk mencetak. Item terbesar yang dikawal perisian ialah jarak paket. Item terbesar secara keseluruhan ialah pencetak itu sendiri. Pencetakan berterusan, iaitu menghantar label yang menunggu sebagai satu tugas, membuang persediaan dan penamat bagi setiap label, kira-kira 470 ms, dan membolehkan label seterusnya dipindahkan semasa label sebelumnya dicetak.",
      ],
    },
    {
      "heading": "Tiada dakwaan kelajuan tanpa perkakasan",
      "body": [
        "Tetapan lebih pantas wujud dalam kod: rentak 5 ms, penulisan tanpa rentak, tugas berkelompok. Ia boleh dipilih untuk satu larian penanda aras pada satu masa di halaman ujian Hardware dan kekal dimatikan secara lalai. Peraturannya ialah sesuatu tetapan menjadi lalai hanya selepas larian sepuluh label pada pencetak sebenar menghasilkan label yang lengkap, tajam dan boleh diimbas, sepuluh daripada sepuluh. Larian itu belum direkodkan, jadi tiada peningkatan kelajuan perkakasan didakwa selain label pertama yang diukur.",
        "Bahagian perisian mempunyai kawalannya sendiri: penanda aras garis dasar berbanding semasa terhadap simulator, yang diterangkan dalam [gate prestasi yang berhenti membuat penggera palsu](/blog/benchmark-regression-gate-medians-noise-floor). Kedua-duanya mengukur perkara berbeza dan tiada satu pun menggantikan yang lain.",
      ],
    },
  ],
};
