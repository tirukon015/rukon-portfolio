// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Security Header untuk PWA Web Bluetooth, Dikunci oleh Ujian",
  "description": "CSP, Permissions-Policy dan COOP untuk PWA yang mengawal pencetak Bluetooth, sebab setiap sumber, polisi berasingan untuk API dan ujian yang menyelaraskan nginx dengan aplikasi.",
  "tags": [
    "Content Security Policy",
    "Permissions-Policy",
    "Web Bluetooth",
    "nginx",
    "PWA",
    "Keselamatan",
  ],
  "seoTitle": "CSP dan Permissions-Policy untuk PWA Web Bluetooth",
  "sections": [
    {
      "heading": "Mengapa aplikasi pencetak memerlukan header yang ketat",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) ialah Progressive Web App yang boleh berhubung dengan pencetak label Bluetooth, menyimpan token peranti stesen kerja dalam IndexedDB, dan membenarkan pentadbir menyunting templat label yang mengandungi imej yang dimuat naik. Skrip yang disuntik ke dalam halaman itu boleh mencetak, membaca token, atau mengubah apa yang dicetak oleh setiap stesen kerja. Jadi header respons halaman itu sebahagian daripada reka bentuknya, bukan perkara yang difikirkan kemudian.",
        "Artikel ini menghuraikan header yang dihantar bersama aplikasi, sebab bagi setiap sumber CSP, polisi berasingan untuk API, dan cara satu ujian menghalang header daripada menyimpang antara alatan pembangunan dan nginx. Untuk kes umum menambah header pada laman Next.js, lihat [security header dalam Next.js dan mengapa CSP ditangguhkan](/blog/security-headers-nextjs-and-why-csp-waited). Artikel ini pula tentang PWA Vite yang mempunyai akses perkakasan.",
      ],
    },
    {
      "heading": "Content Security Policy, sumber demi sumber",
      "body": [
        {
          "head": [
            "Arahan",
            "Nilai",
            "Sebab",
          ],
          "rows": [
            [
              "default-src",
              "'self'",
              "Apa-apa yang tidak disenaraikan hanya datang daripada origin aplikasi sendiri",
            ],
            [
              "script-src",
              "'self'",
              "Vite hanya menghasilkan skrip modul luaran; tiada skrip inline, tiada eval",
            ],
            [
              "style-src",
              "'self' 'unsafe-inline'",
              "React menetapkan atribut style, untuk saiz kanvas dan drawer",
            ],
            [
              "img-src",
              "'self' data: blob:",
              "Imej templat ialah data URL; pratonton datang daripada kanvas",
            ],
            [
              "font-src",
              "'self'",
              "Hanya fon yang dibundel",
            ],
            [
              "connect-src",
              "'self'",
              "API berada pada origin yang sama di belakang nginx; pencetakan tidak pernah menggunakan rangkaian",
            ],
            [
              "worker-src",
              "'self'",
              "Service worker dan worker pemasa",
            ],
            [
              "manifest-src",
              "'self'",
              "Manifest PWA",
            ],
            [
              "object-src",
              "'none'",
              "Tiada plugin",
            ],
            [
              "base-uri / form-action",
              "'self'",
              "Tiada rampasan melalui tag base atau sasaran borang",
            ],
            [
              "frame-ancestors",
              "'none'",
              "Aplikasi ini tidak pernah dibenamkan",
            ],
          ],
        },
        "Satu-satunya kelonggaran ialah `'unsafe-inline'` untuk style, dan ia disengajakan: React menulis atribut style inline, dan membenarkan style inline tidak membenarkan skrip inline. `script-src` kekal pada `'self'` tanpa apa-apa lagi.",
        "`connect-src 'self'` berfungsi kerana keputusan seni bina yang dibuat atas sebab lain: API dihidangkan daripada origin yang sama dengan aplikasi. Ia juga menjadi kenyataan fakta tentang pencetakan. Laluan imbas-untuk-cetak tidak membuat sebarang permintaan rangkaian langsung, dan satu ujian unit gagal jika ia berbuat demikian. Trafik Bluetooth tidak dikawal oleh `connect-src`; ia dikawal oleh header seterusnya.",
      ],
    },
    {
      "heading": "Permissions-Policy: Bluetooth untuk origin ini sahaja",
      "body": [
        {},
        "Aplikasi ini memerlukan tepat satu ciri berkuasa, Web Bluetooth, dan hanya dalam halaman peringkat atasnya sendiri. `bluetooth=(self)` membenarkannya di situ dan tidak di tempat lain, jadi tiada frame terbenam yang boleh meminta peranti. Setiap ciri yang tidak digunakan oleh aplikasi dimatikan secara eksplisit. Web Bluetooth juga memerlukan konteks selamat dan tindakan pengguna untuk pemilih peranti, jadi polisi ini menyempitkan sesuatu yang memang sudah sempit. Ujian pelayar luar talian memastikan bahawa memuatkan halaman tidak membuka pemilih Bluetooth.",
      ],
    },
    {
      "heading": "Header selebihnya, dan satu kesan sampingan",
      "body": [
        "`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` bersama `frame-ancestors 'none'` untuk klien lama, `Referrer-Policy: strict-origin-when-cross-origin`, dan, ditambah oleh nginx kerana TLS berada di sana, `Strict-Transport-Security` selama setahun termasuk subdomain.",
        "`Cross-Origin-Opener-Policy: same-origin` mengasingkan konteks pelayaran aplikasi daripada halaman pada origin lain. Ia ada kos yang tidak saya jangka. Apabila aplikasi web lain membuka Print Engine untuk mencetak label, ia tidak lagi dapat menyimpan rujukan kepada tetingkap itu, jadi setiap permintaan membuka tab baharu tanpa sambungan pencetak. Saya mengekalkan header itu dan menyelesaikan serahan di dalam origin aplikasi sendiri dengan halaman relay, BroadcastChannel dan Web Lock, seperti yang diterangkan dalam [membenarkan aplikasi web lain mencetak melalui tab yang terbuka](/blog/cross-app-printing-broadcastchannel-web-locks). Security header yang menyukarkan sesuatu ciri biasanya sedang menunjukkan di mana sempadan kepercayaan berada.",
      ],
    },
    {
      "heading": "Polisi yang berbeza untuk API",
      "body": [
        "API memulangkan JSON, tidak pernah HTML, jadi ia diberi polisi yang tidak membenarkan apa-apa: `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`. Jika sesuatu respons pernah dipaparkan sebagai dokumen, tiada apa-apa di dalamnya yang boleh dimuatkan atau dijalankan. Respons API juga membawa `Cache-Control: no-store`, `nosniff`, HSTS dan `Referrer-Policy: no-referrer`. Backend menetapkannya sendiri; nginx hanya meneruskannya.",
        "Header bukan satu-satunya kawalan pada API. Sesi menggunakan cookie `SameSite=Strict` dan setiap permintaan yang mengubah keadaan memerlukan header tersuai yang tidak boleh ditambah oleh halaman merentas laman tanpa preflight, yang hanya lulus untuk origin aplikasi sendiri. Muat naik templat dihadkan kepada PNG, JPEG dan SVG di bawah 2 MB, dan templat dilukis pada kanvas dan bukannya dimasukkan sebagai HTML, jadi skrip dalam SVG tidak pernah dijalankan.",
      ],
    },
    {
      "heading": "Satu sumber, tiga pengguna, satu ujian",
      "body": [
        "Header wujud di dua tempat kerana terpaksa: nginx menghidangkan production, dan nginx tidak boleh mengimport JavaScript. Pengguna ketiga ialah pelayan statik tempatan yang digunakan oleh ujian pelayar. Jadi nilai header disimpan dalam satu modul JavaScript. Pelayan tempatan mengimportnya dan menghidangkan aplikasi yang telah dibina dengan header yang sama persis. Satu ujian unit membaca fail laman nginx dan snippet header, dan gagal melainkan setiap header muncul dalam kedua-duanya, perkataan demi perkataan:",
        {
          "caption": "Daripada tests/prodHeaders.test.ts.",
        },
        "Snippet itu wujud kerana satu peraturan nginx: `add_header` di dalam blok `location` menggantikan semua header yang diwarisi, jadi lokasi yang menetapkan header cache sendiri mesti memasukkan semula security header. Ujian itu turut menyemak salinan tersebut, iaitu salinan yang paling mudah dilupakan. Ujian lain menyemak bentuk polisi, seperti `script-src` hanya `'self'` dan `object-src` ialah `'none'`.",
        "Kemudian ujian luar talian headless memuatkan aplikasi yang telah dibina di bawah header tersebut dan gagal pada sebarang pelanggaran CSP dalam konsol. Larian pertamanya menemui lapan fon yang telah di-inline oleh Vite sebagai URL `data:`, semuanya disekat oleh `font-src 'self'`. Pembetulannya ialah berhenti meng-inline fon, bukan melonggarkan polisi. Polisi yang tidak pernah dijalankan terhadap build sebenar hanyalah tekaan; polisi ini diuji dalam CI pada setiap push.",
      ],
    },
    {
      "heading": "Apa yang diterima",
      "body": [
        "Header tidak melindungi apa yang sudah ada pada mesin. Token peranti stesen kerja boleh dibaca oleh sesiapa sahaja yang mempunyai akses kepada akaun sistem pengendalian PC tersebut. Risiko itu direkodkan dan diterima, dan dikurangkan oleh log masuk OS, skop token yang sempit dan pembatalan di pihak pelayan. Dan `'unsafe-inline'` untuk style kekal, sebagai pertukaran yang diketahui demi atribut style React.",
      ],
    },
  ],
};
