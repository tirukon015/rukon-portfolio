// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Service Worker Aktif tetapi Cache Kosong: Pepijat Entri Pendua Workbox",
  "description": "PWA luar talian yang mendaftarkan service worker, tidak cache apa-apa dan gagal secara senyap. Puncanya satu fail disenaraikan dua kali oleh includeAssets vite-plugin-pwa.",
  "tags": [
    "Workbox",
    "vite-plugin-pwa",
    "Service worker",
    "PWA",
    "Luar talian",
    "Penyahpepijatan",
  ],
  "seoTitle": "Pembetulan Workbox add-to-cache-list-conflicting-entries",
  "sections": [
    {
      "heading": "Simptomnya: berdaftar, aktif, dan tidak berguna di luar talian",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) perlu boleh dimulakan dan mencetak walaupun rangkaian dicabut. Ia aplikasi Vite dan React, dan bahagian luar taliannya datang daripada `vite-plugin-pwa`, yang menjana service worker Workbox yang membuat precache bagi keseluruhan build: kod aplikasi, fon terbundel yang diperlukan oleh pemapar label, dan logo yang dilukis pada setiap label.",
        "Ujian luar talian automatik yang pertama gagal dengan cara yang mengelirukan. Service worker telah berdaftar dan aktif. Setiap semakan yang biasanya anda lihat dalam DevTools menyatakan PWA telah dipasang. Tetapi cache mengandungi sifar entri, dan memuat semula dengan rangkaian diputuskan memaparkan halaman ralat luar talian Chrome sendiri dan bukannya aplikasi itu. Jika anda melihat gabungan yang sama persis, nota ini untuk anda.",
      ],
    },
    {
      "heading": "Mencari ralat yang tidak dicetak oleh sesiapa",
      "body": [
        "Konsol halaman tidak menunjukkan apa-apa yang berguna, kerana ralat service worker dilog dalam konteks worker itu sendiri, bukan konteks halaman. Ujian itu mengawal Chrome headless melalui protokol DevTools, jadi langkah seterusnya ialah menyambung kepada sasaran service worker itu sendiri dan bukannya sasaran halaman, lalu membaca lognya. Itu mendedahkan ralat sebenar, daripada pemasang precache Workbox:",
        {},
        "Entri yang dipersoalkan ialah logo templat. Workbox menolak senarai precache yang mengandungi entri bercanggah bagi URL yang sama, dan apabila itu berlaku, precache tidak diteruskan. Tiada apa-apa pada halaman yang memberitahu anda.",
      ],
    },
    {
      "heading": "Puncanya: fail yang sama disenaraikan dua kali",
      "body": [
        "Dalam `vite-plugin-pwa`, dua pilihan menentukan apa yang masuk ke dalam manifest precache. `workbox.globPatterns` memadankan fail dalam output build. `includeAssets` menambah fail daripada `public/` secara eksplisit. Fail dalam `public/` disalin ke dalam output build oleh Vite, jadi glob yang memadankan `png` dan sambungan lain sudah pun mengambilnya. Menyenaraikannya juga dalam `includeAssets` meletakkannya dalam manifest sebanyak dua kali.",
        {
          "caption": "Konfigurasi yang telah dibetulkan, diringkaskan. Komen itulah pembetulannya: includeAssets telah dibuang.",
        },
        "Pembetulannya ialah memadam `includeAssets` dan membiarkan glob merangkumi semuanya. Build seterusnya membuat precache bagi 95 fail, dan muat semula luar talian berjaya memulakan aplikasi. Bahagian lain aplikasi, iaitu [laluan cetakan Web Bluetooth](/blog/printing-labels-from-the-browser-over-web-bluetooth), tidak memerlukan sebarang perubahan: ia tidak pernah menyentuh rangkaian. Bilangannya meningkat kepada 99 dan kemudian melebihi seratus apabila aplikasi berkembang, dan ujian luar talian menyemaknya pada setiap larian.",
        "Konfigurasi di sekelilingnya juga penting untuk luar talian. `navigateFallback` menyajikan app shell bagi sebarang navigasi semasa luar talian. Senarai tolak mengecualikan dua laluan daripada fallback itu: `/api/`, yang mesti sentiasa sampai ke pelayan sebenar, dan halaman relay statik di bawah laluannya sendiri, yang mesti disajikan sebagaimana adanya dan bukannya digantikan oleh app shell.",
      ],
    },
    {
      "heading": "Apa yang perlu disemak selain \"adakah worker aktif\"",
      "body": [
        "Pengajaran yang saya catat ringkas sahaja: sahkan apa yang di-cache oleh worker, bukan sama ada ia berdaftar. Pendaftaran dan pengaktifan memberitahu anda skrip worker telah berjalan. Kedua-duanya tidak memberitahu apa-apa tentang sama ada langkah pemasangan telah melakukan tugasnya. Worker yang precache-nya kosong lulus setiap semakan pendaftaran.",
        {
          "items": [
            "Kira entri cache selepas muatan dalam talian pertama, dengan `caches.keys()` dan `keys()` bagi setiap cache, dan tetapkan bilangan minimum.",
            "Semak fail khusus yang mesti ada untuk permulaan luar talian: `index.html`, dan sebarang aset yang dilukis oleh skrin pertama anda.",
            "Apabila ada yang tidak kena, baca konsol service worker itu sendiri, bukan konsol halaman.",
            "Kemudian putuskan rangkaian dan muat semula. Itulah satu-satunya ujian yang membuktikan permulaan luar talian.",
          ],
        },
        "Ujian luar talian Print Engine kini melakukan kebanyakan perkara ini pada setiap larian: ia melaporkan bilangan entri yang di-cache, gagal melainkan `index.html` dan logo templat berada dalam cache, kemudian memutuskan rangkaian pada peringkat protokol, memuat semula dan menyemak bahawa aplikasi dapat dimulakan dan memaparkan label daripada cache.",
        "Satu perangkap berkaitan muncul kemudian dalam build yang sama. Content Security Policy produksi hanya membenarkan fon daripada origin aplikasi itu sendiri, dan Vite secara lalai menyisipkan aset kecil sebagai URL `data:`. Larian luar talian pertama di bawah header produksi menemui lapan fon yang disisipkan dengan cara itu, setiap satu disekat oleh polisi tersebut. Konfigurasi build kini tidak pernah menyisipkan fail fon. Ia pepijat yang sama bentuknya: tetapan lalai yang berfungsi dalam pembangunan tetapi secara senyap merosakkan laluan luar talian dengan header produksi.",
      ],
    },
  ],
};
