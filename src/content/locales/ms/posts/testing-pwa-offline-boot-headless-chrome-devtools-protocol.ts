// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membuktikan PWA Boleh Dimulakan Luar Talian: Ujian Headless Chrome melalui DevTools Protocol",
  "description": "Ujian automatik yang memasang PWA di bawah header production, memutuskan rangkaian pada peringkat protokol, memuat semula dan menyemak aplikasi masih berfungsi, tanpa rangka kerja ujian selain WebSocket.",
  "tags": [
    "PWA",
    "Chrome DevTools Protocol",
    "Luar Talian",
    "Pengujian",
    "Service worker",
    "CI",
  ],
  "seoTitle": "Ujian Luar Talian PWA Automatik dengan Chrome DevTools Protocol",
  "sections": [
    {
      "heading": "Mengapa luar talian memerlukan ujiannya sendiri",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) ialah stesen kerja pencetakan label untuk barisan pengeluaran, dan barisan itu tidak boleh berhenti hanya kerana internet terputus. Keperluannya ialah stesen kerja yang pernah dibuka dalam talian boleh dimulakan dan mencetak daripada cache dan data tempatan apabila rangkaian dicabut. Ujian unit boleh membuktikan bahawa laluan cetakan tidak membuat sebarang permintaan rangkaian. Ia tidak boleh membuktikan bahawa pelayar sebenar akan memuatkan aplikasi tanpa rangkaian, kerana itu bergantung pada service worker, cache, build dan header respons yang semuanya berfungsi bersama.",
        "Larian luar talian pertama menunjukkan mengapa ini perlu diautomasikan. Service worker berdaftar dan aplikasi kelihatan telah dipasang, tetapi cache kosong dan muat semula luar talian memaparkan halaman ralat pelayar. Puncanya ada dalam [artikel entri pendua Workbox](/blog/workbox-conflicting-precache-entries-empty-cache). Selepas itu saya mahukan ujian yang gagal dengan jelas pada kali seterusnya. Artikel ini menerangkannya: satu skrip Node, tanpa Playwright, yang berkomunikasi dengan pelayar Chromium headless melalui DevTools protocol.",
      ],
    },
    {
      "heading": "Sajikan build seperti production",
      "body": [
        "Ujian terhadap `vite preview` akan menguji perkara yang salah. Production menyajikan aplikasi melalui nginx dengan Content Security Policy yang ketat, Permissions-Policy yang membenarkan Bluetooth untuk origin aplikasi itu sahaja, dan header cache yang menentukan sama ada service worker yang lapuk terus kekal. Jadi ujian memulakan pelayan statik Node kecil yang menyajikan `dist/` yang telah di-build dengan header production yang tepat sama.",
        "Header itu ditakrifkan sekali sahaja, dalam modul yang diimport oleh kedua-dua pelayan statik dan satu ujian unit. Ujian unit membaca fail laman nginx dan snippet header-nya dan gagal melainkan setiap header muncul dalam kedua-duanya, kata demi kata, dengan nilai daripada modul itu. Jadi ujian luar talian berjalan terhadap polisi yang sama yang dihantar oleh nginx, dan perubahan header tidak boleh terlepas ke satu tempat tanpa yang satu lagi.",
        {
          "steps": [
            "Build aplikasi",
            "Mulakan pelayan statik dengan header production",
            "Lancarkan Chromium headless dengan port remote-debugging dan profil baharu",
            "Sambungkan WebSocket ke sasaran halaman",
            "Jalankan langkah-langkah; kumpul entri konsol, exception dan log CSP sepanjang masa",
          ],
        },
        "Skrip itu mengutamakan Brave apabila ia dipasang, kerana Brave ialah pelayar yang digunakan oleh stesen kerja, dan beralih kepada Chrome, Chromium atau Edge jika tiada. Dalam CI ia berjalan di bawah Chromium headless sebagai langkah yang dinamakan \"Production headers and offline boot\".",
      ],
    },
    {
      "heading": "Berkomunikasi dengan pelayar tanpa rangka kerja",
      "body": [
        "DevTools protocol ialah JSON melalui WebSocket. Setiap arahan mempunyai id, dan balasan membawa id yang sama. Event tiba pada soket yang sama tanpa id. Peta promise mengikut id ialah satu-satunya paip yang diperlukan:",
        {
          "caption": "Daripada tools/offline-check.mjs.",
        },
        "Pengendali mesej menyelesaikan arahan yang tertunda dan juga memerhati tiga aliran event sepanjang larian: entri log yang menyebut Content Security Policy, exception yang tidak ditangkap, dan panggilan `console.error`. Mana-mana daripadanya pada penghujung akan menggagalkan ujian, walaupun setiap langkah fungsian telah lulus.",
      ],
    },
    {
      "heading": "Langkah-langkahnya, mengikut urutan",
      "body": [
        {
          "items": [
            "Ambil app shell dan semak setiap header production wujud, dan bahawa `sw.js` disajikan dengan `Cache-Control: no-cache`.",
            "Muatkan aplikasi dalam talian. Semak ia ialah konteks selamat dengan API service worker.",
            "Tunggu pendaftaran service worker yang aktif, dengan semakan berulang sehingga sepuluh saat.",
            "Buka setiap cache dan kira entri; pastikan `index.html` dan logo label telah di-cache.",
            "Semak pangkalan data IndexedDB tempatan wujud, tiada pemilih Bluetooth dibuka semasa dimuatkan, dan medan imbasan dipaparkan.",
            "Putuskan rangkaian dengan `Network.emulateNetworkConditions` ditetapkan kepada luar talian, kemudian muat semula.",
            "Semak halaman Router dimulakan dengan medan imbasannya dan penunjuk luar talian dipaparkan.",
            "Buka halaman templat dan baca piksel kanvas pratonton: label router yang dibekukan mesti dipaparkan daripada aset yang di-cache dengan dakwat sebenar padanya.",
            "Semak tiada permintaan rangkaian gagal semasa luar talian, dan panel System melaporkan \"Offline Ready: YES\".",
            "Kembali dalam talian, buka halaman lain, dan pastikan sifar pelanggaran CSP dan sifar ralat tidak ditangkap sepanjang larian.",
          ],
        },
        "Dua daripadanya wajar diterangkan. Memutuskan rangkaian melalui protokol, dan bukannya menghentikan pelayan statik, bermakna pelayar benar-benar percaya ia luar talian: `navigator.onLine` menjadi false dan setiap permintaan gagal seperti apabila kabel dicabut. Dan semakan piksel pada langkah 8 itulah yang membuktikan fon dan logo datang daripada cache. Halaman boleh dimulakan luar talian tetapi masih melukis label dengan imej yang hilang. Mengira piksel gelap pada kanvas menangkap perkara itu. Larian Brave merekodkan 31,289 titik hitam.",
      ],
    },
    {
      "heading": "Apa yang telah ditangkapnya",
      "body": [
        "Versi pertama ujian menemui precache yang kosong. Versi yang berjalan di bawah header production menemui sesuatu yang lain pada larian pertamanya: lapan fon telah dibenamkan ke dalam bundle sebagai URL `data:`, dan polisi production, `font-src 'self'`, menyekat setiap satu daripadanya. Pelayan pembangunan tanpa polisi tidak akan sekali-kali menunjukkannya. Pada pencetak label ia penting, kerana renderer melukis teks label dengan fon yang dibundel supaya setiap stesen kerja menghasilkan raster yang sama. Fon kini sentiasa dikeluarkan sebagai fail.",
        {
          "head": [
            "Larian",
            "Pelayar",
            "Entri precache",
            "Keputusan",
          ],
          "rows": [
            [
              "25 Sep 2026",
              "Chrome headless",
              "95",
              "Semua langkah lulus",
            ],
            [
              "27 Sep 2026",
              "Brave headless, header production",
              "103",
              "Semua langkah lulus; tiada pelanggaran CSP selepas pembaikan fon",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Apa yang tidak dibuktikannya",
      "body": [
        "Ujian ini membuktikan aplikasi boleh dimulakan dan dipaparkan luar talian. Ia tidak mencetak, kerana tiada pencetak dalam CI atau pada mesin yang menjalankannya. Satu ujian unit berasingan menggantikan `fetch` dengan fungsi yang merekod panggilan dan menolaknya, kemudian menjalankan imbasan sepenuhnya melalui pencetak simulasi dan memerlukan senarai panggilan kosong. Itu membuktikan laluan cetakan tidak membuat sebarang permintaan rangkaian. Larian luar talian fizikal, mengimbas router sebenar pada stesen kerja dengan kabel dicabut dan B1 Pro disambungkan, ialah sebahagian daripada validasi perkakasan yang belum direkodkan.",
        "Kos keseluruhan pendekatan ini ialah satu skrip Node sekitar seratus baris dan tiada dependency selain pelayar. Hasilnya, \"berfungsi luar talian\" menjadi semakan yang gagal dalam CI dan bukannya sifat yang ditemui seseorang di barisan pengeluaran.",
      ],
    },
  ],
};
