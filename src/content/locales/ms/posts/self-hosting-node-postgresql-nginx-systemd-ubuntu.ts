// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Self-Hosting Perkhidmatan Node dan PostgreSQL dengan nginx dan systemd di Ubuntu",
  "description": "Deployment di sebalik print.rukon.dev: satu origin untuk PWA dan API, unit systemd yang diperkukuh, release atomik, perangkap header nginx dan reka bentuk backup.",
  "tags": [
    "nginx",
    "systemd",
    "PostgreSQL",
    "Node.js",
    "Ubuntu",
    "Deployment",
    "Backup",
  ],
  "seoTitle": "Self-Hosting Node + PostgreSQL dengan nginx dan systemd",
  "sections": [
    {
      "heading": "Apa yang dihoskan, dan mengapa satu origin",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) ialah PWA pencetakan label dengan backend pilihan: log masuk Google, penyediaan stesen kerja dan penyegerakan konfigurasi, pada Node.js 24 dengan PostgreSQL. Ia telah live sejak 29 September 2026 di print.rukon.dev, pada pelayan Ubuntu yang dihoskan sendiri di belakang nginx, dengan API sebagai perkhidmatan systemd. Mengapa aplikasi ini berjalan pada pelayan saya sendiri dan bukannya platform terurus dibincangkan dalam [memilih antara Vercel dan pelayan Ubuntu yang dihoskan sendiri](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app). Artikel ini tentang caranya.",
        "Keputusan utama ialah satu origin. nginx menghidangkan aplikasi statik dan mem-proxy `/api/` kepada proses Node pada loopback. PostgreSQL hanya mendengar pada localhost.",
        {
          "steps": [
            "https://print.rukon.dev/ -> fail statik daripada direktori release semasa",
            "https://print.rukon.dev/api/... -> Node API pada 127.0.0.1:8787",
            "Node API -> PostgreSQL pada 127.0.0.1:5432, tidak pernah boleh dicapai dari pelayar",
          ],
        },
        "Dengan satu origin, pelayar tidak memerlukan CORS, cookie sesi boleh kekal `SameSite=Strict`, dan Content Security Policy boleh menyatakan `connect-src 'self'`. Dua origin bermakna ketiga-tiganya perlu dilonggarkan.",
      ],
    },
    {
      "heading": "Unit systemd yang menganggap proses boleh dikompromi",
      "body": [
        "API berjalan sebagai pengguna sistem khusus `rpoms`, dengan rahsianya dalam fail `.env` yang hanya boleh dibaca oleh pengguna itu (mod 0600), dimuatkan dengan `EnvironmentFile`. Unit itu memulakan semula perkhidmatan selepas tiga saat jika ia mati, dan bermula selepas PostgreSQL. Sebahagian besar fail itu ialah pengukuhan: proses hanya perlu membaca direktorinya sendiri dan berhubung dengan loopback, tiada yang lain.",
        {
          "caption": "Petikan; unit ini juga melindungi tunable kernel, modul, control group, jam dan hostname.",
        },
        "Skrip deploy perlu memulakan semula perkhidmatan, dan ia berjalan sebagai pengguna tanpa keistimewaan. Daripada memberi pengguna itu sudo umum, satu baris sudoers membenarkan tepat tiga arahan: `systemctl restart`, `start` dan `stop` untuk unit yang satu ini sahaja.",
      ],
    },
    {
      "heading": "Enggan bermula apabila tersalah konfigurasi",
      "body": [
        "Pelayan yang tersalah konfigurasi tetapi tetap bermula lebih teruk daripada pelayan yang tidak bermula. Dengan `NODE_ENV=production`, pelayan menyemak konfigurasinya semasa permulaan dan keluar dengan mesej yang jelas jika mana-mana perkara ini berlaku:",
        {
          "items": [
            "Origin awam bukan `https://`.",
            "Rahsia sesi lebih pendek daripada 32 aksara.",
            "Tiada `DATABASE_URL`. Storan dalam memori yang digunakan semasa pembangunan kehilangan segala-galanya apabila dimulakan semula.",
            "Secure cookie telah dimatikan.",
            "Alamat bind bukan loopback.",
          ],
        },
        "Setiap satu ialah tetapan yang sah dalam pembangunan dan berbahaya dalam production, dan setiap satu akan gagal secara senyap jika tidak disemak. Pelayan juga ping pangkalan data semasa bermula, merekodkan satu baris bagi setiap permintaan ke journald, membersihkan sesi tamat tempoh setiap jam dan ditutup dengan baik apabila menerima SIGTERM.",
      ],
    },
    {
      "heading": "Deploy: migrate, uji, build, semakan kesihatan, tukar symlink",
      "body": [
        "Skrip deploy direka untuk boleh dijalankan semula dengan selamat. Ia menarik branch secara fast-forward sahaja, kemudian:",
        {
          "items": [
            "Memasang dependency pelayan dan menjalankan migrasi pangkalan data.",
            "Memasang dependency aplikasi dan menjalankan ujian pembekuan templat label secara berasingan; ujian yang gagal menghentikan deploy.",
            "Membina pelayan dan aplikasi.",
            "Memulakan semula API dan meninjau `/api/health` sehingga sepuluh saat; jika ia tidak pernah menjawab, ia mencetak 30 baris journal terakhir dan gagal.",
            "Menyalin aplikasi yang telah dibina ke direktori release baharu yang dinamakan sempena commit dan masa.",
            "Menghalakan symlink sementara kepadanya dan menamakannya semula menggantikan `current` dalam satu langkah.",
            "Memadam semua kecuali lima release terkini.",
          ],
        },
        "Penamaan semula itu penting. nginx menghidangkan dari `/var/www/rpoms-print/current`. Menyalin fail ke dalam direktori yang sedang live bermakna stesen kerja yang memuatkan halaman semasa penyalinan boleh mendapat `index.html` baharu dengan aset lama. `ln -sfn` ke nama sementara diikuti `mv -T` menggantikan symlink secara atomik, jadi sesuatu permintaan melihat sama ada release lama atau yang baharu. Release lama kekal pada cakera, jadi rollback hanyalah menghalakan semula symlink.",
        "Migrasi ialah fail SQL biasa yang dijalankan mengikut urutan nama oleh runner kecil. Setiap fail berjalan dalam transaksi dan direkodkan dalam jadual `schema_migrations`, jadi ia dijalankan sekali sahaja. Fail-fail itu juga ditulis supaya idempotent, jadi pangkalan data yang dicipta sebelum jadual itu wujud dikemas kini dengan selamat. CI menjalankan semua migrasi dua kali terhadap perkhidmatan Postgres 16 untuk membuktikannya. Ujian pembekuan yang mengawal deploy diterangkan dalam [membekukan reka bentuk label dalam CI](/blog/freezing-label-templates-with-raster-hash-tests).",
      ],
    },
    {
      "heading": "nginx: dua perangkap yang patut diketahui",
      "body": [
        "Yang pertama ialah header cache untuk PWA. Skrip service worker, `index.html`, manifest dan runtime Workbox mesti disahkan semula pada setiap muatan, atau stesen kerja boleh kekal pada versi lama selama-lamanya. Aset ber-hash Vite di bawah `/assets/` tidak pernah berubah, jadi ia di-cache selama setahun sebagai immutable.",
        "Yang kedua mudah terlepas pandang. Dalam nginx, `add_header` di dalam blok `location` menggantikan setiap `add_header` yang diwarisi daripada blok server; ia tidak menambah kepadanya. Jadi sebaik sahaja `/sw.js` mendapat header `Cache-Control` sendiri, ia secara senyap kehilangan Content Security Policy, HSTS dan setiap security header lain. Pembetulannya ialah menyimpan security header dalam snippet dan `include` snippet itu dalam setiap location yang menetapkan header sendiri:",
        {},
        "Satu ujian unit dalam repositori menyemak bahawa setiap security header muncul, perkataan demi perkataan, dalam fail laman dan snippet. Set header itu sendiri ialah topik artikel berasingan tentang mengamankan PWA Web Bluetooth.",
        "Selebihnya konfigurasi laman adalah rutin tetapi disengajakan: TLS 1.2 dan 1.3 sahaja, port 80 dialihkan ke HTTPS, had kadar 10 permintaan seminit bagi setiap IP pada log masuk dan penyediaan serta 60 sesaat pada selebihnya API, had body 6 MB, dan tiada dotfile atau source map dihidangkan. Urutan penting semasa persediaan pertama, dan panduan persediaan telah dibetulkan untuknya: pasang unit systemd sebelum deploy pertama, dan keluarkan sijil TLS sebelum mengaktifkan laman, kerana `nginx -t` gagal pada laluan sijil yang tiada.",
      ],
    },
    {
      "heading": "Backup, dan restore yang belum diuji",
      "body": [
        "Satu cron job setiap malam menjalankan skrip backup sebagai pengguna perkhidmatan. Setiap backup ialah direktori bertarikh, dicipta dengan umask ketat kerana ia mengandungi rahsia, yang memegang:",
        {
          "items": [
            "`pg_dump` format custom bagi pangkalan data.",
            "Templat dan peraturan pusat yang dieksport sebagai JSON biasa, boleh dibaca tanpa PostgreSQL.",
            "`.env` pelayan, laman nginx dan unit systemd.",
            "Commit git yang telah di-deploy.",
            "Fail `SHA256SUMS` merangkumi kesemuanya.",
          ],
        },
        "Direktori yang lebih lama daripada 30 hari dipadam.",
        "Skrip restore mempunyai dua mod. `--verify` menyemak checksum, mencipta pangkalan data sementara, me-restore dump ke dalamnya, mencetak bilangan baris untuk jadual utama dan versi konfigurasi, dan membuang pangkalan data sementara itu semasa keluar. Ia selamat dijalankan pada bila-bila masa, dan ia satu-satunya cara jujur untuk mengetahui backup boleh digunakan. Itu juga sebabnya role pangkalan data mempunyai `CREATEDB`: verify perlu mencipta pangkalan data sementara. `--restore` menggantikan pangkalan data sebenar, tetapi hanya selepas anda menaip namanya. Ia menghentikan API, menamatkan sambungan yang masih ada, mencipta semula pangkalan data, me-restore, menjalankan semula migrasi yang lebih baharu daripada backup, memulakan API dan menyemak kesihatan.",
        {
          "label": "Status",
          "text": "Kedua-dua skrip telah ditulis dan disemak, tetapi `restore.sh --verify` belum pernah dijalankan pada pelayan production, jadi backup belum pernah dibuktikan boleh di-restore. Sehingga larian itu direkodkan, backup ini hanyalah reka bentuk, bukan pemulihan yang telah diuji.",
        },
        "Satu sifat menjadikan restore pelayan kurang menakutkan daripada biasa: stesen kerja bersifat local-first. Setiap satu menyimpan templat, peraturan, sesi dan sejarah yang belum disegerakkan sendiri, dan menyambung semula penyegerakan dengan pelayan yang telah di-restore. Stesen kerja yang disediakan selepas backup diambil tidak dikenali oleh pangkalan data yang di-restore; ia log masuk sekali dan disediakan semula. Cara token peranti dan penyegerakan berfungsi diterangkan dalam [artikel penyediaan](/blog/google-oidc-pkce-device-provisioning-revocable-tokens) dan [artikel polisi konflik](/blog/local-first-sync-conflict-policy-offline-pwa).",
      ],
    },
    {
      "heading": "Kesihatan dan gangguan",
      "body": [
        "`/api/health` memulangkan versi, sama ada storan ialah PostgreSQL, sama ada log masuk Google dikonfigurasi, dan uptime, serta memulangkan 503 apabila pangkalan data tidak menjawab. Endpoint itulah yang ditunggu oleh skrip deploy. Log berada dalam journald untuk API dan dalam dua fail log nginx untuk bahagian edge.",
        "Gangguan seluruh pelayan tidak menghentikan pencetakan. Stesen kerja yang telah disediakan dimulakan daripada cache service worker dan IndexedDB, mencetak, dan menyimpan sejarah dalam baris gilir sehingga pelayan kembali. Bagi aplikasi ini, itu lebih penting daripada mana-mana butiran hosting di atas.",
      ],
    },
  ],
};
